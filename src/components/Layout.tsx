import catalogCover from '../imagenes/grancatalogoimpreso.webp';
import AccountButton from './AccountButton';
import {useEffect,useRef,useState} from 'react';
import {categories,brands} from '../data/catalog';
import {useShop, COUNTRIES} from '../store';
import {Icon} from './Visuals';
import VehicleForm from './VehicleForm';
import PreferencesModal from './PreferencesModal';
import TechHelpModal from './TechHelpModal';
import PdfViewerModal from './PdfViewerModal';
import VoiceSearch from './VoiceSearch';

export function Header({hash}:{hash:string}){
  const {cart,subtotal,vehicle,setModal,favorites,preferences,money,t}=useShop();
  const [q,setQ]=useState('');
  const currentCountry = COUNTRIES.find(c => c.code === preferences.country) || COUNTRIES[0];

  return (
    <>
      <a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus();}}>
        {t.skip}
      </a>
      <header className="site-header">
        <div className="top container">
          {/* Botón de País / Moneda / Idioma conforme a la Imagen 2 */}
          <button
            type="button"
            className="pref-header-btn"
            onClick={()=>setModal('preferences')}
            title={`Preferencias: ${currentCountry.name} (${preferences.currency}) - Haz clic para cambiar país, moneda o idioma`}
          >
            <img className="preference-flag" src={`./assets/flags/${currentCountry.code.toLowerCase()}.svg`} alt="" width="40" height="28"/>
            <span className="preference-copy">
              <span className="preference-label">{t.prefs}</span>
              <strong>{currentCountry.name} · {preferences.currency}</strong>
            </span>
            <span className="preference-chevron" aria-hidden="true"/>
          </button>

          <a className="brand" href="#inicio">
            KERSCHER <em>TUNING</em> ▪
            <small>TUNING · TÉCNICA · DISEÑO — DESDE 1982</small>
          </a>

          <form role="search" onSubmit={e=>{e.preventDefault();location.hash=`buscar/${encodeURIComponent(q.trim())}`;}}>
            <label className="sr" htmlFor="search">{t.searchLabel}</label>
            <input
              id="search"
              type="search"
              value={q}
              onChange={e=>setQ(e.target.value)}
              placeholder={t.searchPlaceholder}
            />
            <VoiceSearch onTranscript={setQ}/>
            <button className="dark">{t.search}</button>
          </form>

          <button className="textbutton" onClick={()=>setModal('help')}>
            {t.help}
          </button>

          <a className="favorite-link" href="#favoritos" aria-label={`${favorites.length} ${t.favorites}`}>
            <Icon name="imgHeart"/>
            <span>{favorites.length}</span>
          </a>

          <AccountButton/>
          <a className="basket" href="#cesta">
            <Icon name="imgShoppingCart"/>
            <span>{t.basket} ({Object.values(cart).reduce((a,b)=>a+b,0)})<b>{money(subtotal)}</b></span>
          </a>
        </div>

      </header>
        <div className="vehiclebar">
          <div className="container">
            <Icon name="imgCarFront"/>
            <span>{vehicle?`${vehicle.brand} · ${vehicle.model} · ${vehicle.year}`:t.myVehicle}</span>
            <button className="light" onClick={()=>setModal('vehicle')}>
              {vehicle?t.changeVehicle:t.selectVehicle}
            </button>
            <span className="fit-hint"><Icon name="check"/> {t.fitHint}</span>
          </div>
        </div>

        <nav className="categories container" aria-label="Categorías de productos">
          {[[t.catalog,'catalogo'],...categories.map((_,i)=>[t.categories[i],`categoria/${i}`]),[t.offers,'categoria/6']].map(([c,href])=>(
            <a key={href} href={`#${href}`} aria-current={hash.split('?')[0]===href?'page':undefined}>
              {c}
            </a>
          ))}
        </nav>
        {t.partialTranslation&&<p className="lang-note container" role="note">{t.partialTranslation}</p>}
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
      {(notice.href||notice.action)&&<div className="toast-actions">
        {notice.action&&<button type="button" className="toast-action" onClick={()=>{const run=notice.action!.run;clearNotice();run();}}>{notice.action.label}</button>}
        {notice.href&&<a href={notice.href} onClick={clearNotice}>{notice.hrefLabel||'Continuar'}</a>}
      </div>}
      <button type="button" className="toast-close" onClick={clearNotice} aria-label="Cerrar aviso">×</button>
    </div>
  );
}

export function Footer(){
  const {setModal,t}=useShop();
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
            <h3>{t.footerCatalog}</h3>
            {categories.map((c,i)=><a key={c} href={`#categoria/${i}`}>{t.categories[i]}</a>)}
          </div>
          <div>
            <h3>{t.footerCare}</h3>
            <button onClick={()=>setModal('help')}>Ayuda técnica y glosario</button>
            <button onClick={()=>setModal('preferences')}>País, moneda e idioma</button>
            <a href="#accesibilidad">Accesibilidad del prototipo</a>
            <a href="#cesta">Mi cesta</a>
            <a href="#favoritos">Mis favoritos</a>
          </div>
          <div>
            <h3>{t.footerBrands}</h3>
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
