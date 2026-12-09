// Exécuté après "vite build" : crée une page HTML par adresse (titres/descriptions visibles par Google), sitemap.xml et robots.txt
import fs from 'fs';import path from 'path';
import {SITE,pageMeta} from '../src/seo.js';import {services} from '../src/data.js';
const tpl=fs.readFileSync('dist/index.html','utf8');
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const routes=["/","/services","/equipements","/realisations","/a-propos","/contact","/devis",...services.map(s=>"/services/"+s.slug)];
const day=new Date().toISOString().slice(0,10);
for(const r of routes){const m=pageMeta(r,services);
 const html=tpl.replaceAll("__TITLE__",esc(m.t)).replaceAll("__DESC__",esc(m.d)).replaceAll("__URL__",SITE+(r==="/"?"/":r)).replaceAll("__SITE__",SITE);
 const dir=path.join('dist',r==="/"?"":r);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);}
const pr=r=>r==="/"?"1.0":r.startsWith("/services/")?"0.7":"0.8";
fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r=>`<url><loc>${SITE}${r==="/"?"/":r}</loc><lastmod>${day}</lastmod><priority>${pr(r)}</priority></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log("SEO : "+routes.length+" pages, sitemap.xml et robots.txt créés pour "+SITE);
