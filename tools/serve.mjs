// node tools/serve.mjs [port]  shows this folder at http://localhost:<port>, for this computer only
import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),port=+process.argv[2]||5200,types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',mjs:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',webp:'image/webp',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',json:'application/json',woff2:'font/woff2',md:'text/plain; charset=utf-8'};
http.createServer((q,r)=>{let p;try{p=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))}catch{r.writeHead(400).end();return}
  if(p!==root&&!p.startsWith(root+path.sep)){r.writeHead(403).end();return}if(p.endsWith(path.sep)||p===root)p=path.join(p,'index.html');
  fs.readFile(p,(e,b)=>{if(e){r.writeHead(404,{'content-type':'text/plain'}).end('Not found');return}r.writeHead(200,{'content-type':types[path.extname(p).slice(1)]||'application/octet-stream','cache-control':'no-cache'}).end(b)})}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port));
