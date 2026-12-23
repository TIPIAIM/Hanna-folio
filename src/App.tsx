import cvUrl from '../resources/CV-Mamy-Hana-Soumah.docx?url'
import { useEffect, useRef, useState } from 'react'
import { Palette, Users, ArrowDownRight, ArrowLeft, ArrowUpRight, Camera, CalendarDays, Check, ChevronLeft, ChevronRight, Copy, Download, Globe2, GraduationCap, Mail, MapPin, Menu, MessageSquareText, Phone, X } from 'lucide-react'
import { coverage, categories, education, experiences, gallery, languages, profile, projects, skills, training, type Category, type Lang, type Localized, type Photo } from './data'

import { imageWidths } from './imageWidths'

const asset = (image: string, width: 'sm'|'lg' = 'lg') => `${import.meta.env.BASE_URL}images/${image}-${width}.webp`
const icons = { design: Palette, team: Users, messages: MessageSquareText, camera: Camera, globe: Globe2, calendar: CalendarDays }
const nav = [
  ['about','À propos','About'], ['experience','Parcours','Career'], ['projects','Projets','Projects'], ['coverage','Reportages','Coverage'], ['gallery','Galerie','Gallery'],
] as const

function PhotoImage({name,alt,priority=false,position,fit,className='',sizes='(max-width: 700px) 100vw, 45vw'}:{name:string;alt:string;priority?:boolean;position?:string;fit?:'contain';className?:string;sizes?:string}) {
  const widths = imageWidths[name]
  const srcSet = widths && widths.sm !== widths.lg ? `${asset(name,'sm')} ${widths.sm}w, ${asset(name,'lg')} ${widths.lg}w` : undefined
  return <img className={className} src={asset(name,'lg')} srcSet={srcSet} sizes={sizes} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async" style={{objectPosition:position,objectFit:fit}} />
}

