import {useRef,useState,type ReactNode} from 'react';
import {productById} from '../data/catalog';
import {Bread,Icon,Photo} from '../components/Visuals';
import {useShop,COUNTRIES} from '../store';

export function Steps({step}:{step:number}){
  const {t}=useShop();
  return (
    <ol className="steps" aria-label="Proceso de compra">
      {t.steps.map((s,i)=>(
        <li key={s} aria-current={i===step?'step':undefined}>
          {i+1}. {s}
        </li>
      ))}
    </ol>
  );
}

export function Totals({children}:{children?:ReactNode}){
  const {subtotal,money}=useShop();
  const shipping = subtotal ? 15 : 0;
  return (
    <section className="panel order-summary">
      <h2>Resumen del pedido</h2>
      <div className="totals">
        <div>
          <span>Productos (IVA incluido)</span>
          <strong>{money(subtotal)}</strong>
        </div>
        <div>
          <span>Envío de demostración</span>
          <strong>{money(shipping)}</strong>
        </div>
        <div className="total">
          <span>Total</span>
          <span>{money(subtotal + shipping)}</span>
        </div>
      </div>
      <p className="hint">No se realizará ningún cargo.</p>
      {children}
    </section>
  );
}

export function Basket(){
  const {cart,change,money}=useShop();
  return (
    <div className="container page checkout-page">
      <Bread>Cesta</Bread>
      <h1>CESTA DE COMPRA TÉCNICA</h1>
      <Steps step={0}/>
      {Object.keys(cart).length ? (
        <div className="split">
          <section className="panel">
            <h2>Tus componentes</h2>
            {Object.entries(cart).map(([id,n])=>{
              const p=productById.get(+id)!;
              return (
                <article className="cartitem" key={id}>
                  <a href={`#producto/${id}`}>
                    <Photo p={p}/>
                  </a>
                  <div>
                    <h2><a href={`#producto/${id}`}>{p.name}</a></h2>
                    <p>{money(p.price)} por unidad</p>
                    <div className="actions">
                      <div className="qty">
                        <button disabled={n<=1} onClick={()=>change(+id,n-1)} aria-label={`Reducir cantidad de ${p.name}`}>−</button>
                        <span aria-label="Cantidad">{n}</span>
                        <button disabled={n>=p.stock} onClick={()=>change(+id,n+1)} aria-label={`Aumentar cantidad de ${p.name}`}>+</button>
                      </div>
                      <strong>{money(p.price*n)}</strong>
                      <button className="remove" onClick={()=>change(+id,0)} aria-label={`Eliminar ${p.name}`}>Eliminar</button>
                    </div>
                  </div>
                </article>
              );
            })}
            <p className="spaced">
              <a href="#catalogo">← Seguir explorando componentes</a>
            </p>
          </section>
          <aside>
            <Totals>
              <a className="button full" href="#envio">Continuar al envío</a>
            </Totals>
            
          </aside>
        </div>
      ) : (
        <div className="empty">
          <span className="empty-icon" aria-hidden="true"><Icon name="cart"/></span>
          <h2>La cesta está vacía</h2>
          <p>Añade llantas, frenos o aerodinámica desde el catálogo. Aquí verás unidades, precio y el siguiente paso del pedido.</p>
          <a className="button" href="#catalogo">Seguir eligiendo piezas</a>
        </div>
      )}
    </div>
  );
}

const fields=[
  ['name','Nombre','given-name'],
  ['surname','Apellidos','family-name'],
  ['email','Correo electrónico','email'],
  ['phone','Teléfono de contacto','tel'],
  ['address','Dirección de entrega','street-address'],
  ['city','Ciudad','address-level2'],
  ['postal','Código postal','postal-code']
] as const;

