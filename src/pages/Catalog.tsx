import {useMemo,useState} from 'react';
import {brands,categories,filterProducts,models,type Filters} from '../data/catalog';
import ProductCard from '../components/ProductCard';
import {Bread,Icon} from '../components/Visuals';
import {useShop} from '../store';

export default function Catalog({category,query='',initialBrand='',initialModel='',favoritesOnly=false}:{category?:number;query?:string;initialBrand?:string;initialModel?:string;favoritesOnly?:boolean}){
 const {vehicle,setModal,favorites,preferences}=useShop();
 const [f,setF]=useState<Filters>({brand:initialBrand,model:initialModel,cat:category!==undefined&&category<6?String(category):'',query,offers:category===6,sort:'default'});
 const [page,setPage]=useState(1);

 const update=(patch:Partial<Filters>)=>{setF(x=>({...x,...patch}));setPage(1);};
 const results=useMemo(()=>filterProducts(f).filter(p=>!favoritesOnly||favorites.includes(p.id)),[f,favorites,favoritesOnly]);
 const pageCount=Math.max(1,Math.ceil(results.length/12));
 const current=Math.min(page,pageCount);
 const title=favoritesOnly?'MIS FAVORITOS':category===6?'OFERTAS ESPECIALES':category===undefined?'CATÁLOGO GENERAL':categories[category].toUpperCase();

 return (
   <div className="container page">
     <Bread>{title}</Bread>
     <p className="eyebrow">CATÁLOGO ESPECIALIZADO KERSCHER</p>
     <h1>{title}</h1>
     <p className="subtle">Llantas, aerodinámica y rendimiento. Encuentra los componentes de tu próximo proyecto.</p>
     <section className="vehicle-context" aria-label="Vehículo de referencia">
       <div className="vehicle-context-copy">
         <span className="vehicle-context-label">{vehicle?'Tu vehículo seleccionado':'Encuentra piezas para tu vehículo'}</span>
         <strong>{vehicle?`${vehicle.brand} ${vehicle.model}`:'Selecciona marca y modelo'}</strong>
         <p>{vehicle?'Comprueba la compatibilidad técnica antes de comprar.':'Orienta la búsqueda con los datos de tu vehículo.'}</p>
       </div>
       <button className="light" onClick={()=>setModal('vehicle')}>{vehicle?'Cambiar vehículo':'Seleccionar vehículo'}</button>
     </section>
     <div className="catalog-layout">
       <form className="filters" onSubmit={e=>e.preventDefault()}>
         <h2>Filtrar productos</h2>
         <label htmlFor="filter-brand">Marca del vehículo</label>
         <select id="filter-brand" value={f.brand} onChange={e=>update({brand:e.target.value,model:''})}>
           <option value="">Todas las marcas</option>
           {brands.map(b=><option key={b}>{b}</option>)}
         </select>
         <label htmlFor="filter-model">Modelo</label>
         <select id="filter-model" value={f.model} onChange={e=>{
           const model=e.target.value;
           const brand=model?brands.find(b=>models[b].includes(model)):f.brand;
           update({model,brand:brand||''});
         }}>
           <option value="">Todos los modelos</option>
           {(f.brand?[f.brand]:brands).map(b=><optgroup key={b} label={b}>{models[b].map(m=><option key={m} value={m}>{m}</option>)}</optgroup>)}
         </select>
         <label htmlFor="filter-cat">Tipo de componente</label>
         <select id="filter-cat" value={f.cat} onChange={e=>update({cat:e.target.value})}>
           <option value="">Todos los tipos</option>
           {categories.map((c,i)=><option key={c} value={i}>{c}</option>)}
         </select>
         <label htmlFor="filter-max">Precio máximo ({preferences.currency})</label>
         <input id="filter-max" type="number" min="0" value={f.max||''} placeholder="Sin límite" onChange={e=>update({max:e.target.value})}/>
         <label className="checklabel">
           <input type="checkbox" checked={!!f.offers} onChange={e=>update({offers:e.target.checked})}/>Solo ofertas
         </label>
         <label className="checklabel">
           <input type="checkbox" checked={!!f.stock} onChange={e=>update({stock:e.target.checked})}/>Solo disponibles
         </label>
         <button type="button" className="light" onClick={()=>{setF({query,cat:category!==undefined&&category<6?String(category):'',offers:category===6,sort:'default',brand:'',model:''});setPage(1);}}>
           Limpiar filtros
         </button>
         <p className="hint">Precios, existencias y nuevas fichas de demostración. Imágenes ilustrativas por familia.</p>
       </form>
       <div>
         <div className="toolbar">
           <p role="status" aria-live="polite"><strong>{results.length}</strong> productos encontrados</p>
           <div>
             <label className="sr" htmlFor="sort">Ordenar productos</label>
             <select id="sort" value={f.sort} onChange={e=>update({sort:e.target.value})}>
               <option value="default">Ordenar: más relevantes</option>
               <option value="asc">Precio: menor a mayor</option>
               <option value="desc">Precio: mayor a menor</option>
               <option value="name">Nombre: A–Z</option>
             </select>
           </div>
         </div>
         {query&&<p>Resultados para: <strong>{query}</strong></p>}
         {f.brand&&<div className="filter-tag">{f.brand}{f.model&&` · ${f.model}`} <button onClick={()=>update({brand:'',model:''})} aria-label="Quitar filtro de marca y modelo">×</button></div>}
         {results.length?(
           <>
             <div className="products">
               {results.slice((current-1)*12,current*12).map(p=><ProductCard p={p} key={p.id}/>)}
             </div>
             <nav className="pagination" aria-label="Páginas del catálogo">
               <button className="light" disabled={current===1} onClick={()=>setPage(current-1)}>← Anterior</button>
               <span role="status">Página {current} de {pageCount}</span>
               <button className="light" disabled={current===pageCount} onClick={()=>{setPage(current+1);document.querySelector('.toolbar')?.scrollIntoView({block:'start'});}}>Siguiente →</button>
             </nav>
           </>
         ):(
           <div className="empty">
             <span className="empty-icon" aria-hidden="true"><Icon name={favoritesOnly?'heart':'search'}/></span>
             <h2>{favoritesOnly?'Todavía no hay favoritos':'No encontramos coincidencias'}</h2>
             <p>{favoritesOnly?'Guarda una ficha desde el catálogo para recuperarla aquí.':'Prueba otra marca o elimina los filtros.'}</p>
             <a className="button" href="#catalogo">Explorar catálogo</a>
           </div>
         )}
       </div>
     </div>
   </div>
 );
}
