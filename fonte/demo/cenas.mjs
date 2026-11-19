/* Cenas animadas da plataforma: sequências de quadros do MESMO enquadramento,
   para a apresentação mostrar o sistema reagindo (digitou aqui, mudou ali).
   Todos os quadros saem em 1680x1000, para as marcações do deck caírem no lugar. */
import { chromium } from '/Volumes/hd caique becker/Mac Caique/Projetos/ariuno-videos/node_modules/playwright/index.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
const OUT = process.env.OUT || '/private/tmp/claude-501/-Users-caiquebecker/c4647bfa-3a45-4e0f-b0e8-f6799fbf91df/scratchpad/cenas';
mkdirSync(OUT, { recursive: true });
const geo = {};

const nav = await chromium.launch({ channel: 'chrome' });
const pg = await nav.newPage({ viewport: { width: 1680, height: 1000 }, deviceScaleFactor: 2 });
pg.on('pageerror', (e) => console.log('ERRO', e.message));
await pg.goto('http://localhost:5188/?semlogin&master', { waitUntil: 'networkidle' });
await pg.waitForTimeout(4000);

const espera = (ms) => pg.waitForTimeout(ms);
const abrir = async (nome) => {
  const ok = await pg.evaluate((n) => {
    const b = [...document.querySelectorAll('#rail button')].find((x) => x.textContent.trim().replace(/\s+/g, ' ') === n);
    if (!b) return false; b.click(); return true;
  }, nome);
  if (!ok) console.log('NÃO ACHEI SEÇÃO', nome);
  await espera(1800);
  return ok;
};
const produtos = async () => {
  await pg.evaluate(() => {
    document.querySelectorAll('button').forEach((b) => { if (b.textContent.trim() === 'Produtos' && b.offsetParent) b.click(); });
  });
  await espera(1500);
};
const rolar = async (px) => {
  await pg.evaluate((p) => { const c = document.querySelector('.content') || document.scrollingElement; c.scrollTop = p; }, px);
  await espera(700);
};
const tirar = async (arq) => { await pg.screenshot({ path: `${OUT}/${arq}.jpg`, type: 'jpeg', quality: 90 }); console.log('quadro', arq); };

const mapear = async (tag) => {
  const m = await pg.evaluate(() => {
    const ins = [...document.querySelectorAll('.content td.in input, #content td.in input')].map((i, k) => {
      const tr = i.closest('tr'); const td = tr?.querySelector('td.lbl, td:first-child');
      const cd = (i.closest('.card')?.querySelector('.card-h .t')?.textContent || '').trim().slice(0, 44);
      return { k, cd, rot: (td?.textContent || '').trim().slice(0, 30), val: i.value };
    });
    const vis={},res=[];ins.forEach((i)=>{if(!vis[i.cd]){vis[i.cd]=1;res.push(i);}});return { cards: res.slice(0,12), total: ins.length };
  });
  console.log('MAPA', tag, JSON.stringify(m));
  return m;
};

/* edita um campo: rola até ele, devolve a posição (para a marcação do deck) */
const editar = async (filtro, pular) => {
  const pos = await pg.evaluate(({ f, pl }) => {
    const ins = [...document.querySelectorAll('.content td.in input, #content td.in input')];
    const casa = f ? ins.filter((i) => new RegExp(f, 'i').test(
      (i.closest('.card')?.querySelector('.card-h .t')?.textContent || '') + ' ' + (i.closest('tr')?.textContent || ''))) : ins;
    const alvo = casa[pl || 0] || ins[pl || 0];
    if (!alvo) return null;
    alvo.setAttribute('data-alvo', '1');
    alvo.scrollIntoView({ block: 'center' });
    return { rot: (alvo.closest('tr')?.textContent || '').trim().slice(0, 70), antes: alvo.value };
  }, { f: filtro, pl: pular });
  if (!pos) { console.log('SEM CAMPO para', filtro); return null; }
  await espera(900);
  const cx = await pg.evaluate(() => { const a = document.querySelector('[data-alvo="1"]'); const r = a.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; });
  const loc = pg.locator('[data-alvo="1"]');
  await loc.focus(); await espera(600);
  return { pos: { ...pos, ...cx }, loc };
};
const limpaAlvo = () => pg.evaluate(() => document.querySelectorAll('[data-alvo]').forEach((e) => e.removeAttribute('data-alvo')));

