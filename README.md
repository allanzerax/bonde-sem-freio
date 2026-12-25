# Jogos de TV e celular

O link abre um menu na TV. Escolha com as setas e o OK do controle; cada jogo mostra o próprio QR para os celulares.

| Jogo | Endereço | Pessoas |
|---|---|---|
| Bonde Sem Freio (cartas) | `/bonde` | 3 a 12 |
| Ladeira Abaixo (corrida de rolimã) | `/ladeira` | 1 a 8 |

A corrida fica na pasta `ladeira/`. No canto da sala dela aparecem a versão, a resolução e os quadros por segundo da TV (`/ladeira?info=1` mostra também na corrida). Para alterá-la: `cd ladeira && npm install && npm run build`, e suba a pasta `dist` junto. Na corrida o carrinho acelera sozinho: vire com o polegar, segure DERRAPAR nas curvas e solte para ganhar turbo.

# Bonde Sem Freio

Jogo de festa: a TV mostra o bonde, cada pessoa joga pelo celular. De 3 a 12 pessoas.

## Regras

Cada rodada tem 3 papéis, que giram: uma pessoa conduz e duas competem. As outras são plateia.

1. Em segredo, cada competidor põe 2 inocentes no próprio trilho e 1 culpado no trilho rival.
2. Os trilhos aparecem, e cada um cola um "porém" em qualquer personagem.
3. Quem conduz escolhe qual trilho atropelar, sem saber de quem é. Os donos aparecem depois da batida.

Salvar o próprio trilho vale 2 pontos. Acertar o palpite na plateia vale 1.

## Jogar em casa (mesmo Wi-Fi)

1. Instale o Node.js, versão LTS: https://nodejs.org
2. Abra `Jogar-Windows.bat` ou `Jogar-Mac.command` (no Mac, na primeira vez, clique com o botão direito e escolha Abrir).
3. Se o Windows perguntar sobre o firewall, **permita em redes privadas**. Sem isso os celulares não conectam.
4. Ligue o computador na TV por HDMI e deixe a página em tela cheia (F11). Também dá para abrir no navegador da TV o endereço que aparece na janela preta.
5. Todos apontam a câmera para o QR code. A primeira pessoa a entrar é a líder.

Clique uma vez na página da TV para ligar o som.

**O QR não abre?** Confira se o celular está no mesmo Wi-Fi (rede de convidados costuma bloquear) e use o botão "Tentar outro endereço" se ele aparecer.

## Jogar sem TV

Com o jogo aberto no computador, digite no celular o endereço que aparece na janela preta (algo como `http://192.168.0.10:3000`), escreva seu nome e toque em **Criar sala sem TV**. Os outros apontam a câmera para o QR no seu celular. O computador só precisa ficar ligado, pode estar em outro cômodo. Se o jogo estiver hospedado na internet, nem o computador é necessário.

## Colocar na internet

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/allanzerax/bonde-sem-freio)

O botão cria o jogo na sua conta do Render e gera um link `https://….onrender.com`, que funciona em qualquer rede. No plano grátis, o servidor dorme sem uso e a primeira abertura demora; reiniciar o servidor encerra os jogos em andamento. Use uma única instância, porque as salas ficam na memória.

## Mudar as cartas

Edite `cartas.js`: cada linha é uma carta. Há três níveis: Família, Sem filtro e Absurdo (+18), que mistura cartas leves e pesadas meio a meio. Reinicie o servidor depois.

Feito com as fontes Lilita One, Nunito, Mali e Patrick Hand SC (licença OFL) e qrcode-generator, de Kazuhiko Arase (MIT).
