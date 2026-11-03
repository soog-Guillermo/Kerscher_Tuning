import {createContext,useContext,useState,useEffect,useRef,type ReactNode} from 'react';
import {productById} from './data/catalog';
export interface Vehicle {brand:string;model:string;year:string;engine:string}
export type Cart=Record<string,number>;
export type Delivery={name:string;surname:string;email:string;phone:string;address:string;city:string;postal:string;country:string;demo:boolean};
export interface Order {id:string;items:[string,number][];total:number}
function read<T>(key:string,fallback:T):T{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback;}catch{return fallback;}}
function persist(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value));}catch{/* Private browsing can disable storage. */}}
export function cleanCart(value:unknown):Cart {if(!value||typeof value!=='object'||Array.isArray(value))return {};return Object.fromEntries(Object.entries(value).filter(([id,n])=>productById.has(Number(id))&&Number.isInteger(n)&&Number(n)>0&&Number(n)<=99));}
function useStore(){
 const [cart,setCart]=useState<Cart>(()=>cleanCart(read('kerscher-cart',{})));
 const [vehicle,setVehicle]=useState<Vehicle|null>(()=>{const v=read<Vehicle|null>('kerscher-vehicle',null);return v&&typeof v.brand==='string'&&typeof v.model==='string'?v:null;});
 const [favorites,setFavorites]=useState<number[]>(()=>{const v=read<unknown>('kerscher-favorites',[]);return Array.isArray(v)?v.filter(id=>Number.isInteger(id)&&productById.has(id)):[]});
 const [message,setMessage]=useState(''),[modal,setModal]=useState<'vehicle'|'help'|null>(null);
 const [draft,setDraft]=useState<Delivery>({name:'',surname:'',email:'',phone:'',address:'',city:'',postal:'',country:'España',demo:false});
 const [order,setOrder]=useState<Order|null>(null);const timer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
 useEffect(()=>persist('kerscher-cart',cart),[cart]);useEffect(()=>persist('kerscher-vehicle',vehicle),[vehicle]);useEffect(()=>persist('kerscher-favorites',favorites),[favorites]);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 const announce=(s:string)=>{setMessage(s);clearTimeout(timer.current);timer.current=setTimeout(()=>setMessage(''),6000);};
 const add=(id:number,n=1)=>{const p=productById.get(id);if(!p)return;setCart(c=>({...c,[id]:Math.min(99,p.stock,(c[id]||0)+n)}));announce(`${p.name}: añadido a la cesta.`);};
 const change=(id:number,n:number)=>setCart(c=>{const next={...c};if(n<=0)delete next[id];else next[id]=Math.min(99,productById.get(id)?.stock??99,n);return next;});
 const favorite=(id:number)=>{setFavorites(v=>v.includes(id)?v.filter(i=>i!==id):[...v,id]);};
 const subtotal=Object.entries(cart).reduce((s,[id,n])=>s+(productById.get(+id)?.price||0)*n,0);
 const confirm=()=>{setOrder({id:`DEMO-${Date.now().toString(36).toUpperCase()}`,items:Object.entries(cart),total:subtotal+15});setCart({});setDraft({name:'',surname:'',email:'',phone:'',address:'',city:'',postal:'',country:'España',demo:false});location.hash='confirmacion';};
 return {cart,vehicle,setVehicle,favorites,favorite,message,modal,setModal,draft,setDraft,order,subtotal,add,change,announce,confirm};
}
const StoreContext=createContext<ReturnType<typeof useStore>|null>(null);
export function StoreProvider({children}:{children:ReactNode}){const store=useStore();return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;}
export function useShop(){return useContext(StoreContext)!;}
