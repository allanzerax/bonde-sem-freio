#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null; then echo "Falta instalar o Node.js. Baixe a versão LTS em https://nodejs.org e abra este arquivo de novo."; read -r; exit; fi
(sleep 2; open http://localhost:3000) &
node server.js
