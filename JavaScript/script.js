var S={dress:'M120 30 L105 30 L100 80 L80 120 L90 135 L70 270 L230 270 L210 135 L220 120 L200 80 L195 30 L180 30 Q150 70 120 30Z',
blusa:'M95 40 L60 55 L20 100 L55 125 L80 105 L80 260 L220 260 L220 105 L245 125 L280 100 L240 55 L205 40 Q150 75 95 40Z',
macacao:'M110 25 L100 25 L96 85 L70 110 L96 130 L110 150 L85 275 L135 275 L150 170 L165 275 L215 275 L190 150 L204 130 L230 110 L204 85 L200 25 L190 25 Q150 70 110 25Z',
saia:'M100 60 L200 60 L245 265 L55 265Z',
short:'M95 40 L205 40 L228 180 L165 180 L150 100 L135 180 L72 180Z',
body:'M105 40 L95 40 L90 110 Q120 130 90 150 L110 235 Q150 250 190 235 L210 150 Q180 130 210 110 L205 40 L195 40 Q150 85 105 40Z'};
var G=0;function svg(k,c){var gi='g'+(G++);return '<svg viewBox="0 0 300 300"><defs><linearGradient id="'+gi+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs><path d="'+S[k]+'" fill="'+c+'" stroke="rgba(0,0,0,.18)" stroke-width="3" stroke-linejoin="round"/><path d="'+S[k]+'" fill="url(#'+gi+')"/></svg>'}
var $=function(i){return document.getElementById(i)};
var PD=[{"id": "blusa-cropped","n": "Blusa Cropped","t": "Blusas","s": "blusa","p": "R$ 48,00","d": "Babado com amarração no pescoço","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Poliéster","Solto na cintura"],"z": ["Único (75 a 105 cm)"],"k": [["Amarelo","#cdc190","img/blusa-cropped-amarelo.webp"],["Rosa","#dbb4bc","img/blusa-cropped-rosa.webp"]]},{"id": "blusa-assimetrica","n": "Blusa Assimétrica","t": "Blusas","s": "blusa","p": "R$ 50,00","d": "Babado longo duplo com gola alta","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Poliéster","Longo"],"z": ["Único (75 a 105 cm)"],"k": [["Branco","#dbdbda","img/blusa-assimetrica-branco.webp"]]},{"id": "vestido-curto-tule","n": "Vestido Curto Tule","t": "Vestidos","s": "dress","p": "R$ 84,00","d": "Tomara que caia com recortes drapeado","bg": "#2a58b0","b2": "#3f72c8","c": ["Poliéster","Curto midi"],"z": ["Único (36 a 42)"],"k": [["Preto","#1c1c1c","img/vestido-curto-tule-preto.webp"]]},{"id": "vestido-tricot","n": "Vestido Tricot","t": "Vestidos","s": "dress","p": "R$ 84,00","d": "Tomara que caia com amarração no pescoço","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Tricô","Curto leve e midi"],"z": ["P"],"k": [["Branco","#e1e1e1","img/vestido-tricot-branco.webp"]]},{"id": "vestido-curto-assimetrico","n": "Vestido Curto Assimétrico","t": "Vestidos","s": "dress","p": "R$ 100,00","d": "Decote assimétrico com top transparente","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Malha","Regular"],"z": ["P"],"k": [["Rosa","#deb3b4","img/vestido-curto-assimetrico-rosa.webp"]]},{"id": "vestido-longo","n": "Vestido Longo","t": "Vestidos","s": "dress","p": "R$ 120,00","d": "Decote em V profundo","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Poliéster","Longo fluido"],"z": ["M"],"k": [["Rosa","#db7e93","img/vestido-longo-rosa.webp"]]},{"id": "vestido-veludo","n": "Vestido Veludo","t": "Vestidos","s": "dress","p": "R$ 90,00","d": "Corte midi","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Veludo","Midi"],"z": ["M"],"k": [["Roxo","#7c7493","img/vestido-veludo-roxo.webp"]]},{"id": "macaquinho-curto","n": "Macaquinho Curto","t": "Macacões","s": "macacao","p": "R$ 80,00","d": "Babados em camadas balone e costas nuas","bg": "#2a58b0","b2": "#3f72c8","c": ["Duna","Curto fluido"],"z": ["G"],"k": [["Vinho","#4c0f1d","img/macaquinho-curto-vinho.webp"]]},{"id": "macaquinho-vestido","n": "Macaquinho Vestido","t": "Macacões","s": "macacao","p": "R$ 110,00","d": "Acetinado e babado fluido","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Poliéster","Curto fluido"],"z": ["P","M","G"],"k": [["Branco","#cabda1","img/macaquinho-vestido-branco.webp"],["Vermelho","#960d1c","img/macaquinho-vestido-vermelho.webp"]]},{"id": "body-renda","n": "Body Renda","t": "Bodys","s": "body","p": "R$ 80,00","d": "Assimétrico de manga longa","bg": "#2a58b0","b2": "#3f72c8","c": ["Malha","Slim"],"z": ["M"],"k": [["Preto","#141617","img/body-renda-preto.webp"]]},{"id": "body-tule","n": "Body Tule","t": "Bodys","s": "body","p": "R$ 110,00","d": "Gola redonda com faixa de tule","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Malha","Slim"],"z": ["M"],"k": [["Damasco","#dad0bd","img/body-tule-damasco.webp"]]},{"id": "saia-tule","n": "Saia Tule","t": "Saias","s": "saia","p": "R$ 75,00","d": "Drapeado, nó e enrugado","bg": "#2a58b0","b2": "#3f72c8","c": ["Malha","Skinny"],"z": ["M"],"k": [["Preto","#1f1f1f","img/saia-tule-preto.webp"]]},{"id": "saia-babado","n": "Saia Babado","t": "Saias","s": "saia","p": "R$ 45,00","d": "Assimétrico com babado","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Poliéster","Curto fluido"],"z": ["M"],"k": [["Branco","#edeae3","img/saia-babado-branco.webp"]]},{"id": "blusa-cropped-estrela","n": "Blusa Cropped Estrela","t": "Blusas","s": "blusa","p": "R$ 45,00","d": "Decote em V profundo com estrela","bg": "#0f2a5e","b2": "#2c5fb8","c": ["Poliéster","Solto na cintura"],"z": ["M"],"k": [["Branco","#eae6df","img/blusa-cropped-estrela-branco.webp"]]}];
var WHATS='5584998539499'; /* EDITE: 55 + DDD + número do WhatsApp da loja */
var FRETE=[['Felipe Camarão',0],['Zona Leste',5],['Zona Sul',8],['Zona Norte',10],['Outra região (combinar)',null]]; /* EDITE nomes e valores */
var IMG={}; /* opcional: 'id|Cor':'img/foto.webp' troca a foto de uma cor */
var mm=function(s){return parseFloat(s.replace('R$ ','').replace('.','').replace(',','.'))};
var fm=function(v){return 'R$ '+v.toFixed(2).replace('.',',')};
function byId(i){return PD.filter(function(p){return p.id==i})[0]}
function art(p,c){var u=IMG[p.id+'|'+p.k[c][0]]||p.k[c][2];return u?'<img src="'+u+'" alt="'+p.n+'">':svg(p.s,p.k[c][1])}
var toastT;function toast(m){var t=$('ptoast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('on')},2400)}
var TN={nov:'Novidades',fav:'Favoritas',ped:'Meus pedidos'},tab='nov',idx=0,LN=0,tm;
function items(){return PD.filter(function(p){return p.nov!==false})}
function renderTabs(){$('tabs').innerHTML='<button class="tab" aria-pressed="true">Novidades</button>'}
function build(){var l=items(),pl='Novidade';LN=l.length;
 $('track').innerHTML=l.map(function(p,i){return '<div class="cardw"><div class="card" data-id="'+p.id+'" style="cursor:pointer"><span class="pill">'+pl+'</span><div class="art" style="--d:'+(i*.7)+'s">'+art(p,0)+'</div><div class="info"><div><span>'+p.n+'</span><small>'+p.p+'</small></div><button class="res">Ver peça</button></div></div></div>'}).join('');idx=0;go()}
function per(){return parseFloat(getComputedStyle($('track')).getPropertyValue('--per'))}
function go(){var m=Math.max(0,LN-Math.floor(per()));if(idx>m)idx=0;if(idx<0)idx=m;$('track').style.transform='translateX(-'+(idx*100/per())+'%)'}
function rs(){clearInterval(tm);if(rm)return;tm=setInterval(function(){idx++;go()},3200)}
$('nx').onclick=function(){idx++;go();rs()};$('pv').onclick=function(){idx--;go();rs()};
$('track').onmouseenter=function(){clearInterval(tm)};$('track').onmouseleave=rs;
$('track').onclick=function(e){var c=e.target.closest('.card');if(c)location.hash='#p-'+c.dataset.id};
var cat='';
function gridR(){var cs=['Blusas','Saias','Macacões','Vestidos','Shorts','Bodys'].filter(function(c){return PD.some(function(p){return p.t==c})});
 $('chips').innerHTML=cs.map(function(c){return '<button data-c="'+c+'" aria-pressed="'+(c==cat)+'">'+c+'</button>'}).join('');
 $('grid').hidden=!cat;$('grid').innerHTML=!cat?'':PD.filter(function(p){return p.t==cat}).map(function(p,i){return '<div class="gc" data-id="'+p.id+'"><div class="art" style="--d:'+(i*.5)+'s">'+art(p,0)+'</div><b>'+p.n+'</b><small>'+p.p+'</small></div>'}).join('')}
$('chips').onclick=function(e){var b=e.target.closest('button');if(!b)return;cat=cat==b.dataset.c?'':b.dataset.c;gridR()};
$('grid').onclick=function(e){var c=e.target.closest('.gc');if(c)location.hash='#p-'+c.dataset.id};
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href');if(h=='#novidades'||h=='#como'||h=='#cats'||h=='#opinioes'){e.preventDefault();var t=document.querySelector(h);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}});
var rt='<span><i class="bun" style="width:24px;vertical-align:-5px"></i> BIME</span><span>✦ moda feminina</span><span>✦ elegância em cada detalhe</span><span>✦ reserve sua peça</span>';$('rib').innerHTML=rt+rt+rt+rt;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});[].forEach.call(document.querySelectorAll('.intro,.how,.mark,#cats'),function(el){el.classList.add('rv');io.observe(el)});
var lite=matchMedia('(pointer:coarse)').matches,tx=0,cx=0,raf=0,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tick(){raf=0;cx+=(tx-cx)*.12;
 if(Math.abs(tx-cx)>.002)raf=requestAnimationFrame(tick)}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
