# Central de Jogos

Cada jogo tem a sua pasta. Para mexer em um, basta dizer o nome dele.

| Jogo | Pasta | Endereço | Pessoas | Situação |
|---|---|---|---|---|
| **Bonde Sem Freio** (cartas) | `bonde-sem-freio/` | `/bonde` | 3 a 12 | No ar |
| **Ladeira Abaixo** (corrida de kart) | `ladeira-abaixo/` | `/ladeira` | 1 a 8 | No ar |
| **Tênis de Mesa** (celular vira raquete) | `tenis-de-mesa/` | `/mesa` | 1 a 8 | No ar, em teste |

`menu/` é a tela inicial, onde se escolhe o jogo.

## Combinado

- Pediu para mexer em um jogo, muda **só a pasta dele**.
- O Tênis de Mesa usa os personagens e a ligação com o celular do Ladeira Abaixo. Mudou isso no Ladeira, teste os dois.
- Nada vai ao ar sem a aprovação do dono do projeto. No Render: **Manual Deploy → Deploy latest commit**.

## Alterar e testar

| Jogo | Gerar | Testar |
|---|---|---|
| Bonde Sem Freio | não precisa | abrir e jogar |
| Ladeira Abaixo | `node build.js` | `node test/e2e.js`, `node test/oito.js`, `node test/visual.js` |
| Tênis de Mesa | `node build.js` | `node test/regras.mjs`, `node test/mao.mjs`, `node test/e2e.js` |

Rode os comandos dentro da pasta do jogo. Na primeira vez, `npm install` em `ladeira-abaixo/`. A pasta `dist` vai junto no commit.

## Jogo novo

1. Criar a pasta aqui dentro.
2. Uma linha em `JOGOS`, no `server.js` da raiz.
3. Um cartão em `menu/menu.html`.
4. Uma linha na tabela acima.
