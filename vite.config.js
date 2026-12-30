import { defineConfig, loadEnv } from 'vite';
import {privateMedia} from './scripts/private-media.mjs';
import react from '@vitejs/plugin-react';

// Older dev sessions may listen on all interfaces. Only serve media to this machine.
function localRequest(req) {
  return ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress)
    && /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/i.test(req.headers.host || '');
}

export default defineConfig({
  plugins:[react(),{
    name:'local-media',
    apply:'serve',
    async configureServer(server) {
      const directory=loadEnv(server.config.mode,process.cwd(),'PRIVATE_MEDIA_DIR').PRIVATE_MEDIA_DIR;
      if(!directory) return;
      const data=await privateMedia(directory);
      server.middlewares.use((req,res,next)=>{
        if(req.url!=='/local-media.js') return next();
        if(!localRequest(req) || req.headers['sec-fetch-site']!=='same-origin') {
          res.writeHead(403).end();
          return;
        }
        res.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'no-store','Cross-Origin-Resource-Policy':'same-origin'});
        res.end(data);
      });
    },
    transformIndexHtml(html,ctx) {
      if(ctx.server && loadEnv(ctx.server.config.mode,process.cwd(),'PRIVATE_MEDIA_DIR').PRIVATE_MEDIA_DIR)
        return html.replace('</head>','<script src="/local-media.js"></script></head>');
    },
  }], base:'./',
  server:{host:'127.0.0.1',port:4398},
  // Only bundle referenced assets. The old photo library stays on disk.
  build:{copyPublicDir:false},
});
