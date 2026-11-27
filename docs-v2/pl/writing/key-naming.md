---
title: "Nazewnictwo kluczy"
description: "Zasady ścieżki klucza: odrzucenie przy tworzeniu, tolerancja przy imporcie, blokada przy eksporcie."
outline: [2, 3]
verified: "2.9.1"
---

# Nazewnictwo kluczy

Ścieżka klucza jest jego identyfikatorem: to ją wywołuje kod gry.

```text
menu.options.audio
│    │       └─ klucz
│    └───────── folder
└────────────── przestrzeń nazw
```

- Klucz umieszczony na najwyższym poziomie nie ma przestrzeni nazw: eksport to sygnalizuje.
- Folder `__blueprints__` jest zarezerwowany dla scen.

## Odrzucane przy tworzeniu {#refused}

<DocShot id="key-naming/refused-path" alt="Ścieżka odrzucona w oknie Nowy klucz" />

Podczas wpisywania ścieżki <Zone for="key-naming/refused-path" n="1" /> powód odrzucenia wyświetla się pod nią <Zone for="key-naming/refused-path" n="2" />.

| Powód odrzucenia | Przykład |
|---|---|
| Dwie kropki z rzędu | `menu..audio` |
| Kropka na początku lub na końcu | `.menu`, `menu.` |
| Spacja na krawędzi lub wokół kropki | `menu. audio` |
| Niewidoczny znak | spacja nierozdzielająca wklejona z arkusza kalkulacyjnego |
| Ponad 512 znaków | |
| Element nadrzędny, który jest już kluczem | `menu.audio.volume`, jeśli `menu.audio` ma tekst |
| Istniejąca ścieżka, bez względu na wielkość liter | `Menu.Audio` i `menu.audio` |
| W przestrzeni nazw: `< > : " / \ \| ? *` | `ui:menu` |
| Nazwa zarezerwowana przez Windows | `con`, `aux`, `nul`, `com1`, `lpt1` |

::: warning Uniknięte straty
- Element nadrzędny, który jest już kluczem: przy eksporcie do zagnieżdżonych obiektów tekst elementu nadrzędnego by zniknął.
- Wielkość liter: `main.json` i `Main.json` to ten sam plik w systemach Windows i macOS.
:::

## Import i eksport {#import-export}

| Moment | Błędna ścieżka |
|---|---|
| Tworzenie | Odrzucona, z podaniem powodu. |
| Import | Przyjęta i zasygnalizowana, aby nie stracić żadnego tekstu. Pomijany jest tylko pusty segment. |
| Eksport | Zablokowana, gdy jeden plik nadpisałby inny. |

## Konwencje {#conventions}

- Nazywaj miejsce, nie tekst: `menu.pause.resume` pozostaje trafne, gdy tekst się zmienia.
- Trzymaj się jednej wielkości liter: niektóre silniki mylą `Start` i `start`.

Zmiana nazwy klucza nie modyfikuje kodu gry. Zobacz [Skaner kodu](/pl/translation/code-scan).

## Powiązane strony {#related}

<PageCards pages="writing/keys-tree translation/localization translation/code-scan resources/good-practices" />
