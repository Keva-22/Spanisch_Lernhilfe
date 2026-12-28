# AUTH-PLAN – Login mit dem Schul-Microsoft-Konto, Fortschritt pro Konto

Stand 27.12.2026 · Phase 1 (Plan) freigegeben · **Phase 2 (Login) gebaut, Test mit echtem Schulkonto offen** · Phase 3 (Sync) danach.
Einrichtung Klick für Klick: [AUTH-SETUP.md](AUTH-SETUP.md). Dieser Auftrag hebt die frühere Regel „kein Backend, kein Login,
keine externe API“ auf (in `CLAUDE.md` angepasst).

- **[unsicher]** = in der offiziellen Doku nicht bestätigt oder hängt von deiner Schule ab. Zahlen in Klammern = Quellen am Ende.
- Platzhalter: `<SCHUL-DOMAIN>` = Teil nach dem @ in der Schul-E-Mail · `<TENANT-ID>` = Kennung der Schule bei Microsoft ·
  `<REF>` = Kürzel des Supabase-Projekts. Alle drei stehen später **nicht** im öffentlichen Repo.

## 1. Ist-Zustand (im Code geprüft)

| Bereich | Stand |
|---|---|
| Technik | Vite 8, React 19, TypeScript, react-router 7 mit `HashRouter`, Vitest – rein statisch, kein Server |
| Hosting | GitHub Pages, Build bei jedem Push auf `main` (`deploy.yml`), Adresse mit Unterpfad: `https://<github-name>.github.io/Spanisch_Lernhilfe/` |
| Repo | öffentlich |
| Inhalte | `src/content/` – landen beim Build komplett in **einer** JavaScript-Datei (1,6 MB) |
| Fortschritt | `localStorage`, Schlüssel `spanisch-lernhilfe:progress:v1`: **ein** Objekt mit Übungen, Tests, Mix-Test, Vokabeln (1 = unsicher, 2 = gewusst), eigenen Wörtern, Schularbeit, Lernplan, Selbsteinschätzung, Entwürfen, Bestwerten (`src/lib/progress.ts`) |
| Ansicht | eigener Schlüssel `spanisch-lernhilfe:ui:v1`: Band, Unidad, Filter, Modus (`src/lib/settings.ts`) |
| Folge | Fortschritt gilt nur für diesen einen Browser. Handy, Laptop und iPad wissen nichts voneinander. |

## 2. Supabase oder Firebase?

| | Supabase (Free) | Firebase (Spark, gratis) |
|---|---|---|
| Microsoft-Login | ja [1] | ja [12] |
| Nur unsere Schule, **auf dem Server** geprüft | **ja, gratis:** Tenant-Adresse der Schule eintragen; der Server vergleicht bei jedem Login, ob das Microsoft-Token von dieser Schule stammt [1][2]. Zusätzliche Regel vor der Kontoanlage möglich [3] | Tenant nur als Einstellung im Frontend [12]; auf dem Server nur mit Cloud Functions (Bezahltarif „Blaze“, Kreditkarte) [13][14] oder über einen eigenen OIDC-Anbieter, gratis aber nur für 2 Personen pro Tag [15] |
| Kreditkarte | vermutlich nicht nötig [unsicher] | für „Blaze“ ja [14] |
| Nutzer:innen gratis | 50.000 pro Monat [5] | 3.000 pro Tag mit „Identity Platform“ [15] |
| Datenbank gratis | 500 MB [5] | 1 GiB, 50.000 Lese- und 20.000 Schreibzugriffe pro Tag [16] |
| Login-Codes per E-Mail (Plan B) | mit eigenem Mailversand 30 pro Stunde, einstellbar [6] | 5 pro Tag [15] |
| Pause bei Inaktivität | **ja:** nach 7 Tagen mit wenig Nutzung; Warnmail etwa 1 Woche vorher; bis 1 Jahr mit einem Klick wiederherstellbar [4] | nichts dazu gefunden [unsicher] |
| Standort EU | Datenbank **und** Login in einer EU-Region, z. B. Frankfurt [7][8] | Datenbank in der EU möglich; Login-Daten laut Google nur in den USA [17] |

Firebase-Angaben stammen aus Suchtreffern der offiziellen Doku; die Seiten selbst waren von hier nicht abrufbar.

### Empfehlung: Supabase, Free Plan, Region Frankfurt (`eu-central-1`)