/* ---------------- cena A: digitou o preço, o plano recalculou ---------------- */
if (await abrir('Sellout e preços')) {
  await produtos();
  await mapear('sellout');
  const alvo = await editar('pre\u00e7o regular', 2);
  await pg.evaluate(() => document.querySelector('[data-alvo="1"]')?.blur()); await espera(600);
  await tirar('a1');
  await alvo?.loc.focus(); await espera(500);
  if (alvo) {
    geo.a = alvo.pos;
    await tirar('a2');
    const atual = parseFloat(String(alvo.pos.antes).replace(/\./g, '').replace(',', '.')) || 0;
    const novo = (atual > 0 ? atual * 1.18 : 25).toFixed(2).replace('.', ',');
    await alvo.loc.fill(novo); await espera(1600);
    await tirar('a3');
    await pg.evaluate(() => document.querySelector('[data-alvo="1"]')?.blur()); await espera(1400);
    await tirar('a4');
    await alvo.loc.fill(String(alvo.pos.antes)); await espera(800);
    await pg.evaluate(() => document.querySelector('[data-alvo="1"]')?.blur()); await espera(800);
    console.log('CENA A', JSON.stringify(alvo.pos), '->', novo);
  }
  await limpaAlvo();
}

/* ---------------- cena B: a verba fecha o gap de margem ---------------- */
if (await abrir('Recomposição')) {
  await produtos();
  await mapear('recomp');
  const alvo = await editar('verba|recompos', 2);
  await pg.evaluate(() => document.querySelector('[data-alvo="1"]')?.blur()); await espera(600);
  await tirar('b1');
  await alvo?.loc.focus(); await espera(500);
  if (alvo) {
    geo.b = alvo.pos;
    await tirar('b2');
    const atual = parseFloat(String(alvo.pos.antes).replace(/\./g, '').replace(',', '.')) || 0;
    const novo = (atual > 0 ? atual * 2.4 : 1.2).toFixed(2).replace('.', ',');
    await alvo.loc.fill(novo); await espera(1600);
    await tirar('b3');
    await pg.evaluate(() => document.querySelector('[data-alvo="1"]')?.blur()); await espera(1400);
    await tirar('b4');
    await alvo.loc.fill(String(alvo.pos.antes)); await espera(600);
    await pg.evaluate(() => document.querySelector('[data-alvo="1"]')?.blur()); await espera(600);
    console.log('CENA B', JSON.stringify(alvo.pos), '->', novo);
  }
  await limpaAlvo();
}

/* ---------------- cena C: uma premissa, o plano inteiro ---------------- */
if (await abrir('Resumo Executivo')) { await rolar(0); await espera(1200); await tirar('c1'); }
if (await abrir('Premissas')) {
  await mapear('premissas');
  const alvo = await editar('giro|sellout', 0);
  if (alvo) {
    geo.c = alvo.pos;
    const atual = parseFloat(String(alvo.pos.antes).replace(/\./g, '').replace(',', '.')) || 1;
    await alvo.loc.fill((atual * 1.15).toFixed(2).replace('.', ','));
    await pg.evaluate(() => document.querySelector('[data-alvo="1"]')?.blur());
    await espera(2200);
    console.log('CENA C premissa', JSON.stringify(alvo.pos));
  }
  await limpaAlvo();
}
if (await abrir('Resumo Executivo')) { await rolar(0); await espera(1600); await tirar('c2'); }

/* ---------------- cena D: navegar é um clique ---------------- */
for (const [sec, arq] of [['Resumo Executivo', 'd1'], ['Sellout e preços', 'd2'], ['Rentabilidade do Varejo', 'd3'], ['Dashboards', 'd4']]) {
  if (await abrir(sec)) { await rolar(0); await espera(1200); await tirar(arq); }
}

writeFileSync(`${OUT}/geometria.json`, JSON.stringify(geo, null, 1));
await nav.close();
console.log('fim');
