import type {Product} from '../data/catalog';
export function Crop({asset,g,w=344,h=196,alt,className=''}:{asset:string;g:number[];w?:number;h?:number;alt:string;className?:string}){
 return <div className={`crop ${className}`} role="img" aria-label={alt} style={{aspectRatio:`${w}/${h}`}}><img loading="lazy" src={`assets/${asset}`} alt="" style={{width:`${g[0]/w*100}%`,height:`${g[1]/h*100}%`,left:`${g[2]/w*100}%`,top:`${g[3]/h*100}%`}}/></div>;
}
export function Photo({p}:{p:Product}){return <Crop asset={p.asset||'10-50899-imgProductoOriginalDelInicio.png'} g={p.crop} alt={`${p.name}. Imagen ilustrativa de la familia de componentes.`}/>;}
export function Icon({name}:{name:string}){return <img src={`assets/home-${name}.svg`} alt=""/>;}
export function Bread({children}:{children:React.ReactNode}){return <p className="crumb"><a href="#inicio">Inicio</a> <span aria-hidden="true">/</span> {children}</p>;}