Ausschlaggebend: Die Tenant-ID wird **auf dem Server** geprüft, und das kostenlos. Bei Firebase ginge das gratis nur für 2 Personen pro Tag.
Außerdem liegen Login- und Lerndaten in der EU, und Plan B läuft im selben Projekt.

Nachteil Pause: Im Schuljahr reichen „ein paar Datenbank-Aufrufe pro Tag“ [4]. In den Ferien kann das Projekt einschlafen –
Daten gehen dabei nicht verloren. Wer schon angemeldet ist, lernt lokal weiter, und die Lernbox sendet später nach. Neu anmelden
geht erst wieder, wenn du im Dashboard auf „Resume project“ geklickt hast.

## 3. Microsoft-Seite

**Wer kann die App-Registrierung anlegen?** Microsoft erlaubt es standardmäßig allen im Tenant [9]. Viele Schulen schalten
das ab [unsicher für deine Schule]. Sicher kann es die Schul-IT.

**Braucht es die Zustimmung der IT? In der Praxis ja.** Standardmäßig dürfen Nutzer:innen einfachen Apps selbst zustimmen;
Microsoft empfiehlt aber, das auf geprüfte Herausgeber zu beschränken [10], und viele Schulen tun das [unsicher]. Geprüft wird
man nur mit einem Microsoft-Partnerkonto [11] – als Privatperson kaum möglich. Außerdem ist es ein Schulsystem: immer vorher fragen.

| Weg | Wie | Bewertung |
|---|---|---|
| **A (empfohlen)** | IT legt die App im Schul-Tenant an, nur für Konten der Schule („Single Tenant“) | Am sichersten: Schon Microsoft lässt nur Konten der Schule durch (und eingeladene Gäste, die sperren wir selbst, Abschnitt 5). Kein eigener Tenant nötig, niemand sieht eine Zustimmungsfrage. |
| B | Du legst die App in einem eigenen Microsoft-Tenant an, die IT stimmt per Link zu | Nur zweite Wahl: Microsoft stellt dann auch fremden Schulen und Firmen Token aus; nur unsere eigenen Regeln halten sie draußen. |

Warum A? Beim normalen Login prüft Supabase die Schule. Man kann aber auch ein fertiges Microsoft-Token direkt an den Server
senden, und dort vergleicht Supabase die Schule **nicht** [2]. Bei Weg A stellt Microsoft für unsere App keine Token an fremde
Schulen aus – die Lücke ist zu. Zusätzlich prüft die Datenbank die Schule bei jedem Zugriff selbst (Abschnitt 5).

**Was die IT einträgt (Weg A):** Name *Spanisch-Lernbox* · Kontotyp „nur dieses Organisationsverzeichnis“ · Umleitungs-URI, Typ
„Web“: `https://<REF>.supabase.co/auth/v1/callback` · Berechtigungen (delegiert) nur `openid`, `profile`, `email` ·
Administratorzustimmung erteilen · geheimer Clientschlüssel (höchstens 24 Monate gültig, Microsoft empfiehlt unter 12 [9]).

### Mail an die IT

Vorher `[Name]`, `[Klasse]` und `[REF]` ersetzen. Das Kürzel `<REF>` bekommst du so: auf supabase.com mit deiner **privaten** E-Mail ein Konto
anlegen → „New project“ → Region *Central EU (Frankfurt)*, evtl. erst über *Need a specific region?* sichtbar („Europe“ reicht nicht:
Dazu gehören auch London und Zürich, und ändern kann man es nicht mehr [7]) → Datenbank-Passwort erzeugen lassen und im
Passwortmanager speichern.
Danach steht es in der Adresszeile: `supabase.com/dashboard/project/<REF>`.

