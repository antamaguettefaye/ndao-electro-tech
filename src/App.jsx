import {useEffect,useRef,useState} from 'react';
import {Routes,Route,NavLink,Link,useParams,useLocation} from 'react-router-dom';
import {WA,PHONES,EMAIL,SOCIAL,hero,team,services} from './data.js';
import {products,categories,brands} from './produits.js';
import {applyMeta} from './seo.js';
import {home as homePhotos,about as aboutPhotos,realisations as realPhotos} from './photos.js';

const Img=({src,alt="",className=""})=>{const[e,setE]=useState(false);
 return e?<div className={"ph "+className}><span>{src}</span></div>:<img className={className} src={"/images/"+src} alt={alt} loading="lazy" onError={()=>setE(true)}/>};

const Reveal=({children,d=0,as:T="div",className=""})=>{const r=useRef();
 useEffect(()=>{const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){r.current.classList.add("in");o.disconnect()}},{threshold:.15});o.observe(r.current);return()=>o.disconnect()},[]);
 return <T ref={r} className={"rv "+className} style={{"--d":d+"ms"}}>{children}</T>};

const Icon=({n})=>({wa:<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.800 14.200c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.100-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-4.900-4.300-5-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .500l-.4.600-.4.400c-.1.200-.3.400-.1.700.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.7-.1l1-1.200c.2-.3.400-.2.700-.1l2 1c.3.100.5.200.5.300.1.200.1.800-.1 1.500Z"/></svg>,
fb:<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.6.4-1 1-1h2V2h-3a4 4 0 0 0-4 4v2H8v3h2v11h4V11h3l1-3h-4Z"/></svg>,
tt:<svg viewBox="0 0 24 24"><path d="M16 2h-3v13a3 3 0 1 1-3-3V9a6 6 0 1 0 6 6V9a7 7 0 0 0 4 1V7a4 4 0 0 1-4-4V2Z"/></svg>,
ig:<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9Zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Zm5.300-3.300a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200Z"/></svg>}[n]);

const Socials=()=><div className="soc">{[["fb","facebook","Facebook"],["tt","tiktok","TikTok"],["ig","instagram","Instagram"]].map(([i,k,l])=><a key={k} href={SOCIAL[k]} target="_blank" rel="noreferrer" aria-label={l}><Icon n={i}/></a>)}</div>;

function Layout({children}){const[o,setO]=useState(false);const{pathname}=useLocation();
 useEffect(()=>{setO(false);window.scrollTo(0,0);applyMeta(pathname,services)},[pathname]);
 const L=[["/","Accueil"],["/services","Nos services"],["/equipements","Équipements"],["/realisations","Réalisations"],["/a-propos","À propos"],["/contact","Contact"]];
 return <>
 <header className="hd"><Link to="/" className="brand"><Img src="logo.png" alt="Ndao Electro-Tech" className="logo"/><b>NDAO <i>ELECTRO-TECH</i></b></Link>
  <nav className={o?"open":""}>{L.map(([to,t])=><NavLink key={to} to={to} end={to==="/"}>{t}</NavLink>)}<Link className="btn sm" to="/devis">Demander un devis</Link></nav>
  <button className="burger" aria-label="Menu" onClick={()=>setO(!o)}><span/><span/><span/></button></header>
 <main>{children}</main>
 <footer className="ft"><div className="wrap fg">
  <div><b className="fb">NDAO <i>ELECTRO-TECH</i></b><p>Électrotech, informatique et électricité générale. Une seule équipe pour vos installations.</p><Socials/></div>
  <div><h4>Services</h4>{services.slice(0,6).map(s=><Link key={s.slug} to={"/services/"+s.slug}>{s.title}</Link>)}</div>
  <div><h4>Navigation</h4>{L.map(([to,t])=><Link key={to} to={to}>{t}</Link>)}</div>
  <div><h4>Contact</h4>{PHONES.map(([t,h])=><a key={h} href={"tel:"+h}>{t}</a>)}<a href={"mailto:"+EMAIL}>{EMAIL}</a></div></div>
  <p className="cp">© {new Date().getFullYear()} Ndao Electro-Tech. Tous droits réservés.</p></footer>
 <a className="wafab" href={`https://wa.me/${WA}?text=${encodeURIComponent("Bonjour Ndao Electro-Tech, j'ai besoin d'un renseignement.")}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon n="wa"/><span>WhatsApp</span></a></>}

function QuoteForm({slug=""}){const[f,setF]=useState({service:slug,nom:"",tel:"",msg:""});const set=k=>e=>setF({...f,[k]:e.target.value});
 const s=services.find(x=>x.slug===f.service);
 const txt=`Demande de devis - Ndao Electro-Tech\nService : ${s?s.title:"Non précisé"}\nNom : ${f.nom}\nTéléphone : ${f.tel}\nBesoin : ${f.msg}`;
 const ok=f.nom&&f.tel&&f.msg;
 return <form className="qf" onSubmit={e=>e.preventDefault()}>
  <label>Service<select value={f.service} onChange={set("service")}><option value="">Choisir un service</option>{services.map(x=><option key={x.slug} value={x.slug}>{x.title}</option>)}</select></label>
  <label>Votre nom<input value={f.nom} onChange={set("nom")} placeholder="Prénom et nom"/></label>
  <label>Téléphone<input value={f.tel} onChange={set("tel")} placeholder="77 000 00 00" inputMode="tel"/></label>
  <label>Votre besoin<textarea rows="4" value={f.msg} onChange={set("msg")} placeholder="Décrivez les travaux, le lieu, les dimensions…"/></label>
  <div className="qb"><a className={"btn wa"+(ok?"":" off")} href={ok?`https://wa.me/${WA}?text=${encodeURIComponent(txt)}`:undefined} target="_blank" rel="noreferrer"><Icon n="wa"/>Envoyer sur WhatsApp</a>
  <a className={"btn out"+(ok?"":" off")} href={ok?`mailto:${EMAIL}?subject=${encodeURIComponent("Demande de devis - "+(s?s.title:"Général"))}&body=${encodeURIComponent(txt)}`:undefined}>Envoyer par email</a></div>
  {!ok&&<small>Remplissez le nom, le téléphone et le besoin pour activer l'envoi.</small>}</form>}

const Page=({t,p})=><section className="ph-hero"><div className="wrap"><h1 className="in">{t}</h1><p>{p}</p></div></section>;

function Home(){const[i,setI]=useState(0);const[v,setV]=useState(true);
 useEffect(()=>{const t=setInterval(()=>setI(x=>(x+1)%hero.length),5500);return()=>clearInterval(t)},[]);
 return <>
 <section className="hero"><div className="wrap hg"><div className="hc"><p className="kick a1">Dakar · Sénégal</p>
   <h1><span className="a2">Électricité,</span> <span className="a3">froid et climatisation,</span> <span className="a4">informatique.</span></h1>
   <p className="lead a5">Une seule équipe pour installer, dépanner et entretenir. Demandez votre devis, nous répondons directement sur WhatsApp.</p>
   <div className="cta a6"><Link className="btn" to="/devis">Demander un devis</Link><Link className="btn out lt" to="/services">Voir nos services</Link></div></div>
  <div className="hm a3">{v?<video src="/images/presentation.mp4" poster="/images/presentation-poster.jpg" autoPlay muted loop playsInline preload="metadata" onError={()=>setV(false)}/>:<>{hero.map((h,k)=><Img key={h} src={h} className={"slide"+(k===i?" on":"")}/>)}<div className="dots">{hero.map((_,k)=><button key={k} className={k===i?"on":""} onClick={()=>setI(k)} aria-label={"Photo "+(k+1)}/>)}</div></>}</div></div></section>
 <div className="strip"><div className="wrap"><span>10 domaines d'expertise</span><span>Devis gratuit</span><span>Réponse directe sur WhatsApp</span><span>Intervention à Dakar</span></div></div>
 <section className="sec wrap"><Reveal><h2>Ce que nous faisons pour vous</h2></Reveal>
  <div className="grid">{services.map((s,k)=><Reveal key={s.slug} d={(k%3)*120}><Link to={"/services/"+s.slug} className="tile"><h3>{s.title}</h3><p>{s.short}</p><em>Voir le service</em></Link></Reveal>)}</div></section>
 <section className="sec dark"><div className="wrap"><Reveal><h2>L'équipe sur le terrain</h2><p className="sub">Des techniciens sur chantier, du dépannage à l'installation complète.</p></Reveal></div>
  <div className="marq"><div>{[...homePhotos,...homePhotos].map((t,k)=><Img key={k} src={t} alt="Équipe au travail"/>)}</div></div></section>
 <Brands/>
 <section className="sec wrap why">{[["Un seul interlocuteur","Électricité, froid et informatique : vous n'appelez qu'une entreprise."],["Devis sur WhatsApp","Envoyez votre besoin et vos photos, nous revenons vers vous rapidement."],["Travail soigné","Matériel de qualité, installation propre et explications claires."],["Suivi après chantier","Entretien et dépannage pour que tout continue de fonctionner."]].map(([a,b],k)=><Reveal key={a} d={k*120}><h3>{a}</h3><p>{b}</p></Reveal>)}</section>
 <section className="sec wrap"><Reveal><h2>Comment ça se passe</h2></Reveal><ol className="steps">{[["Votre demande","Choisissez le service et décrivez votre besoin."],["Devis","Nous vous envoyons un devis clair."],["Intervention","Nos techniciens réalisent les travaux."],["Suivi","Entretien et assistance si besoin."]].map(([a,b],k)=><Reveal as="li" key={a} d={k*150}><b>{a}</b><span>{b}</span></Reveal>)}</ol></section>
 <section className="cta-band"><Reveal><h2>Un projet ? Un dépannage urgent ?</h2><div className="cta"><Link className="btn lt2" to="/devis">Demander un devis</Link><a className="btn out lt" href="tel:+221777470116">Appeler le 77 747 01 16</a></div></Reveal></section></>}

function Services(){return <><Page t="Nos services" p="Cliquez sur un service pour voir le détail et demander votre devis."/>
 <section className="sec wrap"><div className="grid">{services.map((s,k)=><Reveal key={s.slug} d={(k%3)*120}><Link to={"/services/"+s.slug} className="card"><Img src={s.img} alt={s.title}/><div><h3>{s.title}</h3><p>{s.short}</p><em>Détails et devis</em></div></Link></Reveal>)}</div></section></>}

function Service(){const{slug}=useParams();const s=services.find(x=>x.slug===slug);if(!s)return <NotFound/>;
 return <><Page t={s.title} p={s.short}/><section className="sec wrap two">
  <Reveal><Img src={s.img} alt={s.title} className="big"/><h2>Ce que comprend ce service</h2><ul className="tick">{s.items.map(x=><li key={x}>{x}</li>)}</ul></Reveal>
  <Reveal d={150}><div className="box"><h2>Demander un devis</h2><QuoteForm slug={s.slug}/></div></Reveal></section></>}

function Devis(){return <><Page t="Demander un devis" p="Gratuit et sans engagement. Votre demande arrive directement sur WhatsApp ou par email."/><section className="sec wrap narrow"><div className="box"><QuoteForm/></div></section></>}

function About(){return <><Page t="À propos" p="Ndao Electro-Tech : électrotech, informatique et électricité générale."/>
 <section className="sec wrap two"><Reveal><h2>Une équipe polyvalente</h2><p>Ndao Electro-Tech intervient chez les particuliers, commerces et entreprises pour l'électricité, le froid et la climatisation, l'informatique, les réseaux, la vidéosurveillance et l'énergie solaire.</p><p>Notre priorité : un travail propre, des délais tenus et un interlocuteur qui répond. Remplacez ce texte par l'histoire de l'entreprise et les années d'expérience.</p></Reveal>
 <Reveal d={150}><Img src="dirigeant.jpg" alt="Le dirigeant" className="big"/></Reveal></section>
 <section className="sec dark"><div className="wrap"><Reveal><h2>Nos valeurs</h2></Reveal><div className="grid g4">{["Sérieux","Réactivité","Qualité","Proximité"].map((v,k)=><Reveal key={v} d={k*120}><div className="val"><h3>{v}</h3></div></Reveal>)}</div></div></section>
 <section className="sec wrap"><Reveal><h2>L'équipe en action</h2></Reveal><div className="gal">{aboutPhotos.map((t,k)=><Reveal key={t} d={(k%3)*100}><Img src={t} alt="Équipe au travail"/></Reveal>)}</div></section></>}

function Gallery(){const[z,setZ]=useState(null);return <><Page t="Nos réalisations" p="L'équipe sur plusieurs chantiers."/>
 <section className="sec wrap"><div className="gal">{realPhotos.map((t,k)=><Reveal key={t} d={(k%3)*100}><button className="gb" onClick={()=>setZ(t)}><Img src={t} alt="Chantier"/></button></Reveal>)}</div></section>
 {z&&<div className="lb" onClick={()=>setZ(null)}><Img src={z} alt="Chantier"/></div>}</>}

function Contact(){return <><Page t="Contact" p="Appelez, écrivez-nous sur WhatsApp ou envoyez votre demande."/>
 <section className="sec wrap two"><Reveal><h2>Nous joindre</h2><div className="ci">
  {PHONES.map(([t,h])=><a key={h} href={"tel:"+h}>Téléphone : <b>{t}</b></a>)}
  <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">WhatsApp : <b>77 747 01 16</b></a>
  <a href={"mailto:"+EMAIL}>Email : <b>{EMAIL}</b></a><span>Zone : Dakar et environs</span></div><Socials/></Reveal>
  <Reveal d={150}><div className="box"><h2>Envoyer une demande</h2><QuoteForm/></div></Reveal></section></>}


const BrandLogo=({b})=>{const[e,setE]=useState(false);return <div className="bl">{e?<span>{b.name}</span>:<img src={"/images/"+b.logo} alt={b.name} loading="lazy" onError={()=>setE(true)}/>}</div>};
const Brands=()=><section className="sec wrap brands"><Reveal><h2>Les marques avec lesquelles nous travaillons</h2><p className="sub">Du matériel fiable, choisi pour durer.</p></Reveal><Reveal d={120}><div className="bgrid">{brands.map(b=><BrandLogo key={b.name} b={b}/>)}</div></Reveal></section>;

function Products(){const[c,setC]=useState("Tous");const[q,setQ]=useState("");
 const list=products.filter(p=>(c==="Tous"||p.cat===c)&&(p.name+" "+p.desc+" "+(p.brand||"")).toLowerCase().includes(q.toLowerCase()));
 const msg=p=>"Bonjour Ndao Electro-Tech, je souhaite le prix et la disponibilité de : "+p.name+(p.brand?" ("+p.brand+")":"");
 return <><Page t="Nos équipements" p="Caméras, serrures magnétiques, alarmes, réseau, énergie et climatisation. Demandez le prix directement sur WhatsApp."/>
 <Brands/>
 <section className="sec wrap" style={{paddingTop:0}}><div className="tools"><div className="chips">{["Tous",...categories].map(x=><button key={x} className={x===c?"on":""} onClick={()=>setC(x)}>{x}</button>)}</div>
  <input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Rechercher un produit…" aria-label="Rechercher"/></div>
  <div className="grid">{list.map((p,k)=><Reveal key={p.name} d={(k%3)*100}><div className="card pc"><Img src={p.img} alt={p.name}/><div><small className="tag">{p.cat}{p.brand?" · "+p.brand:""}</small><h3>{p.name}</h3><p>{p.desc}</p>
   <div className="qb"><a className="btn wa sm" href={`https://wa.me/${WA}?text=${encodeURIComponent(msg(p))}`} target="_blank" rel="noreferrer"><Icon n="wa"/>Demander le prix</a><a className="btn out sm" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Demande de prix - "+p.name)}&body=${encodeURIComponent(msg(p))}`}>Email</a></div></div></div></Reveal>)}</div>
  {!list.length&&<p className="sub">Aucun produit trouvé. Écrivez-nous sur WhatsApp, nous avons peut-être ce qu'il vous faut.</p>}</section></>}

const NotFound=()=><section className="sec wrap"><h2>Page introuvable</h2><Link className="btn" to="/">Retour à l'accueil</Link></section>;

export default function App(){return <Layout><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/services/:slug" element={<Service/>}/><Route path="/equipements" element={<Products/>}/><Route path="/devis" element={<Devis/>}/><Route path="/a-propos" element={<About/>}/><Route path="/realisations" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></Layout>}
