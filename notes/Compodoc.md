# Cos'è Compodoc

Compodoc (Component Documentation) è uno strumento che genera automaticamente la documentazione del progetto Angular analizzando il codice TypeScript.

In pratica legge:

- Component
- Services
- Facade
- Guards
- Resolvers
- Interfaces
- Models
- Modules
- Routing

e produce un sito web navigabile simile alla documentazione ufficiale Angular.


# INSTALLAZIONE

1. Usare uno di questi comandi

Installa da Angular CLI:  ng add @compodoc/compodoc
o installa da npm:  npm install -g @compodoc/compodoc

NOTA: Il comando per verificare la versione è npx compodoc --version 


2. Aggiungere uno script

Nel package.json:

{
  "scripts": {
    "compodoc": "compodoc -p tsconfig.json -s"
  }
}

Dove: 

-p => progetto TypeScript
-s => avvia web server


# GENERAZIONE FILE

- Genera documentazione

npm run compodoc


- Coverage documentazione (consigliata)

npx compodoc -p tsconfig.json --coverageTest


- Generazione diagrammi 

npx compodoc -p tsconfig.json --graph



# ALTRI COMMANDI UTILI

* Riaprire tramite server locale
Poiché i file esistono già nella cartella ./documentation/, non serve ricompilarli. Lancia uno di questi comandi dal terminale nella cartella principale del tuo progetto:

 - Con Compodoc / compodocx (avvia solo il server, senza rigenerare):
   npx compodoc -s -d ./documentation

 - Con un server generico (se non vuoi usare Compodoc):
   npx http-server ./documentation -p 8080
