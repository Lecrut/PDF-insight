# PDF Insight

Aplikacja webowa (SPA), która wczytuje plik PDF, generuje jego **krótkie podsumowanie (3–5 zdań)**
i zwraca **ustrukturyzowane dane JSON** zgodne ze ścisłym schematem (typ dokumentu, data, kwoty,
daty, firmy, osoby, słowa kluczowe).

- **Demo:** https://lecrut.github.io/PDF-insight/
- **Storybook:** `bun run storybook`

![Zrzut ekranu PDF Insight](docs/screenshot.png)
![Zrzut ekranu PDF Insight – wynik analizy](docs/screenshot-result.png)

## Funkcje

- Wgrywanie PDF (drag & drop lub przycisk), walidacja typu i rozmiaru (maks. 10 MB).
- Ekstrakcja tekstu w przeglądarce (`pdf.js`, worker ładowany leniwie).
- Analiza AI przez własny **API Proxy** (Cloudflare Worker → Google Gemini); klucz API nigdy nie trafia
  do przeglądarki.
- Wynik w zakładkach: Podsumowanie, Kwoty, Daty, Organizacje i osoby, Słowa kluczowe, JSON
  (z liczbą elementów) – nawigacja klawiaturą: Tab do paska zakładek, ←/→ przełączanie,
  Home/End pierwsza/ostatnia; podgląd JSON i pobranie pliku `.json`.
- Czas analizy (od wgrania do wyniku) widoczny przy wyniku – zielony w celu z briefu (< 30 s).
- Stany: ładowanie (z postępem dla długich dokumentów), pusty, błąd z „Spróbuj ponownie”.
- Historia ostatnich 10 analiz w `localStorage` (podgląd i czyszczenie).
- Długie dokumenty dzielone na fragmenty i łączone w jedną analizę.
- Responsywność od 360 px (sprawdzona na stories Storybooka w ramce 360 px – brak poziomego
  przewijania), obsługa klawiaturą, kontrast WCAG AA, UI po polsku.

## Architektura

```
┌──────────────── Przeglądarka (GitHub Pages) ────────────────┐
│ PdfDropzone → validatePdfFile → extractPdfText (pdf.js)      │
│        → runAnalysis (chunkText → N× fragment + digest)      │
│        → analyzeDocument (fetch + walidacja Zod)             │
│        → AnalysisSummaryCard / JsonPreviewCard / historia    │
└───────────────────────────┬─────────────────────────────────┘
                            │ POST /analyze  { fileName, pages, text, kind }
┌───────────────────────────▼─────────────────────────────────┐
│ api-proxy (Cloudflare Worker)                                │
│ CORS (allowlist) → rate limit → limit payloadu → walidacja   │
│ → prompt systemowy (PDF jako dane) → Gemini, structured       │
│   outputs → walidacja Zod (+1 retry) → JSON / błąd HTTP      │
└──────────────────────────────────────────────────────────────┘
```

Schemat danych (`src/lib/schema/analysisSchema.ts`) jest **jednym źródłem prawdy**: na jego
podstawie proxy generuje JSON Schema dla modelu i waliduje odpowiedź, a frontend waliduje dane
przed wyświetleniem i przy odczycie historii.

### Kontrakt JSON

```ts
{
  document: { fileName, pages, language /* ISO 639-1 */,
              type: 'faktura' | 'umowa' | 'oferta' | 'raport' | 'inne',
              title: string | null, date: string | null /* ISO 8601 */ },
  summary: string,                 // 3–5 zdań
  keyPoints: string[],             // 3–7 pozycji
  entities: { organizations: string[], people: string[] },
  amounts: { value: number, currency: string /* ISO 4217 */, context: string }[],
  dates: { date: string /* ISO 8601 */, context: string }[],
  keywords: string[],
}
```

Struktura odpowiada dokładnie sekcji 04 briefu (sprawdza to test `tests/lib/schema/briefContract.test.ts`).
Klucze są po angielsku, wartości w języku dokumentu. Brak danych = `null` lub `[]`.

### Struktura repozytorium

```
src/
  types/          wszystkie typy: domenowe + components/ (propsy) + vite-env.d.ts
  constants/      stałe i komunikaty UI
  api/            klient HTTP do proxy + mapowanie błędów na komunikaty PL
  stores/         Zustand: analysisStore (przepływ), historyStore (historia)
  containers/     łączą store'y z komponentami
  components/     komponenty prezentacyjne (folder na komponent, tylko .tsx)
  helpers/        czyste funkcje widoku (mapowanie danych dla UI)
  lib/            schema/, pdf/, analysis/, flow/, history/, format/, download/, errors/, text/, utils/
  theme/          motyw MUI (paleta WCAG, typografia)
tests/            testy Vitest (odzwierciedlają src/ i api-proxy/src/) + fixtures/ + support/
stories/          stories Storybooka
docs/             zrzut ekranu i prompt startowy projektu
api-proxy/        Cloudflare Worker (workspace bun) – patrz api-proxy/README.md
.github/workflows CI/CD: lint → typecheck → test → build → deploy (GitHub Pages)
```

## Uruchomienie lokalne

Wymagania: [Bun](https://bun.sh) ≥ 1.3, klucz Gemini API ([Google AI Studio](https://aistudio.google.com/apikey)) do uruchomienia proxy.

```bash
bun install                                   # instaluje też zależności api-proxy (workspace)

# 1) proxy
cp api-proxy/.env.example api-proxy/.env   # wpisz GEMINI_API_KEY (plik ignorowany przez Git)
cd api-proxy && bun run dev                          # http://localhost:8787

# 2) frontend (w drugim terminalu, w katalogu głównym)
cp .env.example .env.local                           # VITE_API_URL=http://localhost:8787
bun run dev                                          # http://localhost:5173
```

### Skrypty

| Polecenie                 | Opis                                    |
| ------------------------- | --------------------------------------- |
| `bun run dev`             | serwer deweloperski Vite                |
| `bun run build`           | typecheck + build produkcyjny (`dist/`) |
| `bun run lint`            | ESLint (m.in. zakaz `any` i `console`)  |
| `bun run typecheck`       | TypeScript (app, testy, stories, proxy) |
| `bun run test`            | testy jednostkowe Vitest                |
| `bun run format`          | Prettier                                |
| `bun run storybook`       | Storybook na porcie 6006                |
| `bun run build-storybook` | statyczny build Storybooka              |

## Zmienne środowiskowe

**Frontend** – wartości publiczne (trafiają do bundla), więc trzymamy je w plikach:

| Plik              | W repo? | Kiedy działa                 | Zawartość                                                        |
| ----------------- | ------- | ---------------------------- | ---------------------------------------------------------------- |
| `.env.production` | tak     | `bun run build` (także w CI) | `VITE_API_URL=https://pdf-insight-api-proxy.<konto>.workers.dev` |
| `.env.local`      | nie     | `bun run dev` lokalnie       | `VITE_API_URL=http://localhost:8787`                             |

`VITE_BASE_PATH` (opcjonalny) – base path; domyślnie `/<repo>/` w CI i `/` lokalnie.

> Do plików frontendu nigdy nie wpisujemy kluczy – klucz Gemini żyje tylko w proxy.

**Proxy** – patrz [api-proxy/README.md](api-proxy/README.md): `GEMINI_API_KEY` (secret),
`ALLOWED_ORIGIN`, opcjonalnie `MODEL`.

## Wdrożenie

1. **Proxy:** `cd api-proxy && bunx wrangler secret put GEMINI_API_KEY`, ustaw `ALLOWED_ORIGIN`
   w `wrangler.toml` na `https://<user>.github.io`, potem `bun run deploy`.
2. **GitHub Pages:** w repo ustaw _Settings → Pages → Source: GitHub Actions_, a adres Workera
   wpisz w `.env.production` (`VITE_API_URL=…`) i scommituj. Każdy push na `main`/`master` uruchamia
   [deploy.yml](.github/workflows/deploy.yml): lint → typecheck → test → build → deploy.
   Pull requesty przechodzą tylko etap testów.

## Bezpieczeństwo i prywatność

- Klucz API jest wyłącznie sekretem Workera; `.env*` (poza `*.example`) są w `.gitignore`.
- Użytkownik jest informowany, że treść pliku trafia do zewnętrznego API AI.
- Proxy: CORS z listą dozwolonych domen, limit payloadu, rate limiting, prompt odporny na prompt
  injection (treść PDF w tagach `<document>` jako dane), walidacja Zod z jedną ponowną próbą.
- Brak `dangerouslySetInnerHTML`; JSON renderowany jako tekst.
- Historia jest przechowywana tylko lokalnie w przeglądarce użytkownika.

## Znane ograniczenia

- **Skany / PDF bez warstwy tekstowej** nie są obsługiwane (brak OCR) – aplikacja pokaże błąd.
- **PDF zabezpieczone hasłem** nie są obsługiwane.
- Maksymalnie 10 MB pliku i ok. 480 000 znaków tekstu (8 fragmentów × 60 000); dłuższe dokumenty
  są odrzucane z komunikatem.
- Analiza długich dokumentów to kilka sekwencyjnych wywołań AI (wolniej i drożej); podsumowanie
  całości powstaje z podsumowań fragmentów.
- Rate limiting w proxy działa w pamięci izolatu Workera (best effort) – na produkcji warto dodać
  regułę Rate Limiting w Cloudflare WAF.
- Nagłówek `Origin` chroni przed użyciem proxy z innych stron w przeglądarce, ale nie przed
  klientami spoza przeglądarki (np. `curl` z podrobionym nagłówkiem).
- Wyniki AI mogą zawierać błędy – dane warto zweryfikować z dokumentem źródłowym.
- Liczba zdań podsumowania jest liczona heurystycznie (`Intl.Segmenter`).

## Praca z AI

Projekt powstał iteracyjnie (9 fal) z asystentem AI – prompt startowy z planem fal:
[docs/prompt-poczatkowy.md](docs/prompt-poczatkowy.md), zasady pracy agenta: [AGENTS.md](AGENTS.md),
dziennik: [AI_LOG.md](AI_LOG.md).
