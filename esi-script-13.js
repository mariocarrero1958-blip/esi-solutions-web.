
(function(){
 const form=document.getElementById('quoteform'),feedback=document.getElementById('feedback');
 if(!form||!feedback)return;
 const help=document.createElement('p');help.className='esi-mail-help';form.appendChild(help);
 const en=()=>document.documentElement.lang==='en';
 function sync(){
  const button=form.querySelector('button[type="submit"]');if(button)button.textContent=en()?'Send request':'Enviar solicitud';
  help.textContent=en()?'Complete the verification on the next screen to submit. You can also email us: ':'Complete la verificación de la siguiente pantalla para enviar. También puede escribirnos a: ';
  const link=document.createElement('a');const email=new URL(form.action).pathname.split('/').pop();link.href='mailto:'+email;link.textContent=email;help.appendChild(link);
 }
 let timer;
 form.addEventListener('submit',function(event){
  if(!form.checkValidity())return;
  clearTimeout(timer);
  feedback.textContent=en()?'Opening the email service. Your request is not confirmed yet.':'Abriendo el servicio de correo. Su solicitud todavía no está confirmada.';
  timer=setTimeout(function(){feedback.textContent=en()?'If no verification or confirmation screen appeared, try again or use the email link below.':'Si no apareció una pantalla de verificación o confirmación, vuelva a intentarlo o use el correo de abajo.';},15000);
 });
 window.addEventListener('pageshow',function(){clearTimeout(timer);feedback.textContent='';sync();});
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});sync();
})();
