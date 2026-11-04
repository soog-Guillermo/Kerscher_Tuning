import catalogCover from '../imagenes/grancatalogoimpreso.png';
import AccountButton from './AccountButton';
import {useEffect,useRef,useState} from 'react';
import {categories,brands} from '../data/catalog';
import {useShop, COUNTRIES} from '../store';
import {Icon} from './Visuals';
import VehicleForm from './VehicleForm';
import PreferencesModal from './PreferencesModal';
import TechHelpModal from './TechHelpModal';
import PdfViewerModal from './PdfViewerModal';

export function Header({hash}:{hash:string}){
  const {cart,subtotal,vehicle,setModal,favorites,preferences,money}=useShop();
  const [q,setQ]=useState('');
  const currentCountry = COUNTRIES.find(c => c.code === preferences.country) || COUNTRIES[0];

  return (
    <>
      <a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus();}}>
        Saltar al contenido principal
      </a>
      <header className="site-header">
        <div className="top container">
          {/* Botón de País / Moneda / Idioma conforme a la Imagen 2 */}
          <button
            type="button"
            className="pref-header-btn"
            onClick={()=>setModal('preferences')}
            title={`Preferencias: ${currentCountry.name} (${preferences.currency}) - Haz clic para cambiar país, moneda o idioma`}
            aria-label={`Preferencias: ${currentCountry.name}, ${preferences.currency}`}
          >
            <img className="preference-flag" src={`./assets/flags/${currentCountry.code.toLowerCase()}.svg`} alt="" width="40" height="28"/>
            <span className="preference-copy">
              <span className="preference-label">Preferencias</span>
              <strong>{currentCountry.name} · {preferences.currency}</strong>
            </span>
            <span className="preference-chevron" aria-hidden="true"/>
          </button>

          <a className="brand" href="#inicio" aria-label="Kerscher Tuning, inicio">
            KERSCHER <em>TUNING</em> ▪
            <small>TUNING · TÉCNICA · DISEÑO — DESDE 1982</small>
          </a>

          <form role="search" onSubmit={e=>{e.preventDefault();location.hash=`buscar/${encodeURIComponent(q.trim())}`;}}>
            <label className="sr" htmlFor="search">Buscar componentes</label>
            <input
              id="search"
              type="search"
              value={q}
              onChange={e=>setQ(e.target.value)}
              placeholder="Buscar piezas por código, modelo o referencia"
            />
            <button className="dark">Buscar</button>
          </form>

          <button className="textbutton" onClick={()=>setModal('help')}>
            Ayuda técnica
          </button>

          <a className="favorite-link" href="#favoritos" aria-label={`Favoritos (${favorites.length})`}>
            <Icon name="imgHeart"/>
            <span>{favorites.length}</span>
          </a>

          <AccountButton/>
          <a className="basket" href="#cesta">
            <Icon name="imgShoppingCart"/>
            <span>Cesta ({Object.values(cart).reduce((a,b)=>a+b,0)})<b>{money(subtotal)}</b></span>
          </a>
        </div>

      </header>
        <div className="vehiclebar">
          <div className="container">
            <Icon name="imgCarFront"/>
            <span>{vehicle?`${vehicle.brand} · ${vehicle.model} · ${vehicle.year}`:'MI VEHÍCULO · Sin seleccionar'}</span>
            <button className="light" onClick={()=>setModal('vehicle')}>
              {vehicle?'Cambiar vehículo':'Seleccionar vehículo'}
            </button>
            <span className="fit-hint"><Icon name="check"/> Comprueba el ajuste antes de comprar</span>
          </div>
        </div>

        <nav className="categories container" aria-label="Categorías de productos">
          {[['Catálogo general','catalogo'],...categories.map((c,i)=>[c,`categoria/${i}`]),['Ofertas','categoria/6']].map(([c,href])=>(
            <a key={href} href={`#${href}`} aria-current={hash.split('?')[0]===href?'page':undefined}>
              {c}
            </a>
          ))}
        </nav>
    </>
  );
}

