// Draft legal copy for the privacy policy and terms of use (ht/fr/en).
// NOT legal advice: this text needs review by qualified counsel, and a
// named privacy officer with a published contact, before it is relied
// on. It describes only what the code actually does today (Jan 2027):
// free accounts, consent-gated Google AdSense, manual MonCash/NatCash,
// Twilio/Resend notifications only with opt-in consent, account
// deletion in the Account page. Bump LEGAL_VERSION on any change so
// the version a user accepted stays identifiable.
export const LEGAL_VERSION = '2027-01-01';

const S = (h, items) => ({ h, items });

export const PRIVACY = {
  ht: {
    title: 'Konfidansyalite',
    updated: 'Dènye mizajou',
    intro: 'Kay Ayiti respekte vi prive w. Politik sa a eksplike ki enfòmasyon pèsonèl nou kolekte, poukisa, ak dwa ou genyen — tankou dwa Lwa 25 Kebèk la bay. Se yon bouyon: li pa ranplase konsèy yon avoka.',
    sections: [
      S('Ki enfòmasyon nou kolekte', [
        'Kont: non konplè, non itilizatè, nimewo telefòn, imèl (si ou bay li), komin/depatman, ak foto pwofil si ou mete youn. Modpas ou pa janm kenbe an klè — sèlman yon kòd (hash) ki pwoteje.',
        'Anons: tit, pri, deskripsyon, foto ak videyo ou televèse. Yo vizib pou tout vizitè — pa mete enfòmasyon pèsonèl ou pa vle pataje ladan yo.',
        'Mesaj ak vizit: mesaj chat, nòt vokal, randevou vizit, rapò ou voye, ak konvèsasyon "Kontakte admin" lan.',
        'Kote: si ou peze bouton detekte kote a, navigatè w pataje kowòdone GPS ou pou nou pwopoze komin ou; ou ka toujou chwazi komin ou alamen. Nou pa swiv kote w an kontinyèl.',
        'Itilizasyon: koneksyon (login), vizit paj ak yon idantifyan vizitè anonim, pou sekirite ak estatistik senp.',
        'Peman: Kay Ayiti pa janm mande nimewo kat labank. Peman MonCash/NatCash verifye alamen; nou kenbe referans transfè a ak montan an nan rejis peman an.',
      ]),
      S('Poukisa nou itilize yo', [
        'Pou kreye kont ou, konekte w, montre anons ou yo, epi mete lokatè ak pwopriyetè an kontak (chat, vizit).',
        'Pou sekirite: anpeche fwod ak abi, epi sispann kont ki vyole règ konfyans yo.',
        'Pou notifikasyon deyò (SMS, WhatsApp, imèl) sèlman si ou bay konsantman w apa — gade seksyon notifikasyon an.',
        'Pou piblisite Google AdSense sèlman si ou bay konsantman maketing nan banyè cookies la. San konsantman w, AdSense pa chaje.',
      ]),
      S('Cookies ak teknoloji menm jan', [
        'Cookies nesesè: sesyon koneksyon ak lang ou chwazi a. Yo pa bezwen konsantman.',
        'Cookies maketing (Google AdSense) chaje sèlman apre konsantman w nan banyè a; ou ka refize epi sit la ap mache kanmenm.',
      ]),
      S('Ak ki moun nou pataje', [
        'Nou pa vann enfòmasyon pèsonèl ou.',
        'Founisè ki trete done pou nou, sèlman lè fonksyon an aktive: Twilio (SMS/WhatsApp), Resend (imèl), Google (AdSense, ak konsantman w), Cloudflare (rezo ak sekirite sit la). Si admin an aktive zouti redaksyon IA a, tèks konvèsasyon admin lan ka trete pa founisè IA a pou prepare repons.',
        'Lòt itilizatè wè sèlman sa ou pibliye: anons ou yo, non ou, ak mesaj ou voye ba yo. Nimewo telefòn ou pa parèt piblikman.',
        'Done yo ka trete deyò Kebèk (pa egzanp Ayiti, Kanada, Etazini) kote sèvè ak founisè nou yo ye; lwa lòt kote sa yo ka aplike.',
      ]),
      S('Konbyen tan nou kenbe yo', [
        'Done kont ak anons yo rete toutotan kont ou egziste. Ou ka efase kont ou nenpòt lè nan paj Kont lan: anons, mesaj, vizit ak notifikasyon ou yo efase.',
        'Rejis peman ak odit yo ka rete apre efasman kont lan, paske se rejis lajan; yo pa sèvi pou maketing.',
      ]),
      S('Dwa ou (Lwa 25 Kebèk ak lwa ki sanble)', [
        'Ou ka mande aksè ak enfòmasyon pèsonèl nou gen sou ou, mande korije yo, mande efase yo, epi retire konsantman w (notifikasyon, cookies) nenpòt lè.',
        'Ou ka mande yon kopi enfòmasyon ou bay nou yo nan yon fòma estriktire ki kouran (pòtabilite), nan limit lwa a prevwa.',
        'Pou egzèse dwa sa yo, kontakte admin an nan aplikasyon an ("Kontakte admin" nan paj Kont lan). N ap reponn nan 30 jou, jan Lwa 25 mande a.',
        'Si ou pa satisfè, ou ka pote plent bay Commission d’accès à l’information du Québec (CAI).',
        'Si yon ensidan sekirite mete enfòmasyon w an danje grav, n ap avèti w ak otorite yo jan lwa a mande a.',
      ]),
      S('Timoun: 14 an oswa plis', [
        'Ou dwe gen omwen 14 an pou kreye yon kont Kay Ayiti. Anba Lwa 25 Kebèk, konsantman pou yon timoun ki poko gen 14 an dwe soti nan paran oswa titè a; nou pa kolekte enfòmasyon timoun ki poko gen 14 an espre. Menm jan, anba COPPA Etazini, nou pa kolekte enfòmasyon timoun ki poko gen 13 an espre.',
        'Si ou se paran epi ou kwè pitit ou kreye yon kont, kontakte admin an epi n ap efase kont lan ak done l yo.',
      ]),
      S('Notifikasyon: konsantman ak STOP', [
        'Notifikasyon deyò (SMS, WhatsApp, imèl) voye sèlman si ou koche kaz konsantman an lè w enskri, oswa si ou aktive l nan paj Kont lan. San konsantman, sèlman notifikasyon anndan aplikasyon an mache.',
        'Ou ka retire konsantman w nenpòt lè nan paj Kont lan, oswa reponn STOP nan yon SMS/WhatsApp. Retire konsantman pa efase kont ou.',
      ]),
      S('Chanjman ak kontak', [
        'Si politik sa a chanje anpil, n ap mete dat la ajou epi avèti w nan aplikasyon an anvan chanjman an aplike.',
        'Kesyon sou vi prive: kontakte admin an nan aplikasyon an ("Kontakte admin").',
      ]),
    ],
    back: 'Tounen',
    otherLabel: 'Kondisyon itilizasyon',
  },
  fr: {
    title: 'Confidentialité',
    updated: 'Dernière mise à jour',
    intro: 'Kay Ayiti respecte votre vie privée. Cette politique explique quels renseignements personnels nous recueillons, pourquoi, et vos droits — dont ceux de la Loi 25 du Québec. C’est un brouillon : il ne remplace pas l’avis d’un avocat.',
    sections: [
      S('Ce que nous recueillons', [
        'Compte : nom complet, nom d’utilisateur, numéro de téléphone, courriel (si vous le fournissez), commune/département, et photo de profil si vous en ajoutez une. Votre mot de passe n’est jamais conservé en clair — seulement un hachage protégé.',
        'Annonces : titre, prix, description, photos et vidéos téléversées. Elles sont visibles par tous les visiteurs — n’y incluez pas de renseignements personnels que vous ne voulez pas partager.',
        'Messages et visites : messages de clavardage, notes vocales, rendez-vous de visite, signalements, et la conversation « Contacter l’admin ».',
        'Localisation : si vous touchez le bouton de détection, votre navigateur partage vos coordonnées GPS pour proposer votre commune; vous pouvez toujours la choisir manuellement. Nous ne suivons pas votre position en continu.',
        'Utilisation : connexions, visites de pages avec un identifiant visiteur anonyme, pour la sécurité et des statistiques simples.',
        'Paiements : Kay Ayiti ne demande jamais de numéro de carte bancaire. Les paiements MonCash/NatCash sont vérifiés manuellement; nous conservons la référence du transfert et le montant dans le registre des paiements.',
      ]),
      S('Pourquoi nous les utilisons', [
        'Pour créer votre compte, vous connecter, afficher vos annonces et mettre locataires et propriétaires en contact (clavardage, visites).',
        'Pour la sécurité : prévenir la fraude et les abus, et suspendre les comptes qui enfreignent les règles de confiance.',
        'Pour les notifications externes (SMS, WhatsApp, courriel) seulement si vous donnez un consentement distinct — voir la section notifications.',
        'Pour la publicité Google AdSense seulement si vous donnez votre consentement marketing dans la bannière de témoins. Sans votre consentement, AdSense ne se charge pas.',
      ]),
      S('Témoins (cookies)', [
        'Témoins nécessaires : session de connexion et langue choisie. Ils ne requièrent pas de consentement.',
        'Les témoins marketing (Google AdSense) ne se chargent qu’après votre consentement dans la bannière; vous pouvez refuser et le site fonctionne quand même.',
      ]),
      S('Avec qui nous partageons', [
        'Nous ne vendons pas vos renseignements personnels.',
        'Fournisseurs qui traitent des données pour nous, seulement quand la fonction est activée : Twilio (SMS/WhatsApp), Resend (courriel), Google (AdSense, avec votre consentement), Cloudflare (réseau et sécurité du site). Si l’admin active l’outil de rédaction IA, le texte de la conversation admin peut être traité par le fournisseur IA pour préparer une réponse.',
        'Les autres utilisateurs ne voient que ce que vous publiez : vos annonces, votre nom, et les messages que vous leur envoyez. Votre numéro de téléphone n’est pas affiché publiquement.',
        'Les données peuvent être traitées hors du Québec (par exemple en Haïti, au Canada, aux États-Unis) où se trouvent nos serveurs et fournisseurs; les lois de ces endroits peuvent s’appliquer.',
      ]),
      S('Combien de temps nous les conservons', [
        'Les données du compte et des annonces restent tant que votre compte existe. Vous pouvez supprimer votre compte en tout temps dans la page Compte : vos annonces, messages, visites et notifications sont supprimés.',
        'Les registres de paiements et d’audit peuvent subsister après la suppression du compte, car ce sont des registres financiers; ils ne servent pas au marketing.',
      ]),
      S('Vos droits (Loi 25 du Québec et lois semblables)', [
        'Vous pouvez demander l’accès aux renseignements personnels que nous détenons sur vous, leur rectification, leur suppression, et retirer votre consentement (notifications, témoins) en tout temps.',
        'Vous pouvez demander une copie des renseignements que vous nous avez fournis dans un format structuré et couramment utilisé (portabilité), dans les limites prévues par la loi.',
        'Pour exercer ces droits, contactez l’admin dans l’application (« Contacter l’admin », page Compte). Nous répondons dans les 30 jours, comme l’exige la Loi 25.',
        'Si vous n’êtes pas satisfait, vous pouvez porter plainte à la Commission d’accès à l’information du Québec (CAI).',
        'Si un incident de sécurité présente un risque sérieux pour vos renseignements, nous vous aviserons, ainsi que les autorités, comme la loi l’exige.',
      ]),
      S('Enfants : 14 ans et plus', [
        'Vous devez avoir au moins 14 ans pour créer un compte Kay Ayiti. Sous la Loi 25 du Québec, le consentement pour un enfant de moins de 14 ans doit venir du parent ou du tuteur; nous ne recueillons pas sciemment de renseignements d’enfants de moins de 14 ans. De même, sous la COPPA américaine, nous ne recueillons pas sciemment de renseignements d’enfants de moins de 13 ans.',
        'Si vous êtes un parent et croyez que votre enfant a créé un compte, contactez l’admin et nous supprimerons le compte et ses données.',
      ]),
      S('Notifications : consentement et STOP', [
        'Les notifications externes (SMS, WhatsApp, courriel) ne sont envoyées que si vous cochez la case de consentement à l’inscription, ou si vous l’activez dans la page Compte. Sans consentement, seules les notifications dans l’application fonctionnent.',
        'Vous pouvez retirer votre consentement en tout temps dans la page Compte, ou répondre STOP à un SMS/WhatsApp. Retirer votre consentement ne supprime pas votre compte.',
      ]),
      S('Changements et contact', [
        'Si cette politique change de façon importante, nous mettrons la date à jour et vous aviserons dans l’application avant que le changement s’applique.',
        'Questions sur la vie privée : contactez l’admin dans l’application (« Contacter l’admin »).',
      ]),
    ],
    back: 'Retour',
    otherLabel: 'Conditions d’utilisation',
  },
  en: {
    title: 'Privacy',
    updated: 'Last updated',
    intro: 'Kay Ayiti respects your privacy. This policy explains what personal information we collect, why, and your rights — including under Quebec’s Law 25. It is a draft: it does not replace advice from a lawyer.',
    sections: [
      S('What we collect', [
        'Account: full name, username, phone number, email (if you provide one), commune/department, and a profile photo if you add one. Your password is never kept in plain text — only a protected hash.',
        'Listings: title, price, description, photos and videos you upload. They are visible to every visitor — do not include personal information you do not want to share.',
        'Messages and visits: chat messages, voice notes, visit appointments, reports you send, and the “Contact admin” conversation.',
        'Location: if you tap the detect-location button, your browser shares GPS coordinates so we can suggest your commune; you can always pick it manually. We do not track your location continuously.',
        'Usage: sign-ins, page visits with an anonymous visitor id, for security and simple statistics.',
        'Payments: Kay Ayiti never asks for a bank card number. MonCash/NatCash payments are verified manually; we keep the transfer reference and amount in the payment ledger.',
      ]),
      S('Why we use it', [
        'To create your account, sign you in, show your listings, and put tenants and landlords in contact (chat, visits).',
        'For security: to prevent fraud and abuse, and to suspend accounts that break the trust rules.',
        'For external notifications (SMS, WhatsApp, email) only if you give separate consent — see the notifications section.',
        'For Google AdSense advertising only if you give marketing consent in the cookie banner. Without your consent, AdSense does not load.',
      ]),
      S('Cookies', [
        'Necessary cookies: sign-in session and chosen language. They need no consent.',
        'Marketing cookies (Google AdSense) load only after your consent in the banner; you can refuse and the site still works.',
      ]),
      S('Who we share with', [
        'We do not sell your personal information.',
        'Providers that process data for us, only when the feature is on: Twilio (SMS/WhatsApp), Resend (email), Google (AdSense, with your consent), Cloudflare (site network and security). If the admin enables the AI drafting tool, admin-chat text may be processed by the AI provider to prepare a reply.',
        'Other users see only what you publish: your listings, your name, and messages you send them. Your phone number is not shown publicly.',
        'Data may be processed outside Quebec (for example Haiti, Canada, the United States) where our servers and providers are; the laws of those places may apply.',
      ]),
      S('How long we keep it', [
        'Account and listing data stays while your account exists. You can delete your account at any time on the Account page: your listings, messages, visits and notifications are deleted.',
        'Payment and audit ledgers may remain after account deletion, because they are financial records; they are not used for marketing.',
      ]),
      S('Your rights (Quebec Law 25 and similar laws)', [
        'You can ask for access to the personal information we hold about you, ask us to correct it, ask us to delete it, and withdraw consent (notifications, cookies) at any time.',
        'You can ask for a copy of the information you gave us in a structured, commonly used format (portability), within the limits the law provides.',
        'To exercise these rights, contact the admin in the app (“Contact admin” on the Account page). We reply within 30 days, as Law 25 requires.',
        'If you are not satisfied, you can complain to Quebec’s Commission d’accès à l’information (CAI).',
        'If a security incident creates a serious risk to your information, we will notify you and the authorities as the law requires.',
      ]),
      S('Children: 14 and over', [
        'You must be at least 14 to create a Kay Ayiti account. Under Quebec Law 25, consent for a child under 14 must come from a parent or guardian; we do not knowingly collect information from children under 14. Likewise, under the US COPPA, we do not knowingly collect information from children under 13.',
        'If you are a parent and believe your child created an account, contact the admin and we will delete the account and its data.',
      ]),
      S('Notifications: consent and STOP', [
        'External notifications (SMS, WhatsApp, email) are sent only if you tick the consent box at signup, or turn it on on the Account page. Without consent, only in-app notifications work.',
        'You can withdraw consent at any time on the Account page, or reply STOP to an SMS/WhatsApp. Withdrawing consent does not delete your account.',
      ]),
      S('Changes and contact', [
        'If this policy changes materially, we will update the date and tell you in the app before the change applies.',
        'Privacy questions: contact the admin in the app (“Contact admin”).',
      ]),
    ],
    back: 'Back',
    otherLabel: 'Terms of use',
  },
};

