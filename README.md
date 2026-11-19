# Planejador de Cenários Comercial · apresentação comercial da 75 LAB

Deck HTML de 13 telas que vende **a plataforma e os serviços da 75 LAB** para a
área comercial e de trade de uma indústria de bens de consumo.

**No ar:** https://projetos.75lab.com.br/planejador-comercial-75lab/

## O método por trás da estrutura

A versão 2 foi remontada em cima de pesquisa de venda de tecnologia e serviços
(Andy Raskin, April Dunford, Challenger, Gap Selling, Command of the Message,
Great Demo!, Gong Labs, Forrester). As regras que mandam aqui:

- **abre com a virada do mercado, nunca com a agência** (Raskin; Gong mostra
  correlação negativa entre falar de si e avançar o negócio);
- **vencedores e perdedores** antes da solução, para o status quo virar risco;
- **terra prometida** descrita como a rotina do cliente, sem citar o produto;
- **tela real antes da funcionalidade**, começando pelo resultado final
  ("do the last thing first", Great Demo!; "upside-down demo", Gong);
- **prova depois da história** (prova social cedo derruba fechamento);
- **preço no fim, do mais caro para o mais barato** (experimento INSEAD/Zuora:
  Best-Better-Good rendeu +10,8% de receita);
- **piloto pago com critério de sucesso e de fracasso escritos antes do dia 1**,
  com a taxa creditada no contrato;
- **última tela é plano de ação**, com marco, dono e prazo dos dois lados;
- até ~30 palavras por tela, título em frase afirmativa, uma ideia por tela,
  9 minutos de apresentação (Gong: 9,1 min nos negócios ganhos, 11,4 nos perdidos).

A skill `/deck-comercial-75lab` guarda esse método inteiro, com fontes.

## Estrutura

Fio no topo: A virada → O destino → A plataforma → O time → O começo.

| # | Tela | Papel na venda |
|---|---|---|
| 01 | A virada | Nomeia a mudança e ancora num número |
| 02 | Dois jeitos de fechar o ano | Vencedores e perdedores, status quo como risco |
| 03 | O destino | A rotina nova, sem falar de produto |
| 04 | O obstáculo | As cinco bases que não se falam, em imagem |
| 05 | O método | Base, acordo e execução: o mapa mental |
| 06 | A tela do resultado | Print real: alertas antes de assinar |
| 07 | O momento de trabalho | Print real: célula amarela e faixa de gôndola |
| 08 | Os dois lados da mesa | Prints reais: margem do varejo e sobra da indústria |
| 09 | O time junto | Os quatro serviços da 75 LAB em volta da plataforma |
| 10 | A prova | O teste de fidelidade e a carteira de clientes |
| 11 | Investimento | Três faixas, serviços e o piloto de entrada |
| 12 | O piloto de 30 dias | Critério de sucesso, de fracasso e crédito |
| 13 | Próximo passo | Uma ação só e o plano de ação com datas |

## Como mexer

```bash
python3 fonte/build.py        # monta index.html, assets/deck.css e deck.js a partir de src/
```

Telas em `src/sNN-*.html`; estilos em `src/base.css` (identidade), `src/mock.css`
(moldura de print e maquete), `src/telas.css` (layout tela a tela) e
`src/celular.css`. Navegação em `src/deck.js`. O build avisa se entrar travessão.
As telas antigas (versão 1, com maquete desenhada) estão em `src/velho/`.

Conferir sobreposição de texto ao vivo:

```bash
fonte/sincronizar.sh <pasta>
node fonte/sobreposicao.mjs http://localhost:4790/ <pasta de fotos>
```

## Prints da plataforma

Os prints em `assets/shots/` são da plataforma real rodando, com a base do
cliente trocada por um portfólio fictício. O passo a passo está em
`fonte/demo/LEIAME.md`. **Nunca rodar build ou deploy da plataforma com a base
saneada no diretório.**

## Observações

- Os valores da tela 11 são **referência comercial** e precisam de confirmação
  antes de virar proposta formal.
- Zero travessão, por regra da casa.
