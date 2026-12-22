(function(){
'use strict';
var $=function(q){return document.querySelector(q)},$$=function(q){return [].slice.call(document.querySelectorAll(q))};
function safe(f){try{f()}catch(e){console.error(e)}}

/* navegación */
safe(function(){
  var s=$$('.s'),i=0,prog=$('#prog');
  s.forEach(function(x,n){var b=document.createElement('button');b.setAttribute('aria-label',x.getAttribute('aria-label'));b.title=x.getAttribute('aria-label');b.onclick=function(){go(n)};prog.appendChild(b)});
  function go(n){
    i=Math.max(0,Math.min(s.length-1,n));
    s.forEach(function(x,k){x.classList.toggle('on',k===i)});
    s[i].scrollTop=0;
    [].forEach.call(prog.children,function(b,k){b.classList.toggle('done',k<=i);if(k===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    $('#prev').disabled=i===0;$('#next').disabled=i===s.length-1;
    try{history.replaceState(null,'','#'+(i+1))}catch(e){}
  }
  $('#prev').onclick=function(){go(i-1)};$('#next').onclick=function(){go(i+1)};
  $$('[data-next]').forEach(function(b){b.onclick=function(){go(i+1)}});
  addEventListener('keydown',function(e){
    if(/SELECT|INPUT/.test(e.target.tagName))return;
    if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(i+1)}
    if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(i-1)}
  });
  var x0,y0;
  addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy))go(i+(dx<0?1:-1))},{passive:true});
  addEventListener('hashchange',function(){go((parseInt(location.hash.slice(1),10)||1)-1)});
  go((parseInt(location.hash.slice(1),10)||1)-1);
});

/* puntos */
safe(function(){
  $$('.pipe').forEach(function(p){
    for(var k=0;k<14;k++){var u=document.createElement('u');if(k%4===1)u.className='o';u.style.top=(8+(k*29)%74)+'%';u.style.animationDelay=(-k*.5)+'s';p.appendChild(u)}
  });
});

function post(title,btn,text,video){
  return '<div class="p-h"><img src="assets/logo.svg" alt=""><div><b>Tu Partner Contador</b><span>Publicidad</span></div></div>'+
  '<div class="p-i"><img src="assets/img/sala-reuniones.webp" alt="">'+(video?'<i class="play"></i>':'')+'<p>'+title+'</p></div>'+
  '<button class="p-b"><span>'+btn+'</span><span>→</span></button><p class="p-x">'+text+'</p>';
}

/* encuesta */
safe(function(){
  var Q=[
    ['¿Cuánto vende su empresa al mes?',['Menos de 10 millones','Entre 10 y 30 millones','Más de 30 millones']],
    ['¿Quién toma las decisiones?',['Yo, soy dueño o socio','Otra persona']],
    ['¿Qué necesita?',['Que me lleven la contabilidad todos los meses','Cambiar de contador','Un trámite puntual']]
  ],a=[],box=$('#survey'),inb=$('#inbox');
  function inbox(){
    inb.className='inbox';
    if(a.length<Q.length){inb.innerHTML='<b>Lo que le llega a usted</b><p>Responda la encuesta en el teléfono para verlo.</p>';return}
    var ok=a[0]>=+$('#r-min').value&&a[1]===0&&(a[2]!==2||$('#r-one').checked);
    inb.classList.add(ok?'yes':'no');
    inb.innerHTML=ok?'<b>Este sí: le llega el contacto</b><p>'+Q[0][1][a[0]]+' al mes. '+(a[2]===0?'Quiere contabilidad mensual.':a[2]===1?'Quiere cambiar de contador.':'Necesita un trámite puntual.')+' Usted ya sabe con quién va a hablar.</p>'
      :'<b>Este no calza</b><p>Se le agradece y no le quita tiempo a usted.</p>';
  }
  function draw(){
    if(draw.start){
      var n=a.length;
      if(n<Q.length){
        box.innerHTML='<div class="q"><b>'+Q[n][0]+'</b>'+Q[n][1].map(function(t){return '<button class="a">'+t+'</button>'}).join('')+'</div>';
        [].forEach.call(box.querySelectorAll('.a'),function(b,k){b.onclick=function(){a.push(k);draw()}});
      }else{
        box.innerHTML='<div class="q"><b>Gracias por responder.</b><p>Revisamos sus respuestas y, si podemos ayudarle, lo contactamos.</p><button class="re">Probar con otras respuestas</button></div>';
        box.querySelector('.re').onclick=function(){a=[];draw()};
      }
    }else{
      box.innerHTML=post('¿Su contador le avisa antes de abril?','Responder 3 preguntas','Contabilidad, impuestos y remuneraciones para empresas.');
      box.querySelector('.p-b').onclick=function(){draw.start=true;draw()};
    }
    inbox();
  }
  $('#r-min').onchange=inbox;$('#r-one').onchange=inbox;draw();
});