export const TERMS = {
  ht: {
    title: 'Kondisyon itilizasyon',
    updated: 'Dènye mizajou',
    intro: 'Lè ou kreye yon kont oswa ou itilize Kay Ayiti, ou dakò ak kondisyon sa yo ak politik konfidansyalite a. Se yon bouyon: li pa ranplase konsèy yon avoka.',
    sections: [
      S('Ki moun ki ka itilize Kay Ayiti', [
        'Ou dwe gen omwen 14 an. Lè w enskri, ou konfime ou gen 14 an oswa plis.',
        'Bay enfòmasyon ki vre epi kenbe modpas ou an sekirite. Ou responsab sa k ap pase sou kont ou.',
      ]),
      S('Sa Kay Ayiti ye — ak sa li pa ye', [
        'Kay Ayiti se yon plas pou lokatè ak pwopriyetè jwenn youn lòt: anons, chat, ak randevou vizit. Kay Ayiti gratis pou tout moun; piblisite se sèl revni li.',
        'Kay Ayiti pa pati nan kontra lokasyon oswa vant ant itilizatè yo, epi li pa garanti anons, kay, oswa moun yo. Verifye kay la ak moun nan an pèsòn anvan ou peye nenpòt kòb.',
        'Kay Ayiti pa janm mande nimewo kat labank. Peman yo fèt pa MonCash/NatCash epi admin an verifye yo alamen.',
      ]),
      S('Règ anons ak konduit', [
        'Mete sèlman kay ou gen dwa mete, ak enfòmasyon ki vre: pri, kote, foto ki montre kay la tout bon.',
        'Pa fwod, pa anons fo, pa mande lajan davans pou yon kay ki pa egziste, pa harasman, pa kontni ilegal oswa ki vyole dwa lòt moun.',
        'Ou kenbe dwa sou foto ak tèks ou yo; ou bay Kay Ayiti pèmisyon montre yo sou sit la ak nan piblisite sit la toutotan anons lan an liy.',
      ]),
      S('Sispansyon ak efasman', [
        'Nou ka retire yon anons oswa sispann yon kont ki vyole kondisyon sa yo oswa règ konfyans yo. Ou ka kontakte admin an pou konteste yon sispansyon.',
        'Ou ka efase kont ou nenpòt lè nan paj Kont lan.',
      ]),
      S('Notifikasyon', [
        'Notifikasyon deyò (SMS, WhatsApp, imèl) voye sèlman ak konsantman w. Ou ka retire l nan paj Kont lan oswa reponn STOP. Gade politik konfidansyalite a.',
      ]),
      S('Limit responsablite', [
        'Sit la bay "jan li ye a". Nan limit lwa a pèmèt, Kay Ayiti pa responsab domaj ki soti nan anons, vizit, oswa akò ant itilizatè yo.',
        'Anyen nan kondisyon sa yo pa retire dwa konsomatè lwa a ba ou epi ou pa ka renonse.',
      ]),
      S('Chanjman ak lwa', [
        'Si kondisyon yo chanje anpil, n ap mete dat la ajou epi avèti w nan aplikasyon an. Kontinye itilize sit la apre sa vle di ou dakò.',
        'Kondisyon sa yo entèprete selon lwa Kebèk ak Kanada, san retire pwoteksyon obligatwa lwa kote ou rete a ba ou.',
      ]),
    ],
    back: 'Tounen',
    otherLabel: 'Konfidansyalite',
  },
  fr: {
    title: 'Conditions d’utilisation',
    updated: 'Dernière mise à jour',
    intro: 'En créant un compte ou en utilisant Kay Ayiti, vous acceptez ces conditions et la politique de confidentialité. C’est un brouillon : il ne remplace pas l’avis d’un avocat.',
    sections: [
      S('Qui peut utiliser Kay Ayiti', [
        'Vous devez avoir au moins 14 ans. À l’inscription, vous confirmez avoir 14 ans ou plus.',
        'Fournissez des renseignements exacts et gardez votre mot de passe en sécurité. Vous êtes responsable de ce qui se passe sur votre compte.',
      ]),
      S('Ce que Kay Ayiti est — et n’est pas', [
        'Kay Ayiti est un lieu où locataires et propriétaires se trouvent : annonces, clavardage et rendez-vous de visite. Kay Ayiti est gratuit pour tout le monde; la publicité est son seul revenu.',
        'Kay Ayiti n’est pas partie au bail ou à la vente entre utilisateurs, et ne garantit ni les annonces, ni les maisons, ni les personnes. Vérifiez la maison et la personne en personne avant de payer quoi que ce soit.',
        'Kay Ayiti ne demande jamais de numéro de carte bancaire. Les paiements se font par MonCash/NatCash et sont vérifiés manuellement par l’admin.',
      ]),
      S('Règles des annonces et conduite', [
        'Publiez seulement des maisons que vous avez le droit de publier, avec des renseignements exacts : prix, lieu, photos qui montrent la vraie maison.',
        'Pas de fraude, pas de fausses annonces, pas de demande d’argent d’avance pour une maison inexistante, pas de harcèlement, pas de contenu illégal ou qui viole les droits d’autrui.',
        'Vous gardez vos droits sur vos photos et textes; vous donnez à Kay Ayiti la permission de les afficher sur le site et dans la promotion du site tant que l’annonce est en ligne.',
      ]),
      S('Suspension et suppression', [
        'Nous pouvons retirer une annonce ou suspendre un compte qui enfreint ces conditions ou les règles de confiance. Vous pouvez contacter l’admin pour contester une suspension.',
        'Vous pouvez supprimer votre compte en tout temps dans la page Compte.',
      ]),
      S('Notifications', [
        'Les notifications externes (SMS, WhatsApp, courriel) ne sont envoyées qu’avec votre consentement. Vous pouvez le retirer dans la page Compte ou répondre STOP. Voir la politique de confidentialité.',
      ]),
      S('Limite de responsabilité', [
        'Le site est fourni « tel quel ». Dans les limites permises par la loi, Kay Ayiti n’est pas responsable des dommages découlant des annonces, visites ou ententes entre utilisateurs.',
        'Rien dans ces conditions ne retire les droits de consommateur que la loi vous donne et auxquels vous ne pouvez renoncer.',
      ]),
      S('Changements et loi applicable', [
        'Si les conditions changent de façon importante, nous mettrons la date à jour et vous aviserons dans l’application. Continuer à utiliser le site ensuite vaut acceptation.',
        'Ces conditions s’interprètent selon les lois du Québec et du Canada, sans retirer les protections obligatoires des lois de votre lieu de résidence.',
      ]),
    ],
    back: 'Retour',
    otherLabel: 'Confidentialité',
  },
  en: {
    title: 'Terms of use',
    updated: 'Last updated',
    intro: 'By creating an account or using Kay Ayiti, you agree to these terms and the privacy policy. This is a draft: it does not replace advice from a lawyer.',
    sections: [
      S('Who can use Kay Ayiti', [
        'You must be at least 14. At signup, you confirm you are 14 or older.',
        'Give accurate information and keep your password safe. You are responsible for what happens on your account.',
      ]),
      S('What Kay Ayiti is — and is not', [
        'Kay Ayiti is a place for tenants and landlords to find each other: listings, chat, and visit appointments. Kay Ayiti is free for everyone; advertising is its only revenue.',
        'Kay Ayiti is not a party to any lease or sale between users, and does not guarantee listings, homes, or people. Verify the home and the person in person before paying anything.',
        'Kay Ayiti never asks for a bank card number. Payments are by MonCash/NatCash and are verified manually by the admin.',
      ]),
      S('Listing and conduct rules', [
        'Post only homes you have the right to post, with accurate information: price, place, photos that show the real home.',
        'No fraud, no fake listings, no asking for money up front for a home that does not exist, no harassment, no illegal content or content that violates others’ rights.',
        'You keep your rights in your photos and text; you give Kay Ayiti permission to display them on the site and in promoting the site while the listing is live.',
      ]),
      S('Suspension and deletion', [
        'We may remove a listing or suspend an account that breaks these terms or the trust rules. You can contact the admin to contest a suspension.',
        'You can delete your account at any time on the Account page.',
      ]),
      S('Notifications', [
        'External notifications (SMS, WhatsApp, email) are sent only with your consent. You can withdraw it on the Account page or reply STOP. See the privacy policy.',
      ]),
      S('Liability limit', [
        'The site is provided “as is”. To the extent the law allows, Kay Ayiti is not liable for harm arising from listings, visits, or agreements between users.',
        'Nothing in these terms removes consumer rights the law gives you that you cannot waive.',
      ]),
      S('Changes and governing law', [
        'If the terms change materially, we will update the date and tell you in the app. Continuing to use the site after that means you agree.',
        'These terms are interpreted under the laws of Quebec and Canada, without removing mandatory protections of the laws where you live.',
      ]),
    ],
    back: 'Back',
    otherLabel: 'Privacy',
  },
};
