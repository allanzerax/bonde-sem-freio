# Central de Jogos

Cada jogo tem a sua pasta. Para mexer em um, basta dizer o nome dele.

| Jogo | Pasta | Endereço | Pessoas | Situação |
|---|---|---|---|---|
| **Bonde Sem Freio** (cartas) | `bonde-sem-freio/` | `/bonde` | 3 a 12 | Fora do menu (não apagar: o menu e o servidor usam arquivos da pasta) |
| **Ladeira Abaixo** (corrida de kart) | `ladeira-abaixo/` | `/ladeira` | 1 a 8 | No ar |
| **Treta na Estrada** (briga em cima dos caminhões) | `treta-na-estrada/` | `/treta` | 1 a 10 | No ar |
| **Futebol Molenga** (futebol com pancada, em dois times) | `futebol-molenga/` | `/futebol` | 1 a 10 | No ar |
| **Gigante!** (um gigante contra a turma, no topo do prédio) | `gigante/` | `/gigante` | 1 a 10 | Em teste |

`menu/` é a tela inicial, onde se escolhe o jogo.

## Combinado

- Pediu para mexer em um jogo, muda **só a pasta dele**.
- A Treta na Estrada usa os personagens, as fontes e a ligação com o celular do Ladeira Abaixo. O Futebol Molenga e o Gigante! usam tudo isso e também o corpo dos bonecos da Treta. Mudou na origem, teste quem depende dela.
- Nada vai ao ar sem a aprovação do dono do projeto. No Render: **Manual Deploy → Deploy latest commit**.

## Alterar e testar

| Jogo | Gerar | Testar |
|---|---|---|
| Bonde Sem Freio | não precisa | abrir e jogar |
| Ladeira Abaixo | `node build.js` | `node test/e2e.js`, `node test/oito.js`, `node test/visual.js` |
| Treta na Estrada | `node build.js` | `node test/regras.mjs`, `node test/e2e.js` |
| Futebol Molenga | `node build.js` | `node test/regras.mjs`, `node test/e2e.js` |
| Gigante! | `node build.js` | `node test/regras.mjs`, `node test/e2e.js` |

Rode os comandos dentro da pasta do jogo. Na primeira vez, `npm install` em `ladeira-abaixo/`. A pasta `dist` vai junto no commit.

## Jogo novo

1. Criar a pasta aqui dentro.
2. Uma linha em `JOGOS`, no `server.js` da raiz.
3. Um cartão em `menu/menu.html`.
4. Uma linha na tabela acima.
