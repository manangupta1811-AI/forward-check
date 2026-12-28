Bundled OCR components. All Apache-2.0.

- tesseract.min.js, worker.min.js            from tesseract.js 7.0.0
- tesseract-core-simd-lstm.wasm(.js)         from tesseract.js-core
- lang/eng.traineddata.gz, lang/hin.traineddata.gz   from tessdata_fast, downloaded 28 December 2026

Sources:
https://github.com/naptha/tesseract.js
https://github.com/naptha/tesseract.js-core
https://github.com/tesseract-ocr/tessdata_fast

These files are unmodified. The "fast" language models are used to keep the
repository small; the full models are more accurate but several times larger.
