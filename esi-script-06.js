
(function(){
  const nav=document.getElementById('nav');
  const menu=document.getElementById('menu');
  const form=document.getElementById('quoteform');
  const feedback=document.getElementById('feedback');
  const lang=()=>document.documentElement.lang==='en'?'en':'es';
  const labels={
    es:{open:'Abrir menú',close:'Cerrar menú',hide:'Ocultar detalles',
      mdvr:'Ver detalles',dashcam:'Ver configuraciones',
      copied:'Solicitud copiada. Puede pegarla en un correo o mensaje. ',
      manual:'No fue posible copiar automáticamente. Seleccione y copie el texto de abajo para enviarlo por su cuenta.',
      heading:'Solicitud de información - ESI Solutions',name:'Nombre',email:'Correo',
      country:'País',product:'Producto/servicio',message:'Mensaje'},
    en:{open:'Open menu',close:'Close menu',hide:'Hide details',
      mdvr:'View details',dashcam:'View configurations',
      copied:'Request copied. You can paste it into an email or message. This form does not send information automatically.',
      manual:'Automatic copying was unavailable. Select and copy the text below to send it yourself.',
      heading:'Information request - ESI Solutions',name:'Name',email:'Email',
      country:'Country',product:'Product/service',message:'Message'}
  };
  function closeMenu(){
    nav.classList.remove('show');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label',labels[lang()].open);
  }
  function refresh(){
    const l=lang(),t=labels[l];
    menu.setAttribute('aria-label',nav.classList.contains('show')?t.close:t.open);
    const ml=document.getElementById('mobile-language-label');
    if(ml)ml.textContent=l==='en'?'🌐 Languages':'🌐 Idiomas';
    document.querySelectorAll('[data-lang-choice]').forEach(b=>
      b.setAttribute('aria-pressed',String(b.dataset.langChoice===l)));
    document.querySelectorAll('button[aria-controls="mdvr"],button[aria-controls="dashcam"]').forEach(b=>{
      const id=b.getAttribute('aria-controls');
      const panel=document.getElementById(id);
      b.textContent=panel.classList.contains('open')?t.hide:t[id];
    });
    const name=document.getElementById('nombre');
    const msg=document.getElementById('mensaje');
    if(name)name.placeholder=l==='en'?'Your name':'Su nombre';
    if(msg)msg.placeholder=l==='en'?'Describe the vehicle, number of cameras, or required service':'Indique tipo de vehículo, número de cámaras o servicio requerido';
    const countries=document.querySelectorAll('#pais option');
    if(countries.length===3){
      ['United States','Colombia','Spain'].forEach((v,i)=>{countries[i].textContent=l==='en'?v:['Estados Unidos','Colombia','España'][i]});
    }
  }
  menu.addEventListener('click',()=>requestAnimationFrame(refresh));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  document.addEventListener('click',e=>{
    if(nav.classList.contains('show')&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();
  });
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.querySelectorAll('button[aria-controls]').forEach(b=>b.addEventListener('click',()=>requestAnimationFrame(refresh)));

  refresh();
})();
