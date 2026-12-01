# INSTALLAZIONE DEL FRAMEWORK "Playwright"

- Installa Playwright: npm init playwright@latest

- Consiglio per le domande che si mostrano durante l'installazione: 
Need to install? Yes

Where to put end-to-end tests?
tests

Add GitHub Actions workflow?
No

Install Playwright browsers?
Yes


- Verifica i file creati

project-root
│
├── tests
│   └── example.spec.ts
│
├── playwright.config.ts
│
└── package.json


- Verifica gli script nel package.json

{
  "scripts": {
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:headed": "playwright test --headed"
  }
}


- Configurazione dell'URL dell'app
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: 'http://localhost:4200',
    headless: true,
    trace: on
  },
});


- NOTA: Installa l'estensione VS Code
Playwright Test for VS Code


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

# COMANDI DI PLAYWRIGHT

- npm run test:e2e è il comando (definito nel package.json) per eseguire i test end-to-end con Playwright.

- npm run test:e2e:ui è il comando per eseguire i test end-to-end con l'interfaccia utente di Playwright.

- npx playwright codegen http://localhost:4200 è il comando per generare automaticamente il codice del test interagendo con l'applicazione nel browser.

Quindi nell'ui, io interagisco con l'applicazione e Playwright genera automaticamente il codice del test corrispondente (molto utile per creare test rapidamente).

- npx playwright test --headed è il comando per eseguire i test con Playwright in modalità visibile (non headless) cioè il browser si apre visibilmente e potrò vedere le azioni del test in tempo reale.

- npx playwright test path/to/your/test/file è il comando per eseguire un singolo file di test E2E con Playwright.


- RICORDA: prima di lanciare il test, assicurarsi di lanciare ng serve per avviare l'applicazione Angular, altrimenti il test non troverà l'app in esecuzione.