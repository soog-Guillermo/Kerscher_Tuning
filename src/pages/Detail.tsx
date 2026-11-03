import {useState} from 'react';
import {categories,productById,products} from '../data/catalog';
import {Bread,Icon,Photo} from '../components/Visuals';
import ProductCard from '../components/ProductCard';
import ProductTabs from '../components/ProductTabs';
import {useShop} from '../store';

export default function Detail({id}:{id:number}){
  const p=productById.get(id);
  const [qty,setQty]=useState(1);
  const {add,setModal,favorite,favorites,money}=useShop();

  if(!p) return (
    <div className="container page">
      <h1>Producto no encontrado</h1>
      <a href="#catalogo">Volver al catálogo</a>
    </div>
  );

  return (
    <div className="container page detail">
      <Bread>
        <a href={`#categoria/${p.cat}`}>{categories[p.cat]}</a> / Ficha de producto
      </Bread>

      <div className="split">
        <div>
          <div className="panel">
            <Photo p={p}/>
            <p className="detail-description">
              Imagen original del prototipo, ilustrativa de esta familia de componentes.
            </p>
          </div>
          <div className="notice">
            Documentación técnica y montaje profesional recomendados.
          </div>
        </div>

        <section className="panel">
          <p className="eyebrow">{p.brand} · REFERENCIA {p.ref}</p>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <span className={`stock ${p.stock<=0?'stock-out':''}`}>
            {p.stock<=0?'Sin existencias de demostración':`Disponible · ${p.stock} unidades de demostración`}
          </span>
          
          <span className="price">{money(p.price)}</span>
          {p.oldPrice && (
            <p className="saving-text">
              <del>{money(p.oldPrice)}</del> · Ahorra {money(p.oldPrice - p.price)}
            </p>
          )}
          
          <p className="price-note">IVA incluido · Envío calculado en la cesta</p>
          <p><strong>Aplicación indicada:</strong> {p.model}</p>
          
          <div className="notice warn">
            Ficha de demostración. Compatibilidad y homologación pendientes de verificación técnica.
          </div>

          <button type="button" className="light" onClick={()=>setModal('vehicle')}>
            Seleccionar mi vehículo
          </button>

          <label htmlFor="product-qty">Cantidad</label>
          <div className="qty">
            <button
              type="button"
              disabled={qty<=1}
              onClick={()=>setQty(Math.max(1,qty-1))}
              aria-label="Reducir cantidad"
            >
              −
            </button>
            <input
              id="product-qty"
              type="number"
              min="1"
              max={p.stock}
              value={qty}
              onChange={e=>setQty(Math.max(1,Math.min(p.stock,Number(e.target.value)||1)))}
            />
            <button
              type="button"
              disabled={qty>=p.stock}
              onClick={()=>setQty(Math.min(p.stock,qty+1))}
              aria-label="Aumentar cantidad"
            >
              +
            </button>
          </div>

          <button type="button" className="full purchase-button" onClick={()=>add(p.id,qty)} disabled={p.stock<=0}>
            {p.stock<=0?'Sin stock':'Añadir a la cesta'}
          </button>

          <button
            type="button"
            className="textbutton full"
            aria-pressed={favorites.includes(id)}
            onClick={()=>favorite(id)}
          >
            <Icon name={favorites.includes(id)?'heartFill':'heart'}/>
            {favorites.includes(id)?'Guardado en favoritos':'Guardar en favoritos'}
          </button>
        </section>
      </div>

      {/* Pestañas interactivas conforme a la Imagen 1 */}
      <section className="product-details-section">
        <h2>Información y Documentación Técnica del Componente</h2>
        <ProductTabs p={p} />
      </section>

      {/* Productos recomendados */}
      <section className="featured">
        <div className="section-head">
          <h2>También te puede interesar</h2>
          <a href={`#categoria/${p.cat}`}>Ver {categories[p.cat].toLowerCase()} →</a>
        </div>
        <div className="products">
          {products.filter(x=>x.cat===p.cat && x.id!==id).slice(0,4).map(x=>(
            <ProductCard key={x.id} p={x}/>
          ))}
        </div>
      </section>
    </div>
  );
}
