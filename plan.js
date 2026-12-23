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
    if(a.length<Q.length){inb.innerHTML='<b>Lo que le llega a usted</b><p>Responda las preguntas en el teléfono para verlo.</p>';return}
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
      box.innerHTML=post('¿Su contador le avisa antes de abril?','Responder preguntas','Contabilidad, impuestos y remuneraciones para empresas.');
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
    ['Mensaje a WhatsApp','Contacto directo. Un clic abre la conversación. Trae más volumen y más consultas exploratorias.',['¿Quiere cambiar de contador? Conversemos.','Enviar mensaje','Contabilidad, impuestos y remuneraciones para empresas.']],
    ['Formulario de interés','Contacto filtrado. La persona responde 3 o 4 preguntas dentro del anuncio. Llegan menos, pero ya se sabe si calzan.',['¿Su contador le avisa antes de abril?','Responder preguntas','Cuéntenos de su empresa sin salir de Instagram.']],
    ['Video de presentación','Contacto convencido. Son 2 a 4 minutos donde usted explica qué resuelve y cómo trabaja. Quien lo ve y escribe ya confía en la firma.',['Su empresa vende. ¿Sabe cuánto gana?','Ver más','Andrés Cabrera explica cómo trabaja la firma.',1]]
  ],function(t){return '<b>'+t[0]+'</b><span>'+t[1]+'</span>'},function(t){$('#ad-scr').innerHTML=post.apply(null,t[2])});
});

/* temporadas */
safe(function(){
  pick($('#year'),[
    ['Declaración','Diciembre a abril','Declarar lo más ordenado posible y optimizar con lo que hay.','Partimos en esta temporada.'],
    ['Cambio de contador','Mayo a agosto','Para quienes no quedaron conformes y buscan un cambio.',''],
    ['Cierre de año','Septiembre a noviembre','Anticiparse: cerrar y planificar el año a tiempo.','']
  ],function(t){return '<b>'+t[0]+'</b><span>'+t[1]+'</span>'},function(t){$('#sea').innerHTML='<p>'+t[2]+'</p>'+(t[3]?'<span>'+t[3]+'</span>':'')});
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
    ['Jornadas de grabación','1 a 2 al mes','En la oficina, con equipo propio. El primer mes son 2'],
    ['Piezas para anuncios','4 a 6 al mes','Con guion y edición incluidos'],
    ['Publicaciones','4 al mes','Para Instagram y Facebook'],
    ['Video de presentación','1 por temporada','Se graba antes de que empiece cada una'],
    ['Comunidad','Todo el mes','Respondemos comentarios y mensajes'],
    ['Página web','Página nueva','Con mantenimiento mensual'],
    ['Reporte','1 al mes','Cuántas empresas escribieron, cuánto costó cada una, cuántas calzaban y qué se ajusta']
  ];
  $('#plan').innerHTML='<tbody>'+R.map(function(r){return '<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</tbody>';
});

/* cupos */
safe(function(){
  var n=3;
  function set(v){n=Math.max(1,Math.min(15,v));$('#n').textContent=n;$('#n-t').textContent='Con ese número ajustamos los anuncios y cuánto filtramos.'}
  $('#less').onclick=function(){set(n-1)};$('#more').onclick=function(){set(n+1)};set(3);
});
})();