addEventListener('mousemove',function(e){tx=e.clientX/innerWidth-.5;kick()},{passive:true});
addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);addEventListener('load',kick);
kick();setTimeout(kick,400);
/* ===== carrossel da primeira seção (fotos das modelos) ===== */
var heroIdx=0,heroTm,heroOffs=[0],heroView=$('hview'),heroTr=$('htr');
function heroMeasure(){var w=heroView.clientWidth;if(!w)return;var mx=Math.max(0,heroTr.offsetWidth-w),l0=heroTr.getBoundingClientRect().left,pad=parseFloat(getComputedStyle(heroTr).paddingLeft)||0,o=[];
 [].forEach.call(heroTr.children,function(c){var x=Math.round(Math.min(Math.max(0,c.getBoundingClientRect().left-l0-pad),mx));if(o.indexOf(x)<0)o.push(x)});
 heroOffs=o.length?o:[0]}
function heroGo(){if(heroIdx>=heroOffs.length)heroIdx=0;if(heroIdx<0)heroIdx=heroOffs.length-1;heroTr.style.transform='translateX(-'+heroOffs[heroIdx]+'px)'}
function heroRs(){clearInterval(heroTm);if(rm)return;heroTm=setInterval(function(){if($('home').hidden)return;heroIdx++;heroGo()},3200)}
$('hnx').onclick=function(){heroIdx++;heroGo();heroRs()};$('hpv').onclick=function(){heroIdx--;heroGo();heroRs()};
heroView.onmouseenter=function(){clearInterval(heroTm)};heroView.onmouseleave=heroRs;
(function(){var x0=null,y0=0;
heroView.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;clearInterval(heroTm)},{passive:true});
heroView.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){heroIdx+=dx<0?1:-1;heroGo()}heroRs()},{passive:true})})();
addEventListener('resize',function(){heroMeasure();heroGo()});addEventListener('load',function(){heroMeasure();heroGo()});
new IntersectionObserver(function(es){if(es[0].isIntersecting){heroMeasure();heroGo();heroRs()}else clearInterval(heroTm)}).observe($('hero'));
heroMeasure();heroGo();heroRs();


