# Licznik Posiłków i Kalorii

Prosta aplikacja webowa stworzona w React służąca do monitorowania zjedzonych posiłków oraz sumowania dziennego bilansu kalorycznego.

## Funkcjonalności
- **Dziennik posiłków:** ręczne dodawanie własnych posiłków wraz z kalorycznością, usuwanie pozycji z listy oraz automatyczne podliczanie sumy kalorii z całego dnia.
- **Wyszukiwarka produktów (API):** wyszukiwanie rzeczywistych produktów spożywczych, przeliczanie ich kaloryczności na podstawie podanej wagi (w gramach) oraz dodawanie ich jednym kliknięciem do dziennika.
- **O aplikacji i kalkulator:** podstawowy kalkulator szacowanego dziennego zapotrzebowania kalorycznego na podstawie masy ciała.

## Wykorzystane technologie i API
- **React + Vite** (komponenty funkcyjne, hooki `useState` oraz `useEffect`)
- **React Router** (`createBrowserRouter`, `NavLink`, `Outlet`)
- **Open Food Facts API** (`https://pl.openfoodfacts.org/`) – otwarte, publiczne API wykorzystane do pobierania nazw produktów oraz wartości energetycznych (`kcal / 100g`) za pomocą zapytań `GET` (`fetch`).

