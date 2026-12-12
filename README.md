# Unit Converter – Angular

**Tekijä:** Teemu Martikainen<br>
**Kurssi:** AT00BY22 Kehykset<br>
**Päivämäärä:** 11.12.2026

---

## 1. Tavoiteltu arvosana

Tavoittelen arvosanaa: **5**

---

## 2. Asennus ja käynnistys

### 2.1 Vaatimukset

| Ohjelmisto | Versio |
|---|---|
| Node.js | 24.20.0 |
| npm | 11.19.1 |
| Angular CLI | 22.3.2 |

### 2.2 Riippuvuudet

Projekti käyttää seuraavia kirjastoja (asentuvat automaattisesti `npm install` -komennolla):

| Kirjasto | Versio | Käyttötarkoitus |
|---|---|---|
| @angular/core, common, forms, router | ^22.3.0 | Angular-sovelluskehys, lomakkeet, reititys |
| @angular/material, @angular/cdk | ^22.3.2 | UI-komponentit |
| rxjs | ^7.8.0 | Reitittimen tapahtumat |

### 2.3 Asennus

#### 2.3.1 Zip-tiedosto

```bash
# 1. Pura zip-tiedosto ja siirry projektikansioon
cd converter

# 2. Asenna riippuvuudet
npm install
```
#### 2.3.2 Github

```bash
# 1. Kopioi repository
git clone https://github.com/xTemZZz/AT00BY22-Kehykset

# 2. Siirry projektikansioon
cd AT00BY22-Kehykset

# 3. Asenna riippuvuudet
npm install
```

### 2.4 Käynnistys

```bash
npm start
# tai
# Jos angular on globaali
ng serve
# muuten
npx ng serve

```

Avaa selaimessa: **http://localhost:4200**

Sovellus uudelleenohjaantuu automaattisesti kohteeseen `/length` jottei sivu näytä käynnistyessä liian tyhjältä.

---

## 3. Toteutetut ominaisuudet ja käyttöesimerkit

### 3.1 Kategorian valinta

Käyttäjä valitsee haluamansa suurre-kategorian sivupalkista. Kun kategoriapainiketta klikataan jää haluttu valinta aktiiviseksi.

![Kategorian valinta](screenshots/kategoria.png)

### 3.2 Yksikkömuunnos

Käyttäjän tulee antaa arvo **(Value)** ja valita sen jälkeen kentät mistä **(From)** mihin **(To)** yksikköön arvo muunnetaan. Muunnosarvo näkyy välittömästi tuloskentässä yksikkökenttien alapuolella.
Yksikköjä voi vaihtaa ristiin vaihto-painikkeella, joka löytyy yksikkökenttien välistä. 

**Esimerkki:** 1200 m → 0.7456 mi

![Muunnos](screenshots/muunnos.png)


### 3.3 Kategorian ikoni

Tehtävänannossa määritelty päivittyvä ikoni-kuvake löytyy yläreunan toolbar-kentästä. Kun käyttäjä valitsee kategorian päivittyy toolbarin ikoni samaksi kuin valitulla kategorialla. 

![Ikoni](screenshots/ikoni.png)

### 3.4 Sivupalkin avaus ja sulkeminen

Toolbar-kentässä vasemassa reunassa löytyy painike, josta pystyy sulkemaan ja laajentamaan sivupalkin.

---

## 4. Vaatimukset ja niiden toteutus

Taulukko kertoo, missä tiedostossa kukin arvosanavaatimus on toteutettu.

### Arvosana 1

| Vaatimus | Toteutettu | Missä |
|---|---|---|
| Useampi komponentti kuin pelkkä App |✅| `toolbar/`, `sidebar/`, `content/`, `footer/` |
| Vähintään 2 kategoriaa ja 4 muunninta |✅| `src/categories.ts` 5 kategoriaa ja 28 yksikköä |
| Asennus toimii ohjeiden mukaan | ✅ | Kohta 2 |
| Sovellus käynnistyy | ✅  | `npm start` |

### Arvosana 3

| Vaatimus | Toteutettu | Missä |
|---|---|---|
| Vähintään 3 kategoriaa ja 6 muunninta | ✅  | `src/categories.ts` 5 kategoriaa ja 28 yksikköä |
| Valitun kategorian ikoni, päivittyy automaattisesti | ✅  | Kohta 3.3 |
| Muunnokset Angular-servicessä | ✅  | `src/app/converter.ts` |
| Dependency injection | ✅  | `content.ts`: `converter = inject(Converter)`, `app.ts`: `private router = inject(Router)` |
| Angular Material | ✅ | Toolbar, Sidenav, Nav-list, Card, Form-field, Select, Button, Icon |

