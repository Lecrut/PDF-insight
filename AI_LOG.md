# AI_LOG – dziennik pracy z AI

Dziennik decyzji i interakcji z asystentem AI podczas budowy PDF Insight.
Uzupełniaj po każdej fali / istotnej sesji.

## Narzędzia

| Narzędzie             | Model / wersja                             | Do czego użyte                                                        |
| --------------------- | ------------------------------------------ | --------------------------------------------------------------------- |
| Claude Code (VS Code) | Claude Opus 5.5                            | Agent programistyczny: planowanie fal, kod, testy, konfiguracja, docs |
| Google Gemini API     | `gemini-3.5-flash-lite` (domyślny w proxy) | Model AI w aplikacji: podsumowanie PDF i ekstrakcja danych do JSON    |

## Kluczowe prompty

1. **Prompt startowy z planem 9 fal** ([docs/prompt-poczatkowy.md](docs/prompt-poczatkowy.md)) –
   rola, zasady pracy (Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven
   Execution), standardy kodu i podział projektu na fale z weryfikacją po każdej. Dał agentowi
   strukturę pracy, ale zawierał błąd w schemacie (patrz niżej).
2. **„Robi się burdel w kodzie, dzielimy ładne foldery – na testy itd., potem wszystkie fale na
   raz”** – wymusił oddzielenie `tests/` i `stories/` od `src/` i przejście z trybu „fala po fali”
   do realizacji całości z weryfikacją na końcu.
3. **„Dodałem zustand; wszystkie typy muszą być wydzielone, kod podzielony na małe pliki”** oraz
   **„nie podoba mi się mieszanie `.ts` z `.tsx` w jednym folderze”** – ukształtowały obecną
   architekturę: store'y Zustand, `containers/`, `types/`, `helpers/`, zasada „jedna funkcja =
   jeden plik”.
4. **„Przeanalizuj, czy pomysł ma sens, czy zadanie już jest zrobione”** (z załączonym briefem) –
   audyt zgodności z briefem wykrył niezgodny schemat JSON i braki w AI_LOG.
5. **„Sprawdź, czy ten JSON zgadza się ze stanem faktycznym”** (z testowym PDF zawierającym
   wstrzykniętą instrukcję) – weryfikacja jakości wyników AI: brak halucynacji, odporność na
   prompt injection, wykryta luka – strony-skany bez warstwy tekstowej.

## Gdzie AI się pomyliło i jak to poprawiłem

| Błąd AI                                                                                                                                | Skutek                                                               | Jak wykryte / poprawione                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Schemat JSON przepisany z mojego promptu, a nie z briefu: `amounts` i `dates` zagnieżdżone w `entities` zamiast na najwyższym poziomie | Pobrany JSON niezgodny z sekcją 04 briefu (ryzyko dla F-04 MUST)     | Audyt względem briefu; przeniesione pola + test `briefContract.test.ts`, który pilnuje struktury        |
| Samodzielny wybór dostawcy LLM (Anthropic), mimo że brief i prompt go nie określały                                                    | Klucz, którego nie miałem; trzeba było przepisać adapter             | Zapytałem „z czego korzystamy?” → przejście na Gemini (darmowy limit)                                   |
| Zgadnięty adres Workera (`*.lecrut.workers.dev`) – subdomena konta Cloudflare nie była nawet zarejestrowana                            | Demo zwracało `ERR_NAME_NOT_RESOLVED`                                | Diagnoza `wrangler`, rejestracja subdomeny przy `deploy`; zasada: adres brać z wyniku `wrangler deploy` |
| Miejsce na klucz Gemini niewidoczne (główny `.env` bez klucza, dwa mylące pliki przykładowe w proxy)                                   | Wrażenie, że Gemini „nie jest używany”                               | Jeden plik `api-proxy/.env`, opisy w `.env.example`, test `wrangler dev` udowadniający wywołanie Gemini |
| `VITE_API_URL` tylko jako zmienna GitHuba – build przechodził bez niej i wdrażał niedziałającą stronę                                  | Błąd „Brak konfiguracji adresu API” na demo                          | Adres w commitowanym `.env.production` (to nie sekret) + krok w CI przerywający build bez adresu        |
| Pliki `.ts` i `.tsx` wymieszane w folderach komponentów, typy w plikach z logiką                                                       | Nieczytelna struktura                                                | Typy → `src/types/`, logika widoku → `src/helpers/`, komponenty tylko `.tsx`                            |
| Błędne oczekiwanie w teście (`1 500,00 zł`) – polski format nie grupuje liczb 4-cyfrowych                                              | Czerwony test                                                        | Test poprawiony na kwotę 5-cyfrową; kod był poprawny                                                    |
| Próba zatrzymania wszystkich procesów `workerd` w systemie                                                                             | Ryzyko ubicia nie swoich procesów (zablokowane przez zabezpieczenia) | Zawężone do konkretnych PID-ów uruchomionych przez agenta                                               |
| Zrzuty 360 px z headless Chrome pokazywały „ucięty” interfejs                                                                          | Fałszywy alarm o braku responsywności                                | Okno headless ma min. ~500 px – pomiar przeniesiony do ramki `iframe` o dokładnie 360 px                |

