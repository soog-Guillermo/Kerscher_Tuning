import type {ReactElement,ReactNode} from 'react';
import type {Product} from '../data/catalog';
import {productImages} from '../data/images';

export function Crop({asset,g,w=344,h=196,alt,className=''}:{asset:string;g:number[];w?:number;h?:number;alt:string;className?:string}){
  return (
    <div className={`crop ${className}`} role="img" aria-label={alt} style={{aspectRatio:`${w}/${h}`}}>
      <img loading="lazy" src={`assets/${asset}`} alt="" style={{width:`${g[0]/w*100}%`,height:`${g[1]/h*100}%`,left:`${g[2]/w*100}%`,top:`${g[3]/h*100}%`}}/>
    </div>
  );
}

export function Photo({p}:{p:Product}){
  return <div className="product-photo"><img loading="lazy" src={productImages(p)[0]} alt={`Referencia visual de ${p.name}`}/></div>;
}

const ALIAS: Record<string,string> = {
  imgTrophy: 'wrench',
  imgShieldCheck: 'shield',
  imgTruck: 'truck',
  imgHeadset: 'support',
  imgHeart: 'heart',
  imgShoppingCart: 'cart',
  imgCarFront: 'car',
};

const GLYPHS: Record<string, ReactElement> = {
  user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></>,
  cart: <path d="M4 5h1.4l1.1 9.2a1.5 1.5 0 0 0 1.5 1.3h8.4a1.5 1.5 0 0 0 1.5-1.2L19 8H7M8.5 20.2a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Zm8.2 0a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Z"/>,
  heart: <path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/>,
  heartFill: <path fill="currentColor" stroke="none" d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/>,
  car: <><path d="M4 14.5V16a1.5 1.5 0 0 0 1.5 1.5h.8M17.7 17.5h.8A1.5 1.5 0 0 0 20 16v-1.5M4 14.5 6.2 8.8A2 2 0 0 1 8.1 7.5h7.8a2 2 0 0 1 1.9 1.3L20 14.5M4 14.5h16"/><circle cx="7.2" cy="17.4" r="1.5"/><circle cx="16.8" cy="17.4" r="1.5"/></>,
  wrench: <path d="M14.2 14.2 20 20m-2.8-9.2a4.8 4.8 0 0 1-6.7-6.7L8.2 6.4 6 8.6l2.3 2.3-4 4A2.1 2.1 0 0 0 4 17.8L6.2 20a2.1 2.1 0 0 0 2.9-.3l4-4 2.3 2.3 2.2-2.2 2.3-2.3a4.8 4.8 0 0 1-6.7-6.7"/>,
  shield: <><path d="M12 21s7-3.2 7-9.2V6.8L12 4 5 6.8v5C5 17.8 12 21 12 21Z"/><path d="m9 12.2 2 2 4-4.4"/></>,
  truck: <path d="M3 16.5V8.2A1.2 1.2 0 0 1 4.2 7h8.6v9.5M13 11h4.1l2.7 3v2.5h-2M6.2 18.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Zm10.4 0a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM3 12.5h9.8"/>,
  support: <path d="M5.5 11.5V10a6.5 6.5 0 0 1 13 0v1.5M5.5 11.5A1.8 1.8 0 0 0 3.7 13.3v2.2A1.8 1.8 0 0 0 5.5 17.3h.8v-5.8Zm13 0A1.8 1.8 0 0 1 20.3 13.3v2.2a1.8 1.8 0 0 1-1.8 1.8h-.8v-5.8ZM12 20.2c0 0 2.2 0 3.4-.7 1-.6 1.4-1.4 1.4-2.2"/>,
  check: <path d="m5 12.5 4.2 4.2L19 7.5"/>,
  warning: <><path d="M12 9.2v4.2M12 16.8h.01"/><path d="M10.2 5.6 3.4 17.2A2 2 0 0 0 5.1 20h13.8a2 2 0 0 0 1.7-2.8L13.8 5.6a2 2 0 0 0-3.6 0Z"/></>,
  file: <path d="M7 4.5h6.2L18 9.2V19.5H7V4.5Zm6.2 0V9.2H18"/>,
  download: <path d="M12 4.5v10M8.2 10.8 12 14.5l3.8-3.7M6 19.5h12"/>,
  search: <path d="m15.6 15.6 4 4M10.8 17.2a6.4 6.4 0 1 1 0-12.8 6.4 6.4 0 0 1 0 12.8Z"/>,
  wheel: <><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="2.2"/><path d="M12 3.8v3.2M12 17v3.2M3.8 12h3.2M17 12h3.2M6.2 6.2l2.2 2.2M15.6 15.6l2.2 2.2M17.8 6.2 15.6 8.4M8.4 15.6l-2.2 2.2"/></>,
  print: <path d="M7 9V4.5h10V9M7 15.5H5.4A1.4 1.4 0 0 1 4 14.1V10.4A1.4 1.4 0 0 1 5.4 9h13.2A1.4 1.4 0 0 1 20 10.4v3.7a1.4 1.4 0 0 1-1.4 1.4H17M7 13.5h10v6H7v-6Z"/>,
};

export function Icon({name, className=''}:{name:string; className?:string}){
  const key = ALIAS[name] || name;
  return (
    <svg className={`ui-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPHS[key] || GLYPHS.wrench}
    </svg>
  );
}

export function Bread({children}:{children:ReactNode}){
  return <p className="crumb"><a href="#inicio">Inicio</a> <span aria-hidden="true">/</span> {children}</p>;
}
