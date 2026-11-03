import {createContext,useContext,useState,useEffect,useRef,type ReactNode} from 'react';
import {productById} from './data/catalog';

export interface Vehicle {brand:string;model:string;year:string;engine:string}
export type Cart=Record<string,number>;
export type Delivery={name:string;surname:string;email:string;phone:string;address:string;city:string;postal:string;country:string;demo:boolean};
export interface Order {id:string;items:[string,number][];total:number}

export interface Preferences {
  country: string;
  currency: string;
  language: string;
}

export interface PdfDocumentData {
  title: string;
  subtitle: string;
  ref: string;
  content: string;
  date?: string;
}

export const COUNTRIES = [
  { code: 'PE', name: 'Perú', flag: '🇵🇪', defaultCurrency: 'PEN' },
  { code: 'ES', name: 'España', flag: '🇪🇸', defaultCurrency: 'EUR' },
  { code: 'DE', name: 'Alemania', flag: '🇩🇪', defaultCurrency: 'EUR' },
  { code: 'MX', name: 'México', flag: '🇲🇽', defaultCurrency: 'MXN' },
  { code: 'US', name: 'Estados Unidos', flag: '🇺🇸', defaultCurrency: 'USD' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴', defaultCurrency: 'USD' },
  { code: 'CL', name: 'Chile', flag: '🇨🇱', defaultCurrency: 'USD' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', defaultCurrency: 'USD' },
  { code: 'FR', name: 'Francia', flag: '🇫🇷', defaultCurrency: 'EUR' },
  { code: 'IT', name: 'Italia', flag: '🇮🇹', defaultCurrency: 'EUR' },
  { code: 'GB', name: 'Reino Unido', flag: '🇬🇧', defaultCurrency: 'GBP' },
  { code: 'CH', name: 'Suiza', flag: '🇨🇭', defaultCurrency: 'CHF' },
];

export const CURRENCIES: Record<string, { label: string; symbol: string; rate: number; prefix?: boolean }> = {
  EUR: { label: 'EUR - Euro (€)', symbol: '€', rate: 1.0, prefix: false },
  USD: { label: 'USD - Dólar estadounidense (US$)', symbol: 'US$', rate: 1.08, prefix: true },
  PEN: { label: 'PEN - Sol peruano (S/)', symbol: 'S/', rate: 4.02, prefix: true },
  GBP: { label: 'GBP - Libra esterlina (£)', symbol: '£', rate: 0.85, prefix: true },
  MXN: { label: 'MXN - Peso mexicano ($)', symbol: 'MXN $', rate: 18.2, prefix: true },
  CHF: { label: 'CHF - Franco suizo (CHF)', symbol: 'CHF', rate: 0.96, prefix: false },
};

export const LANGUAGES = [
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'en', label: 'English' },
];

function read<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback;}catch{return fallback;}}
function persist(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value));}catch{/* Private browsing can disable storage. */}}
export function cleanCart(value:unknown):Cart {if(!value||typeof value!=='object'||Array.isArray(value))return {};return Object.fromEntries(Object.entries(value).filter(([id,n])=>productById.has(Number(id))&&Number.isInteger(n)&&Number(n)>0&&Number(n)<=99));}