## Szablon wpisu

```md
### [RRRR-MM-DD] Fala N – <tytuł>

- **Cel:**
- **Prompt (skrót):**
- **Co wygenerowało AI:**
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:**
- **Weryfikacja:** lint / typecheck / test / build / ręczny test w przeglądarce
- **Wnioski / czego się nauczyłem:**
- **Commit:** `feat: …`
```

## Wpisy

### [2026-11-30] Fala 0 – zasady agenta i fundamenty Vite

- **Cel:** przygotować pusty projekt React + Vite + TS pod GitHub Pages i pracę z agentem AI.
- **Prompt (skrót):** [`docs/prompt-poczatkowy.md`](docs/prompt-poczatkowy.md) – plan 9 fal; start od Fali 0 z planem zmian przed kodem.
- **Co wygenerowało AI:** `AGENTS.md` (zasady Karpathy'ego + standardy z briefu), `base` w
  `vite.config.ts` wyliczany z `VITE_BASE_PATH` / `GITHUB_REPOSITORY`, konfiguracja Vitest,
  jawne `strict: true`, ESLint z `no-console` i `no-explicit-any` + `eslint-config-prettier`,
  Prettier, `.env.example`, `.gitignore` z `.env` / `.env.*`.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** zrobiłem `git init`; zdecydowałem, że
  commity robię sam – agent ma tylko proponować treść commita.
- **Weryfikacja:** lint, typecheck, test, build; build z `GITHUB_REPOSITORY` daje ścieżki `/pdf-insight/assets/…`.
- **Wnioski:** AI wykrył menedżer pakietów (bun) po `bun.lock` i dostosował polecenia.
  Prettier przeformatował też `prompt-poczatkowy.md` – zmiana „przy okazji”, do przypilnowania.
- **Commit:** `chore: setup agent rules, vite base for GitHub Pages, vitest, eslint and prettier`

### [2026-11-30] Fala 1 – MUI + Storybook

- **Cel:** motyw MUI z czytelnym kontrastem i Storybook z globalnym dekoratorem.
- **Prompt (skrót):** „ok, lecimy dalej”.
- **Co wygenerowało AI:** motyw z paletą WCAG AA (kontrast opisany w komentarzach), responsywna
  typografia, widoczny focus dla klawiatury; `ThemeProvider` + `CssBaseline`; Storybook 10
  (`@storybook/react-vite`) z dekoratorem; usunięcie demo z szablonu Vite.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** —
- **Weryfikacja:** lint, typecheck, build aplikacji, `build-storybook`.
- **Wnioski:** Storybook bez żadnej story nie buduje się – AI dodało story „Fundamenty/Motyw”.
- **Commit:** `feat: configure MUI theme with WCAG contrast and Storybook with theme decorator`

### [2026-11-30] Fala 2 – kontrakt danych (Zod + Vitest)

- **Cel:** schemat Zod dokładnie według kontraktu JSON + testy.
- **Prompt (skrót):** „ok, lecimy dalej”.
- **Co wygenerowało AI:** schemat z walidacją ISO 639-1, ISO 4217, ISO 8601 (data lub data z
  czasem, odrzuca np. 2024-02-30), 3–5 zdań w `summary` liczonych `Intl.Segmenter` (nie dzieli na
  „np.”, „Sp. z o.o.”), 3–7 `keyPoints`; typy przez `z.infer`; fixture; 36 testów.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** —
- **Weryfikacja:** lint (wyłapał nieużywane zmienne w teście – AI poprawiło), typecheck, testy, build.
- **Wnioski:** decyzja AI: nieznane klucze z LLM są usuwane (nie odrzucane), żeby nie powodować
  zbędnych ponowień; `title`/`date` muszą jawnie przyjść jako `null`.
- **Commit:** `feat: add Zod analysis schema with unit tests`

### [2026-11-30] Fala 3 – walidacja i ekstrakcja tekstu z PDF

- **Cel:** walidacja pliku (PDF, maks. 10 MB) i ekstrakcja tekstu `pdf.js` działająca pod `base` GitHub Pages.
- **Prompt (skrót):** „ok, lecimy dalej”.
- **Co wygenerowało AI:** `validatePdfFile`, `extractPdfText` z workerem przez `?url`, polskie
  błędy (hasło, uszkodzony plik, brak warstwy tekstowej), testy walidacji.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** —
- **Weryfikacja:** testy + tymczasowy build z `base: '/pdf-insight/'` potwierdzający, że ścieżka
  workera zawiera `base`.
- **Wnioski:** ekstrakcja nie ma testów jednostkowych (wymaga przeglądarki) – do sprawdzenia ręcznie.
- **Commit:** `feat: add PDF file validation and text extraction with pdf.js worker`

### [2026-11-30] Porządek w strukturze + Fale 4–8 – proxy, UI, integracja, historia, CI/CD

- **Cel:** uporządkować katalogi i zrealizować pozostałe fale w jednym przebiegu.
- **Prompt (skrót):** „robi się burdel w kodzie, dzielimy ładne foldery – na testy itd.; potem
  wszystkie fale na raz”.
- **Co wygenerowało AI:**
  - struktura: `tests/` i `stories/` poza `src/`, alias `@/`;
  - Fala 4: Cloudflare Worker `api-proxy/` (workspace bun) – CORS z allowlistą, limit payloadu,
    rate limiting, prompt odporny na prompt injection, walidacja Zod + 1 ponowienie;
  - Fala 5: komponenty `PdfDropzone`, `AnalysisSummaryCard`, `JsonPreviewCard`, `StatusStates` + stories;
  - Fala 6: klient API z walidacją Zod, przepływ `idle → extracting → analyzing → success/error`;
  - Fala 7: historia w `localStorage`, dzielenie długich dokumentów i łączenie wyników;
  - Fala 8: workflow GitHub Actions, audyt, README, ten plik.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** wymusiłem rozdzielenie testów i stories od
  kodu produkcyjnego (czytelność struktury).
- **Weryfikacja:** lint, typecheck, 98 testów, build, Storybook, `wrangler deploy --dry-run`;
  audyt: brak `any`, `console`, `dangerouslySetInnerHTML` i kluczy w bundlu.
- **Wnioski:** AI samo wybrało dostawcę LLM (Claude), bo brief go nie określał – takie decyzje
  warto doprecyzować na starcie. Storybook na Windows z Node 23 kończy się błędem libuv mimo
  udanego buildu (problem Node, nie projektu).
- **Commit:** kilka commitów: `chore: reorganize…`, `feat: add Cloudflare Worker API proxy…`,
  `feat: add UI components…`, `feat: integrate analysis flow…`, `ci: add GitHub Pages deploy workflow`,
  `docs: add README, AI_LOG and update AGENTS.md`.

### [2026-11-30] Zmiana dostawcy LLM: Anthropic → Google Gemini

- **Cel:** używać Gemini (posiadany klucz, darmowy limit wystarczający na demo).
- **Prompt (skrót):** „z czego korzystamy jako agenta AI? czy dać ci klucz do Gemini?” →
  „tak, przechodzimy na Gemini”.
- **Co wygenerowało AI:** adapter `@google/genai` (`generateContent` + `responseJsonSchema`),
  konwerter schematu Zod → JSON Schema obsługiwany przez Gemini, mapowanie blokad bezpieczeństwa
  na `422 LLM_REFUSED`; reszta (prompt, walidacja, CORS, frontend) bez zmian.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** nie przekazałem klucza do czatu – AI
  wskazało, że klucz trafia tylko do sekretów proxy.
- **Weryfikacja:** lint, typecheck, 101 testów, build, bundle Workera; aktualne ID modeli
  sprawdzone w dokumentacji Google (nie z pamięci modelu).
- **Wnioski:** odseparowanie adaptera LLM od reszty proxy sprawiło, że zmiana dostawcy dotknęła
  praktycznie jednego pliku.
- **Commit:** `feat: switch API proxy LLM provider from Anthropic to Google Gemini`

### [2026-11-30] Zustand i podział kodu na małe moduły

- **Cel:** globalny store (odpowiednik Pinii) i kod podzielony na małe pliki z wydzielonymi typami.
- **Prompt (skrót):** „dodałem zustand, możesz go użyć; wszystkie typy muszą być wydzielone, kod
  jak najlepiej podzielony na małe pliki i posegregowany”.
- **Co wygenerowało AI:** store'y Zustand (fabryki testowalne bez Reacta + instancje z hookami),
  `containers/` łączące store'y z komponentami, `types/`, `constants/`, `lib/<obszar>/` w zasadzie
  „jedna funkcja = jeden plik”, proxy podzielone na `http/`, `security/`, `request/`, `prompt/`,
  `analysis/`, `gemini/`, `handlers/`; testy odwzorowujące strukturę.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** sam dodałem zależność `zustand`; AI
  wcześniej odradzało store przy tej skali aplikacji, ale decyzja należała do mnie.
- **Weryfikacja:** lint, typecheck, 144 testy (w tym przepływ, retry i anulowanie analizy w store), build, Storybook, bundle Workera.
- **Wnioski:** moduły współdzielone z proxy muszą używać importów względnych (Worker nie zna
  aliasu `@/`); testy z katalogu głównego nie widzą zależności tylko proxy (izolowany linker bun).
- **Commit:** `refactor: move state to Zustand stores and split code into small typed modules`

### [2026-11-30] Klucz Gemini w env + rozdzielenie `.ts` od `.tsx`

- **Cel:** jasne miejsce na klucz Gemini oraz foldery bez mieszania plików `.ts` i `.tsx`.
- **Prompt (skrót):** „nie widzę w envie miejsca na klucz Gemini, mam wrażenie, że go nie
  używamy; nie podoba mi się mieszanie `.ts` z `.tsx` w jednym folderze”.
- **Co wygenerowało AI:**
  - jeden plik `api-proxy/.env` (wczytywany przez `wrangler dev`) zamiast `.dev.vars`, gotowe
    lokalne pliki `api-proxy/.env` i `.env.local` (ignorowane przez Git), opisy w `.env.example`;
  - czytelny błąd przy złym kluczu (`SERVER_MISCONFIGURED` zamiast „usługa niedostępna”);
  - typy propsów w `src/types/components/`, funkcje widoku w `src/helpers/`, komponenty tylko `.tsx`.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** wskazałem, że brak klucza w głównym `.env`
  wyglądał jak błąd – w rzeczywistości był celowy (zmienne `VITE_*` są publiczne), ale nie było
  to nigdzie widoczne.
- **Weryfikacja:** `wrangler dev` z fikcyjnym kluczem – żądanie dotarło do Gemini i wróciło
  `API_KEY_INVALID` (dowód, że klucz jest używany); lint, typecheck, 159 testów, build, Storybook.
- **Wnioski:** „dlaczego” decyzji bezpieczeństwa trzeba zapisać w plikach konfiguracyjnych, nie
  tylko w README. Agent próbował zatrzymać wszystkie procesy `workerd` – zostało to zablokowane
  i zawężone do procesów, które sam uruchomił.
- **Commit:** `refactor: separate props types and view helpers from components, use api-proxy/.env for Gemini key`

### [2026-11-30] Wdrożenie – brak `VITE_API_URL` w buildzie GitHub Pages

- **Cel:** naprawić błąd „Brak konfiguracji adresu API (VITE_API_URL)” na wdrożonej stronie.
- **Prompt (skrót):** wklejony komunikat błędu z aplikacji.
- **Co wygenerowało AI:** diagnoza na podstawie pobranego bundla z GitHub Pages (brak adresu
  `workers.dev`, lokalny build poprawny) → problem w konfiguracji repo, nie w kodzie; krok
  „Require VITE_API_URL” w workflow, który przerywa build z instrukcją, zamiast wdrażać
  niedziałającą aplikację; `ALLOWED_ORIGIN` w `wrangler.toml` ustawiony na `https://lecrut.github.io`.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** —
- **Weryfikacja:** parsowanie YAML workflow, Prettier.
- **Wnioski:** zmienne `VITE_*` są wklejane w czasie buildu – po ich dodaniu trzeba ponownie
  uruchomić workflow; zmienna musi być na poziomie repozytorium, nie środowiska.
- **Commit:** `ci: fail build when VITE_API_URL is missing`

### [2026-11-30] Adres proxy w `.env.production` zamiast zmiennej GitHuba

- **Cel:** uprościć konfigurację wdrożenia – adres Workera nie jest sekretem.
- **Prompt (skrót):** „adres to nie powód, żeby go kryć – można go normalnie dodać”.
- **Co wygenerowało AI:** `.env.production` w repo (wyjątek w `.gitignore`), workflow buduje
  z tego pliku i sprawdza, że adres nie jest pustym placeholderem; usunięte przekazywanie
  zmiennej GitHuba (pusta wartość nadpisałaby plik w Vite); aktualizacja README i AGENTS.md.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** wybrałem plik w repo zamiast zmiennej
  w ustawieniach GitHuba – mniej klikania, a adres i tak jest publiczny w bundlu.
- **Weryfikacja:** parsowanie YAML, symulacja kroku kontrolnego (placeholder → błąd, adres →
  OK), build z testowym adresem potwierdził, że Vite czyta `.env.production`.
- **Wnioski:** przy `vite build` plik `.env.production` ma pierwszeństwo przed `.env.local`;
  zmienne procesu (np. z CI) mają pierwszeństwo przed plikami.
- **Commit:** `ci: build GitHub Pages with API proxy URL from committed .env.production`

### [2026-11-30] Dokumentacja – screenshot, folder `docs/`, porządek w `public/`

- **Cel:** domknąć TODO w README i uporządkować pliki w katalogu głównym.
- **Prompt (skrót):** „co zostało w TODO?”, „dodałem screenshot do docs, podmień w readme”,
  „przenieś prompt początkowy do docs”.
- **Co wygenerowało AI:** link do demo i zrzut ekranu w README, `prompt-poczatkowy.md` →
  `docs/`, linki w README i AI_LOG, usunięcie nieużywanego `public/icons.svg` (pozostałość
  szablonu Vite), poprawka nieaktualnej instrukcji w `api-proxy/README.md`.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** sam zrobiłem i dodałem zrzut ekranu.
- **Weryfikacja:** Prettier, build (w `dist/` tylko `favicon.svg` z `public/`); zrzut sprawdzony
  pod kątem danych wrażliwych przed publikacją.
- **Wnioski:** `public/` to zasoby publikowane razem ze stroną – dokumentacja repo (zrzuty,
  prompty) należy do `docs/`.
- **Commit:** `docs: add screenshot, move initial prompt to docs, remove unused template icon`

### [2026-11-30] Zgodność z briefem: schemat JSON, czas analizy, test 360 px

- **Cel:** domknąć różnice względem briefu wykryte w audycie.
- **Prompt (skrót):** „1 rób; w AI_LOG dopisz, gdzie poległeś; czas warto mierzyć i pokazywać na
  widoku; responsywność przetestuj sam w Storybooku”.
- **Co wygenerowało AI:**
  - `amounts` i `dates` na najwyższym poziomie JSON (schemat, scalanie długich dokumentów,
    prompt proxy, komponent, fixture, README) + test zgodności z przykładem z briefu;
  - pomiar czasu od wgrania do wyniku (zegar wstrzykiwany do store'a), znacznik „Czas analizy”
    – zielony do 30 s (cel z briefu), pomarańczowy powyżej; story `AnalysisPanel` ze wszystkimi stanami;
  - test 360 px: zbudowany Storybook, headless Chrome, pomiar poziomego przelewania 14 stories
    w ramce o szerokości dokładnie 360 px + zrzuty do oceny wizualnej;
  - sekcje „Kluczowe prompty” i „Gdzie AI się pomyliło” w tym pliku.
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** odrzuciłem OCR (COULD) i ostrzeżenie o
  pustych stronach – lepiej mniej, ale dopracowane i do wyjaśnienia.
- **Weryfikacja:** lint, typecheck, 172 testy, build, Storybook; 14/14 stories bez poziomego
  przelewania przy 360 px (JSON przewija się w swojej ramce zgodnie z założeniem).
- **Wnioski:** prompt startowy też trzeba weryfikować względem źródła (briefu) – AI wiernie
  powieliło błąd z promptu. Zmiana schematu wymaga wdrożenia frontendu i Workera razem.
- **Commit:** `fix: align JSON schema with brief (top-level amounts and dates)`,
  `feat: show analysis duration in result view`

### [2026-11-30] Wynik w zakładkach z nawigacją klawiaturą

- **Cel:** krótszy, czytelniejszy widok wyniku i wygodna obsługa klawiaturą.
- **Prompt (skrót):** „widok jest słaby; zrobiłbym zakładki pod nazwą i strzałkami przełączał
  między podsumowaniem, osobami, kwotami itd. – czy to nie o to chodziło?”
- **Co wygenerowało AI:** wyjaśnienie, że wymóg „obsługa klawiaturą” w briefie dotyczy dostępności
  (Tab/Enter/widoczny fokus – był już spełniony), a zakładki to poprawa UX; implementacja na MUI
  `Tabs` (`selectionFollowsFocus`, ARIA tab/tabpanel, przewijany pasek na wąskich ekranach),
  zakładki z licznikami (helper `resultTabs`), JSON jako zakładka (`JsonPreviewCard` →
  `JsonPreview`), powrót do „Podsumowania” przy nowym wyniku (`key` z `objectId`).
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:** pomysł zakładek i nawigacji strzałkami był mój.
- **Weryfikacja:** lint, typecheck, 176 testów, Storybook; w headless Chrome: →/←/Home/End
  przełączają zakładki, panel zawsze powiązany z wybraną zakładką; brak poziomego przewijania
  strony przy 360 px (zakładki przewijają się w pasku); poprawiona pusta przerwa po nieaktywnej
  strzałce przewijania.
- **Wnioski:** gotowy komponent z wbudowaną obsługą klawiatury jest łatwiejszy do obrony niż
  własna obsługa klawiszy.
- **Commit:** `feat: show analysis result in keyboard-navigable tabs`

## Zasady korzystania z AI w projekcie

- Każda zmiana AI przechodzi przez lint, typecheck, testy i build przed commitem.
- Kod AI jest czytany i rozumiany przed commitem – brak „ślepego” akceptowania.
- Żadne sekrety (klucze API, dane z `.env`) nie są przekazywane do AI ani commitowane.
- Commity wykonuje człowiek; agent proponuje tylko ich treść (Conventional Commits).
