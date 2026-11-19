# Planejador de Cenários Comercial · apresentação comercial da 75 LAB

Deck HTML de 16 telas para apresentar a plataforma de planejamento comercial
(JBP indústria × varejo) a novos clientes, com o **flow de entregáveis** completo
(escuta, base única, plataforma, playbook de negociação, ativação no PDV e
governança) e a **tabela de investimento**.

**No ar:** https://projetos.75lab.com.br/planejador-comercial-75lab/

## Estrutura

Fio no topo: Objetivo → Por quê → A ideia → Como funciona → Execução.

| # | Tela | Papel |
|---|---|---|
| 01 | Capa | A promessa e a maquete do resumo executivo |
| 02 | Quem é a 75 LAB | Autoridade: os dois lados do balcão e as provas |
| 03 | Onde já estamos | Carteira de clientes e o que já roda na plataforma |
| 04 | Objetivo | Assinar sabendo quanto sobra, e quem senta na mesma tela |
| 05 | O que ouvimos | Seis dores reais de quem negocia JBP |
| 06 | O custo de descobrir tarde | Margem negociada contra margem apurada |
| 07 | A ideia | A sua conta, viva, e o que a 75 LAB não faz |
| 08 | O flow de entregáveis | As seis entregas, cada uma com o seu material |
| 09 | Escuta e base única | Harmonização e dicionário de produto |
| 10 | O plano por SKU e por estado | Maquete do sell-in em árvore |
| 11 | Preço e os dois lados | Bloco de construção, recomposição e rentabilidade |
| 12 | Alertas e governança | Alertas nominais, registro de alterações e papéis |
| 13 | Playbook e ativação | One-pager por cliente e alavancas de sell-out |
| 14 | Como começa | Piloto com dois clientes em quatro semanas |
| 15 | Investimento | Plataforma, implantação e entregáveis sob demanda |
| 16 | Próximo passo | Demonstração com a base do cliente e institucional |

## Como mexer

```bash
python3 fonte/build.py        # monta index.html, assets/deck.css e deck.js a partir de src/
```

As telas são `src/sNN-*.html`, os estilos `src/base.css` (identidade),
`src/mock.css` (maquete da plataforma), `src/telas.css` (layout tela a tela) e
`src/celular.css`. A navegação é `src/deck.js`. O build avisa se entrar travessão.

Conferir sobreposição de texto ao vivo (precisa do deck servido numa porta):

```bash
fonte/sincronizar.sh <pasta>                       # copia o deck montado (o preview não enxerga o HD)
node fonte/sobreposicao.mjs http://localhost:4790/ <pasta de fotos>
```

## Observações de conteúdo

- Todas as telas da plataforma são **maquetes desenhadas em HTML**, com dados
  fictícios. Nenhum print de cliente real entra aqui.
- Os valores da tela 15 são **referência comercial** e precisam de confirmação
  antes de virar proposta formal.
- Zero travessão, por regra da casa.