var pv=-1,pz=null,pk=null,savedY=0;
function paint(){var p=PD[pv],c=pk===null?0:pk;$('pa').innerHTML=art(p,c);
 $('pcol').innerHTML='<span class="pcn">Cor: '+(pk===null?'escolha uma':p.k[pk][0])+'</span>'+p.k.map(function(k,j){return '<button class="pk" style="--c:'+k[1]+'" title="'+k[0]+'" aria-label="'+k[0]+'" aria-pressed="'+(j===pk)+'"></button>'}).join('')}
function strip(){var c=PD[pv].t;$('pstrip').innerHTML=PD.filter(function(p){return p.t==c}).map(function(p){return '<button class="pth" data-id="'+p.id+'" aria-label="'+p.n+'" aria-current="'+(p.id==PD[pv].id)+'">'+art(p,0)+'</button>'}).join('')}
$('pstrip').onclick=function(e){var b=e.target.closest('.pth');if(b)location.hash='#p-'+b.dataset.id};
function pvShow(i,anim){var fill=function(){var p=PD[i];pv=i;pz=null;pk=null;
  var el=$('prod');el.style.setProperty('--pbg',p.bg);el.style.setProperty('--pbg2',p.b2);
  $('ptag').textContent=p.t;$('pname').textContent=p.n;$('pprice').textContent=p.p;
  $('pparc').textContent='Parcele no cartão de crédito, com juros conforme o número de parcelas';
  $('pdesc').textContent=p.d;$('pc1').textContent=p.c[0];$('pc2').textContent=p.c[1];
  $('psz').innerHTML=p.z.map(function(z){return '<button class="pz" aria-pressed="false">'+z+'</button>'}).join('');
  paint();strip();document.title=p.n+' | BIME';$('pi').classList.remove('out');$('pa').classList.remove('out')};
 if(anim){$('pi').classList.add('out');$('pa').classList.add('out');setTimeout(fill,330)}else fill()}