### Arvosana 5

| Vaatimus | Toteutettu | Missä  |
|---|---|---|
| Reititys ilman sivun uudelleenlatausta | ✅  | `app.routes.ts`, `app.config.ts`, `sidebar.html` |
| Kategoria- ja yksikkövalitsimet täytetään ohjelmallisesti | ✅  | `sidebar.html` ja `content.html` `@for` käy läpi `CATEGORIES`- ja `units`-taulukot |
| Reaktiivinen ohjelmointi | ✅  | Kohta 5 |

---

## 5. Reaktiivinen ohjelmointi

### 5.1 Signaalit sovelluksessa

| Signaali | Tyyppi | Tiedosto | Tehtävä |
|---|---|---|---|
| `category` | `input` | `content.ts` | Valittu kategoria URL:sta (`withComponentInputBinding`) |
| `value` | `signal` | `content.ts` | Käyttäjän syöttämä arvo |
| `currentCategory` | `computed` | `content.ts` | Kategoriaolio, haetaan `category`:n perusteella |
| `unit1`, `unit2` | `linkedSignal` | `content.ts` | Valitut yksiköt, nollautuvat kategorian vaihtuessa |
| `result` | `computed` | `content.ts` | Muunnoksen tulos |
| `url` | `toSignal(Observable)` | `app.ts` | Nykyinen URL reitittimen tapahtumista |
| `currentIcon` | `computed` | `app.ts` | Valitun kategorian ikoni |

### 5.2 Tiedon kulku


```
Klikkaus sivupalkissa (routerLink)
  → URL: /weight
  → Reititin antaa Contentille category = 'weight'
  → currentCategory lasketaan uudelleen
  → unit1 ja unit2 nollautuvat (linkedSignal)
  → result lasketaan uudelleen
  → näkymä päivittyy
```


### 5.3 RxJS

`rxjs`-funktioita on käytetty ainoastaan tiedostossa `app.ts`. Näitä tarvittiin, jotta ikoni saatiin automaattisesti päivittymään kategoria vaihdon yhteydessä (Toolbar on `<router-outlet>` ulkopuolella).

```ts
private router = inject(Router)

private url = toSignal(this.router.events.pipe(
    filter(e => e instanceof NavigationEnd),
    map(e => e.urlAfterRedirects)
))

currentIcon = computed(() => 
    CATEGORIES.find(c => '/' + c.id === this.url())?.icon ?? ''
)
```

Reititin lähettää tapahtumia aina kun navigointi tapahtuu. `.pipe`-funktio kokoaa käsittelyvaiheet peräkkäin. <br>

`filter`-funktio päästää läpi ainoastaan tapahtumat, kun siirtymä on valmis (NavigationEnd). <br>

`map`-funktio ottaa NavigationEnd-oliosta tiedon URL-osoitteesta, joka on olion sisällä uudelleenohjausten jälkeen. 
```
NavigationEnd { id: 3, url: '/weight', urlAfterRedirects: '/weight' }  →  '/weight'
```
`urlAfterRedirects` käyttö on pakollista, sillä `/` uudelleenohjataan käynnistymään `routes` määriteltyyn `/length` URL-osoitteeseen, jotta sivun sisältöön saadan täytettä.<br>

`toSignal` muuttaa tämän virran signaaliksi, jotta `computed` seuraa muuttuvaa signaalia ja pystytään saadusta arvosta automaattisesti laskemaan valitun kategorian ikoni.

---

## 6. Komponentit ja niiden vastuut

| Komponentti / tiedosto | Vastuu |
|---|---|
| `App` (`app.ts`) | Pääkomponentti: koko sivun asettelu, valitun kategorian ikonin laskenta |
| `Toolbar` (`toolbar/`) | Yläpalkki: menu-painike (output `menuClick`), otsikko ja kategorian ikoni (input `categoryIcon`) |
| `Sidebar` (`sidebar/`) | Sivupalkki: kategorialinkit (`routerLink`), sisältöalue (`<router-outlet>`), `toggle()` |
| `Content` (`content/`) | Muunnoslomake: arvon syöttö, yksiköiden valinta, swap, tuloksen näyttö |
| `Footer` (`footer/`) | Alapalkki |
| `Converter` (`converter.ts`) | Service: muunnoslaskenta  |
| `categories.ts` | Tietomalli (`Category`, `Unit`) ja kaikkien kategorioiden ja yksiköiden data |
| `app.routes.ts` | Reitit: `''` → `/length`, `':category'` → `Content` |
| `app.config.ts` | reititin, Materialin oletusasetukset |

