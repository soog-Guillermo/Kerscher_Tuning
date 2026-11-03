import assert from 'node:assert/strict';
import {products,brands,categories,filterProducts} from '../src/data/catalog.ts';
assert.equal(products.length,132);
assert.equal(new Set(products.map(p=>p.id)).size,132);
assert.equal(new Set(products.map(p=>p.ref)).size,132);
for(const brand of brands){for(let c=0;c<categories.length;c++){assert.ok(filterProducts({brand,cat:String(c)}).length>=3,`${brand}: ${categories[c]}`);}}
assert.equal(filterProducts({brand:'Toyota'}).length,18);
assert.equal(filterProducts({brand:'Ford',model:'Mustang GT'}).length,6);
assert.ok(filterProducts({offers:true}).every(p=>p.oldPrice!>p.price));
assert.ok(filterProducts({offers:true}).length>=30);
assert.ok(filterProducts({query:'porsche frenos'}).length>=3);
assert.equal(filterProducts({brand:'Toyota',max:'1'}).length,0);
assert.ok(filterProducts({max:'120',sort:'asc'}).every((p,i,a)=>p.price<=120&&(i===0||p.price>=a[i-1].price)));
for(const p of products){assert.ok(p.price>0&&p.stock>0);assert.equal(p.crop.length,4);assert.ok(Object.keys(p.specs).length>=2);}
console.log(`OK: ${products.length} productos, ${brands.length} marcas, ${categories.length} categorías, ${filterProducts({offers:true}).length} ofertas. Filtros, búsqueda, precios y referencias verificados.`);
