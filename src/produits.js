// ===== ÉQUIPEMENTS : modifiez cette liste =====
// Marques : mettez le logo dans public/images/ (ex. marque-imou.png). Sans logo, le nom s'affiche en texte.
// Ajoutez vos autres marques en copiant une ligne.
export const brands=[
 {name:"Imou",logo:"marque-imou.png"},
  {name:"hikvision",logo:"marque-hikvision.png"},
{name:"Dahua",logo:"marque-dahua.png"},


{name:"Uniview (UNV)",logo:"marque-uniview.png"},


 // {name:"Autre marque",logo:"marque-autre.png"},
];
export const categories=["Vidéosurveillance","Contrôle d'accès","Alarme et sécurité","Réseau","Énergie","Climatisation"];
// img = nom de la photo dans public/images/ ; brand = marque (facultatif, ex. "Imou")
export const products=[
{name:"Caméra Wi-Fi intérieure",cat:"Vidéosurveillance",img:"produit-camera-interieure.jpg",desc:"Caméra rotative Wi-Fi, vision nocturne, suivi depuis le téléphone."},
{name:"Caméra extérieure",cat:"Vidéosurveillance",img:"produit-camera-exterieure.jpg",desc:"Caméra étanche avec vision de nuit pour cours, façades et parkings."},
{name:"Caméra dôme",cat:"Vidéosurveillance",img:"produit-camera-dome.jpg",desc:"Caméra discrète pour boutiques, bureaux et couloirs."},
{name:"Kit vidéosurveillance complet",cat:"Vidéosurveillance",img:"produit-kit-camera.jpg",desc:"Caméras, enregistreur, disque dur et câbles, installés par nos techniciens."},
{name:"Enregistreur NVR / DVR",cat:"Vidéosurveillance",img:"produit-enregistreur.jpg",desc:"Stockage des vidéos et accès à distance."},
{name:"Serrure magnétique",cat:"Contrôle d'accès",img:"produit-serrure-magnetique.jpg",desc:"Ventouse électromagnétique pour portes de bureaux, magasins et entrepôts."},
{name:"Lecteur de badge et clavier à code",cat:"Contrôle d'accès",img:"produit-lecteur-badge.jpg",desc:"Ouverture par badge, code ou empreinte."},
{name:"Portier vidéo",cat:"Contrôle d'accès",img:"produit-portier-video.jpg",desc:"Voyez et parlez au visiteur avant d'ouvrir."},
{name:"Alarme anti-intrusion",cat:"Alarme et sécurité",img:"produit-alarme.jpg",desc:"Centrale, détecteurs et sirène pour maison et commerce."},
{name:"Détecteur de fumée",cat:"Alarme et sécurité",img:"produit-detecteur-fumee.jpg",desc:"Détection précoce pour protéger vos locaux."},
{name:"Switch PoE",cat:"Réseau",img:"produit-switch.jpg",desc:"Alimente et relie vos caméras et bornes Wi-Fi avec un seul câble."},
{name:"Borne Wi-Fi",cat:"Réseau",img:"produit-borne-wifi.jpg",desc:"Wi-Fi stable pour bureaux, hôtels et commerces."},
{name:"Onduleur et batterie",cat:"Énergie",img:"produit-onduleur.jpg",desc:"Continuité de service pendant les coupures."},
{name:"Panneau solaire",cat:"Énergie",img:"produit-panneau-solaire.jpg",desc:"Production d'électricité solaire pour maison et entreprise."},
{name:"Climatiseur split",cat:"Climatisation",img:"produit-climatiseur.jpg",desc:"Plusieurs puissances disponibles, pose et garantie par nos soins."}];
