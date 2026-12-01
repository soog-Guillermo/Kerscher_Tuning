import {useEffect,useRef,useState} from 'react';
import {StoreProvider,useShop} from './store';
import {Footer,Header,Modal,StatusToast} from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Detail from './pages/Detail';
import {Basket,Checkout,Review,Confirmation} from './pages/Checkout';

function Router(){
  const [hash,setHash]=useState(location.hash.slice(1)||'inicio');
  const main=useRef<HTMLElement>(null);
  useEffect(()=>{
    const fn=()=>setHash(location.hash.slice(1)||'inicio');
    window.addEventListener('hashchange',fn);
    return ()=>window.removeEventListener('hashchange',fn);
  },[]);
  useEffect(()=>{
    window.scrollTo(0,0);
    main.current?.focus({preventScroll:true});
    document.title=`${main.current?.querySelector('h1')?.textContent||'Catálogo'} | Kerscher Tuning`;
  },[hash]);
  const [path,search]=hash.split('?');
  const [route,param]=path.split('/');
  const params=new URLSearchParams(search);
  let content;
  let query='';
  try{query=decodeURIComponent(param||'')}catch{query=param||''}
  switch(route){
    case 'inicio':content=<Home/>;break;
    case 'catalogo':
    case 'categoria':
    case 'buscar':
    case 'favoritos':{
      const category=route==='categoria'?Number(param):undefined;
      content=category!==undefined&&(!Number.isInteger(category)||category<0||category>6)
        ?<NotFound/>
        :<Catalog key={hash} category={category} query={route==='buscar'?query:''} initialBrand={params.get('marca')||''} initialModel={params.get('modelo')||''} favoritesOnly={route==='favoritos'}/>;
      break;
    }
    case 'producto':content=<Detail key={param} id={Number(param)}/>;break;
    case 'cesta':content=<Basket/>;break;
    case 'envio':content=<Checkout/>;break;
    case 'revision':content=<Review/>;break;
    case 'confirmacion':content=<Confirmation/>;break;
    case 'accesibilidad':content=<Accessibility/>;break;
    default:content=<NotFound/>;
  }
  return (
    <>
      <Header hash={hash}/>
      <main id="main" ref={main} tabIndex={-1}>{content}</main>
      <Footer/>
      <StatusToast/>
      <Modal/>
    </>
  );
}

function NotFound(){
  return (
    <div className="container page">
      <h1>Página no encontrada</h1>
      <p>El enlace no corresponde a una sección del catálogo.</p>
      <a className="button" href="#inicio">Volver al inicio</a>
    </div>
  );
}

function Accessibility(){
  const {setModal}=useShop();
  return (
    <div className="container page">
      <h1>Accesibilidad del prototipo</h1>
      <section className="panel">
        <h2>Funciones disponibles</h2>
        <ul>
          <li>Navegación con teclado, foco visible y enlace para saltar al contenido.</li>
          <li>Etiquetas visibles y errores asociados a cada campo.</li>
          <li>Texto ampliable, diseño adaptable y avisos escritos.</li>
          <li>Controles amplios y proceso de compra con revisión previa.</li>
          <li>Avisos de voz opcionales en Preferencias. Sin gestos obligatorios ni pagos reales.</li>
          <li>Búsqueda y navegación por voz con el botón de micrófono del buscador, siempre con confirmación escrita.</li>
          <li>Ajustes de tamaño del texto (A, A+, A++), alto contraste y reducción de animaciones en Preferencias.</li>
          <li>Deshacer la eliminación de una pieza de la cesta durante 10 segundos.</li>
          <li>Pestañas técnicas operables con flechas, Inicio y Fin; idioma del documento según la preferencia.</li>
        </ul>
        <h2>Alcance</h2>
        <p>Se aplican criterios seleccionados de WCAG 2.2. Esto no constituye una certificación de conformidad. Se requiere validación específica con lectores de pantalla y participantes con discapacidad.</p>
        <button onClick={()=>setModal('help')}>Ayuda y glosario</button>
      </section>
    </div>
  );
}

export default function App(){
  return <StoreProvider><Router/></StoreProvider>;
}
