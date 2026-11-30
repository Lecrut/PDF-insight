# AI_LOG – dziennik pracy z AI

Dziennik decyzji i interakcji z asystentem AI podczas budowy PDF Insight.
Uzupełniaj po każdej fali / istotnej sesji.

## Narzędzia

| Narzędzie   | Model / wersja | Do czego użyte |
| ----------- | -------------- | -------------- |
| Claude Code |                |                |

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

### [2026-11-30] Fale 0–3 – fundamenty, MUI + Storybook, schemat Zod, ekstrakcja PDF

- **Cel:**
- **Prompt (skrót):** `prompt-poczatkowy.md` (plan 9 fal).
- **Co wygenerowało AI:**
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:**
- **Weryfikacja:**
- **Wnioski:**
- **Commit:**

### [2026-11-30] Porządek w strukturze + Fale 4–8 – proxy, UI, integracja, historia, CI/CD

- **Cel:**
- **Prompt (skrót):** „dzielimy ładne foldery – na testy itd., potem wszystkie fale na raz”.
- **Co wygenerowało AI:**
- **Co poprawiłem ręcznie / odrzuciłem i dlaczego:**
- **Weryfikacja:**
- **Wnioski:**
- **Commit:**

## Zasady korzystania z AI w projekcie

- Każda zmiana AI przechodzi przez lint, typecheck, testy i build przed commitem.
- Kod AI jest czytany i rozumiany przed commitem – brak „ślepego” akceptowania.
- Żadne sekrety (klucze API, dane z `.env`) nie są przekazywane do AI ani commitowane.