> **Betreff:** Bitte um App-Registrierung für mein Spanisch-Lernprojekt
>
> Sehr geehrte Damen und Herren,
>
> ich heiße [Name] und gehe in die [Klasse]. Für Spanisch habe ich eine Lernwebsite gebaut (Vokabeln, Grammatik, Übungen). Damit
> der Lernfortschritt auf Handy, Laptop und iPad gleich ist, möchte ich eine Anmeldung mit dem Schulkonto einbauen, nur für
> unsere Schule.
>
> Dafür bräuchte ich bitte eine App-Registrierung in Microsoft Entra (entra.microsoft.com):
>
> 1. Entra ID > App registrations > New registration
>    - Name: Spanisch-Lernbox
>    - Kontotyp: Single tenant only (nur Konten unserer Schule)
>    - Umleitungs-URI vom Typ „Web“: https://[REF].supabase.co/auth/v1/callback
> 2. API permissions > Microsoft Graph > Delegated permissions
>    - nur openid, profile und email
>    - danach bitte „Grant admin consent“ (Administratorzustimmung)
> 3. Certificates & secrets > Client secrets > New client secret
>    - möglichst lange Laufzeit (maximal 24 Monate)
>
> Zurück bräuchte ich:
> - Application (client) ID
> - Directory (tenant) ID
> - den „Value“ des Client secret und sein Ablaufdatum, bitte persönlich oder über Teams, nicht per E-Mail
>
> Die App bekommt nur Name und Schul-E-Mail, keinen Zugriff auf Mails, Dateien oder Kalender. Gespeichert werden Name,
> Schul-E-Mail, Lernfortschritt sowie Zeitpunkt und IP-Adresse der Anmeldung, beim Anbieter Supabase in Frankfurt. Jede Person
> sieht nur ihre eigenen Daten, Zugang zur Datenbank habe nur ich. Sie können die App jederzeit in Entra deaktivieren.
>
> Falls das nicht möglich ist, geben Sie mir bitte kurz Bescheid.
>
> Vielen Dank und freundliche Grüße
> [Name]

Die IT wird vermutlich nach der Website fragen. Sie ist öffentlich und enthält Inhalte aus *Nuevas Perspectivas* – überleg dir
vorher, was du dazu sagst.

## 4. Plan B, falls die IT ablehnt: Einmalcode an die Schul-E-Mail

- **Ablauf:** Schul-E-Mail eingeben → 6-stelliger Code kommt per Mail → Code eintippen → angemeldet. Kein Passwort.
- **Prüfung auf dem Server:** Eine Datenbankfunktion lehnt vor der Kontoanlage jede Adresse ab, die nicht auf
  `@<SCHUL-DOMAIN>` endet (offizielles Beispiel, im Free Plan) [3]. Der Code beweist, dass man das Postfach wirklich hat.
- **Schwächer als Microsoft-Login:** Wer noch Zugriff auf ein Schulpostfach hat, kommt hinein. Auch hier die Schule informieren.

| Mail-Limit | Wert |
|---|---|
| Mailversand von Supabase | 2 Mails pro Stunde und nur an Projekt-Mitglieder → unbrauchbar [6] |
| Eigener Mailversand (SMTP) | Pflicht; dann 30 Mails pro Stunde, einstellbar [6] |
| Pro Person | höchstens 1 Code pro Minute; Code gilt 1 Stunde, einstellbar (Vorschlag: 10 Minuten) [6] |
| Gratis-Mailversand über Gmail | 500 Mails pro Tag [24]; ob das auch für den Versand über SMTP gilt: [unsicher] |

Das reicht, weil man angemeldet bleibt: Ein Code pro Gerät, nicht pro Besuch. Codes von einer Gmail-Adresse können im Spamfilter
der Schule landen [unsicher] → vorher testen. Profi-Dienste (z. B. Resend, Brevo) brauchen
meist eine eigene Domain, ca. 10–15 € pro Jahr [unsicher] → nur nach Rückfrage.

## 5. Datenmodell, Zugriffsregeln, Sync

**Tabellen** (nur zwei, nur das Nötigste):

| Tabelle | Inhalt |
|---|---|
| `profiles` | Konto-ID, Anzeigename, E-Mail, angelegt am – entsteht automatisch beim ersten Login |
| `progress` | **eine Zeile pro Übung, Test, Vokabel …**: Konto-ID, Art, Schlüssel, Wert, geändert am (Gerät), gespeichert am (Server), gelöscht ja/nein |

Arten wie bisher: Vokabel, Übung, Test, Mix-Test, eigenes Wort, Schularbeit, Lernplan-Häkchen, Selbsteinschätzung, Entwurf,
Bestwert. Schlüssel bleiben gleich (z. B. `b1-u4|la contaminación`). Wer wirklich alles bearbeitet, hat ca. 4.500 Zeilen, also
rund 1 MB (Schätzung) – 500 MB reichen für mehrere hundert Schüler:innen.

