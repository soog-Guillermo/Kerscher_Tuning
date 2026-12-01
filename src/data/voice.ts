/**
 * Interpretación de órdenes habladas (búsqueda por voz).
 * Función pura: recibe la frase reconocida y devuelve la acción de interfaz.
 * Se mantiene separada del componente para poder probarla sin navegador.
 */
export type VoiceAction =
  | {kind:'route';hash:string;label:string}
  | {kind:'help';label:string}
  | {kind:'search';query:string;label:string}
  | {kind:'empty';label:string};

const normalize=(text:string)=>text.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[¿?¡!.,;:]/g,' ').replace(/\s+/g,' ').trim();

/** Palabras clave por categoría (índice de `categories` en catalog.ts; 6 = ofertas). */
const CATEGORY_WORDS:[number,string[],string][]=[
  [0,['llanta','llantas','rin','rines','aro','aros','rueda','ruedas','wheel','wheels','felgen'],'Llantas'],
  [1,['carroceria','styling','splitter','aleron','spoiler','difusor','bodykit','body kit','faldon','karosserie'],'Carrocería y styling'],
  [2,['suspension','suspensiones','coilover','coilovers','amortiguador','amortiguadores','muelle','muelles','fahrwerk'],'Suspensiones'],
  [3,['separador','separadores','espaciador','espaciadores','spacer','spacers','adaptador','adaptadores'],'Separadores'],
  [4,['freno','frenos','disco de freno','pinza','pinzas','pastilla','pastillas','brake','brakes','bremse'],'Frenos'],
  [5,['escape','escapes','silenciador','tubo de escape','exhaust','auspuff'],'Escapes deportivos'],
  [6,['oferta','ofertas','descuento','descuentos','promocion','promociones','rebaja','rebajas','offers','angebote'],'Ofertas'],
];

/** Verbos o muletillas que se eliminan antes de buscar. */
const FILLER=/^(busca(r)?|buscame|encuentra|encontrar|quiero( ver)?|muestrame|mostrar|ensename|necesito|ver|abre|abrir|ir a|llevame a|search( for)?|show( me)?|find|suche)\s+/;

/** Palabras sin valor de búsqueda: el buscador exige que todas las palabras coincidan. */
const STOPWORDS=new Set(['para','de','del','mi','mis','un','una','unos','unas','el','la','los','las','con','y','que','en','por','al','me','for','the','my','a','an','fur','mein','meinen']);

export function interpretVoice(raw:string):VoiceAction{
  const text=normalize(raw);
  if(!text) return {kind:'empty',label:'No se reconoció ninguna palabra'};

  // Órdenes de navegación directas (frases completas).
  if(/\b(cesta|carrito|carro de compra|basket|cart|warenkorb)\b/.test(text)&&!/\b(anadir|agregar|add)\b/.test(text))
    return {kind:'route',hash:'cesta',label:'Abrir la cesta'};
  if(/\b(favorito|favoritos|guardados|favorites|favoriten)\b/.test(text))
    return {kind:'route',hash:'favoritos',label:'Abrir favoritos'};
  if(/\b(inicio|portada|pagina principal|home|startseite)\b/.test(text))
    return {kind:'route',hash:'inicio',label:'Ir al inicio'};
  if(/\b(ayuda|glosario|que significa|help|hilfe)\b/.test(text))
    return {kind:'help',label:'Abrir la ayuda técnica'};
  if(/\b(catalogo|todo el catalogo|catalog|katalog)\b/.test(text)&&text.split(' ').length<=3)
    return {kind:'route',hash:'catalogo',label:'Abrir el catálogo general'};

  const cleaned=text.replace(FILLER,'').replace(/^(unas?|unos?|el|la|los|las)\s+/,'').trim();

  // Una categoría sola ("frenos", "ver ofertas") abre la categoría.
  for(const [index,words,label] of CATEGORY_WORDS){
    if(words.includes(cleaned)) return {kind:'route',hash:`categoria/${index}`,label:`Abrir ${label.toLowerCase()}`};
  }

  // Cualquier otra frase se envía al buscador del catálogo ("llantas para golf" → "llantas golf").
  const query=cleaned.split(' ').filter(w=>!STOPWORDS.has(w)).join(' ')||cleaned;
  return {kind:'search',query,label:`Buscar «${query}»`};
}
