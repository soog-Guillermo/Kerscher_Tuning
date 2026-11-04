import {useState} from 'react';
import {useShop} from '../store';
import {glossary,glossaryCategories} from '../data/glossary';

const normalize=(text:string)=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

export default function TechHelpModal(){
  const {setModal}=useShop();
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('all');
  const terms=glossary.filter(t=>(category==='all'||t.category===category)&&normalize(`${t.term} ${t.definition} ${t.example}`).includes(normalize(query.trim())));
  const download=()=>{
    const text=['KERSCHER TUNING · GLOSARIO',...glossary.map(t=>`${t.term}\n${t.definition}\nEjemplo: ${t.example}`)].join('\n\n');
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='Kerscher_Glosario.txt';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  return <div className="simple-help">
    <div className="dialog-head">
      <div><span className="help-kicker">GUÍA DEL CATÁLOGO</span><h2 id="dialog-title">Ayuda técnica</h2></div>
      <button type="button" className="close-btn" onClick={()=>setModal(null)} aria-label="Cerrar ayuda técnica">Cerrar <span aria-hidden="true">×</span></button>
    </div>
    <p className="help-intro">Del neumático al tuning: entiende los términos del catálogo con explicaciones sencillas y ejemplos.</p>
    <div className="help-controls">
      <div><label htmlFor="tech-search">Buscar un término</label><input id="tech-search" type="search" placeholder="Ej. llanta, ET, turbo…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
      <div><label htmlFor="help-category">Tema</label><select id="help-category" value={category} onChange={e=>setCategory(e.target.value)}><option value="all">Todos los temas</option>{Object.entries(glossaryCategories).map(([id,label])=><option value={id} key={id}>{label}</option>)}</select></div>
    </div>
    <p className="help-count" role="status">{terms.length} {terms.length===1?'término':'términos'}</p>
    <div className="help-terms">
      {terms.map(t=><article className="help-term" key={t.term}>
        <h3>{t.term}</h3><p>{t.definition}</p>
        <details><summary>Ver ejemplo</summary><p>{t.example}</p></details>
      </article>)}
      {!terms.length&&<div className="help-empty"><h3>No encontramos ese término</h3><p>Prueba otra palabra o consulta todos los temas.</p><button type="button" className="light" onClick={()=>{setQuery('');setCategory('all');}}>Mostrar todos</button></div>}
    </div>
    <div className="dialog-footer"><button type="button" className="light" onClick={download}>Descargar glosario</button><button type="button" onClick={()=>setModal(null)}>Volver a la página</button></div>
  </div>;
}
