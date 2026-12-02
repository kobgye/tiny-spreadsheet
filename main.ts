// Loader: run the Brotli-packed evaluator stored in ./p.
import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{brotliDecompressSync}from'node:zlib';
eval(brotliDecompressSync(readFileSync(new URL('./p',import.meta.url))).toString());
