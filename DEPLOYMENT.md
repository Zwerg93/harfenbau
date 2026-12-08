# Automatisches Deployment (GitHub Actions → cPanel per FTP)

| Auslöser | Ziel | Ordner auf dem Server |
|---|---|---|
| Push auf `main` | **Live**: https://harfenbau.at | `public_html` |
| Push auf jeden anderen Branch | **Test**: https://dev.harfenbau.at | `public_html/dev/frontend` |
| Actions → Deploy → „Run workflow“ | frei wählbar (dev/live) | – |

Empfohlener Ablauf: Änderungen auf einem eigenen Branch pushen, auf dev.harfenbau.at prüfen, dann in `main` mergen.

Der Workflow liegt in `.github/workflows/deploy.yml`.

## 1. Eigenes FTP-Konto für das Deployment anlegen (einmalig)

Das bestehende Konto `marcel@harfenbau.at` sieht das ganze Home-Verzeichnis (`/home/harfenbauadm`, also auch Mails und Konfiguration). Für GitHub legen wir deshalb ein eigenes Konto an, das **nur** `public_html` sieht.

1. Öffne **cPanel → Dateien → FTP-Konten → „FTP-Konto hinzufügen“**.
2. Fülle die Felder aus:
   - **Anmelden:** `deploy` (daraus wird `deploy@harfenbau.at`)
   - **Passwort:** mit dem Generator ein langes Passwort erzeugen und kurz in deinem Passwort-Manager speichern.
   - **Verzeichnis:** `public_html`. Wichtig: cPanel schlägt automatisch `public_html/deploy` vor. Das musst du auf **`public_html`** ändern.
   - **Kontingent:** Unbegrenzt.
3. Klicke auf **FTP-Konto erstellen**.

Der Workflow rechnet mit genau dieser Einschränkung: Live ist dann `./`, Dev ist `dev/frontend/`.

## 2. Secrets in GitHub eintragen

Öffne **https://github.com/Zwerg93/harfenbau → Settings → Secrets and variables → Actions → „New repository secret“** und lege diese drei Secrets an:

| Name | Wert |
|---|---|
| `FTP_SERVER` | `cp210.sp-server.net` (siehe Hinweis unten) |
| `FTP_USERNAME` | `deploy@harfenbau.at` |
| `FTP_PASSWORD` | das Passwort aus Schritt 1 |

Alternativ im Terminal mit der GitHub CLI. Der Befehl fragt dann nach dem Wert:
```bash
gh secret set FTP_SERVER   -R Zwerg93/harfenbau
gh secret set FTP_USERNAME -R Zwerg93/harfenbau
gh secret set FTP_PASSWORD -R Zwerg93/harfenbau
```

Optional, als Schutz vor versehentlichem Live-Upload: Unter **Settings → Environments → `production`** (erscheint nach dem ersten Lauf) bei „Required reviewers“ dich selbst eintragen. Dann wartet jeder Live-Upload auf deinen Klick „Approve“.

## 3. Erster Test auf dev.harfenbau.at
1. Pushe den Branch `modernize-angular-ui`. Das startet den Upload auf dev automatisch.
2. Verfolge den Lauf in GitHub unter **Actions → Deploy**.
3. Wenn der Lauf grün ist: https://dev.harfenbau.at öffnen. Prüfe dabei unbedingt, ob **Neuladen auf `/seminare`** funktioniert. Das zeigt, dass die `.htaccess` mit hochgeladen wurde.
4. Passt alles: Branch in `main` mergen. Damit geht die Seite automatisch live.

## Wenn etwas schiefgeht
- **Verbindungs- oder TLS-Fehler:** In `deploy.yml` `protocol: ftps` auf `protocol: ftp` ändern.
- **„Login incorrect“:** Benutzername muss komplett sein, also `deploy@harfenbau.at`.
- **Dateien landen in einem falschen Unterordner:** Beim FTP-Konto ist nicht `public_html` als Verzeichnis eingestellt. Prüfe das in cPanel → FTP-Konten, Spalte „Pfad“. Dort muss `/home/harfenbauadm/public_html` stehen.

Beim ersten Lauf werden alle Dateien hochgeladen, danach nur noch geänderte. Alte, von Hand hochgeladene Dateien bleiben liegen und stören nicht. Der Ordner `dev/` wird beim Live-Upload nie angefasst.

## Hinweis zum FTP-Server
`ftp.harfenbau.at` (wird in cPanel angezeigt) hat **keinen DNS-Eintrag**, weil die DNS der Domain bei schreinerdns.at liegen.
Deshalb ist `FTP_SERVER` auf den echten Servernamen des Hosters gesetzt: **`cp210.sp-server.net`**. Auf diesen Namen ist auch das FTPS-Zertifikat ausgestellt.
Zieht der Hoster die Seite einmal auf einen anderen Server um, muss dieses Secret angepasst werden. Den neuen Namen findest du in cPanel rechts unter „Serverinformationen“ → Hostname.
