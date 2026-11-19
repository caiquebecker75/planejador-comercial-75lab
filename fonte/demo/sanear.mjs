/* Troca a base real do cliente por um portfólio fictício de laticínios, mantendo
   códigos e números. Determinístico e consistente entre os arquivos, para os
   cruzamentos continuarem fechando.
   Rodar da raiz do be2win-planejador. Desfazer com: git checkout -- src/data  */
import { readFileSync, writeFileSync } from 'node:fs';
const D = 'src/data/';
const ler = (f) => JSON.parse(readFileSync(D + f, 'utf8'));
const gravar = (f, d) => writeFileSync(D + f, JSON.stringify(d));

const CAT = { 'AGUA':'IOGURTES','AGUA SABORIZADA':'IOGURTE GREGO','AGUA TONICA':'BEBIDAS LACTEAS','APERITIVO':'SOBREMESAS','BEBIDA MISTA':'PETIT SUISSE','BITTER':'QUEIJO FRESCO','CACHACA':'REQUEIJAO','CERVEJA':'LEITE FERMENTADO','CHAMPAGNE':'CREAM CHEESE','COGNAC':'MANTEIGA','ESPUMANTE':'QUEIJO PRATO','LICOR':'DOCE DE LEITE','SODA':'ACHOCOLATADO','VERMOUTH':'CHANTILLY','VINHO':'LEITE UHT' };
const A = ['VALE','SERRA','CAMPO','MONTE','RIO','SOL','FLOR','TERRA','PEDRA','LAGO','PORTO','VILA','CASA','MATA','COLINA','JARDIM','AURORA','ESTRELA','PONTE','OURO','MORRO','CANTO','VENTO','PICO'];
const B = ['VERDE','AZUL','ALTO','BELO','NOVO','CLARO','BONITO','GRANDE','DOURADO','SERENO','BRANCO','REAL','FORTE','DO SUL','DO NORTE','BOM','DO VALE','DA SERRA','MAIOR','ANTIGO'];
const MARCAS = A.flatMap((a) => B.map((b) => a + ' ' + b));
const LINHAS = ['TRADICIONAL','PREMIUM','ZERO','RESERVA','CLASSICO','ORIGINAL','SUAVE','EXTRA','SELECAO','FAMILIA','GOLD','NATURAL'];
const PESOS = ['250 ML','330 ML','350 ML','500 ML','600 ML','750 ML','1 L','1,5 L','2 L','200 ML'];
const REDES = ['REDE ATLANTICO','ATACADO HORIZONTE','SUPER CENTRAL','REDE PLANALTO','ATACADO LITORAL','SUPER PRAIA','REDE INTERIOR','ATACADO CAPITAL','SUPER VALE','REDE NORDESTE','ATACADO SUL','SUPER NORTE','REDE OESTE','ATACADO METRO','SUPER BAIRRO','REDE EXPRESSA','ATACADO FORTE','SUPER FAMILIA','REDE POPULAR','ATACADO UNIAO'];
const NOMES = ['ANA','BRUNO','CARLA','DIEGO','ELISA','FABIO','GISELE','HUGO','IARA','JOAO','KARINA','LUCAS','MARINA','NELSON','OLIVIA','PAULO','RITA','SERGIO','TANIA','VITOR'];
const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

/* 1ª passada: junta todo nome de marca que existe em qualquer arquivo */
const sellin = ler('interfood-cbd.json'), gondola = ler('preco-gondola.json'),
      sellout = ler('sellout-cbd.json'), invest = ler('investimento-cbd.json'),
      tabela = ler('tabela-jbp.json'), log = ler('logistica-clientes.json');
const marcasOrig = new Set();
sellin.produtos.forEach((p) => marcasOrig.add(p.g));
gondola.produtos.forEach((p) => marcasOrig.add(p.g));
sellout.linhas.forEach((l) => marcasOrig.add(l.g));
invest.linhas.forEach((l) => marcasOrig.add(l.marca));
(tabela.produtos || []).forEach((p) => { if (p.marca) marcasOrig.add(p.marca); if (p.familia) marcasOrig.add(p.familia); });
const M = new Map();
[...marcasOrig].filter(Boolean).sort().forEach((orig, i) => {
  M.set(orig, i < MARCAS.length ? MARCAS[i] : MARCAS[i % MARCAS.length] + ' ' + (Math.floor(i / MARCAS.length) + 1));
});
const marca = (g) => M.get(g) || 'MARCA DEMO';
const cacheL = new Map(), cacheN = new Map(), cacheR = new Map();
const linha = (s, g) => { if (!s) return s; if (!cacheL.has(s)) cacheL.set(s, marca(g) + ' ' + LINHAS[hash(s) % LINHAS.length]); return cacheL.get(s); };
const produto = (n, g, s) => { if (!n) return n; if (!cacheN.has(n)) cacheN.set(n, `${marca(g)} ${LINHAS[hash(s || n) % LINHAS.length]} ${PESOS[hash(n) % PESOS.length]}`); return cacheN.get(n); };
const rede = (n) => { if (!n) return n; if (!cacheR.has(n)) cacheR.set(n, REDES[hash(n) % REDES.length] + ' ' + (hash(n) % 90 + 10)); return cacheR.get(n); };
const pessoa = (n) => NOMES[hash(n || 'x') % NOMES.length];

sellin.cliente = 'REDE ATLANTICO SUPERMERCADOS'; sellin.rede = 'DEMO';
sellin.produtos.forEach((p) => { const g = p.g, s = p.s; p.n = produto(p.n, g, s); p.g = marca(g); p.s = linha(s, g); });
gravar('interfood-cbd.json', sellin);

gondola.cliente = 'DEMO';
gondola.produtos.forEach((p) => { const g = p.g, s = p.s; if (p.pais) p.pais = 'BRASIL'; if (p.exportador) p.exportador = marca(g) + ' ALIMENTOS'; p.n = produto(p.n, g, s); p.g = marca(g); p.s = linha(s, g); });
gravar('preco-gondola.json', gondola);

sellout.cliente = 'DEMO';
sellout.linhas.forEach((l) => { const g = l.g; l.s = linha(l.s, g); l.g = marca(g); });
gravar('sellout-cbd.json', sellout);

invest.cliente = 'DEMO';
invest.linhas.forEach((l) => { l.marca = marca(l.marca); });
gravar('investimento-cbd.json', invest);

tabela.clientes.forEach((c) => { c.nome = rede(c.nome); if (c.responsavel) c.responsavel = pessoa(c.responsavel); });
(tabela.produtos || []).forEach((p) => { const g = p.marca || p.familia; p.n = produto(p.n, g, null); if (p.familia) p.familia = marca(p.familia); if (p.marca) p.marca = marca(p.marca); });
gravar('tabela-jbp.json', tabela);

if (log.fonte) log.fonte = 'JBP supply (base de demonstração)';
log.clientes.forEach((c) => { const orig = c.nome || c.aba; c.nome = rede(orig); c.aba = c.nome; });
gravar('logistica-clientes.json', log);

console.log('base saneada ·', M.size, 'marcas,', cacheN.size, 'produtos,', cacheR.size, 'redes');
