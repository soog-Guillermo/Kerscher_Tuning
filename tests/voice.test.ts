import assert from 'node:assert/strict';
import {interpretVoice} from '../src/data/voice.ts';
import {filterProducts} from '../src/data/catalog.ts';
const cases:[string,string,string][]=[
  ['ver cesta','route','cesta'],
  ['Abrir el carrito','route','cesta'],
  ['mis favoritos','route','favoritos'],
  ['ir al inicio','route','inicio'],
  ['frenos','route','categoria/4'],
  ['ver ofertas','route','categoria/6'],
  ['Busca llantas','route','categoria/0'],
  ['ayuda','help',''],
  ['¿Qué significa ET?','help',''],
];
for(const [phrase,kind,hash] of cases){
  const a=interpretVoice(phrase);
  assert.equal(a.kind,kind,phrase);
  if(a.kind==='route') assert.equal(a.hash,hash,phrase);
}
const s=interpretVoice('Busca llantas para Golf GTI');
assert.equal(s.kind,'search');
assert.ok(s.kind==='search'&&s.query==='llantas golf gti');
assert.ok(s.kind==='search'&&filterProducts({query:s.query}).length>0,'la búsqueda por voz devuelve resultados');
const f=interpretVoice('frenos para Porsche');
assert.ok(f.kind==='search'&&filterProducts({query:f.query}).length>=3);
assert.equal(interpretVoice('   ').kind,'empty');
console.log(`OK: ${cases.length+3} órdenes de voz interpretadas (navegación, ayuda y búsqueda con resultados).`);