**Zugriffsregeln (in der Datenbank, nicht im Frontend):**
1. Lesen, anlegen, ändern, löschen: nur eigene Zeilen. Ohne Login: gar nichts.
2. Zusätzlich nur, wenn das Konto wirklich zur Schule gehört: **Tenant-ID der Schule und** E-Mail auf `@<SCHUL-DOMAIN>`. Die
   Tenant-ID allein reicht nicht ganz: Auch Gäste, z. B. ins Schul-Teams eingeladene Externe, bekommen sie [25]. Auch die E-Mail
   allein nicht: Bei „Single Tenant“ kann Microsoft unbestätigte Adressen senden [1]. Darum prüft die Datenbank zusätzlich das Feld
   `idp`, in dem Microsoft bei Gästen die wirkliche Herkunft nennt [27].
   (Plan B: bestätigte E-Mail auf `@<SCHUL-DOMAIN>`.)
3. Vor der Kontoanlage prüft eine Datenbankfunktion dasselbe und lehnt fremde Konten ab [3].

Im Frontend steht nur der öffentliche Schlüssel – er darf öffentlich sein und kommt nur so weit, wie die Regeln erlauben [18].
Der geheime Schlüssel (umgeht alle Regeln) kommt nie ins Projekt. Nachweis in Phase 3: ein automatischer Test in einer echten
PostgreSQL-Datenbank (die nutzt auch Supabase). Konto A versucht, Daten von Konto B zu lesen, zu ändern, zu löschen und in dessen
Namen anzulegen – alles muss scheitern.

**Sync-Konzept:**
1. **Zuerst lokal:** Jede Änderung wird sofort im Browser gespeichert – so schnell wie jetzt, auch offline.
2. **Warteschlange:** Jede Änderung wird ein paar Sekunden später gesendet. Ohne Internet bleibt sie liegen und wird nachgeschickt,
   sobald wieder Verbindung da ist oder die Lernbox geöffnet wird.
3. **Nachladen:** Beim Öffnen, beim Zurückwechseln in den Tab und regelmäßig holt jedes Gerät nur die neuen Änderungen.
4. **Konflikte:** Derselbe Eintrag auf zwei Geräten geändert → die spätere Änderung zählt; bei Bestwerten der höhere Wert.
   Verschiedene Einträge stören sich nie.
5. **Kontowechsel:** Jedes Konto hat seine eigene Ablage im Browser. Beim Abmelden wird erst gesendet, dann die lokale Kopie
   gelöscht. Ist etwas noch nicht gesendet, kommt vorher eine Warnung.
6. **Übernahme (einmal pro Gerät):** Beim ersten Login kommt der bisherige Fortschritt dieses Browsers ins Konto. Fehlt etwas im
   Konto, wird es ergänzt. Gibt es beides, zählt bei Übungen, Tests, Vokabeln und Bestwerten das bessere Ergebnis; eigene Wörter,
   Lernplan-Häkchen und Entwürfe bleiben aus beiden erhalten; bei Schularbeit und Selbsteinschätzung gilt der Wert aus dem Konto.
   Danach ist der alte Stand als „übernommen“ markiert und kommt nie in ein anderes Konto. Er bleibt als Sicherung im Browser.
7. **Ansicht** (Band, Unidad, Filter) bleibt pro Gerät – das ist kein Fortschritt.

**Löschen:** „Gesamten Fortschritt löschen“ gilt dann für alle Geräte. „Konto und Daten löschen“ entfernt Konto, Profil und
Fortschritt über eine Server-Funktion (das Frontend darf das aus Sicherheitsgründen nicht selbst) und die Kopien in diesem Browser.

**Datenschutz:** Du bist dann für die Daten deiner Mitschüler:innen verantwortlich und kannst sie im Supabase-Dashboard alle sehen.
Dazu gehören die Datenschutzseite (Phase 3), die das offen sagt, und der Vertrag zur Auftragsverarbeitung, den Supabase anbietet [8]. In Österreich können Jugendliche ab 14 selbst zustimmen
(§ 4 Abs 4 DSG) [19]; Jüngere brauchen die Eltern. Supabase speichert beim Login zusätzlich technische Daten wie Zeitpunkt und
IP-Adresse – auch das kommt in die Datenschutzseite.

## 6. Klartext: Was schützt der Login wirklich?

**Geschützt: der Lernfortschritt.** Die Datenbank prüft jeden Zugriff selbst. Ohne Schulkonto gibt es nichts zu lesen.

**Nicht geschützt: die Lerninhalte.** Die Login-Seite ist ein Tor, kein Tresor:
- GitHub Pages liefert die JavaScript-Datei an jede:n aus, ganz ohne Login. Darin stehen alle Vokabeln, Übungen und Texte, auch
  die Inhalte aus *Nuevas Perspectivas*. Wer die Datei direkt öffnet, sieht alles.
