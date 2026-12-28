# Test scripts

These drive the app in a headless Chrome to check it end to end. They are not
needed to run the app and they are not part of the site.

They need `puppeteer-core` installed next to the repo, plus a local Chrome:

```
npm i puppeteer-core
python3 -m http.server 8123 --bind 127.0.0.1 &
node test/shot.js      # screenshots home, sample result, OCR result, library, about, mobile
```

`shot.js` uploads `demo/forward-1.png` to the file input and waits for the OCR
result, so it checks the real path a user takes, not a mock.
