(function(){
 const trans={"Su nombre":"Your name","correo@ejemplo.com":"email@example.com","Escriba su mensaje":"Write your message","Indique tipo de vehículo, número de cámaras o servicio requerido":"Describe the vehicle, number of cameras, or required service","Estados Unidos":"United States","Colombia":"Colombia","España":"Spain"};
 function apply(){const en=document.documentElement.lang==='en';
 document.querySelectorAll('[data-es][data-en]').forEach(el=>{if(el.children.length===0){const val=el.getAttribute(en?'data-en':'data-es');if(val!==null && el.textContent!==val)el.textContent=val;}});
 document.querySelectorAll('#contacto input[placeholder],#contacto textarea[placeholder]').forEach(el=>{if(!el.dataset.originalPlaceholder)el.dataset.originalPlaceholder=el.getAttribute('placeholder');const es=el.dataset.originalPlaceholder;el.placeholder=en?(trans[es]||es):es;});
 document.querySelectorAll('#pais option').forEach(el=>{if(!el.dataset.originalLabel)el.dataset.originalLabel=el.textContent;el.textContent=en?(trans[el.dataset.originalLabel]||el.dataset.originalLabel):el.dataset.originalLabel;});
 }
 const observer=new MutationObserver(apply);observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('DOMContentLoaded',apply);apply();
 const previous=window.setLanguage;
 if(typeof previous==='function'){window.setLanguage=function(lang){previous(lang);apply();};}
 document.querySelectorAll('[data-lang-choice]').forEach(el=>el.addEventListener('click',()=>setTimeout(apply,0)));
 const sel=document.getElementById('language');if(sel)sel.addEventListener('change',()=>setTimeout(apply,0));
})();
