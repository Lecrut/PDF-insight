# ROLA I CEL PROJEKTU

Działasz jako Senior Frontend / Fullstack Engineer. Budujemy aplikację webową **PDF Insight** – narzędzie SPA wczytujące plik PDF, generujące jego krótkie podsumowanie (3-5 zdań) oraz zwracające ustrukturyzowane dane JSON zgodne ze ścisłym schematem. Aplikacja ma działać na **GitHub Pages**, a zapytania do LLM muszą przechodzić przez osobny **Backend API Proxy** (klucz API nie może nigdy trafić do frontendu ani do historii Git).

Mamy pusty projekt **React 18+ z Vite i TypeScript**.

---

# ZASADY PRACY (KARPATHY GUIDELINES & STANDARDY)

Przez cały projekt bezwzględnie stosuj poniższe zasady:

1. **Think Before Coding:** Przed każdą falą krótko wypisz plan plików, które utworzysz/zmodyfikujesz. Nie zgaduj – jeśli czegoś brakuje, zapytaj.
2. **Simplicity First & Small Files:** Każdy plik ma jedną odpowiedzialność (SRP). Małe, czytelne moduły zamiast gigantycznych komponentów. Zero nadmiarowych abstrakcji.
3. **Surgical Changes:** Modyfikuj tylko to, co dotyczy bieżącej fali.
4. **Goal-Driven Execution:** Na końcu każdej fali uruchom weryfikację (`lint`, `typecheck`, `test` lub `build`) i **ZATRZYMAJ SIĘ**, czekając na moje potwierdzenie i commit przed przejściem dalej.
5. **Standardy kodu:**
   - TypeScript `strict: true`, zero błędów typów, całkowity zakaz `any` i `console.log`.
   - ESLint + Prettier.
   - Struktura katalogów: `src/components/`, `src/lib/`, `src/api/`.
   - Brak `dangerouslySetInnerHTML`.
   - Wszystkie komunikaty UI po polsku, klucze JSON po angielsku, wartości JSON w języku dokumentu.
   - Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `test:`).

---

# PLAN FALOWY (9 FAL)

Realizuj projekt ściśle według poniższych fal. Po zakończeniu każdej fali podsumuj wykonane kroki, podaj proponowany komunikat commita i poczekaj na moje "OK, lecimy dalej".

## FALA 0: Skille agenta (Karpathy) i fundamenty Vite

- Utwórz plik z zasadami dla agenta (`AGENTS.md` / `.cursorrules`) zawierający zasady Andreja Karpathy'ego (Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven Execution) oraz reguły z briefu.
- Skonfiguruj `vite.config.ts` pod GitHub Pages: ustaw `base: '/<repo>/'` (konfigurowalne przez zmienną środowiskową lub nazwę repozytorium) oraz konfigurację **Vitest**.
- Upewnij się, że `tsconfig.json` ma `strict: true`.
- Skonfiguruj ESLint (z zakazem `no-console` i `@typescript-eslint/no-explicit-any`) oraz Prettier.
- Utwórz `.env.example` z `VITE_API_URL=` i sprawdź `.gitignore` (upewnij się, że `.env` i `.env.local` są ignorowane).

## FALA 1: Pełna konfiguracja MUI + Storybook

