
(function(){
const card=document.getElementById('alarmas-app'),panel=document.getElementById('alarma-detalles'),toggle=document.getElementById('alarma-toggle');
const sync=()=>{const en=document.documentElement.lang==='en';card.querySelectorAll('[data-es][data-en]').forEach(el=>{el.textContent=en?el.dataset.en:el.dataset.es});toggle.textContent=panel.classList.contains('open')?(en?'Hide features':'Ocultar características'):(en?'View features':'Ver características')};
toggle.addEventListener('click',()=>{const expanded=panel.classList.toggle('open');toggle.setAttribute('aria-expanded',String(expanded));sync()});
document.getElementById('alarma-quote').addEventListener('click',()=>{const select=document.getElementById('producto');select.value='Alarmas automonitoreadas por APP';document.getElementById('contacto').scrollIntoView({behavior:'smooth'});});
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});sync();
})();