- Das Repo ist öffentlich: `src/content/` und die ganze Versionsgeschichte sind lesbar.
- Supabase-Adresse und öffentlicher Schlüssel stehen ebenfalls im Bundle; App-ID und Tenant-ID sieht man beim Login in der
  Adresszeile. Das ist normal und kein Geheimnis: Geschützt wird allein durch die Prüfungen auf dem Server.

**Wenn auch die Inhalte geschützt sein sollen** (eigener Auftrag, nicht Teil davon):
1. Inhalte in die Datenbank legen und erst nach dem Login laden – größerer Umbau.
2. Repo privat stellen. Für GitHub Pages braucht es dann GitHub Pro; für Schüler:innen ab 13 gibt es das über GitHub Education
   gratis [20], ob Pages damit problemlos läuft: [unsicher]. Die veröffentlichte Seite bleibt trotzdem öffentlich.
3. Die alte Versionsgeschichte enthält die Inhalte weiterhin → neues Repo nötig.

## 7. Umsetzung nach deiner Freigabe

**Login-Technik (Phase 2):**
- Weiterleitung im selben Tab statt Popup: für Safari auf iPhone und iPad der sicherste Weg. Endgültig prüfst du es an deinen Geräten.
- Rückkehr über `?code=…` (PKCE) statt über den `#`-Teil der Adresse: Dort liegen unsere Seiten (`#/grammar`). Die Standard-
  einstellung von Supabase würde sie überschreiben.
- Microsoft braucht nur **eine** Umleitungs-URI (die von Supabase). Erlaubte Rücksprungadressen stehen in Supabase: die Live-Adresse
  mit Unterpfad und `http://localhost:5173/**` für lokal [21].
- Fremde Konten: Bei Weg A weist Microsoft sie schon auf der eigenen Anmeldeseite ab (Meldung von Microsoft). Unsere Login-Seite
  sagt vorher „Nur mit deinem Schulkonto“ und zeigt eigene, verständliche Meldungen, wenn ein Fehler bei uns ankommt.
- Angemeldet bleiben: Die Sitzung läuft nicht ab [22]. Ausnahme Safari: löscht Website-Daten, wenn man die Seite an 7 Safari-Tagen
  nicht besucht [23] → einmal neu anmelden, der Fortschritt ist im Konto. Verloren wäre nur, was offline gemacht und noch nicht
  gesendet wurde. Das Symbol am Home-Bildschirm testen wir in Phase 2 extra, weil es einen eigenen Speicher haben kann.
- Pause abfangen: Ein pausiertes Projekt antwortet mit Fehler 540 [26]. Das SDK würde dann abmelden; ich behandle den Fehler wie
  „kein Internet“, damit man angemeldet bleibt. Dasselbe gilt bei Überlastung (429), die im Schulnetz mit einer gemeinsamen
  IP-Adresse vorkommen kann.

**Änderungen im Projekt:** einzige neue Abhängigkeit `@supabase/supabase-js` · Login-Seite im bestehenden Stil, Abmelden im Tab
„Mehr“ · Datenbankregeln als SQL-Datei `supabase/login.sql` (du führst sie im Dashboard aus) · `.env.example`, `.env` in `.gitignore` · `deploy.yml`
bekommt die zwei öffentlichen Werte aus den GitHub-Einstellungen · Phase 3: Sync, Datenschutzseite, Konto löschen, Tests.

**Regeln aus dem Auftrag:** eigener Branch `feature/school-login`, Commit nach jeder Phase, Stopp nach Phase 1 und 2 · nur nach
Rückfrage: Push, Deploy, Dateien löschen, kostenpflichtige Dienste, spätere Änderungen am Datenbankschema · unverändert bleiben
Lerninhalte, Übungslogik und Design · nichts Zusätzliches (keine Ranglisten, Rollen, Lehreransicht) · fertig, wenn Build und Tests
grün sind, „Konto A kommt nicht an Konto B“ nachgewiesen ist und Checkliste und Dateiliste vorliegen.

**Risiken:**
- Wer die Schule verlässt, bleibt auf schon angemeldeten Geräten drin: Microsoft wird nur beim Login gefragt. Abhilfe: Konto im
  Supabase-Dashboard löschen.