function App() {
  const [lang,setLang] = useState<Lang>(() => { try { return localStorage.getItem('hana-language') === 'en' ? 'en' : 'fr' } catch {return 'fr'} })
  const [menu,setMenu] = useState(false)
  const [active,setActive] = useState('')
  const [filter,setFilter] = useState<'all'|Category>('all')
  const [showAll,setShowAll] = useState(false)
  const [selected,setSelected] = useState<number|null>(null)
  const [copied,setCopied] = useState(false)
  const lightboxRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement|null>(null)
  const copyTimeout = useRef<number|undefined>(undefined)
  const t = (fr:string,en:string) => lang==='fr' ? fr : en
  const l = (value:Localized) => value[lang]
  const filtered = gallery.filter(photo => filter==='all'||photo.category===filter)
  const visible = showAll?filtered:filtered.slice(0,9)

  useEffect(() => {
    document.documentElement.lang=lang
    document.title = lang==='fr' ? 'Mamy Hana Soumah | Communication, médias et entrepreneuriat' : 'Mamy Hana Soumah | Communications, media and entrepreneurship'
    try { localStorage.setItem('hana-language',lang) } catch { /* storage optional */ }
  },[lang])
  useEffect(() => {
    if (profile.site && /^https?:\/\//.test(profile.site)) {
      const url=profile.site.replace(/\/$/,'')
      const link=document.createElement('link');link.rel='canonical';link.href=url;document.head.appendChild(link)
      const og=document.querySelector<HTMLMetaElement>('meta[property="og:image"]')
      if(og)og.content=url+'/images/hana-pro-lg.webp'
      return ()=>link.remove()
    }
  },[])
  useEffect(() => {
    const obs=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting) setActive(entry.target.id)
    },{rootMargin:'-24% 0px -56% 0px'})
    document.querySelectorAll('main section[id]').forEach(s=>obs.observe(s))
    return ()=>obs.disconnect()
  },[])
  useEffect(() => {
    const dialog=lightboxRef.current
    if (selected!==null && dialog && !dialog.open) {
      dialog.showModal(); document.body.style.overflow='hidden'
    } else if (selected===null && dialog?.open) {
      dialog.close();document.body.style.overflow=''
      openerRef.current?.focus()
    }
  },[selected])
  useEffect(()=>()=>{document.body.style.overflow='';window.clearTimeout(copyTimeout.current)},[])
  useEffect(() => {
    function onKey(e:KeyboardEvent) {if(e.key==='Escape')setMenu(false)}
    window.addEventListener('keydown',onKey)
    return ()=>window.removeEventListener('keydown',onKey)
  },[])
  function openPhoto(i:number,e:React.MouseEvent<HTMLButtonElement>) {openerRef.current=e.currentTarget;setSelected(i)}
  function advance(direction:number) {setSelected(value=>value===null?null:(value+direction+filtered.length)%filtered.length)}
  async function copyEmail(){
    try {await navigator.clipboard.writeText(profile.email);setCopied(true);window.clearTimeout(copyTimeout.current);copyTimeout.current=window.setTimeout(()=>setCopied(false),2200)}
    catch {window.location.href='mailto:'+profile.email}
  }
  const selectFilter = (id:'all'|Category) => {setFilter(id);setShowAll(false);setSelected(null)}
  const currentPhoto = selected===null?null:filtered[selected]
  const galleryLabel = (p:Photo) => l(categories.find(cat=>cat.id===p.category)!.title)

  return <>
    <a className="skip-link" href="#main">{t('Aller au contenu','Skip to content')}</a>
    <header className="header">
      <div className="nav-shell">
        <a className="wordmark" href="#home" aria-label="Mamy Hana Soumah — accueil" onClick={()=>setMenu(false)}><span className="monogram">mh<span>.</span></span><span className="brand-name">Mamy Hana<br/>Soumah</span></a>
        <nav className="desktop-nav" aria-label={t('Navigation principale','Main navigation')}>
          {nav.map(([id,fr,en])=><a key={id} href={'#'+id} className={active===id?'active':''}>{t(fr,en)}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="lang" onClick={()=>setLang(lang==='fr'?'en':'fr')} title={t('Afficher en anglais','Show in French')} aria-label={t('Afficher en anglais','Show in French')}><Globe2 size={16} strokeWidth={1.8}/>{lang==='fr'?'EN':'FR'}</button>
          <a className="nav-contact" href="#contact">{t('Contact','Contact')} <ArrowUpRight size={16}/></a>
          <button className="menu-toggle" type="button" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu?t('Fermer le menu','Close navigation'):t('Ouvrir le menu','Open navigation')}>{menu?<X/>:<Menu/>}</button>
        </div>
      </div>
      {menu&&<nav className="mobile-nav" id="mobile-nav" aria-label={t('Navigation mobile','Mobile navigation')}>
        {nav.map(([id,fr,en])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{t(fr,en)}<ArrowUpRight size={20}/></a>)}
        <a href="#contact" onClick={()=>setMenu(false)}>{t('Contact','Contact')}<ArrowUpRight size={20}/></a>
      </nav>}
    </header>

    <main id="main">
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="kicker-line"/>{t('Communication, médias et entrepreneuriat','Communications, media and entrepreneurship')}</div>
          <h1>Mamy Hana<br/><span>Soumah<span className="hero-dot">.</span></span></h1>
          <p className="hero-statement">{t('Communicante et fondatrice de PLAYZONE','Communicator and founder of PLAYZONE')}</p>
          <p className="hero-description">{t('À Conakry, je travaille à la communication du Fonds d’Aide au Développement du Sport. Je réalise aussi des reportages photo et vidéo et j’accompagne les clubs dans la gestion de leurs réseaux sociaux.','I work in communications at the Sports Development Support Fund in Conakry. I also produce photo and video stories and manage social media for sports clubs.')}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn primary">{t('Mes réalisations','Explore my work')}<ArrowUpRight size={19}/></a>
            {profile.cvEnabled ? <a href={cvUrl} download="CV-Mamy-Hana-Soumah.docx" className="btn secondary"><Download size={18}/>{t('Télécharger mon CV','Download my CV')}</a> : <a href="#about" className="btn secondary">{t('Mon parcours','My background')}<ArrowDownRight size={18}/></a>}
          </div>
          <a className="text-link" href="#contact">{t('Me contacter','Contact me')} <ArrowUpRight size={17}/></a>
          <div className="hero-location"><MapPin size={17}/>{lang==='en'&&profile.city==='Conakry, Guinée'?'Conakry, Guinea':profile.city}</div>
        </div>
        <div className="hero-visual">
          <PhotoImage name={profile.portrait} alt={t('Portrait souriant de Mamy Hana Soumah','Smiling portrait of Mamy Hana Soumah')} priority position="65% 25%" sizes="(max-width: 767px) 100vw, 45vw"/>
          <div className="hero-photo-cover"/>
          <div className="hero-photo-caption"><span className="hero-photo-label">{t('Communication & médias','Communications & media')}</span><span>CONAKRY / GN</span></div>
          <div className="hero-mark" aria-hidden="true">mh<span>.</span></div>
        </div>
      </section>

      <div className="signature-strip">
        <div className="section-shell signature-inner">
          <span>{t('Communication institutionnelle','Institutional communications')}</span><i/>
          <span>{t('Média sportif','Sports media')}</span><i/>
          <span>{t('Événementiel','Events')}</span><i/>
          <span>{t('Stratégie digitale','Digital strategy')}</span>
        </div>
      </div>

      <section className="section-shell content-section about" id="about">
        <div className="about-photo">
          <PhotoImage name="hana-reportage" alt={t('Mamy Hana Soumah avec son appareil photo','Mamy Hana Soumah with her camera')} position="50% 35%"/>
          <div className="photo-tag"><Camera size={17}/>{t('Sur le terrain','In the field')}</div>
        </div>
        <div className="about-copy">
          <div className="eyebrow"><span/>{t('À propos','About me')}</div>
          <h2>{t('De la communication à l’entrepreneuriat','From communications to entrepreneurship')}</h2>
          <p className="lead">{t('J’ai créé PLAYZONE pour faire connaître les athlètes et montrer ce qui se passe sur le terrain.','I started PLAYZONE to introduce people to the athletes and show what happens on the field.')}</p>
          <p>{t('Diplômée de l’Université Mercure International en communication et journalisme, je couvre des compétitions et des événements culturels en Guinée. Chez PLAYZONE, je choisis les sujets avec mon équipe et je participe aux reportages, de la prise de vue au montage.','I studied communication and journalism at Université Mercure International and cover sports and cultural events in Guinea. At PLAYZONE, I work with my team to decide which stories to cover. I also shoot and edit footage.')}</p>
          <div className="about-meta">
            <div><span>{t('Basée à','Based in')}</span><strong>{lang==='en'&&profile.city==='Conakry, Guinée'?'Conakry, Guinea':profile.city}</strong></div>
            <div><span>{t('Spécialité','Specialty')}</span><strong>{t('Communication & sport','Communications & sport')}</strong></div>
          </div>
          {profile.cvEnabled&&<a className="text-link" href={cvUrl} download="CV-Mamy-Hana-Soumah.docx">{t('Télécharger mon CV','Download my CV')}<Download size={18}/></a>}
        </div>
      </section>

      <section className="expertise" aria-labelledby="expertise-title">
        <div className="section-shell content-section">
          <div className="section-heading">
            <div><div className="eyebrow"><span/>{t('Expertises','Expertise')}</div><h2 id="expertise-title">{t('Ce que je fais.','What I do.')}</h2></div>
            <p>{t('Selon les jours, je prépare un reportage, je rédige un courrier ou j’organise un événement sportif.','On any given day, I might be planning a story, drafting a letter or organising a sports event.')}</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill)=>{const Icon=icons[skill.icon as keyof typeof icons];return <article className="skill-card" key={skill.icon}><div className="skill-top"><Icon size={27} strokeWidth={1.7}/></div><h3>{l(skill.title)}</h3><p>{l(skill.desc)}</p></article>})}
          </div>
        </div>
      </section>

      <section className="section-shell content-section" id="experience">
        <div className="section-heading">
          <div><div className="eyebrow"><span/>{t('Parcours professionnel','Professional background')}</div><h2>{t('Mes expériences','Work experience')}</h2></div>
          <p>{t('J’ai travaillé dans la vente et la gestion de réseaux sociaux.','I worked in sales and social media.')}</p>
        </div>
        <div className="timeline">
          {experiences.map((e)=><article className="timeline-item" key={e.org}>
            <div className="time-col"><span className="time-date">{l(e.date)}</span></div>
            <div className="time-main"><span className="organization">{e.org}</span><h3>{l(e.role)}</h3><p>{l(e.description)}</p></div>
            {e.image?<div className={'time-image '+(e.image==='weekend-playzone'?'poster':'')}><PhotoImage name={e.image} alt={e.org} sizes="140px" position="50% 35%"/></div>:null}
          </article>)}
        </div>
      </section>

      <section className="project-section" id="projects">
        <div className="section-shell content-section">
          <div className="section-heading"><div className="eyebrow"><span/>{t('Projets & engagements','Projects & commitments')}</div><h2>{t('Les projets de PLAYZONE','PLAYZONE projects')}</h2></div>
          <div className="projects-grid">
            {projects.map((project)=><article className="project-card" key={project.id}>
              <div className="project-image"><PhotoImage name={project.image} alt={project.name} position={project.id==='fades'?'50% 25%':'50% 40%'} sizes="(max-width: 720px) 100vw, 33vw"/><span className="project-type">{l(project.type)}</span></div>
              <div className="project-info"><h3>{project.name}</h3><p>{l(project.desc)}</p><span className="project-detail">{l(project.detail)}</span></div>
            </article>)}
          </div>
          <a className="project-gallery-link" href="#gallery">{t('Voir les images de terrain','See the field photographs')}<ArrowDownRight size={18}/></a>
        </div>
      </section>

      <section className="section-shell content-section reports" id="coverage">
        <div className="eyebrow"><span/>{t('Reportages','Coverage')}</div>
        <h2>{t('Sport et culture en Guinée','Sport and culture in Guinea')}</h2>
        <div className="report-columns">
          <div>{coverage.map(item=><article key={item.name}><h3>{item.name}</h3><p>{l(item.service)}</p></article>)}</div>
          <aside>
            <h3>{t('Les clubs que j’accompagne','Clubs I work with')}</h3>
            <p>{t('Je gère leurs pages, je photographie les joueurs et je publie les résultats, les vidéos et les actualités des équipes.','I manage club pages, photograph players and share results, videos and team news.')}</p>
            <ul>{['DAB City','Jorfof Basket Club','HAC Basketball','TSK BC'].map(club=><li key={club}>{club}</li>)}</ul>
            <h3>{t('Autres engagements','Other involvement')}</h3>
            <p>{t('J’ai également contribué à la communication de FESTIBEG. Mon parcours dans le basketball passe aussi par le Magic Basket Club.','I also contributed to communications for FESTIBEG. My involvement in basketball includes Magic Basket Club.')}</p>
          </aside>
        </div>
      </section>

      <section className="section-shell content-section" id="gallery">
        <div className="section-heading">
          <div><div className="eyebrow"><span/>{t('Galerie','Gallery')}</div><h2>{t('Au bord du terrain','From the sidelines')}</h2></div>
          <p>{t('Quelques photos de matchs, des portraits et des affiches.','Match photos, portraits and posters.')}</p>
        </div>
        <div className="gallery-filters" aria-label={t('Filtrer les images','Filter photographs')}>
          {categories.map(cat=><button key={cat.id} className={filter===cat.id?'selected':''} onClick={()=>selectFilter(cat.id)} aria-pressed={filter===cat.id}>{l(cat.title)}</button>)}
        </div>
        <div className="gallery-grid">
          {visible.map((p,i)=><button className={'gallery-card '+(p.fit==='contain'?'gallery-poster':'')} type="button" key={p.image} onClick={e=>openPhoto(i,e)} aria-label={t('Agrandir : ','Enlarge: ')+l(p.title)}>
            <PhotoImage name={p.image} alt={l(p.title)} position={p.position} fit={p.fit} sizes="(max-width: 600px) 50vw, (max-width: 950px) 33vw, 25vw"/>
            <span className="gallery-card-overlay"><span>{galleryLabel(p)}<strong>{l(p.title)}</strong></span><ArrowUpRight size={19}/></span>
          </button>)}
        </div>
        {filtered.length>9&&<button className="btn secondary gallery-more" onClick={()=>setShowAll(!showAll)}>{showAll?t('Voir moins','Show less'):t('Voir toutes les photos','View all photographs')} <span>({filtered.length})</span>{showAll?<ArrowLeft size={18}/>:<ArrowDownRight size={18}/>}</button>}
      </section>

      <section className="education-section" id="education">
        <div className="section-shell content-section">
          <div className="section-heading"><div><div className="eyebrow"><span/>{t('Formation & langues','Education & languages')}</div><h2>{t('Mes études et mes langues','Education and languages')}</h2></div></div>
          <p className="tool-list"><strong>{t('Mes outils','My tools')}</strong> Canva · CapCut · Adobe Photoshop · Adobe Lightroom · DaVinci Resolve · WordPress</p>
          <div className="education-grid">
            <div className="education-panel"><h3><GraduationCap size={24}/>{t('Formation académique','Academic education')}</h3>{education.map(e=><article className="education-item" key={e.org}><span>{e.date}</span><strong>{l(e.title)}</strong><p>{e.org}</p></article>)}</div>
            <div className="education-panel"><h3><Globe2 size={22}/>{t('Langues','Languages')}</h3><div className="language-list">{languages.map(e=><div key={e.name.en}><strong>{l(e.name)}</strong><span>{l(e.level)}</span></div>)}</div></div>
            <div className="training-panel"><h3>{t('Formations complémentaires','Additional training')}</h3><div className="training-grid">{training.map(item=><article key={item.title.en}><strong>{l(item.title)}</strong><span>{[item.org,typeof item.date==='string'?item.date:l(item.date)].filter(Boolean).join(' · ')}</span></article>)}</div></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell content-section contact-grid">
          <div>
            <div className="eyebrow"><span/>{t('Contact','Contact')}</div>
            <h2>{t('Écrivez-moi','Get in touch')}</h2>
            <p>{t('Vous cherchez une collaboratrice en communication, une photographe pour votre événement ou un partenariat avec PLAYZONE ? Vous pouvez me joindre par mail ou par téléphone.','Looking for a communications professional, an event photographer or a partnership with PLAYZONE? Send me an email or give me a call.')}</p>
            {profile.email&&<a className="btn contact-cta" href={'mailto:'+profile.email}>{t('Écrivez-moi','Get in touch')}<ArrowUpRight size={20}/></a>}
          </div>
          <div className="contact-details">
            <div className="contact-row"><MapPin size={23}/><div><span>{t('Localisation','Location')}</span><strong>{lang==='en'&&profile.city==='Conakry, Guinée'?'Conakry, Guinea':profile.city}</strong></div></div>
            {profile.email&&<div className="contact-row email-row"><Mail size={23}/><div><span>Email</span><a href={'mailto:'+profile.email}>{profile.email}</a></div><button className="copy-btn" aria-label={t('Copier l’adresse e-mail','Copy email address')} onClick={copyEmail}>{copied?<Check size={19}/>:<Copy size={19}/>}</button><span className="sr-only" role="status">{copied?t('Adresse copiée','Email copied'):''}</span></div>}
            {profile.phone&&<div className="contact-row"><Phone size={23}/><div><span>{t('Téléphone','Phone')}</span><a href={'tel:'+profile.phone}>{profile.phone}</a></div></div>}
            {profile.cvEnabled&&<a className="contact-row" href={cvUrl} download="CV-Mamy-Hana-Soumah.docx"><Download size={23}/><div><span>{t('Document','Document')}</span><strong>{t('Télécharger mon CV','Download my CV')}</strong></div><ArrowUpRight size={17}/></a>}
          </div>
        </div>
      </section>
    </main>

    <footer><div className="section-shell footer-inner"><a className="footer-brand" href="#home">Mamy Hana Soumah<span>.</span></a><span>© {new Date().getFullYear()} · {t('Tous droits réservés','All rights reserved')}</span><a href="#home" className="back-top">{t('Retour en haut','Back to top')}<ArrowUpRight size={17}/></a></div></footer>

    <dialog ref={lightboxRef} className="lightbox" onCancel={e=>{e.preventDefault();setSelected(null)}} onKeyDown={e=>{if(e.key==='ArrowLeft')advance(-1);if(e.key==='ArrowRight')advance(1)}} onClick={e=>{if(e.target===e.currentTarget)setSelected(null)}} aria-label={t('Aperçu de la photographie','Photograph preview')}>
      {currentPhoto&&<div className="lightbox-inner"><button className="lightbox-close" onClick={()=>setSelected(null)} aria-label={t('Fermer','Close')} autoFocus><X/></button>
        <button className="lightbox-prev" onClick={()=>advance(-1)} aria-label={t('Précédente','Previous')}><ChevronLeft/></button>
        <div className="lightbox-photo"><img src={asset(currentPhoto.image)} alt={l(currentPhoto.title)}/><div className="lightbox-caption"><span>{l(currentPhoto.title)}</span><span>{(selected??0)+1} / {filtered.length}</span></div></div>
        <button className="lightbox-next" onClick={()=>advance(1)} aria-label={t('Suivante','Next')}><ChevronRight/></button>
      </div>}
    </dialog>
  </>
}
export default App
