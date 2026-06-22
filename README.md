# Fightshop · Admin Demo

Prezentačné demo administračného panela pre eshop **Fightshop.sk** – CRM, skladový systém, fakturácia a štatistiky pre špecializovaný obchod s výbavou na bojové športy (MMA, box, BJJ, Muay Thai, Karate, Judo).

Postavené ako vizuálne high-fidelity demo pre potenciálneho klienta. **Všetky dáta sú mockované** v `src/data/`, formuláre simulujú uloženie (toast „Uložené"), netreba žiadnu databázu ani backend.

---

## 🚀 Spustenie

```bash
npm install
npm run dev
```

Aplikácia bude bežať na **http://localhost:5173**.

### Demo prihlasovacie údaje

| Pole    | Hodnota                  |
|---------|--------------------------|
| E-mail  | `admin@fightshop.sk`     |
| Heslo   | `demo123`                |

Údaje sú predvyplnené v prihlasovacom formulári – stačí kliknúť **„Prihlásiť sa"**.

---

## 🛠 Tech stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS** (custom brandové farby – fight red `#ed1313`, ink čierna)
- **React Router** – skutočné URL routy
- **Recharts** – grafy a vizualizácie
- **lucide-react** – ikony

---

## 🎨 Sekcie

| Cesta              | Obsah                                                                    |
|--------------------|---------------------------------------------------------------------------|
| `/login`           | Prihlásenie (split-screen, brandový vizuál)                              |
| `/zabudnute-heslo` | Obnova hesla                                                              |
| `/dashboard`       | KPI karty, vývoj tržieb, top kategórie, najnovšie objednávky             |
| `/objednavky`      | Tabuľka objednávok s filtrami, stavový badge, **manuálne vytvorenie objednávky** |
| `/objednavky/:id`  | Detail objednávky s timeline stavov, položky, faktúra                    |
| `/produkty`        | Katalóg, prepínač list/grid, filtre, **„+ Pridať produkt"** formulár     |
| `/sklad`           | Strom kategórií (presne podľa Fightshop.sk), **3 sklady (Bratislava / Trnava / externý)**, presun medzi skladmi |
| `/sklad/:kategoria`| Sklad filtrovaný podľa kategórie                                          |
| `/sklad/pohyby`    | História skladových pohybov – príjmy/výdaje/korekcie/**presuny medzi skladmi** |
| `/zakaznici`       | CRM, segmenty, detail s históriou objednávok                              |
| `/fakturacia`      | Faktúry + náhľad slovenskej faktúry (QR placeholder), **integrácia mPohoda** + automatické generovanie |
| `/statistiky`      | Tržby, AOV, kategórie, značky, doprava, platby, regióny, konverzný lievik|
| `/marketing`       | Kupóny, akcie, newsletter, kampane                                        |
| `/bannery`         | **Správa bannerov hlavnej stránky** – plánovanie, poradie, štatistiky preklikov |
| `/doprava`         | DPD, Packeta, osobný odber, platobné metódy, prah „dopravy zadarmo"      |
| `/tim`             | Členovia tímu + **matica permisií modul × právo** (Administrátor/Manažér/Skladník/Účtovník/Podpora/Marketing) |
| `/nastavenia`      | Firemné údaje, fakturácia, lokalizácia, integrácie, zálohy                |
| `/profil`          | Osobné údaje, zmena hesla (so silou hesla)                                |

---

## 💡 Funkčné prvky

- **Tmavý / svetlý režim** – prepínač v hornej lište (predvolené tmavá).
- **Kolapsovateľný sidebar** – tlačidlo dole, zbalí menu na ikony.
- **Mobile sidebar** – hamburger menu pre mobil/tablet.
- **Globálne vyhľadávanie** v top lište + toast notifikácia.
- **Notifikácie** – zvonček v lište otvára dropdown.
- **Avatar dropdown** – Môj profil, Zmena hesla, Nastavenia, Odhlásenie.
- **Toasts** – všetky formuláre / akcie zobrazia potvrdenie.
- **Modály** – Pridať produkt, Pridať zákazníka, Pozvať používateľa, Náhľad faktúry, Detail produktu/zákazníka.
- **Recharts grafy** – plošný graf tržieb, donut objednávok, bar chart kategórií/značiek, AOV line chart, konverzný lievik, sparkline v KPI kartách.
- **Skladová matica permisií** – modul × právo (Zobraziť / Vytvárať / Upravovať / Mazať / Exportovať) s prepínateľnými togglemi.
- **Tri sklady** – Bratislava / Trnava / externý sklad. Prepínač skladu na stránke Sklad zobrazí zásoby a hodnotu po jednotlivých skladoch, s rozpadom kusov (BA · TT · EXT) a modálom na **presun medzi skladmi**.
- **Manuálne vytvorenie objednávky** – „Nová objednávka" priamo z CRM: výber zákazníka, položiek a variantov, automatický výpočet dopravy/DPH/sumy a živý súhrn.
- **mPohoda** – stavový pruh vo fakturácii (posledná synchronizácia, počet odoslaných faktúr), tlačidlo „Synchronizovať s mPohoda" a prepínač automatickej synchronizácie v Nastaveniach.
- **Správa bannerov** – pridanie/úprava/mazanie, zmena poradia (šípky), aktivácia/deaktivácia, živý náhľad a CTR štatistiky pre cca 10 bannerov ročne.
- **Náhľad faktúry** – slovenská faktúra s hlavičkou Fightshop (Ivánska cesta 26, Bratislava), DPH 20 %, variabilný symbol, IBAN, QR placeholder.

---

## 📦 Štruktúra projektu

```
src/
├── components/
│   ├── layout/       Sidebar, Topbar, AppLayout, Logo
│   └── ui/           Badge, Modal, Toggle, EmptyState, ProductImage, KpiCard
├── context/          AuthContext, ThemeContext, ToastContext
├── data/             Mockované dáta – produkty, objednávky, zákazníci, faktúry, tím, kategórie, grafy
├── pages/            Všetky stránky/routy
├── lib/              Utility (formatEUR, formatDate, cn, slugify)
└── types/            TypeScript typy (Product, Order, Customer, Invoice, TeamMember, Permissions...)
```

---

## 🥊 Brand

Tmavý fight/combat estetický štýl s červenými akcentmi (značka Octagon je hlavná na Fightshop.sk). Inter typografia, zaoblené rohy, jemné tiene, micro-interakcie.

V demo katalógu nájdete cca **50 produktov** naprieč všetkými kategóriami Fightshop.sk – Octagon (muži/ženy/deti), Public Enemy, bojové športy (Fairtex, Twins Special, Hayabusa, RDX, Yokkao, Adidas, Safejawz, 8 Weapons, Cleto Reyes, Top Ten...).

---

## 🔓 Odhlásenie

Stav prihlásenia je uložený v `localStorage` (kľúč `fs-auth`). Po kliknutí na **Odhlásiť sa** v avatar menu sa stav vymaže a používateľ je presmerovaný na `/login`.

---

## 📝 Skripty

| Skript            | Popis                                  |
|-------------------|----------------------------------------|
| `npm run dev`     | Spustí Vite dev server (HMR)           |
| `npm run build`   | Produkčný build (`dist/`)              |
| `npm run preview` | Náhľad produkčného buildu              |
| `npm run lint`    | ESLint kontrola                         |

---

**© 2026 Fightshop, s.r.o. · Ivánska cesta 26, 821 04 Bratislava · info@fightshop.sk**