function useStore(){
 const [cart,setCart]=useState<Cart>(()=>cleanCart(read('kerscher-cart',{})));
 const [vehicle,setVehicle]=useState<Vehicle|null>(()=>{const v=read<Vehicle|null>('kerscher-vehicle',null);return v&&typeof v.brand==='string'&&typeof v.model==='string'?v:null;});
 const [favorites,setFavorites]=useState<number[]>(()=>{const v=read<unknown>('kerscher-favorites',[]);return Array.isArray(v)?v.filter(id=>Number.isInteger(id)&&productById.has(id)):[]});
 const [preferences,setPreferencesState]=useState<Preferences>(()=>read<Preferences>('kerscher-preferences',{country:'PE',currency:'USD',language:'es'}));
 const [activePdf,setActivePdf]=useState<PdfDocumentData|null>(null);
 const [message,setMessage]=useState(''),[modal,setModal]=useState<'vehicle'|'help'|'preferences'|'pdf'|null>(null);
 const [draft,setDraft]=useState<Delivery>(()=>{
   const savedPref = read<Preferences>('kerscher-preferences', {country:'PE', currency:'USD', language:'es'});
   const savedCountry = COUNTRIES.find(c=>c.code === savedPref.country)?.name || 'Perú';
   return {name:'',surname:'',email:'',phone:'',address:'',city:'',postal:'',country:savedCountry,demo:false};
 });
 const [order,setOrder]=useState<Order|null>(null);const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);

 useEffect(()=>persist('kerscher-cart',cart),[cart]);
 useEffect(()=>persist('kerscher-vehicle',vehicle),[vehicle]);
 useEffect(()=>persist('kerscher-favorites',favorites),[favorites]);
 useEffect(()=>persist('kerscher-preferences',preferences),[preferences]);
 useEffect(()=>()=>clearTimeout(timer.current),[]);

 const announce=(s:string)=>{setMessage(s);clearTimeout(timer.current);timer.current=setTimeout(()=>setMessage(''),6000);};
 
 const setPreferences = (next: Preferences) => {
   setPreferencesState(next);
   const c = COUNTRIES.find(item=>item.code === next.country);
   if (c) {
     setDraft(d=>({...d, country: c.name}));
   }
 };

 const openPdfModal = (pdfData: PdfDocumentData) => {
   setActivePdf(pdfData);
   setModal('pdf');
 };

 const closePdfModal = () => {
   setActivePdf(null);
   setModal(null);
 };

 const money = (eur: number) => {
   const curr = CURRENCIES[preferences.currency] || CURRENCIES.EUR;
   const converted = eur * curr.rate;
   const locale = preferences.language === 'en' ? 'en-US' : preferences.language === 'de' ? 'de-DE' : 'es-ES';
   const formatted = new Intl.NumberFormat(locale, {
     minimumFractionDigits: 2,
     maximumFractionDigits: 2,
   }).format(converted);
   return curr.prefix ? `${curr.symbol} ${formatted}` : `${formatted} ${curr.symbol}`;
 };

 const add=(id:number,n=1)=>{const p=productById.get(id);if(!p)return;setCart(c=>({...c,[id]:Math.min(99,p.stock,(c[id]||0)+n)}));announce(`${p.name}: añadido a la cesta.`);};
 const change=(id:number,n:number)=>setCart(c=>{const next={...c};if(n<=0)delete next[id];else next[id]=Math.min(99,productById.get(id)?.stock??99,n);return next;});
 const favorite=(id:number)=>{setFavorites(v=>v.includes(id)?v.filter(i=>i!==id):[...v,id]);};
 const subtotal=Object.entries(cart).reduce((s,[id,n])=>s+(productById.get(+id)?.price||0)*n,0);
 const confirm=()=>{setOrder({id:`DEMO-${Date.now().toString(36).toUpperCase()}`,items:Object.entries(cart),total:subtotal+15});setCart({});setDraft({name:'',surname:'',email:'',phone:'',address:'',city:'',postal:'',country:COUNTRIES.find(c=>c.code===preferences.country)?.name||'España',demo:false});location.hash='confirmacion';};

 return {
   cart,vehicle,setVehicle,favorites,favorite,message,modal,setModal,draft,setDraft,order,subtotal,add,change,announce,confirm,
   preferences,setPreferences,money,activePdf,openPdfModal,closePdfModal
 };
}

const StoreContext=createContext<ReturnType<typeof useStore>|null>(null);
export function StoreProvider({children}:{children:ReactNode}){const store=useStore();return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;}
export function useShop(){return useContext(StoreContext)!;}
