// ===== SEO : changez SITE par l'adresse définitive du site (sans "/" final) =====
export const SITE="https://anta-maguette-faye.vercel.app";
export const NAME="Ndao Electro-Tech";
const T=" | "+NAME;
const base={
"/":{t:"Ndao Electro-Tech | Électricité, froid et informatique à Dakar",d:"Électricité générale, climatisation, froid, informatique, réseaux, vidéosurveillance et énergie solaire à Dakar. Devis gratuit sur WhatsApp au 77 747 01 16."},
"/services":{t:"Nos services à Dakar : électricité, clim, informatique"+T,d:"Découvrez nos 10 services à Dakar : électricité, froid et climatisation, informatique, réseaux, vidéosurveillance, solaire, domotique. Devis gratuit."},
"/equipements":{t:"Caméras, serrures magnétiques et équipements à Dakar"+T,d:"Caméras de surveillance Imou, serrures magnétiques, alarmes, réseau, onduleurs et climatiseurs. Demandez le prix sur WhatsApp."},
"/realisations":{t:"Nos réalisations et chantiers"+T,d:"L'équipe Ndao Electro-Tech en action sur des chantiers d'électricité, de climatisation et d'installation informatique à Dakar."},
"/a-propos":{t:"À propos de Ndao Electro-Tech"+"",d:"Ndao Electro-Tech : une équipe polyvalente en électricité générale, froid, climatisation et informatique au Sénégal."},
"/contact":{t:"Contact et devis gratuit"+T,d:"Contactez Ndao Electro-Tech au 77 747 01 16 ou 76 345 78 85, par WhatsApp ou par email. Intervention à Dakar et environs."},
"/devis":{t:"Demander un devis gratuit"+T,d:"Décrivez votre besoin et recevez un devis gratuit par WhatsApp ou par email : électricité, climatisation, informatique, sécurité."}};
export function pageMeta(path,services){
 if(base[path])return base[path];
 const m=path.match(/^\/services\/(.+)$/);const s=m&&services.find(x=>x.slug===m[1]);
 if(s)return{t:s.title+" à Dakar"+T,d:s.short+" Devis gratuit sur WhatsApp au 77 747 01 16."};
 return base["/"];}
export function applyMeta(path,services){
 const m=pageMeta(path,services);document.title=m.t;
 const set=(sel,mk,attr,val)=>{let e=document.head.querySelector(sel);if(!e){e=document.createElement(mk);document.head.appendChild(e)}return e};
 let d=document.head.querySelector('meta[name=description]');if(!d){d=document.createElement('meta');d.name='description';document.head.appendChild(d)}d.content=m.d;
 let c=document.head.querySelector('link[rel=canonical]');if(!c){c=document.createElement('link');c.rel='canonical';document.head.appendChild(c)}c.href=SITE+(path==="/"?"/":path);
 const og=(p,v)=>{const e=document.head.querySelector(`meta[property="${p}"]`);if(e)e.content=v};og("og:title",m.t);og("og:description",m.d);og("og:url",c.href);}
