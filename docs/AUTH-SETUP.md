# AUTH-SETUP – Login einrichten, Klick für Klick

Für dich als Betreiber. Warum alles so ist: [AUTH-PLAN.md](AUTH-PLAN.md). Stand der Menüs: 28.12.2026.

| Schritt | Wann |
|---|---|
| 1–5: Supabase vorbereiten, Mail an die IT | sofort |
| 6: Microsoft eintragen | sobald die IT geantwortet hat |
| 7: Test am Laptop | danach |
| 8–9: online stellen, Test auf iPhone und iPad | erst wenn der Laptop-Test klappt |

**Platzhalter:** `<REF>` = Kürzel deines Supabase-Projekts · `<TENANT-ID>` = Kennung der Schule bei Microsoft ·
`<SCHUL-DOMAIN>` = Teil nach dem @ deiner Schul-E-Mail · `<github-name>` = dein GitHub-Name.

**Geheim – nie ins Repo, nie in `.env`, nie in einen Chat (auch nicht an mich):** Datenbank-Passwort, Supabase *Secret key*
(`sb_secret_…`), geheimer Clientschlüssel von Microsoft.

## 1. Supabase-Projekt anlegen

1. Auf <https://supabase.com> mit deiner **privaten** E-Mail registrieren (das Schulkonto verschwindet irgendwann) und die E-Mail bestätigen.
2. Beim ersten Mal kommt *Create a new organization*: Name egal, *Plan* bleibt *Free* → *Create organization*.
3. *New project*:
   - *Project name*: `spanisch-lernbox`
   - *Database password*: erzeugen lassen und im Passwortmanager speichern
   - *Region*: **Central EU (Frankfurt)**. Steht das nicht in der Liste: darunter auf *Need a specific region?* klicken.
     **Nicht** „Europe“ nehmen – dazu gehören auch London und Zürich, und die Region lässt sich später nicht mehr ändern.
   - *Enable Data API* bleibt angehakt, den Rest so lassen → *Create new project*
4. Nachsehen unter *Project Settings* → *General*:
   - *Project region* muss `eu-central-1` (Frankfurt) sein. Steht dort etwas anderes: neues Projekt anlegen, bevor du weitermachst.
   - *Project ID* ist dein `<REF>` (steht auch in der Adresszeile: `supabase.com/dashboard/project/<REF>`). Es ist nicht geheim.

Dauert die Antwort der IT länger, kann das Projekt pausieren. Supabase schreibt dir vorher eine Mail; *Resume project* weckt es.

## 2. Mail an die Schul-IT

