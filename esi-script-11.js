
(function(){
  const form=document.getElementById('quoteform');
  const select=document.getElementById('producto');
  const contact=document.getElementById('contacto');
  const feedback=document.getElementById('feedback');
  if(!form||!select||!contact)return;
  function goQuote(product){
    if(product){
      const options=Array.from(select.options);
      const match=options.find(o=>o.value===product)||options.find(o=>o.textContent.toLowerCase().includes(product.toLowerCase()));
      if(match)select.value=match.value;
      else {select.value='Otro servicio';const msg=document.getElementById('mensaje');if(msg&&!msg.value.trim())msg.value='Cotización para: '+product;}
    }
    contact.scrollIntoView({behavior:'smooth',block:'start'});
    history.replaceState(null,'','#contacto');
  }
  // Override legacy quote handler, which previously targeted an incorrect section.
  window.quote=goQuote;
  document.querySelectorAll('a[href="#contacto"]').forEach(a=>a.addEventListener('click',function(e){
    e.preventDefault();goQuote(this.id==='esi-software-quote'?'Implementación y soporte de software':null);
  }));
  const alarm=document.getElementById('alarma-quote');
  if(alarm)alarm.addEventListener('click',function(e){e.preventDefault();goQuote('Alarmas automonitoreadas por APP')});
  // FormSubmit requires the destination mailbox owner to confirm its activation email.
  form.addEventListener('submit',function(e){
    if(!form.checkValidity()){e.preventDefault();form.reportValidity();return;}
    if(feedback)feedback.textContent=document.documentElement.lang==='en'?'Sending request. Complete any verification shown by the email service.':'Enviando solicitud. Complete cualquier verificación que solicite el servicio de correo.';
  });
})();
