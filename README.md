# Dyletanci — strona restauracji

Strona PL/EN z podstronami: główna, Menu, Karta win, Sommelierzy, Szefowie kuchni, Kontakt, Rezerwacje.

## Uruchomienie

```
npm install
npm run dev        # podgląd roboczy
npm run build      # gotowe pliki HTML w dist/ (14 podstron + 404)
npx vite preview   # podgląd zbudowanej strony
```

## Gdzie co zmienić

- **Treści** (menu, ceny, godziny, kontakt, wyróżnienia, ludzie, system rezerwacji): `src/content/site.ts`. Kształt danych odpowiada przyszłym tabelom panelu.
- **Adresy podstron i teksty interfejsu**: `src/i18n.ts`.
- **Kolory i typografia** (księga znaku 1.0): zmienne na górze `src/styles/global.css`.
- **Font marki**: Founders Grotesk Condensed (Klim, licencja web). Pliki `.woff2` wgrać do `public/fonts/` i odkomentować blok w `src/styles/font.css`. Do tego czasu działa krój zastępczy Archivo.
- **Zdjęcia**: oryginały `.jpg` do `assets/photos/`, potem `npm run images` (tworzy WebP 640/1200/2000 w `public/img/`). Na stronie tylko WebP, wideo tylko WebM.
- **Rysunki**: `src/components/Doodle.tsx`.
- **Rezerwacje**: `settings.reservation` w `site.ts` — `url` (link przycisku na każdej podstronie) i `widgetRid` (moduł OpenTable, ładowany tylko na /rezerwacje).
