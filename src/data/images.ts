/// <reference types="vite/client" />
import type {Product} from "./catalog";
import image0 from "../imagenes/llantas/llanta.jpg";
import image1 from "../imagenes/llantas/llanta10.jpg";
import image2 from "../imagenes/llantas/llanta12.jpg";
import image3 from "../imagenes/llantas/llanta13.jpg";
import image4 from "../imagenes/llantas/llanta14.jpg";
import image5 from "../imagenes/llantas/llanta16.jpg";
import image6 from "../imagenes/llantas/llanta2.jpg";
import image7 from "../imagenes/llantas/llanta3.jpg";
import image8 from "../imagenes/llantas/llanta4.jpg";
import image9 from "../imagenes/llantas/llanta5.jpg";
import image10 from "../imagenes/llantas/llanta6.jpg";
import image11 from "../imagenes/llantas/llanta7.jpg";
import image12 from "../imagenes/llantas/llanta8.jpg";
import image13 from "../imagenes/llantas/llanta9.jpg";
import image14 from "../imagenes/llantas/llantaferrari15.jpg";
import image15 from "../imagenes/llantas/llantaVW11.jpg";
import image16 from "../imagenes/Carrocería y styling/CS1.webp";
import image17 from "../imagenes/Carrocería y styling/cs10.webp";
import image18 from "../imagenes/Carrocería y styling/cs11.webp";
import image19 from "../imagenes/Carrocería y styling/cs12.webp";
import image20 from "../imagenes/Carrocería y styling/cs13.webp";
import image21 from "../imagenes/Carrocería y styling/cs14.webp";
import image22 from "../imagenes/Carrocería y styling/cs15.webp";
import image23 from "../imagenes/Carrocería y styling/cs16.webp";
import image24 from "../imagenes/Carrocería y styling/cs2.webp";
import image25 from "../imagenes/Carrocería y styling/cs3.webp";
import image26 from "../imagenes/Carrocería y styling/cs4.webp";
import image27 from "../imagenes/Carrocería y styling/cs5.webp";
import image28 from "../imagenes/Carrocería y styling/cs6.webp";
import image29 from "../imagenes/Carrocería y styling/cs7.webp";
import image30 from "../imagenes/Carrocería y styling/cs8.webp";
import image31 from "../imagenes/Carrocería y styling/cs9.webp";
import image32 from "../imagenes/Suspensiones/sus1.webp";
import image33 from "../imagenes/Suspensiones/sus10.webp";
import image34 from "../imagenes/Suspensiones/sus11.webp";
import image35 from "../imagenes/Suspensiones/sus12.webp";
import image36 from "../imagenes/Suspensiones/sus13.jpg";
import image37 from "../imagenes/Suspensiones/sus14.jpg";
import image38 from "../imagenes/Suspensiones/sus2.webp";
import image39 from "../imagenes/Suspensiones/sus3.webp";
import image40 from "../imagenes/Suspensiones/sus4.jpg";
import image41 from "../imagenes/Suspensiones/sus5.jpg";
import image42 from "../imagenes/Suspensiones/sus6.jpg";
import image43 from "../imagenes/Suspensiones/sus7.jpg";
import image44 from "../imagenes/Suspensiones/sus8.jpg";
import image45 from "../imagenes/Suspensiones/sus9.jpg";
import image46 from "../imagenes/Separadores/sep1.webp";
import image47 from "../imagenes/Separadores/sep10.jpg";
import image48 from "../imagenes/Separadores/sep11.jpg";
import image49 from "../imagenes/Separadores/sep12.jpg";
import image50 from "../imagenes/Separadores/sep13.jpg";
import image51 from "../imagenes/Separadores/sep14.jpg";
import image52 from "../imagenes/Separadores/sep2.webp";
import image53 from "../imagenes/Separadores/sep3.webp";
import image54 from "../imagenes/Separadores/sep4.webp";
import image55 from "../imagenes/Separadores/sep5.webp";
import image56 from "../imagenes/Separadores/sep6.webp";
import image57 from "../imagenes/Separadores/sep7.webp";
import image58 from "../imagenes/Separadores/sep8.webp";
import image59 from "../imagenes/Separadores/sep9.webp";
import image60 from "../imagenes/Frenos/freno1.jpg";
import image61 from "../imagenes/Frenos/freno10.jpg";
import image62 from "../imagenes/Frenos/freno11.jpg";
import image63 from "../imagenes/Frenos/freno11.webp";
import image64 from "../imagenes/Frenos/freno12.webp";
import image65 from "../imagenes/Frenos/freno13.jpg";
import image66 from "../imagenes/Frenos/freno2.jpg";
import image67 from "../imagenes/Frenos/freno3.jpg";
import image68 from "../imagenes/Frenos/freno4.jpg";
import image69 from "../imagenes/Frenos/freno5.jpg";
import image70 from "../imagenes/Frenos/freno6.jpg";
import image71 from "../imagenes/Frenos/freno7.jpg";
import image72 from "../imagenes/Frenos/freno8.jpg";
import image73 from "../imagenes/Frenos/freno9.jpg";
import image74 from "../imagenes/Escapes deportivos/esca1.jpg";
import image75 from "../imagenes/Escapes deportivos/esca10.jpg";
import image76 from "../imagenes/Escapes deportivos/esca11.jpg";
import image77 from "../imagenes/Escapes deportivos/esca12.jpg";
import image78 from "../imagenes/Escapes deportivos/esca13.webp";
import image79 from "../imagenes/Escapes deportivos/esca2.jpg";
import image80 from "../imagenes/Escapes deportivos/esca3.jpg";
import image81 from "../imagenes/Escapes deportivos/esca4.jpg";
import image82 from "../imagenes/Escapes deportivos/esca5.jpg";
import image83 from "../imagenes/Escapes deportivos/esca6.jpg";
import image84 from "../imagenes/Escapes deportivos/esca7.jpg";
import image85 from "../imagenes/Escapes deportivos/esca8.jpg";
import image86 from "../imagenes/Escapes deportivos/esca9.jpg";

const galleries:string[][][] = [
  [[image0,image6],[image8,image9],[image10,image11],[image12,image13],[image2,image3],[image4,image5],[image1,image7,image15,image14]],
  [[image17,image29,image30],[image18,image19,image20,image31],[image16,image24,image25,image26],[image27,image28,image21,image22,image23]],
  [[image32,image40,image36],[image45],[image37,image44,image41,image42,image43],[image38,image39,image33,image34,image35]],
  [[image46,image53,image57],[image52,image56,image51],[image54,image55,image58,image59],[image47,image48,image49,image50]],
  [[image60,image69,image70,image73],[image66,image72,image62,image64],[image67,image68,image71,image61,image63,image65]],
  [[image74,image82,image83,image85],[image81,image84,image86,image75],[image80,image76,image77,image78,image79]],
 ];
export const categoryImages=galleries.map(sets=>sets[0][0]);
export function productImages(p:Product):string[]{
  const sets=galleries[p.cat];
  const variant=p.id<6?0:(p.id-6)%3;
  const index=p.cat===0?(p.id<6?0:Math.floor((p.id-6)/18)%sets.length):variant;
  return sets[index];
}
