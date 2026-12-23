export type Lang = 'fr' | 'en'
export type Localized = { fr: string; en: string }
export const tr = (fr: string, en: string): Localized => ({ fr, en })

export const profile = {
  name: 'Mamy Hana Soumah',
  email: import.meta.env.VITE_CONTACT_EMAIL ?? 'soumahhhhhhhh@mail.com',
  phone: import.meta.env.VITE_CONTACT_PHONE ?? '+224614995773',
  city: import.meta.env.VITE_CONTACT_CITY || 'Conakry, Guinée',
  cvEnabled: import.meta.env.VITE_SHOW_CV !== 'false',
  site: import.meta.env.VITE_SITE_URL || '',
  portrait: 'hana-pro',
}

export const experiences = [
  { org:'FADES', role:tr('Assistante en communication et relations publiques','Communications & public relations assistant'), date:tr('Depuis mars 2026','Since March 2026'), description:tr('Je rédige les courriers et les notes de service du Fonds. Je prépare aussi des propositions de partenariat et des dossiers de sponsoring.','I draft correspondence, internal notices, partnership proposals and sponsorship packages.'), image: 'hana-fades' },
  { org:'PLAYZONE', role:tr('Fondatrice & directrice','Founder & director'), date:tr('Depuis juin 2025','Since June 2025'), description:tr('Je dirige la rédaction, j’organise les tournages et je travaille avec nos partenaires.','I lead the editorial team, organise shoots and work with our partners.'), image:'reportage-terrain' },//
  { org:'WEEK-END PLAYZONE',role:tr('Commissaire générale','General commissioner'),date:tr('Éditions événementielles','Event editions'), description:tr('Je planifie les activités et je veille au bon déroulement du week-end.','I plan the activities and oversee the event throughout the weekend.'),image:'weekend-playzone' },
  { org:'2K STUDIO',role:tr('Community manager','Community manager'),date:tr('Octobre – mai','October – May'),description:tr('Je préparais les publications et j’échangeais avec les abonnés sur les réseaux sociaux.','I planned social media posts and talked with followers.'), image:null },
  { org:'GENIUSBET',role:tr('Commerciale','Sales representative'),date:tr('Juin – juillet 2024','June – July 2024'),description:tr('Je présentais les services aux nouveaux clients et je leur montrais comment les utiliser.','I introduced new customers to our services and showed them how to use them.'), image:null },
]

export const skills = [
  { icon:'messages', title:tr('Communication institutionnelle','Institutional communications'), desc:tr('Je prépare des plans de communication, des courriers et des dossiers de partenariat pour les institutions.','I develop communications plans and draft letters and partnership proposals for institutions.') },
  { icon:'globe', title:tr('Réseaux sociaux','Social media'), desc:tr('Je planifie les publications, j’échange avec les abonnés et je suis la portée des contenus.','I plan posts, talk with followers and track how far each post reaches.') },
  { icon:'camera', title:tr('Photo et vidéo','Photography and video'), desc:tr('Je photographie les rencontres, je filme les événements et je monte les reportages.','I photograph games, film events and edit video reports.') },
  { icon:'design', title:tr('Création graphique','Graphic design'), desc:tr('Je crée des affiches et des visuels pour les réseaux sociaux en respectant l’identité de chaque organisation.','I design posters and social media graphics that reflect each organisation’s identity.') },
  { icon:'team', title:tr('Entrepreneuriat','Entrepreneurship'), desc:tr('Je réunis une équipe, je recherche des partenaires et je coordonne le travail de chacun.','I build teams, find partners and coordinate everyone’s work.') },
  { icon:'calendar', title:tr('Événementiel','Events'), desc:tr('Je prépare la communication en amont et j’organise la couverture médiatique le jour de l’événement.','I plan publicity ahead of each event and coordinate media coverage on the day.') },
]

