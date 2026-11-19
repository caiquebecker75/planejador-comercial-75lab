# Deck comercial · Planejador de Cenários Comercial (75 LAB)

Apresentação em HTML, no molde dos decks da 75 LAB, para vender a plataforma
**e** os serviços da agência em cima do tema JBP.

Ao vivo: <https://projetos.75lab.com.br/planejador-comercial-75lab/>
Resumo de uma página: <https://projetos.75lab.com.br/planejador-comercial-75lab/resumo.html>

## Versão 3 (19/11/2026): visual, não textual

A v2 era um deck de texto. A v3 troca texto por peça visual em toda tela:

- **infográficos desenhados**: as oito perguntas do JBP, o fluxo indústria ⟷ varejo,
  a pilha de arquivos de hoje (Excel, PDF, WhatsApp, e-mail) e a base única com três saídas;
- **bloco de conexões**: cada pergunta do JBP ligada, por um fio animado, à tela do sistema
  que responde a ela;
- **quadros reais da plataforma animados em laço** ("gifs"): a navegação com ponteiro,
  o recálculo quando um preço muda (com lupa sobre os KPIs) e a verba fechando o gap;
- **simulador de investimento**: o cliente inclui e tira itens na tela e a conta muda na hora;
- **movimento de entrada e de saída** em cada objeto, no espírito das páginas da Apple:
  nada aparece de uma vez, nada sai de uma vez;
- **ícones animados** desenhados em SVG, com laço infinito.

Layout: nenhuma coordenada absoluta. Toda tela é uma coluna central que se centraliza
na altura e na largura, com gap entre os blocos. É o que garante que não exista
sobreposição e que os parágrafos respirem.

## As 15 telas

| # | Tela | O que ela resolve |
|---|------|-------------------|
| 01 | O JBP não cabe mais numa planilha | nomeia a mudança, com a plataforma aparecendo |
| 02 | JBP é um acordo, não um arquivo | define o objetivo do JBP |
| 03 | As oito perguntas | o que todo JBP precisa ter |
| 04 | Cinco arquivos, nenhuma versão | como isso vive hoje |
| 05 | Uma base, três decisões | a virada |
| 06 | Cada pergunta tem uma tela | o encaixe requisito ⟶ sistema |
| 07 | Um clique por pergunta | é simples de mexer |
| 08 | Digitou aqui, mudou ali | o recálculo ao vivo |
| 09 | Os dois lados da mesa | o diferencial |
| 10 | Dezesseis telas | o conjunto |
| 11 | A prova é o seu número batendo | o teste de fidelidade |
| 12 | A 75 LAB entra junto | os serviços |
| 13 | Simulador de investimento | preço, mexível na frente do cliente |
| 14 | O piloto de 30 dias | como começa, com critério de fracasso |
| 15 | O próximo passo | plano de ação D+2 a D+42 |

## Montar e conferir

```bash
python3 fonte/build.py                      # monta index.html, assets/deck.css e deck.js
bash fonte/sincronizar.sh <pasta da prévia>  # a prévia local não alcança /Volumes
node fonte/sobreposicao.mjs http://localhost:8777/ fotos   # confere texto sobre texto
```

Atalhos na apresentação: setas navegam, `M` abre o sumário, `N` mostra o roteiro de fala,
`?pdf` congela as animações para exportar.

## De onde vêm as imagens

Os prints e os quadros animados saíram da plataforma de verdade
(repositório `be2win-planejador`), com a base do cliente trocada por um portfólio
fictício e a interface neutralizada. O passo a passo está em `fonte/demo/LEIAME.md`.
Nenhum nome, marca ou rede real aparece.

## Valores

Os números das telas 13 e 14 são **referência para dimensionar a conversa**, não proposta
formal. A proposta depende do número de clientes, de SKUs e das fontes que entram na base.