### 6.1 Komponenttien välinen kommunikaatio

#### Input

Esimerkkinä `toolbar` kategoria-ikonin päivitys. Kun `app.ts` saa laskettua valitun ikonin arvon, html-tiedoston kautta property bindingin avulla saadaan tieto välitettyä toolbar-komponentille. 

**`toolbar.ts`** // child
```ts
categoryIcon = input<string>();
```
**`app.html`** // parent
```html
<app-toolbar [categoryIcon]="currentIcon()"/>
```


#### Output
Esimerkkinä Toolbarin valikkopainike, joka avaa ja sulkee sivupalkin. `Toolbar` ja `Sidebar` ovat molemmat `App`- komponentin lapsia, joten ne eivät ole tietoisia toisistaan. Tämän takia tieto on kuljetettava `App`-komponentin kautta. 

1. Toolbarin painikkeessa on event binding `(click)`, joka huomaa klikkauksen.
2. Klikkaus kutsuu `menuClick.emit()`, joka lähettää outputin kautta tiedon `App`-komponentille.
3. `app.html`:ssä `(menuClick)` vastaanottaa tiedon ja kutsuu Sidebarin `toggle()`-metodia. `#sidebar` on template-viittaus, jonka avulla App voi kutsua Sidebar-komponentin metodeja.

**`toolbar.ts`** // child
```ts
menuClick = output<void>();
```
`HTML`
```html
<!-- toolbar.html --->
<button (click)="menuClick.emit()">

<!-- app.html --->
<app-toolbar (menuClick)="sidebar.toggle()"/>
<app-sidebar #sidebar />
```
**`sidebar.ts`** // child ( toolbarin 'sisarus')
```ts
toggle() {
    this.sidenav().toggle()
  }
```
---
### 6.2 Muunnoslogiikka

Jokaisella kategorialla on perusyksikkö jonka kerroin on 1. Muiden yksiköiden kerroinarvo on laskettu suhteuttetuna tähän kertoimeen. Lämpötila-asteikkojen nollakohdat ovat eri kohdissa, joten niihin täytyi lisätä myös offset-arvo. Muilla yksiköillä offset arvo on 0. 
```
   Pituus → metri
   Paino → kilogramma
   Lämpötila → kelvin
   Nopeus → metriä sekunnissa
   Valuutta → euro
```
Muunnosta tehdessä annettu arvo kerrotaan ensin kertoimella, jonka jälkeen tuloon lisätään offsetin arvo. Tulos saadaan vähentämällä tästä muunnettavaksi halutun yksikön offset, jonka jälkeen jaetaan arvo kyseisen yksikön kertoimella. 
```text
perusarvo = arvo × from.factor + from.offset
tulos     = (perusarvo − to.offset) / to.factor
```
**Esimerkki 1:** 1200 m → km
```text
perusarvo = 1200 × 1 + 0        = 1200 m
tulos     = (1200 − 0) / 1000   = 1.2 km
```
**Esimerkki 2:** 0 °C → °F
```text
perusarvo = 0 × 1 + 273.15                 = 273.15 K
tulos     = (273.15 − 255.372) / (5/9)     = 17.778 / 0.5556  = 32 °F
```
---

## 7. Angular Material

Käyttöliittymä on toteutettu täysin Angular Material -kirjastolla ja komponenttien perusrakenne pohjautuu Angular Material dokumentaation esimerkkeihin. Komponentteja on muokattu ja yhdistelty sovelluksen tarpeisiin.

### 7.1 Käytetyt komponentit

| Komponentti | Moduuli | Missä | Käyttötarkoitus |
|---|---|---|---|
| Toolbar | `MatToolbar` | `toolbar.html` | Yläpalkki|
| Sidenav | `MatSidenavModule` | `sidebar.html` | Avattava ja suljettava sivupalkki |
| Nav list | `MatListModule` | `sidebar.html` | Kategorialinkit |
| Card | `MatCardModule` | `content.html` | Muunnoslomakkeen kehys |
| Form field + Input | `MatFormFieldModule`, `MatInputModule` | `content.html` | Arvon syöttö |
| Select | `MatSelectModule` | `content.html` | From- ja To-yksiköiden valinta |
| Button | `MatButtonModule` | toolbar, content | Menu-, tyhjennys- ja swap-painikkeet |
| Icon | `MatIconModule` | kaikkialla | Material Symbols -ikonit |