export function StatusToast(){
  const {notice,clearNotice}=useShop();
  if(!notice) return null;
  const icon=notice.kind==='cart'?'cart':notice.kind==='warn'||notice.kind==='error'?'warning':notice.kind==='success'?'check':'wrench';
  return (
    <div className={`status toast toast-${notice.kind}`} role="status" aria-live="polite" aria-atomic="true">
      <span className="toast-icon" aria-hidden="true"><Icon name={icon}/></span>
      <div className="toast-copy">
        <span className="status-label">{notice.title}</span>
        <span>{notice.text}</span>
      </div>
      {notice.href && <a href={notice.href} onClick={clearNotice}>{notice.hrefLabel||'Continuar'}</a>}
      <button type="button" className="toast-close" onClick={clearNotice} aria-label="Cerrar aviso">×</button>
    </div>
  );
}

export function Footer(){
  const {setModal}=useShop();
  return (
    <>
      <section className="catalog-promo container">
        <div>
          <p className="eyebrow">EL MUNDO KERSCHER EN UN SOLO LUGAR</p>
          <h2>DESCARGA O SOLICITA EL GRAN<br/>CATÁLOGO IMPRESO</h2>
          <p>Explora llantas, carrocería, suspensiones y componentes de rendimiento. Toda la selección de piezas y sus características, en un catálogo accesible.</p>
          <a className="button dark" href="#catalogo">Explorar catálogo completo</a>
          <button className="light" onClick={()=>setModal('help')}>Consultar una pieza</button>
        </div>
        <div className="product-photo"><img src={catalogCover} alt="Gran catálogo impreso Kerscher" loading="lazy"/></div>
      </section>
      <footer>
        <div className="container footergrid">
          <div>
            <h2>KERSCHER TUNING</h2>
            <p>Ingeniería y automovilismo desde 1982.</p>
            <p>Prototipo académico. Catálogo ilustrativo, pedidos simulados y sin pagos reales.</p>
            <p>Eggenfelden · Alemania</p>
          </div>
          <div>
            <h3>CATÁLOGO Y PRODUCTOS</h3>
            {categories.map((c,i)=><a key={c} href={`#categoria/${i}`}>{c}</a>)}
          </div>
          <div>
            <h3>ATENCIÓN AL CLIENTE</h3>
            <button onClick={()=>setModal('help')}>Ayuda técnica y glosario</button>
            <button onClick={()=>setModal('preferences')}>País, moneda e idioma</button>
            <a href="#accesibilidad">Accesibilidad del prototipo</a>
            <a href="#cesta">Mi cesta</a>
            <a href="#favoritos">Mis favoritos</a>
          </div>
          <div>
            <h3>MARCAS DEL CATÁLOGO</h3>
            {brands.map(b=><a key={b} href={`#catalogo?marca=${encodeURIComponent(b)}`}>{b}</a>)}
          </div>
        </div>
        <div className="container footnote">
          © Kerscher Tuning · Prototipo académico IHM · Datos ilustrativos de demostración
        </div>
      </footer>
    </>
  );
}

export function Modal(){
  const {modal,setModal}=useShop();
  const ref=useRef<HTMLDialogElement>(null);

  useEffect(()=>{
    const d=ref.current;
    if(!d) return;
    const previous=document.activeElement as HTMLElement|null;
    if(modal && !d.open) {
      d.showModal();
    } else if(!modal && d.open) {
      d.close();
    }
    return ()=>previous?.focus();
  },[modal]);

  return (
    <dialog
      ref={ref}
      className={`modal-dialog ${modal ? `modal-${modal}` : ''}`}
      aria-labelledby="dialog-title"
      onCancel={()=>setModal(null)}
      onClose={()=>setModal(null)}
    >
      {modal === 'vehicle' && (
        <div className="vehicle-modal-content">
          <div className="dialog-head">
            <h2 id="dialog-title">Selecciona tu vehículo</h2>
            <button type="button" className="close-btn" onClick={()=>setModal(null)}>Cerrar ×</button>
          </div>
          <p>La selección filtra las fichas ilustrativas. Confirma el ajuste técnico antes de instalar.</p>
          <VehicleForm key={modal}/>
        </div>
      )}

      {modal === 'preferences' && (
        <PreferencesModal />
      )}

      {modal === 'help' && (
        <TechHelpModal />
      )}

      {modal === 'pdf' && (
        <PdfViewerModal />
      )}
    </dialog>
  );
}
