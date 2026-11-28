# Ricettario e Dispensa: come metterla online e installarla

Ci vogliono circa 20 minuti, una volta sola. È tutto gratis: servono solo un account Google (per Firebase) e un account GitHub.

---

## 1. Firebase: il posto dove si salvano e sincronizzano i dati

1. Vai su **console.firebase.google.com** e accedi con il tuo account Google.
2. Tocca **Crea un progetto** e chiamalo come vuoi (es. `ricettario`). Google Analytics non serve: puoi disattivarlo. Poi **Crea progetto**.
3. **Attiva l'accesso**
   - Nel menu a sinistra apri **Build → Authentication** e tocca **Inizia**.
   - Nella scheda **Metodo di accesso** attiva **Email/password** e salva.
   - Se vuoi, attiva anche **Google**.
4. **Crea il database**
   - Apri **Build → Firestore Database** e tocca **Crea database**.
   - Come località scegli una europea (es. `eur3` o `europe-west`), poi scegli **modalità produzione**.
   - Quando è pronto, apri la scheda **Regole**. Cancella tutto, incolla il contenuto del file `firestore.rules` e tocca **Pubblica**. Così ognuno vede solo i propri dati.
5. **Collega l'app**
   - Tocca l'ingranaggio in alto a sinistra, poi **Impostazioni progetto**.
   - In fondo, sotto **Le tue app**, tocca l'icona **`</>`** (Web).
   - Dai un nome (es. `ricettario`). Non spuntare Hosting. Poi **Registra app**.
   - Ti mostra un blocco `const firebaseConfig = { apiKey: "...", ... }`. Copia i valori uno per uno dentro il file **`config.js`**, tra le virgolette.

> I valori di `config.js` non sono password: identificano solo il progetto e possono stare in un sito pubblico. I dati li proteggono le regole del punto 4.

## 2. GitHub Pages: dove l'app è pubblicata

1. Vai su **github.com**, accedi e tocca **New repository**.
2. Nome: `ricettario`, visibilità **Public** (GitHub Pages gratis richiede un repository pubblico). Poi **Create repository**.
3. Tocca **uploading an existing file**. Trascina **tutti i file e la cartella `icons`** (dal computer è più comodo), poi **Commit changes**.
   - Le cartelle `build` e i file di test non servono: se ci sono, non danno fastidio.
4. Apri **Settings → Pages**.
   - In **Source** scegli **Deploy from a branch**, poi branch **main**, cartella **/ (root)**, e **Save**.
5. Dopo circa un minuto l'app è online all'indirizzo `https://TUONOME.github.io/ricettario/`.

## 3. Autorizza l'indirizzo in Firebase

Torna su Firebase e apri **Authentication → Impostazioni → Domini autorizzati**. Tocca **Aggiungi dominio** e scrivi `TUONOME.github.io` (senza `https://` e senza `/ricettario`).

## 4. Installa l'app

Apri l'indirizzo dell'app e crea il tuo account con email e password. Sugli altri dispositivi accedi con lo stesso account.

- **iPhone / iPad:** apri il link con **Safari**. Tocca **Condividi** (il quadrato con la freccia), poi **Aggiungi alla schermata Home** e **Aggiungi**.
- **Android:** apri il link con **Chrome**. Tocca il menu **⋮**, poi **Installa app** (o **Aggiungi a schermata Home**).
- **Computer (Chrome o Edge):** clicca l'icona di installazione nella barra degli indirizzi, oppure apri l'app e vai su **Statistiche → Installa l'app**.

L'app ha la sua icona, si apre a schermo intero e funziona anche senza internet. Le modifiche fatte offline si sincronizzano quando torna la connessione.

## 5. Porta i dati dalla vecchia app (facoltativo)

1. Nella vecchia app su Claude: **Statistiche → Scarica un backup**.
2. Nella nuova app: **Statistiche → Ripristina da un backup** e scegli il file.

Ricette, scorte, spesa e storico passano tutti. Le **foto dei piatti** invece vanno aggiunte di nuovo, perché erano salvate su Claude.

## 6. Assistente AI (facoltativo, gratis)

Senza AI funziona tutto tranne: "Cosa cucino oggi?", la lettura di prodotti e scadenze dalle foto, l'import di ricette, i valori nutrizionali e "Migliora i passaggi".

Per accenderlo:

1. Vai su **aistudio.google.com/apikey** e accedi con Google.
2. Tocca **Create API key** e copiala.
3. Nell'app: **Statistiche → Assistente AI**. Incolla la chiave, poi **Salva e prova**.

La chiave resta solo sul dispositivo dove la inserisci, quindi va messa su ognuno.

Cose da sapere sul piano gratuito di Gemini:
- Ci sono limiti di richieste al giorno.
- Google può usare i testi e le foto inviati per migliorare i suoi servizi, quindi evita foto con dati personali.
- Va bene per un uso personale come il tuo, ma non per un'app pubblicata per altre persone in Europa: per quello Google richiede il piano a pagamento.

## 7. Aggiornare l'app

Se ti mando file nuovi, caricali di nuovo sul repository GitHub (**Add file → Upload files**: sovrascrivono i vecchi). Poi nell'app tocca **Statistiche → Aggiorna l'app**.

Attenzione a non sovrascrivere il tuo `config.js` con quello vuoto.

---

### Se qualcosa non va

- **"Manca la configurazione di Firebase"**: `config.js` è vuoto o non è stato caricato.
- **"Questo indirizzo non è autorizzato"**: manca il passo 3.
- **"Questo metodo di accesso non è attivo"**: attiva Email/password (passo 1.3).
- **I dati non si salvano**: controlla di aver pubblicato le regole (passo 1.4).
- **Su iPhone "Continua con Google" non compare** dentro l'app installata: è normale, Apple lo blocca. Usa email e password.

Limiti gratuiti di Firebase: 1 GB di dati e decine di migliaia di letture al giorno. Per un uso personale non li raggiungerai mai.