### 7.2 Teema

Teema määritellään tiedostossa `material-theme.scss` `mat.theme()`, valinta tehtiin kun materiaalit tuotiin komennolla `ng add @angular/material`:
- päävärinä `azure`-paletti

Tyyleissä käytetään teeman mukana tulleita järjestelmämuuttujia (esim. `--mat-sys-primary`, `--mat-sys-secondary-container`, `--mat-sys-title-large`)

### 7.3 Globaalit oletusasetukset

`app.config.ts`:ssä kaikille lomakekentille on asetettu yhteiset oletukset:

```ts
{ provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
  useValue: { appearance: 'outline' } }
```
- `appearance: 'outline'`: kentät näytetään reunaviivallisina<br>

---

## 8. Toteuttamatta jääneet ominaisuudet 
1. Viallisella URL:lla navigointi. Esimerkiksi jos antaa osoitteen localhost:4200/test, ainoa indikointi joka tulee ruudulle on, 'Kategoriaa ei löytynyt', mutta kortti on silti näkyvissä. (Arvoja ei pysty syöttämään).
2. Valuuttakurssit ovat XE:n lukemia lokakuun lopulta/marraskuun alusta, joten ne eivät välttämättä ole enää paikkaansa pitäviä. 
3. Tässä projektissa ei ole toteutettu yksikkötestejä.


---
## 9. Tekoälyn käyttö

### 9.1 Miten käytin tekoälyä

Tässä tehtävässä on käytetty tekoälyä (Claude) apuna. Pääasiallisena käyttötarkoituksena tekoälyn käytölle on ollut käsitteiden selittäminen, sekä virheiden etsiminen. Tekoäly on tehnyt suurimman osan komponenttien sisäisistä CSS-muotoiluista.
Category-luokan offset lisäys kertoimiin, sekä osa kertoimista on tekoälyn luomia. Tästä johtuen konversiokaava on tekoälyn muokkaama.
Property bindigeissa, niiden reitityksessä ja käytössä olen pyytänyt Claudea selittämään, kuinka ne toimivat.
RxJS-koodi `app.ts`-komponentissa on tekoälyn luoma.
Lisäksi Claude antoi joitain koodiesimerkkejä mm. signaalienkäyttöön sekä komponenttien väliseen kommunikaatioon, joita sovelsin projektiin. 
README.md luomisessa on käytetty Clauden apua. Otsikointi sekä taulukot on luotu tekoälyä hyödyntäen.


### 9.2 Miksi käytin tekoälyä

Tekoälyltä tieto tulee nopeammin kuin googlettamalla ja sen saa myös selittämään kattavammin ongelmat kuin esimerkiksi StackOverFlow vastaukset. 

### 9.3 Mitä opin ja mitä en oppinut
**Opin**<br>
Tekoälyn avulla opin ymmärtämään vielä syvemmin routing, signaalit, erilaiset bindingit. Kurssin edetessä osa asioista oli jo kerennyt unohtua, joten Claude toimi hyvänä sparraajana. 

**Jäi harjoiteltavaa**<br>
Monimutkaisemmassa signaalien käytössä sekä RxJS- ja CSS-osaamisessa riittää vielä opiskeltavaa. Angularin kokonaisuudessaan tarvitsee vielä lisäkertoja, jotta tekemisestä tulee itselle luontevaa.

---

## 10. Huomioita
Eri muunnoskategoriat olisi varmaankin ollut parempi luoda omina komponentteinaan, jotta olisi tullut paremmin näkyviin lopputyön luonne. Tämän tajuaminen tuli liian myöhäisessä vaiheessa, joten `Content`-komponentti päivittyy reaktiivisesti eikä omista komponenteista. 

## 11. Lähteet

- Angular-dokumentaatio: https://angular.dev
- Angular Material dokumentaatio: https://material.angular.dev
- Angular Materialien listaus: https://gist.github.com/shreyansh3010/4b8bbef8092113edf09ed8e943347c02
- FED Learning Angular 22 Tutorials soittolista: https://www.youtube.com/watch?v=ea_7YEqkNQk&list=PLBz0Y_rVMoZi4vEI7jecAXo5H4vHDa1kV