Text in [AUTH-PLAN.md, Abschnitt 3](AUTH-PLAN.md#mail-an-die-it) kopieren, `[Name]`, `[Klasse]` und `[REF]` ersetzen, abschicken.
Du brauchst zurück: **Anwendungs-ID**, **Verzeichnis-ID** (= `<TENANT-ID>`) und den **geheimen Clientschlüssel** samt Ablaufdatum.

## 3. Datenbank einrichten

1. Tenant-ID herausfinden (geht auch ohne IT): im Browser diese Adresse mit deiner Schul-Domain öffnen:
   `https://login.microsoftonline.com/<SCHUL-DOMAIN>/v2.0/.well-known/openid-configuration`
   Bei `"issuer"` steht `https://login.microsoftonline.com/…/v2.0` – das Stück dazwischen ist die `<TENANT-ID>`.
2. Im Supabase-Projekt links *SQL Editor* → neue Abfrage → den ganzen Inhalt von [`supabase/login.sql`](../supabase/login.sql) einfügen.
3. In Schritt 1 des Skripts `<TENANT-ID>` und `<SCHUL-DOMAIN>` ersetzen (die Anführungszeichen bleiben) → *Run*.
4. Unten müssen **5 Zeilen mit ✅** stehen. Die ausgefüllte Fassung nicht ins Repo speichern.

## 4. Schul-Regel einschalten

1. *Authentication* → *Auth Hooks* → *Add hook* → *Before User Created hook*
2. *Enable Before User Created hook* **an** · *Hook type*: Postgres · *Postgres Schema*: `public` ·
   *Postgres function*: `only_school_accounts` → *Create hook*
3. In der Liste steht jetzt *Enabled*.

## 5. Anmeldung einstellen

1. *Authentication* → *Sign In / Providers* → *Email* → *Enable email provider* **aus** → *Save*.
   Auf derselben Seite bleibt *Allow new users to sign up* **an** (der erste Login legt das Konto an) und *Allow anonymous sign-ins* **aus**.
2. *Authentication* → *URL Configuration*:
   - *Site URL*: `https://<github-name>.github.io/Spanisch_Lernhilfe/` → *Save changes*
   - *Redirect URLs* → *Add URL* → `http://localhost:5173/**` → *Save URLs*

## 6. Microsoft eintragen (mit den Daten der IT)

*Authentication* → *Sign In / Providers* → *Azure*:

- *Azure enabled* **an**
- *Application (client) ID*: Anwendungs-ID
- *Secret Value*: geheimer Clientschlüssel – der **Wert**, nicht die „Secret ID“
- *Azure Tenant URL*: `https://login.microsoftonline.com/<TENANT-ID>` – **nicht leer lassen**, damit prüft der Server die Schule
- *Allow users without an email* **aus** → *Save*

Ablaufdatum des Clientschlüssels in den Kalender, vier Wochen vorher erinnern: Danach kann sich niemand mehr neu anmelden,
bis die IT einen neuen erstellt.

## 7. Test am Laptop

Projekt noch nicht am Laptop? Zuerst [Node.js](https://nodejs.org) (LTS) und Git installieren, das Repo klonen, Ordner im Terminal öffnen.
Dann nacheinander:

```bash
git fetch origin
```

```bash
git switch feature/school-login
```

```bash
npm install
```

```bash
cp .env.example .env
```

`.env` im Editor öffnen und eintragen:

- `VITE_SUPABASE_URL=https://<REF>.supabase.co` (ohne `/` am Ende)
- `VITE_SUPABASE_PUBLISHABLE_KEY=` aus *Project Settings* → *API Keys* → *Publishable key* (`sb_publishable_…`)

```bash
npm run dev
```

Checkliste auf <http://localhost:5173>:

- [ ] Nur die Login-Seite ist zu sehen, auch auf <http://localhost:5173/#/grammar>
- [ ] „Mit Schulkonto anmelden“ → Microsoft → zurück in der Lernbox
- [ ] Tab *Mehr* → *Konto* zeigt deinen Namen und deine Schul-E-Mail
- [ ] Neu laden und Browser schließen: immer noch angemeldet
- [ ] „Abmelden“ → Login-Seite, auch nach dem Neuladen
- [ ] Privates Microsoft-Konto (z. B. outlook.com) → wird abgewiesen, meist schon auf der Seite von Microsoft
- [ ] Supabase → *Authentication* → *Users*: genau dein Schulkonto steht dort

## 8. Online stellen

**Erst wenn Schritt 7 klappt – ab dann kommt niemand mehr ohne Schulkonto in die Online-Version.**

1. GitHub-Repo → *Settings* → *Secrets and variables* → *Actions* → Tab *Variables* → *New repository variable*, zweimal:
   `VITE_SUPABASE_URL` und `VITE_SUPABASE_PUBLISHABLE_KEY`, gleiche Werte wie in `.env`. (Beide sind öffentlich, darum *Variables*.)
2. Den Branch in `main` übernehmen – mache ich, sobald du es freigibst. Fehlt eine Variable, bricht der Deploy ab und die alte
   Version bleibt online.

## 9. Test auf iPhone und iPad

Geht nur mit der Online-Version, nicht über das WLAN vom Laptop aus.

- [ ] Safari: anmelden, neu laden, Safari ganz schließen → noch angemeldet
- [ ] Auf der Microsoft-Seite „Zurück“ → der Login-Knopf geht noch
- [ ] Teilen → „Zum Home-Bildschirm“, Symbol öffnen, anmelden, schließen, wieder öffnen → noch angemeldet
      (das Symbol hat einen eigenen Speicher, man meldet sich dort einmal extra an)
- [ ] „Abmelden“ am iPad → Laptop bleibt angemeldet

## Wenn etwas nicht klappt

**Meldung auf unserer Login-Seite:**

| Meldung | Ursache und Lösung |
|---|---|
| „noch nicht fertig eingerichtet“ | `.env` fehlt oder ist unvollständig (danach `npm run dev` neu starten), oder Azure ist aus → Schritt 6 |
| … mit Angabe `401` | Publishable key falsch → Schritt 7 |
| … mit Angabe `PGRST205` | Datenbank-Skript noch nicht ausgeführt → Schritt 3 |
| „gehört nicht zu unserer Schule“, obwohl es ein Schulkonto ist | *Logs* → *Postgres* → nach „Schul-Login abgewiesen“ suchen: Dort stehen Tenant, Herkunft und E-Mail-Domain. Schritt 3 mit den richtigen Werten wiederholen |
| „hat nicht geklappt“ mit `server_error · unexpected_failure` | *Logs* → *Auth* → neuester Fehler. `AADSTS7000215`: Clientschlüssel falsch (oft die ID statt des Werts) · `AADSTS7000222`: abgelaufen · `does not match expected issuer`: Tenant URL falsch → Schritt 6 |
| „antwortet nicht“, obwohl das Internet geht | Projekt vermutlich pausiert (manchmal mit Angabe `540`) → im Dashboard *Resume project* |

**Meldung auf der Seite von Microsoft:**

| Code | Ursache und Lösung |
|---|---|
| `AADSTS50020` bei einem fremden Konto | richtig so – genau das soll passieren |
| `AADSTS50011` | IT: Umleitungs-URI muss genau `https://<REF>.supabase.co/auth/v1/callback` sein, Typ „Web“ |
| `AADSTS700016` | Anwendungs-ID oder Tenant-ID falsch → Schritt 6 |
| `AADSTS50194` | *Azure Tenant URL* ist leer → Schritt 6 |
| `AADSTS65001`, `AADSTS90094`, „Genehmigung erforderlich“ | IT: Administratorzustimmung erteilen |
| `AADSTS50105` | IT: Unternehmensanwendung → *Assignment required?* auf *No* |

**Nach dem Login landest du auf der Online-Version statt auf `localhost`:** `http://localhost:5173/**` fehlt → Schritt 5.

**GitHub zeigt ein rotes ✗ bei „Login-Einstellungen vorhanden?“:** Variablen fehlen → Schritt 8.

## Gut zu wissen

- **Gemeinsame Geräte (z. B. Schul-PC):** „Abmelden“ meldet nur von der Lernbox ab. Bei Microsoft bleibt man im Browser
  angemeldet → dort auch abmelden oder ein privates Fenster nehmen.
- **Pause:** Nach etwa 7 Tagen mit wenig Nutzung pausiert das Gratis-Projekt; vorher kommt eine Mail. *Resume project* weckt es.
- **Jemand soll nicht mehr hinein:** *Authentication* → *Users* → Konto löschen. Gehört die Person noch zur Schule, kann sie
  sich neu anmelden.
- **Fortschritt:** liegt bis Phase 3 wie bisher nur im jeweiligen Browser, noch nicht im Konto.