export const projects = [
  { id:'playzone', image:'objectif-sport', name:'PLAYZONE', type:tr('Média sportif','Sports media'), desc:tr('J’ai fondé PLAYZONE pour suivre le sport guinéen, avec une place particulière pour le basketball. Avec mon équipe, je prépare les reportages et les retransmissions en direct.','I founded PLAYZONE to cover sport in Guinea, especially basketball. My team and I produce features and live broadcasts.'), detail:tr('Plus de 100 000 abonnés','Over 100,000 followers') },
  { id:'weekend', image:'collectif', name:'WEEK-END PLAYZONE', type:tr('Commissaire générale','Event director'), desc:tr('Je coordonne le programme, la logistique et les partenaires du week-end. On y vient pour jouer au basket, découvrir le handibasket ou apprendre à créer des contenus sportifs.','I coordinate the programme, logistics and partners. People come to play basketball, try wheelchair basketball or learn to produce sports content.'), detail:tr('Formation, fitness et rencontres sportives','Workshops, fitness and games') },
  { id:'awards', image:'soiree-awards', name:'PLAYZONE AWARDS / ALL-STAR GAME', type:tr('Coordination sportive','Sports coordination'), desc:tr('Je prépare les nominations avec les clubs et les fédérations. Je coordonne aussi les préparatifs avec les athlètes et les partenaires.','I work with clubs and federations on nominations and coordinate preparations with athletes and partners.'), detail:tr('Distinctions du sport guinéen','Celebrating Guinean sport') },
]

export const coverage = [
    { name:'La couverture du FestibeG. ', service:tr('Coordinatrice de l’équipe de production et gestion des plateformes du Fades','Coordinator of the production team and platform management at Fades') },

  { name:'Jeux universitaires de Guinée', service:tr('Couverture des rencontres universitaires','University sports coverage') },
  { name:'Championnat guinéen de basketball', service:tr('Photos et vidéos des équipes et des matchs','Team and game photography and video') },
  { name:'Championnat guinéen de tennis de table', service:tr('Couverture de la compétition','Table tennis championship coverage') },
  { name:'Championnat guinéen de beach-volley', service:tr('Reportage photo et vidéo','Beach volleyball photography and video') },
  { name:'Between Us by The Future', service:tr('Couverture médiatique de l’événement','Event coverage') },
  { name:'Festival de Garba', service:tr('Création de contenus et reportage culturel','Content production and cultural reporting') },
]