function route(){$('ck').hidden=true;$('cart').hidden=true;
 var m=location.hash.match(/^#p-([a-z0-9-]+)$/),i=m?PD.findIndex(function(p){return p.id===m[1]}):-1;
 if(i>=0){if($('prod').hidden){savedY=scrollY;$('home').hidden=true;$('prod').hidden=false;scrollTo(0,0);pvShow(i,false)}else pvShow(i,true)}
 else if(!$('prod').hidden){$('prod').hidden=true;$('home').hidden=false;document.title='BIME | Moda feminina';scrollTo(0,savedY)}}
$('pcol').onclick=function(e){var b=e.target.closest('.pk');if(!b)return;pk=[].indexOf.call(this.querySelectorAll('.pk'),b);paint()};
$('psz').onclick=function(e){var b=e.target.closest('.pz');if(!b)return;[].forEach.call(this.children,function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');pz=b.textContent};
var cart=[];try{cart=JSON.parse(localStorage.getItem('bime_cart'))||[]}catch(e){}
cart=cart.filter(function(i){var p=byId(i.id);return p&&p.k[i.k]&&i.q>0});
function saveCart(){try{localStorage.setItem('bime_cart',JSON.stringify(cart))}catch(e){}}
function cartCount(){return cart.reduce(function(n,i){return n+i.q},0)}
function cartSub(){return cart.reduce(function(s,i){return s+mm(byId(i.id).p)*i.q},0)}
function updFab(){var n=cartCount();[].forEach.call(document.querySelectorAll('.cbtn'),function(b){b.querySelector('b').textContent=n;b.classList.toggle('has',n>0)})}
function renderCart(){var l=$('cl');
 if(!cart.length){l.innerHTML='<p class="cre">Seu carrinho está vazio.</p>';$('cbuy').hidden=true;$('csub').textContent='';return}
 $('cbuy').hidden=false;
 l.innerHTML=cart.map(function(i,n){var p=byId(i.id);return '<div class="crit"><div class="crt">'+art(p,i.k)+'</div><div class="crd"><b>'+p.n+'</b><small>'+p.k[i.k][0]+' · tam. '+i.z+'</small><span>'+fm(mm(p.p)*i.q)+'</span></div><div class="crq"><button data-n="'+n+'" data-d="-1" aria-label="Diminuir">−</button><em>'+i.q+'</em><button data-n="'+n+'" data-d="1" aria-label="Aumentar">+</button></div><button class="crx" data-n="'+n+'" data-d="0" aria-label="Remover">×</button></div>'}).join('');
 $('csub').textContent='Subtotal: '+fm(cartSub())}
function openCart(){renderCart();$('cart').hidden=false}
$('cl').onclick=function(e){var b=e.target.closest('button');if(!b)return;var n=+b.dataset.n,d=+b.dataset.d,i=cart[n];if(!i)return;
 if(d===0||i.q+d<1)cart.splice(n,1);else i.q+=d;saveCart();updFab();renderCart()};
[].forEach.call(document.querySelectorAll('.cbtn'),function(b){b.onclick=openCart});$('pgo').onclick=openCart;$('cclose').onclick=$('ccont').onclick=function(){$('cart').hidden=true};
$('cart').onclick=function(e){if(e.target===this)this.hidden=true};
$('pres').onclick=function(){if(pk===null){toast('Escolha uma cor');return}if(pz===null){toast('Escolha um tamanho');return}
 var p=PD[pv],it=cart.filter(function(i){return i.id==p.id&&i.k==pk&&i.z==pz})[0];
 if(it)it.q++;else cart.push({id:p.id,k:pk,z:pz,q:1});
 saveCart();updFab();toast('Adicionado ao carrinho');
 var f=$('cfab');f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop')};
function tot(){var f=FRETE[$('fz').value][1],v=cartSub();$('tp').textContent=fm(v);$('tf').textContent=f===null?'a combinar':f?fm(f):'grátis';$('tt').textContent=f===null?fm(v)+' + entrega':fm(v+f)}
$('cbuy').onclick=function(){if(!cart.length)return;$('cart').hidden=true;var n=cartCount();$('cks').textContent=n+(n>1?' peças':' peça')+' no carrinho';
 $('fz').innerHTML=FRETE.map(function(f,i){return '<option value="'+i+'">'+f[0]+(f[1]===null?'':' – '+(f[1]?fm(f[1]):'grátis'))+'</option>'}).join('');tot();$('cker').hidden=true;monta();$('ck').hidden=false;$('fn').focus()};
var lastMsg='';
function dados(){return{n:$('fn').value.trim(),r:$('fr').value.trim(),b:$('fb').value.trim()}}
function monta(){var d=dados(),f=FRETE[$('fz').value],v=cartSub(),pay=document.querySelector('input[name=fp]:checked').value,
 total=f[1]===null?fm(v)+' + entrega a combinar':fm(v+f[1]),
 itens=cart.map(function(i,x){var p=byId(i.id);return (x+1)+') '+p.n+' – '+p.k[i.k][0]+' – tam. '+i.z+' – '+i.q+'x '+p.p+' = '+fm(mm(p.p)*i.q)}).join('\n');
 lastMsg='*Novo pedido – BIME*\n\n*Itens:*\n'+itens+'\n\n*Subtotal:* '+fm(v)+'\n*Entrega:* '+f[0]+(f[1]===null?'':' – '+(f[1]?fm(f[1]):'grátis'))+'\n*Total:* '+total+'\n*Pagamento:* '+pay+'\n\n*Nome:* '+(d.n||'-')+'\n*Endereço:* '+(d.r||'-')+', '+(d.b||'-');
 var u='https://wa.me/'+WHATS+'?text='+encodeURIComponent(lastMsg);$('cksend').href=u}
function valida(){var d=dados(),ok=true,first=null;
 [['fn',d.n],['fr',d.r],['fb',d.b]].forEach(function(x){var el=$(x[0]),bad=!x[1];el.classList.toggle('bad',bad);if(bad){ok=false;if(!first)first=el}});
 $('cker').hidden=ok;if(first)first.focus();return ok}
function conclui(){cart=[];saveCart();updFab();$('ck').hidden=true}
['fn','fr','fb'].forEach(function(id){$(id).oninput=function(){this.classList.remove('bad');monta()}});
$('fz').onchange=function(){tot();monta()};
[].forEach.call(document.querySelectorAll('input[name=fp]'),function(r){r.onchange=monta});
$('ckx').onclick=function(){$('ck').hidden=true};
$('ck').onclick=function(e){if(e.target===this)this.hidden=true};
$('cksend').onclick=function(e){if(!cart.length){e.preventDefault();return}
 if(!valida()){e.preventDefault();return}
 monta();try{localStorage.removeItem('bime_cart')}catch(x){}
 setTimeout(function(){conclui();toast('Abrindo o WhatsApp...')},900)};
$('pback').onclick=function(){location.hash='#inicio'};
addEventListener('keydown',function(e){if(!$('cart').hidden||!$('ck').hidden){if(e.key==='Escape'){$('ck').hidden=true;$('cart').hidden=true}return}
 if($('prod').hidden||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
 var s=PD.filter(function(p){return p.t==PD[pv].t}),j=s.indexOf(PD[pv]),n=s.length;
 if(e.key==='ArrowRight')location.hash='#p-'+s[(j+1)%n].id;
 if(e.key==='ArrowLeft')location.hash='#p-'+s[(j+n-1)%n].id;
 if(e.key==='Escape')location.hash='#inicio'});
renderTabs();build();rs();gridR();
addEventListener('hashchange',route);route();
new IntersectionObserver(function(es){if(es[0].isIntersecting)rs();else clearInterval(tm)}).observe($('novidades'));
(function(){var v=document.querySelector('.view'),x0=null,y0=0;
v.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;clearInterval(tm)},{passive:true});
v.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){idx+=dx<0?1:-1;go()}rs()},{passive:true})})();
if((navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2))document.documentElement.classList.add('eco');

