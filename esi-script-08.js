(function(){
 function sync(){var en=document.documentElement.lang==='en';document.querySelectorAll('#rastreo [data-es][data-en]').forEach(function(el){el.textContent=en?el.getAttribute('data-en'):el.getAttribute('data-es');});}
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});sync();
})();