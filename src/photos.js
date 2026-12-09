// ===== PHOTOS : une photo = une seule page =====
// Écrivez ici les noms de vos fichiers (dans public/images/). Vous pouvez ajouter ou retirer des lignes.
// Règle : ne mettez jamais le même fichier dans deux listes, pour éviter les répétitions.
export const home=["equipe-1.jpg","equipe-2.jpg","equipe-3.jpg","equipe-4.jpg","equipe-5.jpg","equipe-6.jpg"];   // bandeau de l'accueil
export const about=["apropos-1.jpg","apropos-2.jpg","apropos-3.jpg"];                                           // page À propos
export const realisations=["realisation-1.jpg","realisation-2.jpg","realisation-3.jpg","realisation-4.jpg","realisation-5.jpg","realisation-6.jpg","realisation-7.jpg","realisation-8.jpg"]; // page Réalisations
// Alerte dans la console du navigateur si un fichier est utilisé deux fois
const all=[...home,...about,...realisations];const d=all.filter((x,i)=>all.indexOf(x)!==i);
if(d.length)console.warn("Photos en double dans photos.js :",[...new Set(d)]);
