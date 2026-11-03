import type {Product} from '../data/catalog';
import {Photo} from './Visuals';
import {useShop} from '../store';
import styles from './Products.module.css';

export default function ProductCard({p}:{p:Product}){
  const {add,favorites,favorite,money}=useShop();
  return (
    <article className={`product ${styles.card}`}>
      <div className={styles.visual}>
        <a href={`#producto/${p.id}`} aria-label={`Ver ${p.name}`}>
          <Photo p={p}/>
        </a>
        {p.oldPrice && (
          <span className={styles.badge}>
            −{Math.round((1-p.price/p.oldPrice)*100)} %
          </span>
        )}
        <button
          className={styles.favorite}
          aria-label={`${favorites.includes(p.id)?'Quitar de':'Añadir a'} favoritos: ${p.name}`}
          aria-pressed={favorites.includes(p.id)}
          onClick={()=>favorite(p.id)}
        >
          {favorites.includes(p.id)?'♥':'♡'}
        </button>
      </div>
      <div className="body">
        <span className={styles.brand}>{p.brand} · {p.ref}</span>
        <h3><a href={`#producto/${p.id}`}>{p.name}</a></h3>
        <p>{p.model}</p>
        <span className="stock">✓ Disponible · {p.stock} uds.</span>
        <div className={styles.prices}>
          <span className="price">{money(p.price)}</span>
          {p.oldPrice && (
            <del aria-label={`Precio anterior: ${money(p.oldPrice)}`}>
              {money(p.oldPrice)}
            </del>
          )}
        </div>
        <div className="price-note">IVA incluido · Precio de demostración</div>
        <button onClick={()=>add(p.id)} aria-label={`Añadir ${p.name} a la cesta`}>
          Añadir a la cesta
        </button>
      </div>
    </article>
  );
}