export type Category = 'field'|'event'|'design'|'portrait'
export type Photo = { image:string; title:Localized; category: Category; fit?:'contain'; position?:string }
export const gallery: Photo[] = [
 {image:'objectif-sport',title:tr('Derrière l’objectif','Behind the lens'),category:'field',position:'50% 35%'},
 {image:'collectif',title:tr('Le sport rassemble','Sport brings people together'),category:'event'},
 {image:'all-star-game',title:tr('Affiche All Star Game','All Star Game poster'),category:'design',fit:'contain'},
 {image:'supporters',title:tr('L’énergie des supporters','The energy of the fans'),category:'field'},
 {image:'hana-pro',title:tr('Portrait professionnel','Professional portrait'),category:'portrait',position:'50% 20%'},
 {image:'basket-fauteuil',title:tr('Basketball en fauteuil','Wheelchair basketball'),category:'field'},
 {image:'weekend-playzone',title:tr('Week-end PLAYZONE','PLAYZONE weekend'),category:'design',fit:'contain'},
 {image:'celebration',title:tr('Un moment de célébration','A moment of celebration'),category:'event'},

 {image:'celebration1',title:tr('Un moment ','A moment '),category:'event'},
 {image:'celebration2',title:tr('Un moment','A moment '),category:'event'},
 {image:'celebration3',title:tr('Un moment ','A moment'),category:'event'},
 {image:'celebration4',title:tr('Un moment','A moment'),category:'event'},
 {image:'celebration5',title:tr('Un moment ','A moment '),category:'event'},
 {image:'celebration6',title:tr('Un moment','A moment '),category:'event'},
 {image:'celebration7',title:tr('Un moment ','A moment'),category:'event'},
//{image:'celebration8',title:tr('Un moment','A moment '),category:'event'},
 {image:'celebration9',title:tr('Un moment ','A moment'),category:'event'},
 {image:'celebration10',title:tr('Un moment','A moment'),category:'event'},
 {image:'celebration11',title:tr('Un moment ','A moment '),category:'event'},
 {image:'celebration12',title:tr('Un moment','A moment '),category:'event'},
 {image:'celebration13',title:tr('Un moment ','A moment'),category:'event'},
 



  {image:'reportage-terrain',title:tr('Reportage sur le terrain','Reporting from the field'),category:'field',position:'50% 25%'},

 {image:'soiree-awards',title:tr('Affiche Soirée Awards','Awards Night poster'),category:'design',fit:'contain'},
 {image:'football',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football1',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football2',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football3',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football4',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football5',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football6',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football7',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football8',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football9',title:tr('Au cœur du football','At the heart of football'),category:'field'},
 {image:'football10',title:tr('Au cœur du football','At the heart of football'),category:'field'},

 


 {image:'hana-fades',title:tr('Portrait en milieu professionnel','Portrait at work'),category:'portrait',position:'50% 30%'},
 {image:'equipe-basket',title:tr('Collectif sur le parquet','Team on the court'),category:'field'},
 {image:'partenariat-media',title:tr('Visuel de partenariat média','Media partnership visual'),category:'design',fit:'contain'},
 {image:'tribunes',title:tr('Ambiance des tribunes','Atmosphere in the stands'),category:'field'},
 {image:'hana-portrait',title:tr('Portrait studio','Studio portrait'),category:'portrait',position:'50% 22%'},

 


 {image:'jour-de-match',title:tr('Jour de match','Match day'),category:'field'},
 {image:'coulisses',title:tr('Les coulisses du reportage','Behind the scenes of reporting'),category:'field'},
 {image:'couverture',title:tr('Instant de reportage','A reporting moment'),category:'field'},
 {image:'regard',title:tr('Un regard sur le terrain','A view from the field'),category:'field'},
 {image:'hana-reportage',title:tr('Hana en reportage','Hana reporting'),category:'portrait'},
 {image:'hana-hero',title:tr('Portrait spontané','Candid portrait'),category:'portrait'},
]
export const categories: {id:'all'|Category; title:Localized}[] = [
 {id:'all',title:tr('Tout','All')},{id:'field',title:tr('Terrain','Field')},{id:'event',title:tr('Événements','Events')},{id:'design',title:tr('Créations','Design')},{id:'portrait',title:tr('Portraits','Portraits')}
]

export const education = [
 { title:tr('Licence en journalisme et communication','Bachelor’s degree in journalism and communication'),org:'Université Mercure International',date:'2022–2025'},
 { title:tr('Baccalauréat unique','Secondary school diploma'),org:'SEMYG 2 – Gbessia',date:'2021–2022'},
]
export const training = [
 { title:tr('Outils numériques et intelligence artificielle','Digital tools and artificial intelligence'),org:'',date:''},
 { title:tr('Community management','Community management'),org:'Orange Digital Center',date:tr('Juin 2025','June 2025')},
 { title:tr('Montage vidéo','Video editing'),org:'',date:tr('Mai 2025','May 2025')},
 { title:tr('WordPress','WordPress'),org:'Orange Digital Center',date:tr('21–24 octobre 2024','21–24 October 2024')},
 { title:tr('Techniques de montage de projets','Project development techniques'),org:'African Women’s Impact Day',date:tr('15–30 juillet 2024','15–30 July 2024')},
 { title:tr('Formation linguistique','Language training'),org:'CELPS',date:tr('Août–septembre 2024','August–September 2024')}
]
export const languages = [
 {name:tr('Français','French'),level:tr('Courant','Fluent')},
 {name:tr('Soussou','Susu'),level:tr('Langue maternelle','Native')},
 {name:tr('Malinké','Malinke'),level:tr('Intermédiaire','Intermediate')},
 {name:tr('Poular','Pular'),level:tr('Intermédiaire','Intermediate')},
]
