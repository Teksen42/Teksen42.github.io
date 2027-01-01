/* Page behaviour: language, theme, mobile menu, the current section in the nav,
   and the certificate viewer. No dependencies and no scroll animation. */

(function () {
  'use strict';

  /* ---------- i18n: English is in the HTML, Danish is here ---------- */
  const DA = {
    skip: 'Spring til indhold',
    nav_about: 'Om mig',
    nav_work: 'Projekter',
    nav_xp: 'Erfaring',
    nav_skills: 'Kompetencer',
    nav_certs: 'Certifikater',
    nav_contact: 'Kontakt',
    td_lede: 'Jeg hedder Yasir og læser software på 3. semester på Aalborg Universitet i København. Lige nu bygger jeg beredskabsappen <strong>Nabolys</strong>. Jeg arbejder også på <strong>Weft</strong> og var med til at lave <strong>Kvixa</strong>. Ved siden af studiet er jeg lukkeansvarlig i Bilka, og mit mål er en kandidat i cybersikkerhed.',
    td_jump: 'Se projekterne',
    meta_loc: 'Ishøj, Storkøbenhavn',
    meta_mail: 'E-mail',
    claim: 'Jeg bygger software <span class="ph" data-proof="users">sammen med dem, der skal bruge den</span>, <span class="ph" data-proof="test">tester den, til den virker</span>, og <span class="ph" data-proof="explain">forklarer den, så de forstår den</span>.',
    n1: '2. semesterprojekt, topkarakteren på 7-trinsskalaen',
    n2: 'Certifikater gennemført i 2026, fra Codecademy, Aalborg Universitet og IDA',
    n3: 'År i Bilka, nu lukkeansvarlig og med til at oplære nye kolleger',
    k_nabolys: 'Beredskabsapp under udvikling, eget projekt',
    n_lede: 'Nabolys hjælper familien og naboerne med at være klar til de første tre døgn af en krise. Det er mit eget projekt, og appen er på vej til Android og iPhone.',
    n_tags: 'C#/.NET 10 · Azure SQL · Entra ID · Bicep · GitHub Actions · React Native · Kotlin · Swift',
    cap_n1: 'Nabolys\' hjemmeside med venteliste',
    f_n1_h: 'Lager og 3-døgnsliste',
    f_n1_p: 'Skriv eller scan dine varer ind med udløbsdato, og se, hvad husstanden mangler til tre døgn efter myndighedernes råd.',
    f_n2_h: 'Familieplan og »Jeg er ok«',
    f_n2_p: 'Aftal et mødested og vigtige numre, og tjek ind med ét tryk, så familien kan se, at du er i orden.',
    f_n3_h: 'Skriv og tal uden net',
    f_n3_p: 'Når nettet er væk, går beskeder og tale direkte fra telefon til telefon over Bluetooth, så længe I er inden for rækkevidde.',
    f_n4_h: 'Kun familien kan læse det',
    f_n4_p: 'Det, du deler med familien, er låst, før det forlader din telefon. Kun familien kan læse det, heller ikke vi.',
    proto_h: 'Klik rundt i appen',
    proto_note: 'Skærme fra appen med en opdigtet familie: Anne, Bo og Sara. Vælg en skærm, og rul i telefonen for at se det hele.',
    calc_h: 'Hvad skal din husstand have?',
    calc_p: 'Myndighederne anbefaler, at du kan klare dig selv i tre døgn under en krise. Det er en vejledende anbefaling, ikke en pligt. Her er samme beregning som i appen, og ved hver gruppe står, hvor tallene kommer fra.',
    calc_src: 'Kilder: <a href="https://samsik.dk/forberedt/" target="_blank" rel="noopener">Styrelsen for Samfundssikkerhed</a>, <a href="https://www.foedevarestyrelsen.dk/kost-og-foedevarer/foedevaresikkerhed/foedevareberedskab/forberedt-paa-kriser" target="_blank" rel="noopener">Fødevarestyrelsen</a> og <a href="https://www.nationalbanken.dk/da/viden-og-nyheder/presse/arkiv/2025/nationalbankens-nye-anbefalinger-om-betalinger-i-butikker-og-anden-fysisk-handel-06-10-2025" target="_blank" rel="noopener">Nationalbanken</a>. Myndighederne nævner flere ting uden mængde, og dér regner appen med mindst én. Nabolys er et privat projekt og ikke en myndighed.',
    k_weft: 'Planlægningsapp under udvikling, holdprojekt',
    w_lede: 'Arbejde, studie og træning ligger forskellige steder. Weft samler dem i én plan og lægger den om, når noget flytter sig. Jawad Qayyum og jeg bygger den sammen, og jeg arbejder med backend i C# og .NET, frontend og test.',
    w_tags: 'C#/.NET 8 · Azure SQL · Entra ID · Bicep · GitHub Actions · React Native',
    cap_w1: 'Wefts hjemmeside med venteliste',
    f_w1_h: 'Vagtplanen fra et foto',
    f_w1_p: 'Tag et billede af vagtplanen, som den hænger. Weft læser vagterne og spørger, når den er i tvivl.',
    f_w2_h: 'Ét tidspunkt at gå hjemmefra',
    f_w2_p: 'Weft regner rejsetiden fra dør til dør og siger til, når toget svigter.',
    f_w3_h: 'Intet sker, du ikke kan fortryde',
    f_w3_p: 'Hver ændring står med sin grund og en fortryd-knap.',
    f_w4_h: 'Kører på Azure',
    f_w4_p: 'API\'et kører på Azure App Service med Azure SQL og login via Entra ID. Funktionerne bliver gjort færdige inden lanceringen.',
    ws_h: 'Sådan ser appen ud',
    ws_note: 'Skærmbilleder fra prototypen af Weft.',
    cap_wa: 'Dagen samlet i én plan',
    cap_wb: 'Skriv, hvad der er sket, så flytter Weft løbeturen',
    cap_wc: 'Planen før og efter, klar til at blive bekræftet',
    cap_wd: 'Det, der overlapper, side om side',
    plan_h: 'Noget flytter sig. Hvad sker der med dagen?',
    plan_note: 'Et lille eksempel, jeg har kodet til den her side. Det er ikke Wefts rigtige planlægger.',
    k_kvixa: 'Bestillingsplatform i daglig brug, holdprojekt',
    x_lede: 'Selvbetjeningskiosker og online bestilling til grillbarer, caféer og takeawaysteder. Jeg har været med til at udvikle den sammen med studiekammerater og til at lancere den hos Chicken N Chicken Waves i Greve, hvor ordrerne nu kommer ind via Kvixa hver dag.',
    x_tags: 'Node.js · MongoDB · Kotlin + Compose · Flutter · Docker',
    cap_x1: 'Kvixas hjemmeside',
    f_x1_h: 'I butikken',
    f_x1_p: 'Gæsten bestiller og betaler selv ved skærmen, med tilvalg og menuer, dansk og engelsk og de 14 EU-allergener ved hver ret.',
    f_x2_h: 'Online',
    f_x2_p: 'Restaurantens egen hjemmeside og bestillingsside. Gæsten afhenter nu eller senere, med samme menu som på kiosken.',
    f_x3_h: 'Bag disken',
    f_x3_p: 'Alle ordrer ringer på én kasseskærm, til nogen trykker Modtaget. Numrene flytter fra Tilberedes til Er klar på et almindeligt TV.',
    f_x4_h: 'For restauranten',
    f_x4_p: 'Menu, priser og åbningstider rettes fra telefonen, og ét tryk melder en ret udsolgt.',
    cw_h: 'Bruges hver dag på en restaurant i Greve',
    cw_note: 'chickenwaves.dk er restaurantens egen hjemmeside. Gæsterne bestiller her, og ordrerne kommer ind via Kvixa.',
    cap_cw4: 'Begge kiosker i butikken',
    cap_cw0: 'Startskærmen på kiosken',
    cap_cw3: 'Menuen på kiosken, med kortterminalen',
    cap_cw1: 'Restaurantens forside',
    cap_cw2: 'Bestillingssiden med menu og kurv',
    kv_h: 'Bestil noget, og følg det gennem restauranten',
    kv_s1: '1. Gæsten bestiller ved kiosken',
    kv_s2: '2. Ordren lander på kasseskærmen. Tryk Modtaget, Klar og Udleveret',
    kv_s3: '3. Nummeret flytter sig på TV\'et',
    kv_note: 'Et lille eksempel på flowet, kodet til den her side. Det følger de samme trin som Kvixa, og intet bliver sendt nogen steder.',
    h_proj: 'Andre projekter',
    yr_now: 'Efterår 2026',
    c2_h: 'Koordineringssystem',
    c2_role: '3. semesterprojekt, i gang',
    c2_p: 'Et system for 2 koordinatorer og 43 studenterformidlere, bygget af en gruppe på syv. Jeg byggede backend-fundamentet i Java og Spring Boot og koblede det sammen med React-frontenden. Jeg lavede ansøgning til events og accept og afslag, hvor hver beslutning sker i én transaktion med rækkelåse, så to koordinatorer ikke kan give den samme sidste plads væk. En test med to tråde tjekker det. Jeg satte også den Ubuntu-server op, som vi fik fra AAU, med nginx foran, backenden som systemd-service og PostgreSQL, og automatiserede vores deployment.',
    a_role: '2. semesterprojekt, gruppeleder for seks, karakter 12',
    a_p: 'En webprototype, hvor studerende kan finde, filtrere, gemme og tilmelde sig arrangementer, og arrangører kan styre dem. Bygget på et spørgeskema med 94 besvarelser og interviews, testet i to runder brugertest og med 29 automatiske tests. Jeg arbejdede med databasen, tilmelding og login og funktionerne til arrangementer.',
    yr_m1: 'Sommer 2026',
    m1_role: 'Medudvikler, bygget sammen med en ven',
    m1_p: 'Bygget til live undertekster af fredagsprædikenen i en moské. Imamen taler arabisk eller tyrkisk, også midt i en sætning, og talen bliver oversat live til danske og tyrkiske undertekster i browseren, klar til en tv-skærm. Koran-recitation genkendes blandt 6.236 vers og vises med de officielle oversættelser og en henvisning. Der er en demotilstand uden API-nøgler.',
    c3_h: 'Flere AI-agenter i Claude Code',
    c3_role: 'Egen automatisering',
    c3_p: 'Jeg satte et system op, hvor flere AI-agenter arbejdede på samme tid med at samle over 1.000 jobopslag fra Jobindex og Jobbank og sortere dem efter faste regler. Én agent holdt øje med, at de andre kørte, og én fjernede dubletter. Jeg tjekkede resultatet mod de originale opslag, før jeg brugte det.',
    c3_t1: 'AI-agenter',
    c3_t2: 'Tjek af resultatet',
    p1_h: 'P1: Sociale arrangementer på AAU CPH',
    p1_role: '1. semesterprojekt, gruppe på syv, karakter 10',
    p1_p: 'Et program i C, der giver et overblik over arrangementer for studerende på AAU i København. Det læser arrangementer fra en tekstfil ind i structs, sorterer dem efter tid og pris med qsort, filtrerer på kategori og alkohol, søger på titel og kan tilføje nye arrangementer.',
    p1_t: 'Filindlæsning',
    c1_h: 'Superliga SQL-database',
    c1_role: 'Gymnasieprojekt i Informatik C, gruppe på to, karakter 12',
    c1_p: 'En relationel database med data fra Superligaen med ni tabeller, et ER-diagram og normalisering til 3. normalform samt SQL-forespørgsler med joins, gruppering og aggregering.',
    h_xp: 'Hvor jeg har arbejdet',
    j3_h: 'Kasseassistent',
    j3_p: 'Betjente kunder ved kassen og genstartede Dankort-terminalen ved fejl, så kunderne hurtigt kunne betale igen.',
    j2_h: 'Sælger, elektronik',
    j2_p: 'Rådgav kunder om computere, telefoner og TV, hjalp med basal fejlfinding og henviste dem til servicecenteret, når det var nødvendigt. Brugte SAP til vareopslag og lagerstatus.',
    j1_end: 'jan. 2027',
    j1_h: 'Lukkeansvarlig og sælger, elektronik',
    j1_p: 'Har lukkeansvar og er med til at oplære nye kolleger i produkter, arbejdsgange og kundeservice. Deltid ved siden af studiet.',
    j4_s: 'Netcompany, starter i januar 2027',
    h_skills: 'Hvad jeg arbejder med',
    s1_h: 'Sprog',
    s2_h: 'Web og backend',
    s3_h: 'Data',
    s3_1: 'ER-diagrammer',
    s3_2: 'Normalisering (3NF)',
    s3_3: 'Dataintegritet',
    s3_4: 'Transaktioner og låse',
    s4_h: 'Test og UX',
    s4_1: 'Automatiske tests',
    s4_2: 'Brugertest',
    s4_3: 'Brugerinterviews',
    s4_4: 'Prototyper i Figma',
    s4_5: 'Brugercentreret design',
    s6_h: 'Support og IT',
    s6_1: 'Fejlfinding',
    s6_2: 'Opsætning af enheder',
    s5_h: 'AI og automatisering',
    h_certs: 'Ti certifikater i 2026',
    f_all: 'Alle',
    b_data: 'Data',
    b_code: 'Programmering',
    b_sec: 'Sikkerhed',
    b_ux: 'UX',
    b_ai: 'AI',
    b_team: 'Samarbejde',
    d_sep23: '23. sep. 2026',
    d_jul15: '15. jul. 2026',
    d_jun24: '24. jun. 2026',
    d_jun23: '23. jun. 2026',
    d_mar30: '30. mar. 2026',
    d_mar9: '9. mar. 2026',
    d_jan25: '25. jan. 2026',
    certs_more: 'Se dem på LinkedIn',
    h_edu: 'Min vej indtil nu',
    e2_y: 'Næste',
    e2_h: 'Kandidat i cybersikkerhed, mit mål',
    e2_s: 'Jeg deltager jævnligt i Hacking Evening med CyberSkills og PROSA på AAU i København.',
    e1_h: 'Bachelor (BSc) i teknisk videnskab (software)',
    e1_s: '3. semester, forventet færdig i juni 2028. Fag som Databaser og softwarearkitektur, Systemudvikling og Internetværk og web-programmering.',
    e1_g: 'Gennemsnit 8,0 / 12',
    e3_s: 'Gymnasial uddannelse. Mit Superliga-databaseprojekt i Informatik C fik 12.',
    contact_k: 'Tak, fordi du kiggede med.',
    h_contact: '<span class="ln"><span>Lad os tage</span></span> <span class="ln"><span>en snak</span></span>',
    c_mail: 'Mail',
    copy: '© 2026 Yasir Lokman Teksen',
    foot: 'København',
    to_top: 'Til toppen',
    g_cap: 'Versalhøjde',
    g_x: 'x-højde',
    g_base: 'Grundlinje',
    see_proj: 'Se projektet',
    fl_c2: 'studenterformidlere skal koordineres',
    f_m1: '6.236',
    fl_m1: 'vers i Koranen, den kan genkende',
    f_a: '94',
    fl_a: 'svar på spørgeskemaet',
    f_c3: '1.000+',
    fl_c3: 'jobopslag samlet',
    f_p1: 'C',
    fl_p1: 'skrevet i C med structs og qsort',
    f_c1: '9',
    fl_c1: 'tabeller, normaliseret til 3NF',
    more: 'Læs mere',
    hero_role: 'Softwarestuderende på Aalborg Universitet i København, på 3. semester.',
    n1s: 'i karakter for AAU CPH Events, mit 2. semesterprojekt',
    n2s: 'certifikater i 2026',
    n3s: 'automatiske tests i min app Nabolys',
    x_short: 'Selvbetjeningskiosker og online bestilling, brugt hver dag på en restaurant i Greve.',
    n_short: 'En beredskabsapp, der gør familien og snart naboerne klar til de første tre døgn af en krise.',
    w_short: 'Én plan for arbejde, studie og træning, der lægger sig om, når noget flytter sig.',
    sf_short: 'Et program til Windows, der finder dine filer ud fra et spørgsmål på almindeligt dansk eller engelsk, også når du har glemt navnet.',
    k_sf: 'Program til Windows, eget projekt',
    sf_lede: 'Man spørger Stifinder om en fil, som man ville spørge et menneske. Den leder i navne, mapper og teksten inde i filerne. Jeg bestemte, hvad den skulle kunne, og fik den bygget med Claude Code.',
    cap_sf1: 'Stifinders hjemmeside, hvor man kan prøve syv søgninger',
    f_s1_h: 'Spørg med dine egne ord',
    f_s1_p: 'Den klarer synonymer, stavefejl, datoer og steder. Hvis intet passer, siger den det.',
    f_s2_h: 'Læser det, der står indeni',
    f_s2_p: 'PDF, Word, PowerPoint, Excel, kode og teksten på billeder.',
    f_s3_h: 'Rydder op efter en plan',
    f_s3_p: 'Du godkender planen, før en fil bliver flyttet, og du kan fortryde bagefter.',
    f_s4_h: 'Åbner dine projekter',
    f_s4_p: 'Et højreklik åbner en mappe i VS Code, IntelliJ eller Claude Code.',
    cap_sf2: 'Planen for en rodet mappe. Der sker intet, før du trykker på knappen',
    cap_sf3: 'Et højreklik på en projektmappe',
    sf_go: 'Åbn hjemmesiden',
    sw_short: 'En simuleret drone, der selv leder efter en savnet i skoven. Du kan afspille en hel flyvning i browseren.',
    k_sw: 'Drone i en simulator, eget projekt',
    sw_lede: 'Dronen flyver over en simuleret skov med et almindeligt kamera og leder efter en savnet. Den vender tilbage til det, den har fundet, kigger igen længere nede, melder stedet og lander.',
    cap_sw1: 'Seekwings hjemmeside, hvor man kan afspille en hel flyvning',
    f_d1_h: 'Flyver selv',
    f_d1_p: 'Et program i C++ lægger ruten, flyver den og bringer dronen hjem.',
    f_d2_h: 'Trænet til at se mennesker',
    f_d2_p: 'Jeg har trænet en detektor på simulerede skove og rigtige dronefotos.',
    f_d3_h: 'Kigger to gange',
    f_d3_p: 'Den flyver rundt om hvert fund længere nede, før den siger ja eller nej.',
    f_d4_h: 'Fandt 80 af 81',
    f_d4_p: 'På 76 ture over nye simulerede skove, med én falsk alarm. Den landede hver gang.',
    cap_sw2: 'Ét billede af stedet. Bladene er i vejen',
    cap_sw3: '64 billeder af samme sted lagt sammen',
    sk1: 'Apps og web',
    sk2: 'Data og databaser',
    sk3: 'Servere, cloud og Git',
    sk3_dns: 'DNS-opsætning',
    sk4: 'Test og brugere',
    sk5: 'IT-support',
    sk6: 'AI, automatisering og simulering',
    sk6_det: 'Objektgenkendelse',
    sk6_train: 'Træning af modeller',
    used_in: 'Brugt i',
    g12: 'Karakter 12',
    cd_c2: 'AAU finder studenterformidlere til events. Jeg byggede backend-fundamentet og satte serveren op.',
    cd_m1: 'Live undertekster til fredagsprædikenen på dansk og tyrkisk.',
    cd_a: 'Find, filtrér, gem og tilmeld dig studiearrangementer.',
    cd_c3: 'AI-agenter, der samlede og sorterede jobopslag.',
    cd_p1: 'Et C-program, der sorterer, filtrerer og søger i arrangementer.',
    cd_c1: 'En Superliga-database med joins, gruppering og aggregering.',
    st_now: 'I gang',
    st_c2: 'Studieprojekt, i gang',
    g10: 'Karakter 10',
    close_more: 'Luk',
    contact_p1: 'Jeg interesserer mig for:',
    contact_p2: 'Den hurtigste vej til mig er en mail.',
    jr_fk: 'Avisomdeler',
    jr_sp: 'Skolepraktik',
    jr_bk: 'Bilka Waves, Greve',
    jr_lt: 'Avisomdeler, familievirksomhed',
    ar1: 'Softwareudvikling',
    ar2: 'Test',
    ar3: 'Data',
    ar4: 'IT-support',
    ar5: 'Cybersikkerhed',
    ar6: 'AI og automatisering'
  };

  /* aria-labels and alt texts: English in the HTML, Danish here, keyed by the English text */
  const DA_ATTR = {
    'Switch language': 'Skift sprog',
    'Toggle dark mode': 'Skift mørk tilstand',
    'Close': 'Luk',
    'Previous': 'Forrige',
    'Next': 'Næste',
    'Portrait of Yasir Lokman Teksen': 'Portræt af Yasir Lokman Teksen',
    'Two Kvixa self-service kiosks on a wooden counter at Chicken N Chicken Waves in Greve': 'To Kvixa-selvbetjeningskiosker på en træskranke hos Chicken N Chicken Waves i Greve',
    'A Kvixa kiosk showing its start screen with a chicken wrap and the button to start an order': 'En Kvixa-kiosk med startskærmen, en kyllingewrap og knappen til at starte en bestilling',
    'A Kvixa kiosk showing the burger menu, with the card terminal beside it': 'En Kvixa-kiosk med burgermenuen og kortterminalen ved siden af',
    "The Kvixa website: kiosk and online ordering in the restaurant's own design": 'Kvixas hjemmeside: kiosk og onlinebestilling i restaurantens eget design',
    'The front page of chickenwaves.dk with crispy chicken and an order online button': 'Forsiden af chickenwaves.dk med sprød kylling og en knap til onlinebestilling',
    'The ordering page on chickenwaves.dk with the menu and a basket': 'Bestillingssiden på chickenwaves.dk med menuen og en kurv',
    'The Nabolys website: ready for the first three days, with a waitlist': 'Nabolys’ hjemmeside: klar til de første tre døgn, med venteliste',
    'The Weft landing page': 'Wefts landingsside',
    'Weft: the plan for today with lectures, a shift, training and protected time': 'Weft: dagens plan med forelæsninger, en vagt, træning og beskyttet tid',
    'Weft: a chat where the user writes they are called in for a shift, and Weft moves the run': 'Weft: en chat, hvor brugeren skriver, at de er kaldt ind på vagt, og Weft flytter løbeturen',
    'Weft: the plan before and after, with what changes': 'Weft: planen før og efter, med det, der ændres',
    'Weft: a week view with a shift and a lecture side by side': 'Weft: en uge med en vagt og en forelæsning side om side',
    'Stifinder: the question is about a contract, and the answer is a PDF with another name': 'Stifinder: spørgsmålet handler om en kontrakt, og svaret er en PDF med et andet navn',
    'Stifinder: a plan for a messy Downloads folder, sorted by study, job and money': 'Stifinder: en plan for en rodet mappe med overførsler, delt efter studie, job og økonomi',
    'Stifinder: the right-click menu on a project folder, with VS Code, IntelliJ and Claude Code': 'Stifinder: højrekliksmenuen på en projektmappe med VS Code, IntelliJ og Claude Code',
    'The Stifinder website, with a search field you can try': 'Stifinders hjemmeside med et søgefelt, man kan prøve',
    'Seekwing: the drone\'s picture of the forest, with its own box around a person under the trees': 'Seekwing: dronens billede af skoven med dens eget felt om et menneske under træerne',
    'The Seekwing website, where a whole flight can be played': 'Seekwings hjemmeside, hvor man kan afspille en hel flyvning',
    'Seekwing: one picture of the place, with leaves over the person': 'Seekwing: ét billede af stedet med blade over personen',
    'Seekwing: 64 pictures of the same place put together, and the leaves are gone': 'Seekwing: 64 billeder af samme sted lagt sammen, så bladene er væk',
  };
  function langAttrs(l) {
    [['aria-label', 'enAria'], ['alt', 'enAlt']].forEach(([a, k]) =>
      document.querySelectorAll(`[${a}]`).forEach(el => {
        const en = el.dataset[k] ?? el.getAttribute(a);
        if (!(en in DA_ATTR)) return;
        el.dataset[k] = en;
        el.setAttribute(a, l === 'da' ? DA_ATTR[en] : en);
      }));
  }

  /* some pictures show the program in the language of the page: sf-en-menu.webp and sf-da-menu.webp */
  function langPictures(l) {
    document.querySelectorAll('img:is([src*="/sf-"], [data-src*="/sf-"], [src*="/sw-"])').forEach(img =>
      ['data-srcset', 'data-src', 'srcset', 'src'].forEach(a => {
        const now = img.getAttribute(a);
        const then = now?.replace(/\/(s[fw])-(en|da)-/g, `/$1-${l}-`);
        if (then !== undefined && then !== now) img.setAttribute(a, then);
      }));
  }

  const EN = {};
  document.querySelectorAll('[data-i18n]').forEach(el => {
    EN[el.dataset.i18n] = EN[el.dataset.i18n] ?? el.innerHTML;
  });

  let lang = 'en';
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.title = l === 'da' ? 'Yasir Lokman Teksen, softwarestuderende' : 'Yasir Lokman Teksen, software student';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = l === 'da' ? (DA[el.dataset.i18n] ?? EN[el.dataset.i18n]) : EN[el.dataset.i18n];
      if (v !== undefined) el.innerHTML = v;
    });
    langAttrs(l);
    langPictures(l);
    document.querySelectorAll('#l-en,#l2-en').forEach(e => e.classList.toggle('on', l === 'en'));
    document.querySelectorAll('#l-da,#l2-da').forEach(e => e.classList.toggle('on', l === 'da'));
    document.dispatchEvent(new CustomEvent('langchange'));
  }
  document.querySelectorAll('#langbtn,#langbtn2').forEach(b =>
    b.addEventListener('click', () => {
      const next = lang === 'en' ? 'da' : 'en';
      setLang(next);
      try { localStorage.setItem('lang', next); } catch (e) {}
    }));

  /* stored choice beats browser locale; a Danish device or a Copenhagen clock reads as a Danish visitor */
  let storedLang = null; try { storedLang = localStorage.getItem('lang'); } catch (e) {}
  if (storedLang === 'da') setLang('da');
  else if (storedLang !== 'en') {
    const langs = (navigator.languages || [navigator.language || '']).join(',').toLowerCase();
    let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (langs.includes('da') || tz === 'Europe/Copenhagen') setLang('da');
  }
  document.documentElement.classList.remove('da-wait');

  /* the tab title takes turns between a few short lines, every 4 seconds; search engines and test tools keep the plain title */
  if (!/bot|crawl|spider|lighthouse|headless/i.test(navigator.userAgent)) {
    const titles = {
      en: ['Yasir Lokman Teksen', 'Software student', 'Kvixa, Nabolys, Weft'],
      da: ['Yasir Lokman Teksen', 'Softwarestuderende', 'Kvixa, Nabolys, Weft']
    };
    let ti = 0;
    document.title = titles[lang][0];
    setInterval(() => { ti = (ti + 1) % titles.en.length; document.title = titles[lang][ti]; }, 4000);
  }

  /* ---------- theme (the script in <head> set the attribute before first paint) ---------- */
  const mq = matchMedia('(prefers-color-scheme: dark)');
  let dark = document.documentElement.dataset.theme === 'dark';
  function setTheme(d, remember) {
    dark = d;
    document.documentElement.dataset.theme = d ? 'dark' : 'light';
    document.querySelectorAll('#themebtn,#themebtn2').forEach(b =>
      b.setAttribute('aria-pressed', String(d)));
    if (remember) { try { localStorage.setItem('theme', d ? 'dark' : 'light'); } catch (e) {} }
  }
  setTheme(dark, false);
  document.querySelectorAll('#themebtn,#themebtn2').forEach(b =>
    b.addEventListener('click', () => setTheme(!dark, true)));
  mq.addEventListener('change', e => {
    let stored = null; try { stored = localStorage.getItem('theme'); } catch (err) {}
    if (!stored) setTheme(e.matches, false);
  });

  /* ---------- mobile menu ---------- */
  const burger = document.getElementById('burger');
  const mobile = document.getElementById('mobile');
  function toggleMenu(open) {
    burger.classList.toggle('open', open);
    mobile.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', () => toggleMenu(!mobile.classList.contains('open')));
  mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- the current section in the nav ---------- */
  const links = [...document.querySelectorAll('.navlinks a[href^="#"], .mobile a[href^="#"]')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-25% 0px -65% 0px' });
  ['about', 'work', 'experience', 'skills', 'certificates', 'contact']
    .map(id => document.getElementById(id)).filter(Boolean).forEach(t => spy.observe(t));
})();

