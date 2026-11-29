
  const localizedSoftwareImages = [...document.querySelectorAll('img[data-alt-en]')].map(image => ({
    image,
    link: image.closest('a'),
    spanishSource: image.getAttribute('src'),
    spanishAlt: image.alt
  }));

  function syncSoftwareImages() {
    const english = document.documentElement.lang === 'en';
    localizedSoftwareImages.forEach(({ image, link, spanishSource, spanishAlt }) => {
      const source = english ? image.dataset.srcEn : spanishSource;
      if (image.dataset.srcEn) {
        image.setAttribute('src', source);
        link.setAttribute('href', source);
      }
      image.alt = english ? image.dataset.altEn : spanishAlt;
    });
  }

  syncSoftwareImages();
  new MutationObserver(syncSoftwareImages).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });
