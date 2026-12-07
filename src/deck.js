(function(){
  'use strict';
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  const html=document.documentElement,stage=$('#stage'),telas=$$('.tela'),prog=$('#prog i'),cont=$('#cont'),fala=$('#fala'),sum=$('#sumario'),caixa=$('#caixa');
  const modoPdf=new URLSearchParams(location.search).has('pdf');
  if(modoPdf)html.classList.add('pdf');
  const total=telas.length,dd=n=>String(n).padStart(2,'0');let atual=-1,verFala=false;

  /* celular: abaixo de 900 px as telas viram blocos empilhados */
  const ehCel=()=>!modoPdf&&Math.min(innerWidth,screen.width||innerWidth)<900;
  function escala(){
    html.classList.toggle('cel',ehCel());
    if(html.classList.contains('cel')){stage.style.transform='';return;}
    stage.style.transform='scale('+Math.min(innerWidth/1600,innerHeight/900)+')';
  }
  addEventListener('resize',escala);addEventListener('orientationchange',escala);escala();

  /* cada objeto animado ganha o seu atraso de entrada, na ordem em que aparece */
  telas.forEach(t=>{let k=0;$$('.an,.rev',t).forEach(el=>{if(!el.style.getPropertyValue('--i'))el.style.setProperty('--i',k++);});});

  /* números que contam */
  const fmtN=(v,casas)=>{const t=v.toFixed(casas||0).split('.');t[0]=t[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return t.join(',');};
  function contar(el){
    const alvo=parseFloat(el.dataset.conta),casas=+el.dataset.casas||0;
    if(modoPdf||html.classList.contains('cel')){el.textContent=fmtN(alvo,casas);return;}
    const t0=performance.now();(function p(t){const f=Math.min(1,(t-t0)/1200);el.textContent=fmtN(alvo*(1-Math.pow(1-f,3)),casas);if(f<1)requestAnimationFrame(p);})(t0);
  }

  /* ===== reprodutor de quadros reais da plataforma ===== */
  const gifs=$$('[data-gif]').map(g=>{
    const pilhas=[$$(':scope > .qs > img',g)].concat($$('.lupa',g).map(l=>$$('img',l)));
    const quadros=pilhas[0],n=quadros.length;
    const tela=g.closest('.tela')||document;
    const legs=$$('[data-q]',tela).filter(e=>!e.classList.contains('mira'));
    const miras=$$('.mira',g),pt=$('.ponteiro',g);
    let i=-1,tm=null;
    function passo(k){
      i=k;
      pilhas.forEach(p=>p.forEach((im,j)=>im.classList.toggle('on',j===k)));
      legs.forEach(l=>l.classList.toggle('on',(l.dataset.q||'').split(',').includes(String(k))));
      miras.forEach(m=>{const d=m.dataset.q;m.style.opacity=(!d||d.split(',').includes(String(k)))?1:0;});
      const q=quadros[k];
      if(pt&&q.dataset.pt){const p=q.dataset.pt.split(' ');pt.style.left=p[0];pt.style.top=p[1];}
      if(q.dataset.clique){g.classList.remove('clicando');void g.offsetWidth;g.classList.add('clicando');}
    }
    return {g,
      liga(){if(modoPdf){passo(0);return;}clearTimeout(tm);passo(0);(function ciclo(){tm=setTimeout(function(){passo((i+1)%n);ciclo();},+(quadros[i].dataset.t||2400));})();},
      desliga(){clearTimeout(tm);}};
  });

  /* ===== simulador de investimento ===== */
  $$('[data-sim]').forEach(sim=>{
    const its=$$('.it',sim),brl=v=>'R$ '+fmtN(v,0);
    const elUma=$('[data-uma]',sim),elMes=$('[data-mes]',sim),elAno=$('[data-ano]',sim),elLista=$('[data-lista]',sim);
    function soma(){
      let uma=0,mes=0,n=0;
      its.forEach(b=>{if(!b.classList.contains('on'))return;n++;const v=+b.dataset.valor||0;if(b.dataset.tipo==='mes')mes+=v;else uma+=v;});
      elUma.textContent=brl(uma);elMes.textContent=brl(mes);
      if(elAno)elAno.textContent=brl(uma+mes*12);
      if(elLista)elLista.textContent=n+(n===1?' item escolhido':' itens escolhidos');
      $$('.atalhos button',sim).forEach(a=>a.classList.remove('on'));
    }
    its.forEach(b=>b.addEventListener('click',e=>{
      e.stopPropagation();
      if(b.dataset.grupo){its.forEach(x=>{if(x.dataset.grupo===b.dataset.grupo)x.classList.remove('on');});b.classList.add('on');}
      else b.classList.toggle('on');
      soma();
    }));
    $$('.atalhos button',sim).forEach(a=>a.addEventListener('click',e=>{
      e.stopPropagation();const ids=(a.dataset.itens||'').split(' ');
      its.forEach(x=>x.classList.toggle('on',ids.indexOf(x.dataset.id)>=0));
      soma();a.classList.add('on');
    }));
    soma();
  });

  /* abas com temporizador: abrem sozinhas, uma por vez; o primeiro clique de verdade para tudo */
  const grupos=$$('[data-abas]').map(g=>{
    const bts=$$('.aba',g),pns=$$('.painel',g);
    const st={g,bts,pns,i:0,timer:null,parado:false};
    function mostra(i){st.i=i;g.dataset.on=i;bts.forEach((b,k)=>{b.classList.toggle('on',k===i);b.style.setProperty('--t','0s');b.classList.remove('corre');});pns.forEach((p,k)=>p.classList.toggle('on',k===i));
      pns[i]&&pns[i].querySelectorAll('[data-conta]').forEach(contar);}
    st.mostra=mostra;
    st.agenda=function(){clearTimeout(st.timer);if(st.parado||modoPdf)return;
      const txt=(pns[st.i]&&pns[st.i].textContent||'').trim().split(/\s+/).length;const ms=Math.max(4200,Math.min(12000,txt*240));
      const b=bts[st.i];if(b){b.style.setProperty('--t',ms+'ms');void b.offsetWidth;b.classList.add('corre');}
      st.timer=setTimeout(()=>{mostra((st.i+1)%bts.length);st.agenda();},ms);};
    st.para=function(){st.parado=true;clearTimeout(st.timer);bts.forEach(b=>b.classList.remove('corre'));g.classList.add('parado');};
    bts.forEach((b,k)=>b.addEventListener('click',e=>{e.stopPropagation();st.para();mostra(k);}));
    mostra(0);return st;
  });
  function iniciaTimers(t){grupos.forEach(st=>{if(t.contains(st.g)&&!st.parado){st.mostra(0);st.agenda();}else clearTimeout(st.timer);});}
  telas.forEach(t=>t.addEventListener('pointerdown',()=>grupos.forEach(st=>{if(t.contains(st.g))st.para();})));

  /* PDF: uma página por botão */
  window.__pdfEstados=function(){const t=telas[atual];const st=grupos.find(s=>t.contains(s.g));return st?st.bts.length:0;};
  window.__pdfEstado=function(k){const t=telas[atual];grupos.filter(s=>t.contains(s.g)).forEach(st=>{st.para();st.mostra(Math.min(k,st.bts.length-1));});};

  const wipe=$('#wipe');let trocando=false;
  function ir(n){
    n=Math.max(0,Math.min(total-1,n));if(n===atual||trocando)return;
    if(atual<0||modoPdf||html.classList.contains('cel')||matchMedia('(prefers-reduced-motion:reduce)').matches){troca(n);return;}
    trocando=true;const cap=telas[n].classList.contains('cap');
    wipe.classList.remove('vai','capitulo');void wipe.offsetWidth;wipe.classList.toggle('capitulo',cap);wipe.classList.add('vai');stage.classList.add('cine');
    const cobre=cap?520:380,sai=cap?1150:860;
    setTimeout(()=>{troca(n,sai-cobre-120);},cobre);
    setTimeout(()=>{wipe.classList.remove('vai');stage.classList.remove('cine');trocando=false;},sai);
  }
  /* a tela aparece por baixo da cortina e só começa a animar quando a cortina sai */
  function troca(n,espera){
    const ant=atual>=0?telas[atual]:null;
    if(ant){ant.classList.remove('ativa','visivel');ant.classList.add('saindo');setTimeout(()=>ant.classList.remove('saindo'),700);}
    atual=n;const t=telas[n];
    if(espera>0){t.classList.add('visivel');setTimeout(()=>{if(atual===n)entra(t);},espera);}else entra(t);
    prog.style.width=((n+1)/total*100)+'%';cont.textContent=dd(n+1)+' / '+dd(total);
    $('#ant').disabled=n===0;$('#prox').disabled=n===total-1;
    html.dataset.fundo=t.classList.contains('escuro')||t.classList.contains('capa')?'escuro':(t.classList.contains('lime')?'lime':'claro');
    $$('#sumLista button').forEach(b=>b.classList.toggle('atual',+b.dataset.i===n));
    history.replaceState(null,'','#'+(n+1));mostrarFala();marcaFio(t);
  }
  function marcaFio(t){const p=+(t.dataset.parte||0);$$('#fio li').forEach(li=>{const k=+li.dataset.p;li.classList.toggle('on',k===p);li.classList.toggle('feito',k<p);});$('#fio').classList.toggle('some',!p);}
  /* malha de conferência: um quadrado por número conferido (tela 11) */
  $$('[data-malha]').forEach(m=>{
    const n=+m.dataset.malha||0;let h='';
    for(let i=0;i<n;i++)h+='<i style="animation-delay:'+(i*0.0011).toFixed(3)+'s"></i>';
    m.innerHTML=h;
  });
  function acendeMalha(t){t.querySelectorAll('[data-malha] i').forEach(i=>{i.style.animationName='none';void i.offsetWidth;i.style.animationName='acende';});}

  function entra(t){
    t.classList.remove('visivel');t.classList.add('ativa');
    t.querySelectorAll('[data-conta]').forEach(el=>{if(!el.closest('.painel'))contar(el);});
    acendeMalha(t);
    iniciaTimers(t);
    gifs.forEach(x=>{if(t.contains(x.g))x.liga();else x.desliga();});
  }
  function mostrarFala(){const r=telas[atual].querySelector('aside.roteiro');fala.textContent=r?r.textContent.trim():'';fala.classList.toggle('on',verFala&&!!fala.textContent);}

  $('#ant').addEventListener('click',e=>{e.stopPropagation();ir(atual-1);});
  $('#prox').addEventListener('click',e=>{e.stopPropagation();ir(atual+1);});
  $$('[data-ir]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();ir(+b.dataset.ir);}));
  addEventListener('hashchange',()=>{const n=parseInt(location.hash.slice(1),10);if(!isNaN(n))ir(n-1);});

  /* sumário (tecla M) */
  const lista=$('#sumLista');let cap='';
  telas.forEach((t,i)=>{
    if(t.dataset.capitulo&&t.dataset.capitulo!==cap){cap=t.dataset.capitulo;const h=document.createElement('li');h.className='cap';h.textContent=cap;lista.appendChild(h);}
    const li=document.createElement('li'),b=document.createElement('button');b.innerHTML='<b>'+dd(i+1)+'</b>'+t.dataset.titulo;b.dataset.i=i;
    b.addEventListener('click',e=>{e.stopPropagation();sum.classList.remove('aberto');setTimeout(()=>ir(i),60);});li.appendChild(b);lista.appendChild(li);});
  $$('[data-sumario]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();sum.classList.add('aberto');}));
  $('.fechar',sum).addEventListener('click',e=>{e.stopPropagation();sum.classList.remove('aberto');});
  sum.addEventListener('click',e=>e.stopPropagation());

  /* toda imagem amplia */
  $$('[data-amplia]').forEach(i=>i.addEventListener('click',e=>{e.stopPropagation();$('#cxImg').src=i.dataset.amplia||i.src;$('#cxImg').alt=i.alt||'';caixa.classList.add('aberta');}));
  caixa.addEventListener('click',e=>{e.stopPropagation();caixa.classList.remove('aberta');});

  addEventListener('keydown',e=>{
    if(caixa.classList.contains('aberta')){if(e.key==='Escape')caixa.classList.remove('aberta');return;}
    if(sum.classList.contains('aberto')){if(e.key==='Escape'||e.key==='m'||e.key==='M')sum.classList.remove('aberto');return;}
    if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();ir(atual+1);}
    else if(['ArrowLeft','PageUp','Backspace'].includes(e.key)){e.preventDefault();ir(atual-1);}
    else if(e.key==='Home')ir(0);else if(e.key==='End')ir(total-1);
    else if('nNrR'.includes(e.key)&&e.key.length===1){verFala=!verFala;mostrarFala();}
    else if(e.key==='m'||e.key==='M')sum.classList.add('aberto');
  });
  /* toque: deslizar */
  let x0=null;addEventListener('touchstart',e=>{x0=e.touches[0].clientX;},{passive:true});
  addEventListener('touchend',e=>{if(x0===null||html.classList.contains('cel'))return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>60)ir(dx<0?atual+1:atual-1);x0=null;});

  /* cursor em dois tons */
  if(matchMedia('(pointer:fine)').matches&&!modoPdf){
    document.body.classList.add('tem-mouse');const c=$('#cursor'),a=$('#anel');let x=0,y=0,ax=0,ay=0;
    addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;c.style.transform='translate('+x+'px,'+y+'px)';a.classList.toggle('gr',!!e.target.closest('a,button,[data-amplia],.aba,.it'));},{passive:true});
    (function p(){ax+=(x-ax)*.22;ay+=(y-ay)*.22;a.style.transform='translate('+ax+'px,'+ay+'px)';requestAnimationFrame(p);})();
  }
  /* luz que segue o mouse */
  if(!modoPdf)addEventListener('mousemove',e=>{const r=stage.getBoundingClientRect();stage.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');stage.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');},{passive:true});

  /* celular: tela entra quando aparece na rolagem */
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&html.classList.contains('cel')){en.target.classList.add('vista');en.target.querySelectorAll('[data-conta]').forEach(contar);}}),{threshold:.15});telas.forEach(t=>io.observe(t));}

  const n0=parseInt(location.hash.slice(1),10);ir(isNaN(n0)?0:n0-1);
})();
