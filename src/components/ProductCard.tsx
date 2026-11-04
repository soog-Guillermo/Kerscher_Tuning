import type {Product} from '../data/catalog';
import {Icon,Photo} from './Visuals';
import {useShop} from '../store';
import styles from './Products.module.css';

export default function ProductCard({p}:{p:Product}){
  const {add,favorites,favorite,money}=useShop();
  const saved=favorites.includes(p.id);
  const out=p.stock<=0;
  return (
    <article className={`product ${styles.card}`}>
      <div className={styles.visual}>
        <a href={`#producto/${p.id}`} aria-label={`Ver ${p.name}`}>
          <Photo p={p}/>
        </a>
        {p.oldPrice && (
          <span className={styles.badge} aria-label={`${Math.round((1-p.price/p.oldPrice)*100)} por ciento de descuento`}>
            {Math.round((1-p.price/p.oldPrice)*100)}% OFF
          </span>
        )}
        <button
          className={styles.favorite}
          aria-label={`${saved?'Quitar de':'Añadir a'} favoritos: ${p.name}`}
          aria-pressed={saved}
          onClick={()=>favorite(p.id)}
        >
          <Icon name={saved?'heartFill':'heart'}/>
        </button>
      </div>
      <div className="body">
        <span className={styles.brand}>{p.brand} · {p.ref}</span>
        <h3><a href={`#producto/${p.id}`}>{p.name}</a></h3>
        <p>{p.model}</p>
        <span className={`stock ${out?'stock-out':''}`}>
          {out?`Sin existencias de demostración`:`Disponible · ${p.stock} uds.`}
        </span>
        <div className={styles.prices}>
          <span className="price">{money(p.price)}</span>
          {p.oldPrice && (
            <del aria-label={`Precio anterior: ${money(p.oldPrice)}`}>
              {money(p.oldPrice)}
            </del>
          )}
        </div>
        <div className="price-note">IVA incluido · Precio de demostración</div>
        <button
          className="purchase-button"
          onClick={()=>add(p.id)}
          disabled={out}
          aria-label={out?`${p.name} sin existencias`:`Añadir ${p.name} a la cesta`}
        >
          {out?'Sin stock':'Añadir a la cesta'}
        </button>
      </div>
    </article>
  );
}
