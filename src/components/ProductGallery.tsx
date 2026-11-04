import {useState} from 'react';
import {categories,type Product} from '../data/catalog';
import {productImages} from '../data/images';

export default function ProductGallery({p}:{p:Product}){
  const images=productImages(p);
  const [active,setActive]=useState(0);
  const [zoom,setZoom]=useState(false);
  return <section className="panel product-gallery" aria-label="Galería de imágenes">
    <button className={`gallery-stage ${zoom?'is-zoomed':''}`} onClick={()=>setZoom(!zoom)} aria-label={zoom?'Reducir imagen':'Ampliar imagen'} aria-pressed={zoom}>
      <img src={images[active]} alt={`${categories[p.cat]}: referencia visual ${active+1}`} />
      <span className="gallery-zoom-label">{zoom?'Reducir':'Ampliar'}</span>
    </button>
    <div className="gallery-caption"><span>Galería de {categories[p.cat].toLowerCase()}</span><span aria-live="polite">{active+1} / {images.length}</span></div>
    <div className="gallery-thumbnails" aria-label="Seleccionar imagen">
      {images.map((src,i)=><button type="button" key={src} className="gallery-thumbnail" aria-label={`Ver imagen ${i+1}`} aria-pressed={active===i} onClick={()=>{setActive(i);setZoom(false);}}><img src={src} alt="" loading="lazy"/></button>)}
    </div>
    <p className="gallery-note">Imágenes de referencia de la categoría.</p>
  </section>;
}
