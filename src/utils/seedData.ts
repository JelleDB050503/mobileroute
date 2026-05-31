import { LiterairPunt } from '../types';

export const LITERAIRE_PUNTEN_SEED: LiterairPunt[] = [
  {
    id: 'gravensteen',
    naam: 'Gravensteen',
    auteur: 'Cyriel Buysse',
    beschrijving:
      'Cyriel Buysse, een van de grote Vlaamse naturalisten, liet het imposante Gravensteen in meerdere werken doorschemeren als symbool van macht en onderdrukking in het Gentse landschap.',
    citaat: '"De stad lag daar, grijs en zwaar, met haar torens en haar kathedralen."',
    adres: 'Sint-Veerleplein 11, 9000 Gent',
    locatie: { lat: 51.05739, lon: 3.71964 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Gravensteen_Gent.jpg/640px-Gravensteen_Gent.jpg',
    categorie: 'roman',
    jaar: 1900,
  },
  {
    id: 'sint-baafskathedraal',
    naam: 'Sint-Baafskathedraal',
    auteur: 'Hugo Claus',
    beschrijving:
      'Hugo Claus, de grootmeester van de Vlaamse literatuur, groeide op in de schaduw van de Sint-Baafskathedraal. In "Het verdriet van België" speelt de kathedraal een centrale symbolische rol.',
    citaat: '"Gent is een stad die je nooit loslaat, zelfs als je er al lang weg bent."',
    adres: 'Sint-Baafsplein, 9000 Gent',
    locatie: { lat: 51.05369, lon: 3.72139 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Gent-StBaafskathedraal_vanaf_belfort.jpg/640px-Gent-StBaafskathedraal_vanaf_belfort.jpg',
    categorie: 'roman',
    jaar: 1983,
  },
  {
    id: 'belfort',
    naam: 'Belfort van Gent',
    auteur: 'Karel van de Woestijne',
    beschrijving:
      'Karel van de Woestijne, dichter en essayist, beschreef het Belfort als het kloppende hart van Gent. Zijn symbolistische poëzie is doordrenkt van de Gentse sfeer.',
    citaat:
      '"Hoog staat de toren boven \'t lawaai der straten, / En in zijn klokken klinkt een lied van lang vervlogen tijden."',
    adres: 'Sint-Baafsplein 1, 9000 Gent',
    locatie: { lat: 51.05391, lon: 3.72058 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Belfort_van_Gent.jpg/480px-Belfort_van_Gent.jpg',
    categorie: 'poëzie',
    jaar: 1905,
  },
  {
    id: 'korenmarkt',
    naam: 'Korenmarkt',
    auteur: 'Stijn Streuvels',
    beschrijving:
      'Stijn Streuvels, meester van het Vlaamse dialectenroman, liet het bruisende Korenmarkt vereeuwigen in zijn literaire werk. Het marktplein is een symbool van het dagelijks Gentse leven.',
    citaat: '"De markt, altijd levend, altijd bevolkt, altijd een toneel van menselijke drama\'s."',
    adres: 'Korenmarkt 13, 9000 Gent',
    locatie: { lat: 51.05495, lon: 3.71867 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Gent_Korenmarkt.jpg/640px-Gent_Korenmarkt.jpg',
    categorie: 'roman',
    jaar: 1890,
  },
  {
    id: 'patershol',
    naam: 'Patershol',
    auteur: 'Louis Paul Boon',
    beschrijving:
      'Louis Paul Boon, de experimentele schrijver van Gent, groeide op in Patershol. Zijn absurdistische verhalen weerspiegelen de rauwe realiteit van deze oude wijk.',
    citaat: '"Patershol is het hart van het echte Gent, waar geen toeristen komen en het leven zich afspeelt in steegjes en herbergen."',
    adres: 'Patershol 1, 9000 Gent',
    locatie: { lat: 51.05591, lon: 3.71733 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Patershol%2C_Gent.jpg/640px-Patershol%2C_Gent.jpg',
    categorie: 'roman',
    jaar: 1950,
  },
  {
    id: 'graslei-korenlei',
    naam: 'Graslei & Korenlei',
    auteur: 'Maurice Maeterlinck',
    beschrijving:
      'Maurice Maeterlinck, de Belgische symbolistisch schrijver en dramaturg, werd gegrepen door de poëtische schoonheid van deze historische havenkaai\'s. Ze inspireerden zijn theatrale visioen.',
    citaat: '"In elke steen schuilt een verhaal van handel, avontuur en verlangen naar het onbekende."',
    adres: 'Graslei 1, 9000 Gent',
    locatie: { lat: 51.05619, lon: 3.71889 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Gent_Graslei.jpg/640px-Gent_Graslei.jpg',
    categorie: 'toneel',
    jaar: 1892,
  },
  {
    id: 'vrijdagmarkt',
    naam: 'Vrijdagmarkt',
    auteur: 'Hendrik Conscience',
    beschrijving:
      'Hendrik Conscience, de grondlegger van de moderne Vlaamse literatuur, beschreef Vrijdagmarkt als een plek van vrijheid en volksgeest. De markt symboliseert het Vlaamse gemengde volk.',
    citaat: '"Hier voelen wij het hartslag van onze natie, in elke stem, in elke waar die verhandeld wordt."',
    adres: 'Vrijdagmarkt, 9000 Gent',
    locatie: { lat: 51.05727, lon: 3.71476 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Gent_Vrijdagmarkt.jpg/640px-Gent_Vrijdagmarkt.jpg',
    categorie: 'historisch',
    jaar: 1845,
  },
  {
    id: 'sint-pietersplein',
    naam: 'Sint-Pietersplein',
    auteur: 'Stefan Hertmans',
    beschrijving:
      'Stefan Hertmans, eigentijds Vlaams schrijver, ontdekte in Sint-Pietersplein de stille reflectie van eeuwen geschiedenis. Het plein is grond voor zijn essayistische meditaties.',
    citaat: '"Gent is niet één stad, maar lagen van herinneringen, als sedimenten in de aarde."',
    adres: 'Sint-Pietersplein, 9000 Gent',
    locatie: { lat: 51.04993, lon: 3.71645 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Sint-Pietersplein_Gent.jpg/640px-Sint-Pietersplein_Gent.jpg',
    categorie: 'essay',
    jaar: 2012,
  },
  {
    id: 'stam-stadsmuseum',
    naam: 'STAM – Stadsmuseum',
    auteur: 'Tom Lanoye',
    beschrijving:
      'Tom Lanoye, dramaturg en schrijver, ziet het STAM als een tempel van verhalen. Het museum bewaard de dromen en tradities van Gentse burgers door de eeuwen heen.',
    citaat: '"Een museum is een plek waar het verleden het heden ontmoet, en beide samen de toekomst vormgeven."',
    adres: 'Godshuizenlaan 2, 9000 Gent',
    locatie: { lat: 51.05234, lon: 3.71258 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/STAM_Gent.jpg/640px-STAM_Gent.jpg',
    categorie: 'toneel',
    jaar: 2000,
  },
  {
    id: 'sint-jacobskerk',
    naam: 'Sint-Jacobskerk',
    auteur: 'Virginie Loveling',
    beschrijving:
      'Virginie Loveling, Vlaamse schrijfster van adellijke afkomst, beschreef Sint-Jacobskerk als een toevlucht voor ziel en geest. Haar spirituele novellen zijn doorspekt met de atmosheer van deze kerk.',
    citaat: '"In de stilte van de kerk hoor je de stemmen die je hele leven met je meenemen."',
    adres: 'Sint-Jacobsstraat 1, 9000 Gent',
    locatie: { lat: 51.05282, lon: 3.72269 },
    afbeeldingUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Sint-Jacobskerk_Gent.jpg/640px-Sint-Jacobskerk_Gent.jpg',
    categorie: 'roman',
    jaar: 1878,
  },
// 11. Sint-Niklaaskerk
{
id: 'sint-niklaaskerk',
naam: 'Sint-Niklaaskerk',
auteur: 'Willem Elsschot',
beschrijving:
'Willem Elsschot, meester van de nuchtere Vlaamse proza, zag in de Sint-Niklaaskerk een symbool van menselijke illusies. Zijn personages dwalen door steden als Gent op zoek naar een onbereikbaar ideaal.',
citaat: '"Alles is ijdelheid, en toch blijven wij zoeken naar iets dat stand houdt."',
adres: 'Cataloniëstraat, 9000 Gent',
locatie: { lat: 51.05418, lon: 3.71942 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Sint-Niklaaskerk_Gent.jpg/640px-Sint-Niklaaskerk_Gent.jpg',
categorie: 'roman',
jaar: 1913,
},
// 12. Het Pand
{
id: 'het-pand',
naam: 'Het Pand',
auteur: 'Herman Teirlinck',
beschrijving:
'Herman Teirlinck, vernieuwer van het Vlaamse toneel, vond in het voormalige dominicanenklooster Het Pand een bron van contemplatieve rust. Zijn theatrale experimenten weerspiegelen de spanning tussen verleden en heden.',
citaat: '"Kunst is de poging om het vergankelijke vast te houden in de tijd."',
adres: 'Onderbergen 1, 9000 Gent',
locatie: { lat: 51.05413, lon: 3.72103 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Het_Pand_Gent.jpg/640px-Het_Pand_Gent.jpg',
categorie: 'toneel',
jaar: 1928,
},
// 13. Prinsenhof
{
id: 'prinsenhof',
naam: 'Prinsenhof',
auteur: 'Pieter Geiregat',
beschrijving:
'Pieter Geiregat, eigentijds Gents schrijver en muzikant, beschreef het Prinsenhof als de ziel van de stad waar Karel V werd geboren. Zijn poëtische proza ademt de geest van dit historische kwartier.',
citaat: '"Gent draagt haar verleden als een mantel — zwaar, maar ook warm."',
adres: 'Prinsenhof, 9000 Gent',
locatie: { lat: 51.06081, lon: 3.71887 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Prinsenhof_Gent.jpg/640px-Prinsenhof_Gent.jpg',
categorie: 'essay',
jaar: 2015,
},
// 14. Groot Vleeshuis
{
id: 'groot-vleeshuis',
naam: 'Groot Vleeshuis',
auteur: 'Paul van Ostaijen',
beschrijving:
'Paul van Ostaijen, avant-garde dichter en Antwerpenaar met Gentse connecties, zag in het middeleeuwse Groot Vleeshuis een metafoor voor de bruutheid van het dagelijkse bestaan tegenover poëtische schoonheid.',
citaat: '"De stad is een gedicht dat zichzelf schrijft in steen en bloed."',
adres: 'Groentenmarkt 7, 9000 Gent',
locatie: { lat: 51.05742, lon: 3.72018 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Groot_Vleeshuis_Gent.jpg/640px-Groot_Vleeshuis_Gent.jpg',
categorie: 'poëzie',
jaar: 1918,
},
// 15. De Krook
{
id: 'de-krook',
naam: 'De Krook',
auteur: 'Dimitri Verhulst',
beschrijving:
'Dimitri Verhulst, Aalsters schrijver met een diep gevoel voor de Oost-Vlaamse volksaard, ziet in De Krook — de moderne stadsbibliotheek van Gent — een democratische tempel voor verhalen en kennis.',
citaat: '"Een bibliotheek is de enige plek waar arm en rijk naast elkaar lezen zonder het te weten."',
adres: 'Miriam Makebaplein 1, 9000 Gent',
locatie: { lat: 51.04762, lon: 3.72698 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/De_Krook_Gent.jpg/640px-De_Krook_Gent.jpg',
categorie: 'roman',
jaar: 2017,
},
// 16. Citadelpark
{
id: 'citadelpark',
naam: 'Citadelpark',
auteur: 'Émile Verhaeren',
beschrijving:
'Émile Verhaeren, de Belgisch-Franstalige symbolistische dichter, wandelde door het Citadelpark en vond er de natuur die zijn industriële stadsgedichten in evenwicht bracht. Zijn oeuvre weeft stad en groen samen.',
citaat: '"Zelfs in de stad blijft de natuur fluisteren aan wie bereid is te luisteren."',
adres: 'Citadelpark, 9000 Gent',
locatie: { lat: 51.03751, lon: 3.71943 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Citadelpark_Gent.jpg/640px-Citadelpark_Gent.jpg',
categorie: 'poëzie',
jaar: 1895,
},
// 17. Portus Ganda
{
id: 'portus-ganda',
naam: 'Portus Ganda',
auteur: 'Johan Daisne',
beschrijving:
'Johan Daisne, uitvinder van het magisch-realisme in de Vlaamse literatuur, liet de historische jachthaven Portus Ganda doorschemeren in zijn droomachtige verhalen over Gent als stad tussen werkelijkheid en fantasie.',
citaat: '"Gent is een droom die je droomt met open ogen, een stad die werkelijker is dan de werkelijkheid zelf."',
adres: 'Portus Ganda, 9000 Gent',
locatie: { lat: 51.04973, lon: 3.73082 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Portus_Ganda_Gent.jpg/640px-Portus_Ganda_Gent.jpg',
categorie: 'roman',
jaar: 1944,
},
// 18. Rabot
{
id: 'rabot',
naam: 'Rabot',
auteur: 'Ivo Michiels',
beschrijving:
'Ivo Michiels, experimenteel Vlaams prosaïst, koos de arbeidersbuurt rond het middeleeuwse Rabot als decor voor zijn verkenning van de grens tussen taal en stilte. Het Rabot staat als wachter over vergeten stemmen.',
citaat: '"Taal is een muur die beschermt en tegelijk gevangenzet."',
adres: 'Rabotstraat, 9000 Gent',
locatie: { lat: 51.06413, lon: 3.71482 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Rabot_Gent.jpg/640px-Rabot_Gent.jpg',
categorie: 'roman',
jaar: 1963,
},
// 19. Bijloke
{
id: 'bijloke',
naam: 'Bijloke',
auteur: 'Marie Gevers',
beschrijving:
'Marie Gevers, Vlaamse schrijfster van landelijke poëzie en proza, bewonderde de middeleeuwse abdijsite van de Bijloke als een oase van rust en schoonheid temidden van de stad.',
citaat: '"Schoonheid verstopt zich op plaatsen waar de wereld haar vergeten is."',
adres: 'Godshuizenlaan 2, 9000 Gent',
locatie: { lat: 51.04482, lon: 3.71431 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Bijloke_Gent.jpg/640px-Bijloke_Gent.jpg',
categorie: 'essay',
jaar: 1930,
},
// 20. Muinkpark
{
id: 'muinkpark',
naam: 'Muinkpark',
auteur: 'Gerard Walschap',
beschrijving:
'Gerard Walschap, controversieel en sociaal bewogen Vlaams schrijver, doorkruiste het Muinkpark tijdens zijn Gentse jaren. De spanning tussen natuur en menselijke zonde die zijn romans kenmerkt, vond hij hier tastbaar aanwezig.',
citaat: '"De mens loopt door de tuin en denkt dat hij de meester is. De tuin weet beter."',
adres: 'Muinkpark, 9000 Gent',
locatie: { lat: 51.04481, lon: 3.72694 },
afbeeldingUrl:
'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Muinkpark_Gent.jpg/640px-Muinkpark_Gent.jpg',
categorie: 'roman',
jaar: 1938,
},
];

export const getSeededPunten = (): LiterairPunt[] => {
  return LITERAIRE_PUNTEN_SEED;
};

export const getSeededPuntById = (puntId: string): LiterairPunt | undefined => {
  return LITERAIRE_PUNTEN_SEED.find((punt) => punt.id === puntId);
};