export function Checkout(){
  const {cart,draft,setDraft,money,announce}=useShop();
  const [errors,setErrors]=useState<Record<string,string>>({});
  const ref=useRef<HTMLDivElement>(null);

  if(!Object.keys(cart).length) return <Basket/>;

  const submit=(e:React.FormEvent)=>{
    e.preventDefault();
    const next:Record<string,string>={};
    for(const [k,label] of fields) {
      if(k!=='phone'&&!draft[k].trim()) next[k]=`Completa el campo ${label.toLowerCase()}.`;
    }
    if(draft.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email)) {
      next.email='Escribe un correo válido, por ejemplo persona@ejemplo.com.';
    }
    if(!draft.demo) {
      next.demo='Confirma que entiendes que el pedido es una simulación.';
    }
    setErrors(next);
    if(Object.keys(next).length) {
      const payment=!!next.demo;
      announce({
        kind:'error',
        title:payment?'Falta confirmar el pago simulado':'Datos incompletos',
        text:payment
          ?'Marca la casilla de simulación para continuar. No hay pasarela ni cargo real.'
          :'Revisa nombre, correo y dirección. El pedido no se ha registrado.'
      });
      requestAnimationFrame(()=>ref.current?.focus());
    } else {
      location.hash='revision';
    }
  };

  return (
    <div className="container page checkout-page">
      <Bread>Datos y envío</Bread>
      <h1>DATOS Y ENVÍO</h1>
      <Steps step={1}/>
      <p className="notice warn">
        Demostración académica. Utiliza datos ficticios. No se solicitan datos bancarios ni se envían datos a un servidor.
      </p>
      <div className="split">
        <form onSubmit={submit} noValidate>
          <section className="panel">
            <h2>Datos de entrega</h2>
            <p>Todos los campos son obligatorios, excepto el teléfono.</p>
            <div ref={ref} tabIndex={-1} role="alert">
              {!!Object.keys(errors).length && (
                <div className="error-summary">
                  <h3>Revisa los campos indicados</h3>
                  <ul>
                    {Object.entries(errors).map(([k,v])=>(
                      <li key={k}>
                        <a href={`#f-${k}`} onClick={e=>{e.preventDefault();document.getElementById(`f-${k}`)?.focus();}}>
                          {v}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="formgrid">
              {fields.map(([id,label,auto])=>(
                <div key={id} className={id==='address'?'wide':''}>
                  <label htmlFor={`f-${id}`}>{label}{id==='phone'?' (opcional)':''}</label>
                  <input
                    id={`f-${id}`}
                    name={id}
                    autoComplete={auto}
                    type={id==='email'?'email':id==='phone'?'tel':'text'}
                    required={id!=='phone'}
                    value={draft[id]}
                    aria-invalid={!!errors[id]}
                    aria-describedby={`e-${id}`}
                    onChange={e=>setDraft({...draft,[id]:e.target.value})}
                  />
                  <span id={`e-${id}`} className="error">{errors[id]}</span>
                </div>
              ))}
              <div>
                <label htmlFor="f-country">País de entrega</label>
                <select
                  id="f-country"
                  value={draft.country}
                  onChange={e=>setDraft({...draft,country:e.target.value})}
                >
                  {COUNTRIES.map(c=>(
                    <option key={c.code} value={c.name}>{c.flag} {c.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="panel">
            <h2>Envío y pago de demostración</h2>
            <p>Envío estándar simulado: <strong>{money(15)}</strong>. Método de pago: cargo de taller ficticio, sin tarjeta ni transferencia.</p>
            <p>Podrás revisar y corregir los datos antes de confirmar. Si falta la casilla de simulación, el pedido no avanza.</p>
            <label className="checklabel">
              <input
                id="f-demo"
                type="checkbox"
                checked={draft.demo}
                required
                aria-invalid={!!errors.demo}
                aria-describedby="e-demo"
                onChange={e=>setDraft({...draft,demo:e.target.checked})}
              />
              Entiendo que este pedido es una simulación académica.
            </label>
            <p id="e-demo" className="error">{errors.demo}</p>
            <button className="full">Revisar pedido</button>
          </section>
        </form>
        <aside>
          <Totals/>
          <a href="#cesta">← Volver a la cesta</a>
        </aside>
      </div>
    </div>
  );
}

export function Review(){
  const {draft,cart,confirm,money}=useShop();
  if(!draft.email||!draft.demo||!Object.keys(cart).length) return <Checkout/>;
  return (
    <div className="container page checkout-page">
      <Bread>Revisar pedido</Bread>
      <h1>REVISA ANTES DE CONFIRMAR</h1>
      <Steps step={2}/>
      <div className="split">
        <div className="panel">
          <h2>Datos de entrega</h2>
          <p>
            {draft.name} {draft.surname}<br/>
            {draft.address}<br/>
            {draft.postal} {draft.city} · {draft.country}<br/>
            {draft.email}
          </p>
          <a className="button light" href="#envio">Corregir datos</a>
          <h2 className="spaced">Componentes</h2>
          {Object.entries(cart).map(([id,n])=>(
            <p key={id}>
              {n} × {productById.get(+id)!.name} — <strong>{money(productById.get(+id)!.price*n)}</strong>
            </p>
          ))}
          <a href="#cesta">Modificar cesta</a>
        </div>
        <aside>
          <Totals>
            <button className="full" onClick={confirm}>Confirmar pedido</button>
          </Totals>
          <p className="hint">No se efectuará ningún pago ni envío real.</p>
        </aside>
      </div>
    </div>
  );
}

export function Confirmation(){
  const {order,announce}=useShop();
  const [copied,setCopied]=useState(false);
  // Reduce la carga de memoria: el número puede copiarse en lugar de memorizarse.
  const copy=async()=>{
    if(!order) return;
    try{await navigator.clipboard.writeText(order.id);}catch{
      const area=document.createElement('textarea');area.value=order.id;document.body.appendChild(area);area.select();
      try{document.execCommand('copy');}finally{area.remove();}
    }
    setCopied(true);
    announce({kind:'success',title:'Número copiado',text:`${order.id} está en el portapapeles.`});
  };
  if(!order) return (
    <div className="container page checkout-page">
      <div className="empty">
        <span className="empty-icon" aria-hidden="true"><Icon name="file"/></span>
        <h1>No hay un pedido confirmado</h1>
        <p>Completa la cesta y el envío para registrar una simulación de taller.</p>
        <a className="button" href="#catalogo">Explorar catálogo</a>
      </div>
    </div>
  );

  return (
    <div className="container page confirmation-page">
      <section className="panel confirmation" aria-labelledby="confirmation-title">
        <h1 id="confirmation-title">PEDIDO DE TALLER REGISTRADO</h1>
        <p>Simulación cerrada. Conserva el número para el resumen de práctica.</p>
        <h2 className="confirmation-number">{order.id}</h2>
        <div className="confirmation-actions">
          <button type="button" className="light" onClick={copy} aria-live="polite">
            <Icon name={copied?'check':'file'}/>{copied?'Número copiado':'Copiar número de pedido'}
          </button>
          <a className="button" href="#catalogo">Seguir explorando el catálogo</a>
        </div>
      </section>
    </div>
  );
}