/* ===== OPINIÕES: edite aqui ===== */
var MOSTRAR_EXEMPLO=true; /* troque para false quando tiver opiniões reais */
var OPINIOES=[
 /* Modelo (tire o comentário e preencha; fotos/vídeos ficam na pasta img):
 {nome:'Maria S.',peca:'Vestido Midi Céu',estrelas:5,texto:'Amei o caimento!',
  midia:[{tipo:'foto',src:'img/opiniao1.jpg'},{tipo:'video',src:'img/opiniao1.mp4',poster:'img/opiniao1-capa.jpg'}]}, */
];
(function(){
 var lista=OPINIOES.length?OPINIOES:(MOSTRAR_EXEMPLO?[{nome:'Nome da cliente',peca:'Nome da peça',estrelas:5,texto:'Aqui aparece o comentário da cliente, junto com as fotos e vídeos que ela autorizou.',exemplo:true,midia:[]}]:[]);
 var box=$('oplist');
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
 lista.forEach(function(o){var c=el('article','opc'),s=o.estrelas||5;
  if(o.exemplo)c.appendChild(el('span','opx','Exemplo — troque pelas opiniões reais'));
  c.appendChild(el('div','opst','★★★★★'.slice(0,s)+'☆☆☆☆☆'.slice(0,5-s)));
  c.appendChild(el('p','opt',o.texto));
  var m=el('div','opm');
  (o.midia||[]).forEach(function(x){var n;
   if(x.tipo=='video'){n=document.createElement('video');n.controls=true;n.preload='none';n.playsInline=true;if(x.poster)n.poster=x.poster;n.src=x.src}
   else{n=document.createElement('img');n.loading='lazy';n.decoding='async';n.alt='Foto enviada por '+o.nome;n.src=x.src}
   m.appendChild(n)});
  if(m.children.length)c.appendChild(m);
  c.appendChild(el('b','',o.nome));c.appendChild(el('small','',o.peca));box.appendChild(c)});
 $('opl').onclick=function(){box.scrollBy({left:-300,behavior:'smooth'})};
 $('opr').onclick=function(){box.scrollBy({left:300,behavior:'smooth'})};
 $('opsend').href='https://wa.me/'+WHATS+'?text='+encodeURIComponent('Olá! Quero enviar minha opinião/sugestão sobre a BIME.\nPeça: \nMeu nome (como posso aparecer): \nOpinião: \n\n(Vou enviar fotos/vídeos em seguida, se quiser.)\nAutorizo a BIME a publicar meu comentário e minhas fotos/vídeos no site: SIM / NÃO');
})();
updFab();
