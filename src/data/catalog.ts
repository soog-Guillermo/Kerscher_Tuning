export interface Product { id:number; name:string; price:number; oldPrice?:number; model:string; brand:string; cat:number; crop:number[]; asset?:string; ref:string; description:string; stock:number; original?:boolean; specs:Record<string,string> }
export const categories=['Llantas','Carrocería y styling','Suspensiones','Separadores','Frenos','Escapes deportivos'];
export const models:Record<string,string[]>={
 'Volkswagen':['Golf GTI','Beetle 1302 / 1303','Polo GTI'],
 'Mercedes-Benz':['CLA W117','Clase C W205','Clase A W177'],
 BMW:['Serie 3 E46','Serie 3 E90','Serie 1 F20'],
 Audi:['A3 8V','A4 B9','TT 8S'],
 Toyota:['GR Yaris','GR86','GR Supra'],
 Ford:['Fiesta ST','Focus ST','Mustang GT'],
 Porsche:['911 Carrera 992','718 Cayman','Macan']
};
export const brands=Object.keys(models);
const originals:Product[]=[{"id": 0, "name": "Llanta Kerscher KTC Classic 5,5×15 ET34", "price": 285, "model": "VW Beetle 1302 / 1303 · 4 × 130 · ET34", "brand": "Volkswagen", "cat": 0, "crop": [1651.2, 6054.4, -63.07, -2848.93], "ref": "KTC-5515-ET34", "description": "Llanta de diseño clásico para proyectos de restauración y personalización. Comprueba anclaje, diámetro y desplazamiento antes de elegir.", "stock": 24, "original": true, "specs": {"Aplicación indicada": "VW Beetle 1302 / 1303 · 4 × 130 · ET34", "Origen": "Ficha del prototipo APF2"}}, {"id": 1, "name": "Splitter Frontal en Fibra de Carbono para Mercedes CLA (W117)", "price": 399, "model": "CLA 2013–2019 · Carbono real · TÜV", "brand": "Mercedes-Benz", "cat": 1, "crop": [697.69, 1346.93, -35.85, -174.78], "asset": "10-50899-imgSplitterOriginal.png", "ref": "KT-300471-CLA", "description": "Complemento aerodinámico para el paragolpes delantero del CLA W117. Perfil deportivo ligero y ajuste preciso. Confirma la versión del paragolpes antes del montaje.", "stock": 24, "original": true, "specs": {"Aplicación indicada": "CLA 2013–2019 · Carbono real · TÜV", "Origen": "Ficha del prototipo APF2"}}, {"id": 2, "name": "Kit Suspensión Roscada V2 Inox-Line", "price": 1420, "model": "BMW E46 / E90 · Descenso 20–65 mm", "brand": "BMW", "cat": 2, "crop": [1651.2, 6054.4, -855.41, -2848.93], "ref": "KW-V2-INOX", "description": "Conjunto de suspensión regulable. La selección debe considerar el modelo, el año y la carga por eje. Instalación y alineación a cargo de un profesional.", "stock": 24, "original": true, "specs": {"Aplicación indicada": "BMW E46 / E90 · Descenso 20–65 mm", "Origen": "Ficha del prototipo APF2"}}, {"id": 3, "name": "Kit Separadores 15 mm con Doble Centrado", "price": 119, "model": "VW / Audi / BMW · Juego de 2", "brand": "Multimarca", "cat": 3, "crop": [1651.2, 6054.4, -1259.04, -2848.93], "ref": "SP-15-DC", "description": "Juego de separadores con doble centrado. Verifica anclaje, diámetro del buje y longitud de tornillos para tu vehículo.", "stock": 24, "original": true, "specs": {"Aplicación indicada": "VW / Audi / BMW · Juego de 2", "Origen": "Ficha del prototipo APF2"}}, {"id": 4, "name": "Kit de Frenos Deportivos 330 mm", "price": 899, "model": "Discos perforados · Pinzas de 4 pistones", "brand": "Multimarca", "cat": 4, "crop": [1271.351, 4661.622, -461.91, -1550.34], "ref": "BR-330-4P", "description": "Conjunto de frenado deportivo. Comprueba compatibilidad de mangueta y espacio interior de la llanta con un especialista.", "stock": 24, "original": true, "specs": {"Aplicación indicada": "Discos perforados · Pinzas de 4 pistones", "Origen": "Ficha del prototipo APF2"}}, {"id": 5, "name": "Escape Deportivo Inox con Doble Salida", "price": 749, "model": "VW Golf GTI · 2×90 mm · Homologado", "brand": "Volkswagen", "cat": 5, "crop": [1271.351, 4661.622, -866.27, -1550.34], "ref": "EX-GTI-290", "description": "Escape de acero inoxidable con doble salida. Revisa motorización, año y homologación específica de tu versión.", "stock": 24, "original": true, "specs": {"Aplicación indicada": "VW Golf GTI · 2×90 mm · Homologado", "Origen": "Ficha del prototipo APF2"}}];
const variants=[
 ['Llanta FX Performance 18″','Llanta KTC Sport 19″','Llanta Track Line 20″'],
 ['Splitter delantero Carbon Look','Difusor trasero Sport','Faldones laterales Aero'],
 ['Kit suspensión roscada Street','Kit muelles Sport','Kit suspensión Performance'],
 ['Separadores doble centrado 12 mm','Separadores doble centrado 15 mm','Separadores doble centrado 20 mm'],
 ['Kit frenos Sport 330 mm','Discos ventilados Performance','Kit frenos Track 355 mm'],
 ['Escape Sport doble salida','Silencioso trasero Inox','Escape Performance válvula']
];
const basePrices=[[329,399,469],[259,349,289],[1090,299,1490],[89,119,149],[899,329,1290],[699,449,949]];
const technical=[
 [{'Diámetro':'18 pulgadas','Acabado':'Grafito satinado','Unidad':'1 llanta'},{'Diámetro':'19 pulgadas','Acabado':'Negro pulido','Unidad':'1 llanta'},{'Diámetro':'20 pulgadas','Acabado':'Plata','Unidad':'1 llanta'}],
 [{'Material':'Compuesto con acabado carbono','Posición':'Delantera','Contenido':'Splitter y accesorios de demostración'},{'Material':'ABS','Posición':'Trasera','Acabado':'Negro brillante'},{'Material':'ABS','Posición':'Laterales','Contenido':'Juego izquierdo y derecho'}],
 [{'Regulación':'Altura','Uso':'Street','Contenido':'Kit de 4 unidades'},{'Tipo':'Muelles helicoidales','Acabado':'Pintura protectora','Contenido':'Juego completo'},{'Regulación':'Altura y amortiguación','Uso':'Performance','Contenido':'Kit de 4 unidades'}],
 [{'Espesor':'12 mm','Contenido':'2 separadores','Material':'Aluminio'},{'Espesor':'15 mm','Contenido':'2 separadores','Material':'Aluminio'},{'Espesor':'20 mm','Contenido':'2 separadores','Material':'Aluminio'}],
 [{'Diámetro orientativo':'330 mm','Discos':'Ventilados','Contenido':'Kit delantero'},{'Tipo':'Discos ventilados','Contenido':'Par delantero','Acabado':'Anticorrosión'},{'Diámetro orientativo':'355 mm','Discos':'Perforados','Contenido':'Kit delantero'}],
 [{'Material':'Acero inoxidable','Salida':'Doble','Acabado':'Pulido'},{'Material':'Acero inoxidable','Tipo':'Silencioso trasero','Acabado':'Satinado'},{'Material':'Acero inoxidable','Tipo':'Sistema con válvula','Acabado':'Pulido'}]
];
const generated:Product[]=brands.flatMap((brand,b)=>categories.flatMap((_,cat)=>[0,1,2].map(v=>{
 const id=6+b*18+cat*3+v, model=models[brand][v], price=basePrices[cat][v]+b*10;
 const onSale=(b+cat+v)%4===0;
 return {id,brand,cat,name:`${variants[cat][v]} · ${brand} ${model}`,model,ref:`KT-${brand.slice(0,3).toUpperCase()}-${cat+1}${v+1}-${String(id).padStart(3,'0')}`,
 price:onSale?Math.round(price*.85):price,oldPrice:onSale?price:undefined,
 stock:8+(id*7)%42,crop:originals[cat].crop,asset:originals[cat].asset,
 description:`${variants[cat][v]} para explorar un proyecto ${brand} ${model}. Ficha ilustrativa del catálogo académico; imagen de referencia de la familia. Las medidas y el ajuste requieren confirmación con el fabricante antes de cualquier montaje.`,
 specs:{...technical[cat][v],Marca:brand,Modelo:model,'Compatibilidad':'No verificada: producto de demostración'} as Record<string,string>};
})));
export const products:Product[]=[...originals,...generated];
export const productById=new Map(products.map(p=>[p.id,p]));
export const money=(v:number)=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(v);
export interface Filters {brand?:string;cat?:string;max?:string;query?:string;offers?:boolean;stock?:boolean;sort?:string;model?:string}
const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function filterProducts(f:Filters){
 const words=normalize(f.query||'').split(/\s+/).filter(Boolean);
 const out=products.filter(p=>(!f.brand||p.brand===f.brand)&&(!f.model||p.model===f.model)&&(!f.cat||String(p.cat)===f.cat)&&(!f.max||p.price<=Number(f.max))&&(!f.offers||!!p.oldPrice)&&(!f.stock||p.stock>0)&&words.every(w=>normalize(`${p.name} ${p.brand} ${p.model} ${p.ref} ${categories[p.cat]}`).includes(w)));
 return out.sort((a,b)=>f.sort==='asc'?a.price-b.price:f.sort==='desc'?b.price-a.price:f.sort==='name'?a.name.localeCompare(b.name,'es'):a.id-b.id);
}
