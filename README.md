# Deck comercial · TRATO, plataforma de JBP (75 LAB)

Apresentação em HTML, no molde dos decks da 75 LAB, para vender a plataforma **TRATO**
(antigo Planejador de Cenários / LAB2WIN) **e** os serviços da agência em cima do tema JBP.

Ao vivo: <https://projetos.75lab.com.br/planejador-comercial-75lab/>
Resumo de uma página: <https://projetos.75lab.com.br/planejador-comercial-75lab/resumo.html>

## Versão 4 (07/12/2026): a reunião do dia 24/11 virou tela

Mudanças pedidas na reunião com a Vanessa e o Daniel (gravação de 24/11/2026):

- a plataforma passa a se chamar **TRATO**: nome, marca e identidade novos em todas as telas;
- **tela 06 · planilha x sistema**: a resposta para "e o Excel que um especialista montou?",
  com o efeito borboleta no meio (preço ⟶ sell-out ⟶ estoque ⟶ sell-in ⟶ produção ⟶ margem);
- **tela 07 · como a base entra**: os três caminhos (você sobe pela máscara, a gente sobe,
  ou integração por API) e a separação explícita entre planejamento e gestão (não troca o ERP);
- **tela 14 · o mês vira rotina**: o ciclo mensal do JBP e a apresentação do mês saindo do
  sistema, marcada com honestidade como **em desenvolvimento**;
- **simulador (16)**: "Execução no PDV" virou **Projeto de display**, o "Playbook por cliente"
  saiu, entrou **Analista presencial**, e a conta abre no cenário da reunião
  (R$ 4.800 de entrada + R$ 2.900 por mês = **R$ 39.600 no ano**, contrato de 12 meses);
- **tela 13**: o terminal de teste (back end) saiu e virou a malha de 1.945 números conferidos;
- **front margin** passa a ser explicado na tela como *a margem da ponta do varejo*;
- aviso de **base de demonstração** nas telas com print e no fechamento;
- nomes das seções alinhados com o sistema: *Preços e promoção*, *Rentabilidade da indústria*.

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

## As 18 telas

| # | Tela | O que ela resolve |
|---|------|-------------------|
| 01 | O JBP não cabe mais numa planilha | nomeia a mudança, com a plataforma aparecendo |
| 02 | JBP é um acordo, não um arquivo | define o objetivo do JBP |
| 03 | As oito perguntas | o que todo JBP precisa ter |
| 04 | Cinco arquivos, nenhuma versão | como isso vive hoje |
| 05 | Uma base, três decisões | a virada |
| 06 | Planilha é controle, sistema é decisão | por que não o Excel |
| 07 | A base entra de três jeitos | quem alimenta, e o que o sistema não é |
| 08 | Cada pergunta tem uma tela | o encaixe requisito ⟶ sistema |
| 09 | Um clique por pergunta | é simples de mexer |
| 10 | Digitou aqui, mudou ali | o recálculo ao vivo |
| 11 | Os dois lados da mesa | o diferencial |
| 12 | Dezesseis telas | o conjunto |
| 13 | A prova é o seu número batendo | o teste de fidelidade |
| 14 | O mês vira rotina | o ritual mensal e a apresentação exportada |
| 15 | A 75 LAB entra junto | os serviços |
| 16 | Simulador de investimento | preço, mexível na frente do cliente |
| 17 | O piloto de 30 dias | como começa, com critério de fracasso |
| 18 | O próximo passo | plano de ação D+2 a D+42 |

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
(repositório `be2win-planejador`, hoje o TRATO), com a base do cliente trocada por um portfólio
fictício e a interface neutralizada. O passo a passo está em `fonte/demo/LEIAME.md`.
Nenhum nome, marca ou rede real aparece.

## Valores

Os números das telas 16 e 17 são **referência para dimensionar a conversa**, não proposta
formal. A proposta depende do número de clientes, de SKUs e das fontes que entram na base.