function pick(box,items,render,show){
  items.forEach(function(it,k){
    var b=document.createElement('button');b.innerHTML=render(it);
    b.onclick=function(){[].forEach.call(box.children,function(c,j){c.setAttribute('aria-pressed',j===k)});show(it)};
    box.appendChild(b);
  });
  box.children[0].click();
}

/* anuncios */
safe(function(){
  pick($('#ads'),[
    ['Un video que explica','Usted cuenta en un minuto qué hace la firma y a quién ayuda. El que se interesa, entra a la página.',['Su empresa vende. ¿Sabe cuánto gana?','Ver más','Andrés Cabrera explica cómo trabaja la firma.',1]],
    ['Una encuesta','Tres preguntas sin salir de Instagram. Así sabemos si es una empresa para usted.',['¿Su contador le avisa antes de abril?','Responder 3 preguntas','Toma menos de un minuto.']],
    ['Un mensaje a WhatsApp','Para el que ya está decidido y quiere hablar altiro.',['¿Quiere cambiar de contador? Conversemos.','Enviar mensaje','Primera consulta de 15 minutos, sin costo.']],
    ['Un recordatorio','Lo ven solo personas que ya visitaron su página o vieron un video. Ya lo conocen, así que cuesta menos que vuelvan.',['¿Sigue buscando quién le lleve la contabilidad?','Agendar reunión','Conozca al equipo que trabajaría con su empresa.',1]]
  ],function(t){return '<b>'+t[0]+'</b><span>'+t[1]+'</span>'},function(t){$('#ad-scr').innerHTML=post.apply(null,t[2])});
});

/* videos */
safe(function(){
  pick($('#topics'),[
    '¿Cuándo fue la última vez que su contador le mandó un reporte?',
    '¿Por qué hay que ver la renta en octubre y no en abril?',
    'Vender harto no es lo mismo que ganar plata',
    '¿Por qué nos llamamos Partner? Una historia de tenis'
  ],function(t){return t},function(t){$('#cap').textContent=t});
});

/* mes */
safe(function(){
  var R=[
    ['Página web','Página nueva','Página nueva','Se publica antes de mostrar anuncios'],
    ['Anuncios','2 al mes','4 al mes',['Video y encuesta','Video, encuesta, WhatsApp y recordatorio']],
    ['Videos cortos','2 al mes','4 al mes','Se graban juntos, en una sola visita'],
    ['Revisión de anuncios','Cada semana','Cada semana','Se deja lo que funciona y se apaga lo que no'],
    ['Reunión con usted','1 al mes','1 al mes','Cuántos llegaron, cuántos calzaron y qué cambiamos']
  ];
  function show(p){
    $('#plan').innerHTML='<tbody>'+R.map(function(r){return '<tr><th scope="row">'+r[0]+'</th><td>'+r[1+p]+'</td><td>'+(Array.isArray(r[3])?r[3][p]:r[3])+'</td></tr>'}).join('')+'</tbody>';
    $$('#tog button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.p===p)});
  }
  $$('#tog button').forEach(function(b){b.onclick=function(){show(+b.dataset.p)}});show(0);
});

/* cupos */
safe(function(){
  var n=3;
  function set(v){n=Math.max(1,Math.min(15,v));$('#n').textContent=n;$('#n-t').textContent='Planificamos los anuncios para '+(n===1?'un cliente nuevo':n+' clientes nuevos')+' al mes. Si se le llena la agenda, los pausamos.'}
  $('#less').onclick=function(){set(n-1)};$('#more').onclick=function(){set(n+1)};set(3);
});
})();
