import type { LegalContent } from './types';

const sq: LegalContent = {
  lastUpdatedLabel: 'Përditësuar së fundi',
  lastUpdated: '23 dhjetor 2026',
  backToHome: 'Kthehu në faqen kryesore',
  questionsTitle: 'Keni pyetje?',
  questionsText: 'Na shkruani në info@carmarket365.com dhe do t\u2019ju përgjigjemi sa më shpejt.',
  contactButton: 'Na kontaktoni',
  cookieSettingsButton: 'Cilësimet e cookies',

  privacy: {
    title: 'Politika e Privatësisë',
    subtitle: 'Cilat të dhëna personale mbledh CarMarket365, pse, kush i merr dhe cilat janë të drejtat tuaja.',
    sections: [
      {
        title: '1. Kush është përgjegjës për të dhënat tuaja',
        paragraphs: [
          'Faqja carmarket365.com dhe aplikacionet CarMarket365 drejtohen nga Car Market 365 LLC, 30 N Gould St Ste N, Sheridan, WY 82801, Shtetet e Bashkuara (numri i regjistrimit 2026-002070923). Ne jemi kontrolluesi i të dhënave personale të përshkruara në këtë politikë.',
          'Për çdo pyetje ose kërkesë për privatësinë, na shkruani në info@carmarket365.com.',
        ],
      },
      {
        title: '2. Cilat të dhëna mbledhim',
        items: [
          'Llogaria: emri, adresa e email-it, fjalëkalimi (ruhet vetëm në formë të koduar në një drejtim) dhe, nëse dëshironi, numri i telefonit dhe fotoja e profilit. Nëse hyni me Google ose Apple, marrim emrin, email-in dhe, te Google, foton e profilit.',
          'Llogaritë e tregtarëve: emri i biznesit, numri tatimor, adresa, qyteti, personi i kontaktit dhe numri i telefonit.',
          'Shpalljet: të dhënat e automjetit, çmimi, fotot, qyteti dhe të dhënat e kontaktit që zgjidhni t\u2019i shfaqni.',
          'Mesazhet dhe kërkesat: mesazhet që shkëmbeni me përdorues të tjerë dhe kërkesat që dërgoni për një shpallje (emri, email-i, telefoni, mesazhi).',
          'Aktiviteti: makinat e ruajtura, njoftimet e kërkimit, shpalljet që keni parë dhe cilësimet tuaja të gjuhës dhe njoftimeve.',
          'Të dhëna teknike: adresa IP, lloji i shfletuesit dhe pajisjes, faqja nga e cila erdhët te shpallja dhe shteti e qyteti i përafërt, kur shikoni një shpallje ose dërgoni një kërkesë. Adresën IP dhe të dhënat e shfletuesit i fshijmë nga këto regjistrime pas 90 ditësh.',
          'Vetëm në aplikacion: një token njoftimesh, që t\u2019ju njoftojmë për mesazhe të reja.',
          'Analitika: vetëm nëse pranoni cookies, Google Analytics regjistron cilat faqe vizitohen, llojin e pajisjes dhe vendndodhjen e përafërt (shihni Politikën e Cookies).',
        ],
      },
      {
        title: '3. Pse i përdorim dhe mbi çfarë baze ligjore',
        items: [
          'Për të mbajtur llogarinë tuaj, për të publikuar shpalljet, për të dorëzuar mesazhet dhe për t\u2019ju dërguar email-et e nevojshme (për shembull rivendosjen e fjalëkalimit ose njoftimin për mesazh të ri). Baza: zbatimi i kontratës me ju.',
          'Për sigurinë e platformës: mbrojtje nga spam-i dhe robotët me Google reCAPTCHA, kufizimi i përpjekjeve për hyrje, hetimi i raportimeve për mashtrim dhe abuzim. Baza: interesi ynë i ligjshëm për një treg të sigurt.',
          'Për t\u2019u treguar shitësve si ecin shpalljet e tyre (numri i shikimeve, ruajtjeve dhe kërkesave) dhe për të rregulluar gabimet. Baza: interesi ynë i ligjshëm.',
          'Për të matur përdorimin e faqes me Google Analytics dhe për të dërguar email-e marketingu. Baza: pëlqimi juaj, të cilin mund ta tërhiqni në çdo kohë.',
          'Për të përmbushur detyrimet ligjore, për shembull për t\u2019iu përgjigjur kërkesave të ligjshme të autoriteteve. Baza: detyrim ligjor.',
        ],
      },
      {
        title: '4. Çfarë është publike',
        paragraphs: [
          'Kur publikoni një shpallje, vizitorët e tjerë shohin të dhënat e automjetit, fotot, çmimin, qytetin dhe emrin e shitësit (ose të tregtarit). Numri juaj i telefonit shfaqet në shpallje kur vizitori klikon \u201cShfaq\u201d. Adresa juaj e email-it nuk shfaqet kurrë publikisht. Profilet e tregtarëve tregojnë emrin, adresën dhe të dhënat e kontaktit që ka dhënë tregtari.',
        ],
      },
      {
        title: '5. Kush i merr të dhënat tuaja',
        paragraphs: ['Ne nuk shesim të dhëna personale. I ndajmë vetëm me ofrues shërbimesh që i përpunojnë në emrin tonë:'],
        table: {
          head: ['Ofruesi', 'Për çfarë', 'Vendndodhja'],
          rows: [
            ['Vercel Inc.', 'Strehimi i faqes', 'SHBA dhe rrjet global serverësh'],
            ['Railway Corp.', 'Serverët e aplikacionit dhe baza e të dhënave', 'SHBA / BE'],
            ['Amazon Web Services', 'Ruajtja e fotove të shpalljeve dhe profileve', 'Stokholm, Suedi (BE)'],
            ['Resend Inc.', 'Dërgimi i email-eve', 'SHBA'],
            ['Google LLC', 'Mbrojtja nga spam-i reCAPTCHA, hyrja me Google dhe Google Analytics (vetëm me pëlqimin tuaj)', 'SHBA'],
            ['Apple Inc.', 'Hyrja me Apple (aplikacioni për iPhone)', 'SHBA'],
            ['Expo (650 Industries Inc.)', 'Njoftimet në aplikacione', 'SHBA'],
            ['Functional Software Inc. (Sentry)', 'Raportet e gabimeve, që t\u2019i rregullojmë', 'SHBA / BE'],
          ],
        },
        after: [
          'Disa nga këta ofrues ndodhen në Shtetet e Bashkuara. Kur të dhënat dalin nga vendi juaj, mbështetemi te kushtet e përpunimit të të dhënave të ofruesve, të cilat përfshijnë Klauzolat Standarde Kontraktuale të BE-së ose masa mbrojtëse të barasvlershme.',
          'Mund t\u2019i zbulojmë të dhënat edhe kur e kërkon ligji ose për t\u2019i mbrojtur përdoruesit nga mashtrimi.',
        ],
      },
      {
        title: '6. Sa kohë i ruajmë',
        items: [
          'Llogaria, shpalljet dhe mesazhet: për sa kohë ekziston llogaria juaj.',
          'Kur fshini llogarinë, fshijmë menjëherë profilin, shpalljet, fotot, makinat e ruajtura, njoftimet e kërkimit dhe bisedat tuaja. Kërkesat që keni dërguar mbeten te shitësi, por pa emrin dhe të dhënat tuaja të kontaktit.',
          'Adresa IP dhe të dhënat e shfletuesit te shikimet e shpalljeve dhe kërkesat: fshihen pas 90 ditësh.',
          'Kopjet rezervë mbishkruhen në ciklin e rregullt të kopjeve rezervë.',
        ],
      },
      {
        title: '7. Të drejtat tuaja',
        paragraphs: ['Ju keni të drejtë:'],
        items: [
          'të keni qasje në të dhënat tuaja dhe të merrni një kopje (përdoruesit privatë mund ta shkarkojnë nga paneli i tyre);',
          'të korrigjoni të dhënat e pasakta (shumicën mund t\u2019i ndryshoni vetë në profil);',
          'që të dhënat tuaja të fshihen (në carmarket365.com/delete-account ose në aplikacion);',
          'të kufizoni ose të kundërshtoni përpunimin që bazohet në interesin tonë të ligjshëm;',
          'të merrni të dhënat tuaja në një format të transferueshëm;',
          'ta tërhiqni pëlqimin në çdo kohë, për shembull përmes \u201cCilësimet e cookies\u201d në fund të çdo faqeje ose lidhjes së çabonimit në email-et e marketingut;',
          'të paraqisni ankesë te një autoritet për mbrojtjen e të dhënave: në Shqipëri te Komisioneri për të Drejtën e Informimit dhe Mbrojtjen e të Dhënave Personale (www.idp.al), në Maqedoninë e Veriut te Agjencia për Mbrojtjen e të Dhënave Personale (www.azlp.mk), ose te autoriteti i vendit ku jetoni.',
        ],
        after: ['Për të ushtruar cilëndo nga këto të drejta, shkruani në info@carmarket365.com. Përgjigjemi brenda një muaji.'],
      },
      {
        title: '8. Siguria',
        paragraphs: [
          'Të gjitha lidhjet me CarMarket365 janë të koduara (HTTPS). Fjalëkalimet ruhen vetëm në formë të koduar në një drejtim, qasja në bazën e të dhënave është e kufizuar te njerëzit që e drejtojnë shërbimin dhe përpjekjet për hyrje janë të kufizuara. Asnjë sistem nuk është plotësisht i sigurt; nëse ndodh një shkelje që ju prek, do t\u2019ju njoftojmë juve dhe autoritetet, siç e kërkon ligji.',
        ],
      },
      {
        title: '9. Fëmijët',
        paragraphs: ['CarMarket365 nuk është i destinuar për persona nën 18 vjeç dhe ata nuk mund të hapin llogari.'],
      },
      {
        title: '10. Ndryshimet e kësaj politike',
        paragraphs: [
          'Kur e ndryshojmë këtë politikë, përditësojmë datën në krye. Nëse ndryshimi është i rëndësishëm, do t\u2019i njoftojmë përdoruesit e regjistruar me email para se të hyjë në fuqi.',
        ],
      },
    ],
  },

  cookies: {
    title: 'Politika e Cookies',
    subtitle: 'Cilat cookies dhe teknologji të ngjashme përdor CarMarket365 dhe si i kontrolloni.',
    sections: [
      {
        title: '1. Çfarë janë cookies',
        paragraphs: [
          'Cookies janë skedarë të vegjël që një faqe interneti i ruan në shfletuesin tuaj. Përdorim edhe ruajtjen lokale të shfletuesit, e cila funksionon në mënyrë të ngjashme. Kjo politikë i mbulon të dyja.',
        ],
      },
      {
        title: '2. Cookies të domosdoshme (gjithmonë aktive)',
        paragraphs: ['Ato nevojiten që faqja të funksionojë dhe të jetë e sigurt, prandaj nuk kërkojnë pëlqimin tuaj:'],
        table: {
          head: ['Emri', 'Vendoset nga', 'Qëllimi', 'Ruhet për'],
          rows: [
            ['access_token', 'CarMarket365', 'Ju mban të identifikuar', '90 ditë ose deri në dalje'],
            ['_GRECAPTCHA', 'Google reCAPTCHA', 'Dallon njerëzit nga robotët e spam-it në formularë', '6 muaj'],
            ['carmarket365_cookie_consent (ruajtje lokale)', 'CarMarket365', 'Mban mend zgjedhjen tuaj për cookies', 'Derisa ta ndryshoni'],
            ['selectedLanguage (ruajtje lokale)', 'CarMarket365', 'Mban mend gjuhën tuaj', 'Derisa ta fshini'],
            ['cm365_geo (ruajtje lokale)', 'CarMarket365', 'Mban mend shtetin tuaj, për të zgjedhur gjuhën e duhur', '24 orë'],
            ['cm365_token, cm365_user (ruajtje lokale)', 'CarMarket365', 'Identifikimi juaj', 'Deri në dalje'],
            ['Elemente të tjera cm365_ dhe carmarket365_ (ruajtje lokale)', 'CarMarket365', 'Makinat e ruajtura para hyrjes, një shpallje e papërfunduar dhe sa herë kemi shfaqur një dritare kërcyese', 'Derisa t\u2019i fshini'],
          ],
        },
      },
      {
        title: '3. Cookies analitike (vetëm nëse pranoni)',
        paragraphs: ['Nëse klikoni \u201cPrano\u201d, ngarkojmë Google Analytics për të kuptuar si përdoret faqja:'],
        table: {
          head: ['Emri', 'Vendoset nga', 'Qëllimi', 'Ruhet për'],
          rows: [
            ['_ga', 'Google Analytics', 'Dallon vizitat nga i njëjti shfletues', '2 vjet'],
            ['_ga_<ID>', 'Google Analytics', 'Mban gjendjen e vizitës aktuale', '2 vjet'],
          ],
        },
        after: [
          'Google Analytics regjistron faqet e vizituara, llojin e pajisjes dhe të shfletuesit dhe vendndodhjen e përafërt. Google i përpunon këto të dhëna në Shtetet e Bashkuara. Nëse klikoni \u201cRefuzo\u201d, Google Analytics nuk ngarkohet fare.',
        ],
      },
      {
        title: '4. Pa cookies reklamuese',
        paragraphs: ['Nuk përdorim cookies për reklama, rimarketing ose gjurmim përmes rrjeteve sociale.'],
      },
      {
        title: '5. Ndryshimi i zgjedhjes',
        items: [
          'Klikoni \u201cCilësimet e cookies\u201d në fund të çdo faqeje që të shfaqet përsëri shiriti i cookies dhe ta ndryshoni zgjedhjen. Nëse e tërhiqni pëlqimin, ndalojmë Google Analytics dhe fshijmë cookies e tij.',
          'Cookies mund t\u2019i bllokoni ose fshini edhe në cilësimet e shfletuesit. Nëse bllokoni cookies të domosdoshme, hyrja në llogari nuk do të funksionojë.',
        ],
      },
    ],
  },

  terms: {
    title: 'Kushtet e Shërbimit',
    subtitle: 'Rregullat për përdorimin e CarMarket365. Lexojini para se të hapni llogari ose të publikoni një shpallje.',
    sections: [
      {
        title: '1. Kush jemi dhe çfarë mbulojnë këto kushte',
        paragraphs: [
          'CarMarket365 drejtohet nga Car Market 365 LLC, 30 N Gould St Ste N, Sheridan, WY 82801, Shtetet e Bashkuara. Këto kushte zbatohen për faqen carmarket365.com dhe aplikacionet CarMarket365. Duke përdorur CarMarket365, pranoni këto kushte dhe Politikën tonë të Privatësisë.',
        ],
      },
      {
        title: '2. Çfarë është CarMarket365',
        paragraphs: [
          'CarMarket365 është një treg online ku shitës privatë dhe tregtarë reklamojnë automjete dhe blerësit i kontaktojnë. Blerja, kërkimi dhe publikimi i shpalljeve janë falas.',
          'Ne nuk jemi palë në shitje. Nuk i zotërojmë, nuk i kontrollojmë dhe nuk garantojmë për automjetet dhe nuk e kontrollojmë çdo shpallje para se të publikohet. Kontrata për automjetin lidhet drejtpërdrejt mes blerësit dhe shitësit.',
        ],
      },
      {
        title: '3. Llogaria juaj',
        items: [
          'Duhet të jeni të paktën 18 vjeç për të hapur llogari.',
          'Jepni të dhëna të sakta dhe mbajini të përditësuara.',
          'Mbajeni fjalëkalimin të fshehtë. Ju jeni përgjegjës për gjithçka që ndodh në llogarinë tuaj.',
          'Funksionet e tregtarëve bëhen të disponueshme pasi ta miratojmë llogarinë e tregtarit. Mund ta refuzojmë një kërkesë, për shembull nëse të dhënat e biznesit nuk mund të konfirmohen.',
        ],
      },
      {
        title: '4. Rregullat për shpalljet',
        paragraphs: ['Kur publikoni një shpallje, konfirmoni se:'],
        items: [
          'automjeti ekziston, është i disponueshëm dhe keni të drejtë ta shisni;',
          'përshkrimi, çmimi, kilometrazhi, gjendja dhe historia janë të vërteta dhe nuk çorientojnë;',
          'fotot i keni bërë vetë ose keni leje t\u2019i përdorni.',
        ],
        after: [
          'Nuk lejohen: automjete të vjedhura ose me dokumente të rreme; kilometrazh i ndryshuar; shpallje të rreme ose të dyfishta; përmbajtje e paligjshme, fyese ose diskriminuese; spam dhe reklama për gjëra të tjera përveç automjeteve.',
        ],
      },
      {
        title: '5. Përmbajtja juaj',
        paragraphs: [
          'Ju mbeteni pronar i fotove dhe teksteve që ngarkoni. Na jepni një leje falas, jo ekskluzive, të vlefshme në mbarë botën, për t\u2019i ruajtur, shfaqur, për t\u2019u ndryshuar madhësinë dhe për t\u2019u vendosur vulë uji, si dhe për t\u2019i shfaqur në CarMarket365 dhe në lidhjet dhe pamjet paraprake të shpalljes suaj, për sa kohë shpallja është e publikuar dhe për një periudhë të shkurtër pas saj në kopjet rezervë.',
        ],
      },
      {
        title: '6. Mesazhet dhe kontakti',
        paragraphs: [
          'Mesazhet dhe të dhënat e kontaktit që shihni përdorini vetëm për të biseduar për automjetin përkatës. Ndalohen spam-i, ngacmimi dhe përpjekjet për t\u2019i drejtuar njerëzit te shërbime të rreme pagese ose dërgese.',
        ],
      },
      {
        title: '7. Siguria',
        paragraphs: [
          'Shikojeni automjetin personalisht, kontrolloni dokumentet dhe mos paguani kurrë paradhënie te dikush që nuk e keni takuar. Faqja Këshillat e Sigurisë shpjegon si t\u2019i njihni mashtrimet më të shpeshta.',
        ],
      },
      {
        title: '8. Raportimet dhe heqja',
        paragraphs: [
          'Mund të raportoni një shpallje, një përdorues ose një mesazh në info@carmarket365.com. E shqyrtojmë çdo raportim dhe përgjigjemi. Mund të heqim përmbajtje ose të pezullojmë një llogari që shkel këto kushte ose ligjin. Kur është e mundur, ju tregojmë arsyen dhe ju mund të përgjigjeni për ta kundërshtuar vendimin.',
        ],
      },
      {
        title: '9. Disponueshmëria',
        paragraphs: [
          'Përpiqemi që CarMarket365 të jetë i disponueshëm, por nuk mund të premtojmë se do të funksionojë gjithmonë pa ndërprerje. Mund të ndryshojmë ose ndërpresim funksione dhe mirëmbajtja mund të shkaktojë ndërprerje të shkurtra.',
        ],
      },
      {
        title: '10. Përgjegjësia',
        paragraphs: [
          'CarMarket365 ofrohet \u201csiç është\u201d. Nuk jemi përgjegjës për përmbajtjen e shpalljeve, për automjetet, as për transaksionet dhe mosmarrëveshjet mes përdoruesve. Asgjë në këto kushte nuk kufizon përgjegjësinë që nuk mund të kufizohet me ligj, përfshirë për qëllim ose pakujdesi të rëndë, as të drejtat tuaja si konsumator.',
        ],
      },
      {
        title: '11. Përfundimi i përdorimit',
        paragraphs: [
          'Llogarinë mund ta fshini në çdo kohë në carmarket365.com/delete-account ose në aplikacion. Mund të mbyllim llogari që i shkelin këto kushte rëndë ose në mënyrë të përsëritur.',
        ],
      },
      {
        title: '12. Ndryshimet',
        paragraphs: [
          'Mund t\u2019i përditësojmë këto kushte. Data në krye tregon versionin më të fundit. Për ndryshime të rëndësishme do t\u2019i njoftojmë përdoruesit e regjistruar me email para se të hyjnë në fuqi.',
        ],
      },
      {
        title: '13. Ligji i zbatueshëm',
        paragraphs: [
          'Këto kushte rregullohen nga ligjet e shtetit Wyoming, SHBA. Nëse jeni konsumator, ruani mbrojtjen e ligjeve të detyrueshme të vendit ku jetoni dhe mund të ngrini padi para gjykatave atje.',
        ],
      },
    ],
  },

  accessibility: {
    title: 'Deklarata e Aksesueshmërisë',
    subtitle: 'Sa i aksesueshëm është CarMarket365, çfarë duhet përmirësuar ende dhe si të na njoftoni për një problem.',
    sections: [
      {
        title: '1. Qëllimi ynë',
        paragraphs: [
          'Duam që çdokush të mund të blejë dhe të shesë automjete në CarMarket365. Synojmë të përmbushim Udhëzimet për Aksesueshmërinë e Përmbajtjes në Ueb (WCAG) 2.1, niveli AA.',
        ],
      },
      {
        title: '2. Çfarë kemi bërë',
        items: [
          'Faqja mund të përdoret me tastierë dhe elementi i zgjedhur është i dukshëm.',
          'Butonat, menytë dhe fushat e formularëve kanë emra që lexuesit e ekranit i shqiptojnë.',
          'Imazhet tona kanë përshkrim me tekst.',
          'Ngjyrat e tekstit janë kontrolluar sipas kontrastit minimal të WCAG.',
          'Faqja funksionon në maqedonisht, shqip dhe anglisht, dhe teksti mund të zmadhohet me zmadhimin e shfletuesit.',
        ],
        after: ['Faqet kryesore i kontrolluam me mjetin automatik axe në dhjetor 2026 dhe rregulluam problemet e gjetura.'],
      },
      {
        title: '3. Kufizime të njohura',
        items: [
          'Fotot që ngarkojnë shitësit zakonisht nuk kanë përshkrim të hollësishëm.',
          'Mjetet automatike nuk i gjejnë të gjitha problemet dhe faqja ende nuk është testuar nga njerëz që përdorin teknologji ndihmëse.',
        ],
      },
      {
        title: '4. Na njoftoni për një problem',
        paragraphs: [
          'Nëse diçka në CarMarket365 është e vështirë për t\u2019u përdorur, shkruani në info@carmarket365.com. Tregoni faqen dhe çfarë nuk funksionoi. Përpiqemi të përgjigjemi brenda 5 ditëve pune dhe, nëse nuk mund ta rregullojmë shpejt, t\u2019ju ndihmojmë në një mënyrë tjetër.',
        ],
      },
    ],
  },
};

export default sq;
