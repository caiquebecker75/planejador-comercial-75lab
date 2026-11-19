/* Prints da plataforma para a apresentação: abre cada seção, abre a hierarquia até
   produto, rola até a tabela principal e salva. */
import { chromium } from '/Volumes/hd caique becker/Mac Caique/Projetos/ariuno-videos/node_modules/playwright/index.mjs';
import { mkdirSync } from 'node:fs';
const OUT = '/private/tmp/claude-501/-Users-caiquebecker/c4647bfa-3a45-4e0f-b0e8-f6799fbf91df/scratchpad/demo/shots';
mkdirSync(OUT, { recursive: true });
const nav = await chromium.launch({ channel: 'chrome' });
const pg = await nav.newPage({ viewport: { width: 1680, height: 1000 }, deviceScaleFactor: 2 });
pg.on('pageerror', (e) => console.log('ERRO', e.message));
await pg.goto('http://localhost:5188/?semlogin&master', { waitUntil: 'networkidle' });
await pg.waitForTimeout(3500);

const abrir = async (nome) => {
  const ok = await pg.evaluate((n) => {
    const b = [...document.querySelectorAll('#rail button')].find((x) => x.textContent.trim() === n);
    if (!b) return false; b.click(); return true;
  }, nome);
  if (!ok) { console.log('não achei', nome); return false; }
  await pg.waitForTimeout(1600);
  return true;
};
/** abre a hierarquia no nível de produto, quando a tela tiver o seletor */
const nivelProduto = async () => {
  await pg.evaluate(() => {
    document.querySelectorAll('button,span').forEach((b) => {
      if (b.textContent.trim() === 'Produtos' && b.offsetParent && b.tagName === 'BUTTON') b.click();
    });
  });
  await pg.waitForTimeout(1400);
};
/** rola o conteúdo até a tabela/gráfico principal aparecer inteiro */
const rolar = async (px) => {
  await pg.evaluate((p) => {
    const c = document.querySelector('.content') || document.scrollingElement;
    c.scrollTop = p; window.scrollTo(0, p);
  }, px);
  await pg.waitForTimeout(900);
};
const tirar = async (arq) => { await pg.screenshot({ path: `${OUT}/${arq}.jpg`, type: 'jpeg', quality: 92 }); console.log('print', arq); };

if (await abrir('Premissas')) {
  await pg.evaluate(() => {
    const ins = [...document.querySelectorAll('#content input, .content input')];
    const alvo = ins.find((i) => ((i.closest('tr') || {}).textContent || '').toLowerCase().includes('cobertura'));
    if (alvo) { alvo.value = '1,2'; alvo.dispatchEvent(new Event('input', { bubbles: true })); alvo.dispatchEvent(new Event('change', { bubbles: true })); alvo.blur(); }
  });
  await pg.waitForTimeout(2000);
}

const telas = [
  ['Resumo Executivo', '01-resumo', 0, true],
  ['Sell-in', '02-sellin', 760, true],
  ['Sellout e preços', '03-sellout-precos', 560, true],
  ['Recomposição', '04-recomposicao', 520, true],
  ['Rentabilidade do Varejo', '05-varejo', 520, true],
  ['Rentabilidade da indústria', '06-industria', 480, false],
  ['Dashboards', '07-dashboards', 420, false],
  ['Logística e nível de serviço', '08-logistica', 520, false],
  ['Cadastro de Produtos', '10-cadastro', 520, false],
  ['Registro de alterações', '11-registro', 380, false],
  ['Verbas Contratuais', '12-verbas', 520, false],
  ['Trade Marketing', '13-trade', 520, false],
  ['Estoque', '14-estoque', 560, true],
  ['Sell-out', '15-sellout', 700, true],
  ['Drivers de Crescimento', '16-drivers', 520, false],
];
for (const [sec, arq, px, prod] of telas) {
  if (!(await abrir(sec))) continue;
  if (prod) await nivelProduto();
  await rolar(px);
  await tirar(arq);
}
await nav.close(); console.log('pronto');
