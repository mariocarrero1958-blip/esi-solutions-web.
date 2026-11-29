
(function () {
  const form = document.getElementById('quoteform');
  const category = document.getElementById('producto');
  const message = document.getElementById('mensaje');
  let automaticMessage = '';
  let selection;
  const english = () => document.documentElement.lang === 'en';

  function updateMessage() {
    if (!selection || (message.value.trim() && message.value !== automaticMessage)) return;
    const detail = english() ? selection.en : selection.es;
    automaticMessage = detail ? (english() ? 'Quote request for: ' : 'Cotización para: ') + detail : '';
    message.value = automaticMessage;
  }

  function requestQuote(value, es = '', en = es) {
    category.value = value;
    selection = {es, en};
    updateMessage();
    form.scrollIntoView({behavior:'smooth', block:'start'});
    history.replaceState(null, '', '#contacto');
    category.focus({preventScroll:true});
  }

  window.quote = function (product) {
    if (product.startsWith('Dashcam ')) requestQuote('Dashcam', product);
    else if (product === 'DVR / MDVR Móvil') requestQuote('MDVR / DVR móvil', product, 'Mobile DVR / MDVR');
    else requestQuote('Otro servicio', product);
  };

  category.addEventListener('change', () => {
    if (message.value === automaticMessage) message.value = '';
    automaticMessage = '';
    selection = undefined;
  });

  new MutationObserver(updateMessage).observe(document.documentElement, {
    attributes:true, attributeFilter:['lang']
  });

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-service],#esi-software-quote,#alarma-quote,.platform-cta,#rastreo a[href="#contacto"]');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (button.matches('#alarma-quote')) requestQuote('Alarmas automonitoreadas por APP');
    else if (button.matches('.platform-cta')) requestQuote('Plataformas y monitoreo remoto');
    else if (button.closest('#rastreo')) requestQuote('Software cliente gestión de vehículos');
    else requestQuote('Implementación y soporte de software', button.dataset.service, button.dataset.serviceEn);
  }, true);
})();
