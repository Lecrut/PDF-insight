# PDF Insight – API Proxy (Cloudflare Worker)

Lekki backend, który przyjmuje tekst wyciągnięty z PDF, wysyła go do Google Gemini (Gemini API,
structured outputs) i zwraca JSON zwalidowany wspólnym schematem Zod
(`../src/lib/schema/analysisSchema.ts`). Klucz API istnieje wyłącznie jako sekret Workera.

## Endpoint

`POST /analyze`

```json
{ "fileName": "umowa.pdf", "pages": 4, "text": "…", "kind": "full" }
```

- `kind`: `full` (cały dokument), `part` (fragment – wymaga `part: { index, total }`),
  `digest` (połączenie analiz fragmentów).
- Odpowiedź `200`: obiekt `Analysis`. Błędy: `{ "error": { "code", "message" } }`.

| Kod HTTP | `code`                 | Kiedy                                          |
| -------- | ---------------------- | ---------------------------------------------- |
| 400      | `INVALID_REQUEST`      | Niepoprawne body                               |
| 403      | `ORIGIN_NOT_ALLOWED`   | Origin spoza `ALLOWED_ORIGIN`                  |
| 413      | `PAYLOAD_TOO_LARGE`    | Body > 400 KB (tekst > 80 000 znaków → 400)    |
| 422      | `LLM_REFUSED`          | Model odmówił analizy                          |
| 429      | `RATE_LIMITED`         | > 20 żądań / min z jednego IP                  |
| 502      | `LLM_INVALID_OUTPUT`   | Dwie kolejne odpowiedzi niezgodne ze schematem |
| 502/503  | `LLM_UNAVAILABLE`      | Błąd / limit po stronie dostawcy LLM           |
| 500      | `SERVER_MISCONFIGURED` | Brak lub błędny klucz API                      |

## Bezpieczeństwo

- **CORS** tylko dla originów z `ALLOWED_ORIGIN` (bez `*`); żądania bez/z obcym `Origin` → 403.
- **Limit payloadu** (nagłówek `Content-Length` + faktyczny rozmiar) i **rate limiting** per IP.
  Limiter działa w pamięci izolatu Workera (best effort) – na produkcji warto dodać regułę
  Rate Limiting w Cloudflare WAF.
- **Prompt injection**: instrukcje są wyłącznie w prompcie systemowym; treść PDF trafia w tagach
  `<document>` jako dane, a próby zamknięcia tagów w treści są neutralizowane.
- **Brak zmyślania**: prompt nakazuje `null` / `[]` przy braku danych; `fileName` i `pages`
  są nadpisywane wartościami od klienta.
- **Walidacja**: odpowiedź LLM jest walidowana Zod; przy błędzie następuje **1 ponowna próba**,
  potem `502`.

## Uruchomienie lokalne

```bash
# z katalogu głównego repo (workspace bun instaluje też zależności proxy)
bun install
cp api-proxy/.env.example api-proxy/.env   # uzupełnij GEMINI_API_KEY
cd api-proxy && bun run dev                          # http://localhost:8787
```

Frontend: w `.env.local` ustaw `VITE_API_URL=http://localhost:8787`.

## Wdrożenie (Cloudflare, plan darmowy)

```bash
bun install                        # w katalogu głównym repo
cd api-proxy
bunx wrangler login
bunx wrangler secret put GEMINI_API_KEY
# w wrangler.toml ustaw ALLOWED_ORIGIN, np. "https://<user>.github.io"
bun run deploy
```

Adres Workera (`https://pdf-insight-api-proxy.<konto>.workers.dev`) wpisz jako `VITE_API_URL`
w pliku `.env.production` w katalogu głównym repo (plik jest commitowany – to nie sekret).

## Zmienne

| Nazwa            | Typ      | Opis                                                  |
| ---------------- | -------- | ----------------------------------------------------- |
| `GEMINI_API_KEY` | secret   | Klucz Gemini – **tylko** `wrangler secret put`        |
| `ALLOWED_ORIGIN` | var      | Dozwolone originy, po przecinku                       |
| `MODEL`          | var opc. | Nadpisanie modelu (domyślnie `gemini-3.5-flash-lite`) |
