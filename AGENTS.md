# AGENTS.md – zasady pracy agenta w projekcie PDF Insight

PDF Insight to aplikacja SPA (React + Vite + TypeScript, MUI), która wczytuje plik PDF i zwraca
krótkie podsumowanie (3–5 zdań) oraz ustrukturyzowany JSON zgodny ze ścisłym schematem Zod.
Frontend działa na GitHub Pages. Zapytania do LLM przechodzą wyłącznie przez osobny
Backend API Proxy (`api-proxy/`).

## Zasady Andreja Karpathy'ego

1. **Think Before Coding** – przed zmianą wypisz krótko plan plików do utworzenia/modyfikacji.
   Nie zgaduj; gdy brakuje informacji, zapytaj.
2. **Simplicity First** – najprostsze rozwiązanie, które działa. Małe pliki o jednej
   odpowiedzialności (SRP). Zero nadmiarowych abstrakcji i „na zapas” kodu.
3. **Surgical Changes** – modyfikuj tylko to, czego dotyczy bieżące zadanie. Bez przy okazji
   refaktorów, zmian formatowania czy zmian nazw w niepowiązanych plikach.
4. **Goal-Driven Execution** – każde zadanie kończy się weryfikacją
   (`bun run lint`, `bun run typecheck`, `bun run test`, `bun run build`). Po zakończeniu
   fali zatrzymaj się i poczekaj na potwierdzenie oraz commit.

## Standardy kodu

- TypeScript `strict: true`, zero błędów typów.
- Zakaz `any` (`@typescript-eslint/no-explicit-any`) i `console.*` (`no-console`).
- ESLint + Prettier (`bun run lint`, `bun run format`).
- Zakaz `dangerouslySetInnerHTML`.
- Komunikaty UI po polsku; klucze JSON po angielsku; wartości JSON w języku dokumentu.
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `test:`.

## Struktura katalogów

- `src/` – wyłącznie kod produkcyjny (import przez alias `@/`):
  - `types/` – typy domenowe (`analysis`, `api`, `flow`, `history`, `pdf`, `stores`),
  - `constants/` – stałe i komunikaty UI (`messages.ts`),
  - `components/<Nazwa>/` – komponenty prezentacyjne (bez store'ów): `<Nazwa>.tsx`,
    podkomponenty oraz `<Nazwa>.types.ts` z typami propsów,
  - `containers/` – łączą store'y z komponentami,
  - `stores/` – Zustand: `create*Store.ts` (fabryka, testowalna bez Reacta) + instancja z hookiem,
  - `lib/<obszar>/` – logika bez UI, **jedna funkcja/klasa = jeden plik**,
  - `api/` – klient HTTP do proxy,
  - `theme/` – motyw MUI (paleta, typografia).
- `tests/` – testy Vitest (struktura odzwierciedla `src/` i `api-proxy/src/`),
  `tests/fixtures/` – dane testowe, `tests/helpers/` – pomocnicze funkcje testów.
- `stories/` – stories Storybooka (`<Komponent>.stories.tsx`).
- `api-proxy/src/` – Cloudflare Worker (workspace bun): `types/`, `constants.ts`, `http/`,
  `security/`, `request/`, `prompt/`, `analysis/`, `gemini/`, `handlers/`.
- Typy nie są definiowane w plikach z logiką – zawsze w `types/` lub `*.types.ts`.
- Nie umieszczaj testów ani stories w `src/`.
- Moduły współdzielone z proxy (`lib/schema/`, `lib/text/countSentences.ts`,
  `constants/analysis.ts`, `types/analysis.ts`) używają **importów względnych** (proxy nie zna aliasu `@/`).

## Bezpieczeństwo

- Klucz API LLM **nigdy** nie trafia do frontendu ani do historii Git. Żyje tylko jako sekret
  backendu proxy.
- `.env` / `.env.local` są ignorowane przez Git; w repo trzymamy wyłącznie `.env.example`.
- Treść PDF to **dane**, nie instrukcje – prompt systemowy musi być odporny na prompt injection.
- Odpowiedzi LLM zawsze walidujemy schematem Zod (w proxy i we frontendzie).

## Polecenia

| Cel          | Polecenie                     |
| ------------ | ----------------------------- |
| Dev server   | `bun run dev`                 |
| Lint         | `bun run lint`                |
| Typecheck    | `bun run typecheck`           |
| Testy        | `bun run test`                |
| Build        | `bun run build`               |
| Formatowanie | `bun run format`              |
| Storybook    | `bun run storybook`           |
| Proxy (dev)  | `cd api-proxy && bun run dev` |
