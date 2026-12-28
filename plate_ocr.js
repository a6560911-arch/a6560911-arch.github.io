// Plate reading in the browser, with every Tesseract.js file served from this app.
// The plugin that runs Tesseract on Android loads its scripts from a CDN; on the web build
// that would need a connection for every read, so the web path calls Tesseract.js directly
// with local paths (see web/tesseract/ and the Arabic data in assets/tessdata).
window.daleelPlateOcr = async function (imageUrl, lang) {
  if (!window.Tesseract) throw new Error('tesseract.js not loaded');
  const worker = await window.Tesseract.createWorker(lang || 'ara', 1, {
    workerPath: 'tesseract/worker.min.js',
    corePath: 'tesseract/',
    langPath: 'assets/assets/tessdata',
    gzip: false,
    legacyCore: false,
    legacyLang: false,
  });
  try {
    await worker.setParameters({ tessedit_pageseg_mode: '11' });
    const result = await worker.recognize(imageUrl);
    return (result && result.data && result.data.text) ? result.data.text : '';
  } finally {
    await worker.terminate();
  }
};