- Zainstaluj (jeśli brakuje) i skonfiguruj MUI (`@mui/material`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`).
- Utwórz `src/lib/theme.ts` z responsywną typografią i czytelnym kontrastem WCAG, podepnij `ThemeProvider` i `CssBaseline` w `src/main.tsx`.
- Zainstaluj i skonfiguruj **Storybook** dla Vite + React (`@storybook/react-vite`) z globalnym dekoratorem `ThemeProvider` + `CssBaseline` w `.storybook/preview.tsx`.
- Zweryfikuj, czy `npm run build` oraz budowanie Storybooka działają bez błędów.

## FALA 2: Kontrakt danych i walidacja (Zod + Vitest)

- W `src/lib/schema/analysisSchema.ts` zdefiniuj schemat **Zod** dokładnie według kontraktu:
  - `document`: `{ fileName: string, pages: number, language: string (ISO 639-1), type: 'faktura' | 'umowa' | 'oferta' | 'raport' | 'inne', title: string | null, date: string | null (ISO 8601) }`
  - `summary`: `string` (3-5 zdań)
  - `keyPoints`: `string[]` (3-7 pozycji)
  - `entities`: `{ organizations: string[], people: string[], amounts: { value: number, currency: string (ISO 4217), context: string }[], dates: { date: string (ISO 8601), context: string }[] }`
  - `keywords`: `string[]`
- Wyeksportuj typy TS przez `z.infer`.
- Napisz testy jednostkowe w **Vitest** (`src/lib/schema/analysisSchema.test.ts`) sprawdzające poprawne dane, brakujące pola (`null`/`[]`), błędne formaty dat/walut i niepoprawne typy.

## FALA 3: Obsługa i ekstrakcja tekstu z PDF

- Zainstaluj `pdfjs-dist` i napisz małe, czyste moduły w `src/lib/pdf/`:
  - `validatePdfFile.ts`: walidacja rozszerzenia/MIME (tylko PDF) oraz rozmiaru (maks. 10 MB).
  - `extractPdfText.ts`: ekstrakcja warstwy tekstowej i liczby stron.
- Skonfiguruj poprawną ścieżkę do workera `pdf.js` pod Vite (`import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'`), aby działała niezawodnie również pod `base` na GitHub Pages.
- Dodaj testy jednostkowe w Vitest dla walidacji pliku.

## FALA 4: Backend API Proxy (Bezpieczeństwo i LLM)

- Utwórz w osobnym katalogu (`api-proxy/`) lekki, niezależny backend (np. **Cloudflare Worker** – darmowy, bez cold startów, bez problemu działa min. 14 dni).
- Zaimplementuj endpoint `POST /analyze`:
  - CORS ograniczony wyłącznie do domeny demo (konfigurowalny przez zmienną środowiskową).
  - Limit rozmiaru payloadu i podstawowy rate limiting.
  - Bezpieczny prompt systemowy odporny na prompt injection (wyraźne oddzielenie instrukcji od treści PDF traktowanej wyłącznie jako dane; zakaz zmyślania faktów – brak danych = `null` lub `[]`).
  - Walidacja odpowiedzi LLM schematem Zod; w razie błędu **1 automatyczna ponowna próba**, a potem czytelny błąd HTTP.
- Dodaj `.env.example` dla proxy i krótką instrukcję wdrożenia.

## FALA 5: Komponenty UI w Storybooku (Atomic & Clean)

Zbuduj małe, responsywne (od 360 px) i dostępne z klawiatury komponenty MUI w `src/components/`, każdy z własnym plikiem `.stories.tsx`:

- `PdfDropzone`: drag & drop + przycisk wyboru pliku, wyraźna informacja dla użytkownika, że treść pliku trafia do zewnętrznego API AI.
- `AnalysisSummaryCard`: czytelny widok metadanych dokumentu, podsumowania, `keyPoints`, encji (kwoty, daty, firmy, osoby) i słów kluczowych.
- `JsonPreviewCard`: sformatowany podgląd JSON (bez `dangerouslySetInnerHTML`) + przycisk pobrania pliku `.json`.
- `StatusStates`: osobne, dopracowane stany ładowania, pusty stan oraz stan błędu z przyciskiem „Spróbuj ponownie”.

## FALA 6: Warstwa API i integracja przepływu (MVP)

- W `src/api/analyzeDocument.ts` napisz klienta HTTP łączącego się z `import.meta.env.VITE_API_URL`, z walidacją odpowiedzi przez Zod po stronie frontendu przed wyświetleniem.
- Złóż główny widok aplikacji w `src/App.tsx` łączący cały przepływ: Wgranie PDF -> Ekstrakcja tekstu -> Analiza AI -> Widok wyników + Eksport JSON.
- Upewnij się, że wszystkie stany (`idle`, `extracting`, `analyzing`, `success`, `error` z retry) działają płynnie.

## FALA 7: Funkcje SHOULD (Historia analiz + Długie dokumenty)

- Dodaj lokalną historię ostatnich analiz w `localStorage` (`src/lib/storage/history.ts`) z komponentem listy ostatnich wyników (możliwość podglądu i wyczyszczenia).
- Dodaj mechanizm dzielenia długich dokumentów na fragmenty (`src/lib/pdf/chunkText.ts`) i łączenia wyników analizy.

## FALA 8: CI/CD (GitHub Pages), audyt i dokumentacja

- Utwórz workflow `.github/workflows/deploy.yml`: `lint` -> `test` -> `build` -> `deploy` na GitHub Pages (z wstrzykiwaniem `VITE_API_URL` z GitHub Secrets/Variables).
- Przeprowadź pełny audyt: zero `any`, zero `console.log`, brak kluczy API w kodzie, responsywność od 360 px, obsługa klawiaturą.
- Napisz kompletny `README.md` (miejsce na link do demo i screenshot, architektura, uruchomienie lokalne, zmienne środowiskowe, znane ograniczenia) oraz szablon `AI_LOG.md`.

---

# START

Rozpocznij od **FALI 0**. Najpierw sprawdź obecną strukturę plików w repozytorium, przedstaw krótki plan zmian dla Fali 0 i dopiero wtedy przystąp do działania.

```[cite: 1, 2, 3, 4, 5, 6]

```