- Der Clientschlüssel läuft nach höchstens 24 Monaten ab; dann geht kein neuer Login, bis die IT einen neuen erstellt.
- Nach der Matura löscht die Schule vermutlich dein Schulkonto [unsicher] – dann kommst auch du nicht mehr hinein. Das Supabase-Konto
  deshalb mit deiner **privaten** E-Mail anlegen.

## 8. Entscheidungen (freigegeben am 27.12.2026)

1. **Anbieter:** Supabase, Free Plan, Region Frankfurt.
2. **Microsoft:** Weg A, Mail an die IT. Lehnt sie ab → Plan B.
3. **Einzeldatei** `Spanisch-Lernbox.html`: gestrichen, weil der Microsoft-Login nicht zu einer lokalen Datei zurückspringen kann.
   Eine schon heruntergeladene Datei funktioniert weiter, ohne Login und Sync.
4. **Schul-Domain und Tenant-ID** trägst du selbst in Supabase ein (AUTH-SETUP.md, Schritt 3) – im Repo stehen sie nie.

## Quellen

Supabase (1–8, 18, 21, 22) und Microsoft (9–11, 25, 27) direkt im Quelltext der offiziellen Doku gelesen (GitHub, 27.12.2026).
Firebase, WebKit, RIS, GitHub Education, Google und 26: über Suchtreffer dieser Seiten, nicht im Volltext.

1. Supabase, Login mit Azure: https://supabase.com/docs/guides/auth/social-sign-in/auth-azure
2. Supabase Auth, Quellcode der Tenant-Prüfung: https://github.com/supabase/auth/blob/master/internal/api/provider/azure.go und
   `internal/api/token_oidc.go`
3. Supabase, Regel vor der Kontoanlage: https://supabase.com/docs/guides/auth/auth-hooks/before-user-created-hook
4. Supabase, Pausieren: https://supabase.com/docs/guides/platform/free-project-pausing
5. Supabase, Gratis-Kontingente: https://supabase.com/docs/guides/platform/billing-on-supabase
6. Supabase, E-Mail-Versand und Limits: https://supabase.com/docs/guides/auth/auth-smtp und
   https://supabase.com/docs/guides/auth/rate-limits
7. Supabase, Regionen: https://supabase.com/docs/guides/platform/regions
8. Supabase, DSGVO: https://supabase.com/docs/guides/security/gdpr-compliance
9. Microsoft, Wer darf Apps registrieren: https://learn.microsoft.com/entra/identity/role-based-access-control/delegate-app-roles ;
   Clientschlüssel: https://learn.microsoft.com/entra/identity-platform/how-to-add-credentials
10. Microsoft, Zustimmung durch Nutzer:innen: https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent
11. Microsoft, Herausgeber-Prüfung: https://learn.microsoft.com/entra/identity-platform/publisher-verification-overview
12. Firebase, Microsoft-Login: https://firebase.google.com/docs/auth/web/microsoft-oauth
13. Firebase, Blocking Functions: https://firebase.google.com/docs/auth/extend-with-blocking-functions
14. Firebase, Cloud Functions brauchen Blaze: https://firebase.google.com/codelabs/firebase-cloud-functions
15. Firebase, Auth-Limits: https://firebase.google.com/docs/auth/limits
16. Firebase, Firestore-Kontingent: https://firebase.google.com/docs/firestore/quotas
17. Firebase, Datenschutz: https://firebase.google.com/support/privacy
18. Supabase, API-Schlüssel: https://supabase.com/docs/guides/getting-started/api-keys
19. RIS, § 4 DSG: https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40212006/NOR40212006.html
20. GitHub Education: https://education.github.com/pack
21. Supabase, Rücksprungadressen: https://supabase.com/docs/guides/auth/concepts/redirect-urls
22. Supabase, Sitzungen: https://supabase.com/docs/guides/auth/sessions
23. WebKit, Speicher in Safari: https://webkit.org/tracking-prevention/
24. Google, Gmail-Limits: https://support.google.com/mail/answer/22839
25. Microsoft, Kontotyp „Single tenant“ gilt auch für Gäste: https://learn.microsoft.com/entra/identity-platform/quickstart-register-app
26. Supabase, Fehler 540 bei Pause: https://supabase.com/docs/guides/troubleshooting/http-status-codes
27. Microsoft, Angaben im Token (`idp`, `email`, `tid`): https://learn.microsoft.com/entra/identity-platform/id-token-claims-reference