/* ---------- GoatCounter events: which contact links and certificates people open ----------
   count.js loads a second after the page, so it never competes with the first screen; it skips
   localhost, and until it is there this quietly does nothing */
(function () {
  const counter = () => setTimeout(() => {
    const s = document.createElement('script');
    s.dataset.goatcounter = 'https://teksen42.goatcounter.com/count';
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    document.body.append(s);
  }, 1000);
  if (document.readyState === 'complete') counter(); else addEventListener('load', counter, { once: true });
})();
function track(path, title) {
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title, event: true }); } catch (e) {}
}
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  const h = a.getAttribute('href');
  if (h.startsWith('mailto:')) track('click-email', 'Clicked email');
  else if (h.includes('linkedin.com')) track('click-linkedin', 'Clicked LinkedIn');
  else if (h.includes('github.com')) track('click-github', 'Clicked GitHub');
  else if (h.includes('kvixa') || h.includes('weft.azurewebsites') || h.includes('nabolys.azurewebsites')) track('click-' + new URL(a.href).hostname, 'Clicked ' + new URL(a.href).hostname);
});

/* ---------- certificate viewer: cards open a lightbox, the link still works without JS ---------- */
(() => {
  const dlg = document.getElementById('certview');
  const cards = [...document.querySelectorAll('.cert[data-cert]')];
  if (!dlg || !cards.length || typeof dlg.showModal !== 'function') return;
  const img = document.getElementById('cv-img');
  const title = document.getElementById('cv-title');
  const by = document.getElementById('cv-by');
  let i = 0;

  function show(n, step = 1) {
    i = (n + cards.length) % cards.length;
    while (cards[i].hidden) i = (i + step + cards.length) % cards.length; // skip cards the filter hides
    const c = cards[i];
    const name = c.querySelector('h3').textContent;
    img.src = 'assets/certs/' + c.dataset.cert + '.jpg';
    img.alt = name;
    title.textContent = name;
    const b = c.querySelector('.by'), dt = c.querySelector('.date');
    by.textContent = b && dt ? b.textContent + ', ' + dt.textContent : '';
  }

  // view only: no right-click "save image" or dragging the certificate out
  document.querySelectorAll('.cert img, #cv-img').forEach(el => {
    el.setAttribute('draggable', 'false');
    el.addEventListener('contextmenu', e => e.preventDefault());
  });

  cards.forEach((c, n) => c.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let new-tab clicks through
    e.preventDefault();
    show(n);
    dlg.showModal();
    track('cert-' + c.dataset.cert, 'Certificate: ' + c.querySelector('h3').textContent);
  }));
  document.getElementById('cv-close').addEventListener('click', () => dlg.close());
  document.getElementById('cv-prev').addEventListener('click', () => show(i - 1, -1));
  document.getElementById('cv-next').addEventListener('click', () => show(i + 1));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); // backdrop
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(i - 1, -1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  dlg.addEventListener('close', () => cards[i].focus({ preventScroll: true }));
})();
