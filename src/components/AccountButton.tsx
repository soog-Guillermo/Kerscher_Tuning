import {useEffect,useRef,useState} from 'react';
import {Icon} from './Visuals';
import {useShop} from '../store';

export default function AccountButton(){
  const {t}=useShop();
  const dialog=useRef<HTMLDialogElement>(null);
  const [user,setUser]=useState('');
  const [email,setEmail]=useState('');
  const [name,setName]=useState('');
  const [register,setRegister]=useState(false);
  const [open,setOpen]=useState(false);
  const wrapper=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!open) return;
    const outside=(e:PointerEvent)=>{if(!wrapper.current?.contains(e.target as Node)) setOpen(false);};
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus();}};
    document.addEventListener('pointerdown',outside);
    document.addEventListener('keydown',escape);
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
  },[open]);
  const showAccount=(registering:boolean)=>{setRegister(registering);setOpen(false);dialog.current?.showModal();};
  const close=()=>{const password=dialog.current?.querySelector<HTMLInputElement>('#account-password');if(password)password.value='';dialog.current?.close();trigger.current?.focus();};
  return <>
    <div className="account-control" ref={wrapper} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);}}>
      <button ref={trigger} type="button" className="account-button light" aria-expanded={open} aria-controls="account-options" onClick={()=>setOpen(!open)}><Icon name="user"/><span>{user?'Mi cuenta':t.login}</span><span className={`account-chevron ${open?'expanded':''}`} aria-hidden="true"/></button>
      {open&&<div className="account-dropdown" id="account-options">
        <p>{user?`Hola, ${user}`:'Tu cuenta Kerscher'}</p>
        {user?<><button type="button" onClick={()=>showAccount(false)}>Ver mi cuenta</button><button type="button" onClick={()=>{setUser('');setEmail('');setName('');setOpen(false);trigger.current?.focus();}}>Cerrar sesión</button></>:<><button type="button" onClick={()=>showAccount(false)}>Iniciar sesión</button><button type="button" onClick={()=>showAccount(true)}>Registrarse</button></>}
      </div>}
    </div>
    <dialog ref={dialog} className="modal-dialog account-dialog" aria-labelledby="account-title" aria-describedby="account-description" onClose={()=>trigger.current?.focus()} onClick={e=>{if(e.target===dialog.current){const bounds=dialog.current.getBoundingClientRect();if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)close();}}}>
      <div className="auth-topline">
        <span className="auth-brand">KERSCHER <em>TUNING</em></span>
        <button type="button" className="auth-close" onClick={close} aria-label="Cerrar ventana de cuenta">×</button>
      </div>
      <div className="auth-content">
        <span className="auth-eyebrow">TU ESPACIO PERSONAL</span>
        <h2 id="account-title">{user?`Hola, ${user}`:register?'Crea tu cuenta':'Bienvenido de nuevo'}</h2>
        <p id="account-description" className="auth-description">{user?'Todo listo para seguir explorando tu próximo proyecto.':register?'Un espacio para tus piezas favoritas y tus próximos proyectos.':'Accede a tu espacio y continúa donde lo dejaste.'}</p>
        {user?<div className="auth-profile">
          <div className="auth-profile-email"><Icon name="user"/><span>{email}</span></div>
          <div className="auth-shortcuts"><a href="#favoritos" onClick={close}>Mis favoritos <span aria-hidden="true">→</span></a><a href="#cesta" onClick={close}>Mi cesta <span aria-hidden="true">→</span></a></div>
          <button className="auth-submit full" onClick={()=>{setUser('');setEmail('');setName('');close();}}>Cerrar sesión</button>
        </div>:<>
          <div className="auth-modes" role="group" aria-label="Tipo de acceso">
            <button type="button" aria-pressed={!register} onClick={()=>setRegister(false)}>Iniciar sesión</button>
            <button type="button" aria-pressed={register} onClick={()=>setRegister(true)}>Registrarse</button>
          </div>
          <form className="auth-form" onSubmit={e=>{e.preventDefault();setUser(register?name.trim():email.split('@')[0]);close();}}>
            {register&&<div className="auth-field"><label htmlFor="account-name">Nombre completo</label><input id="account-name" autoComplete="off" required pattern=".*\S.*" value={name} onChange={e=>setName(e.target.value)} placeholder="Cómo te llamas"/></div>}
            <div className="auth-field"><label htmlFor="account-email">Correo electrónico</label><input id="account-email" autoComplete="off" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="nombre@ejemplo.com"/></div>
            <div className="auth-field"><label htmlFor="account-password">Contraseña</label><input id="account-password" type="password" autoComplete="new-password" required placeholder="Escribe una contraseña ficticia" aria-describedby="account-demo-note"/></div>
            <button className="auth-submit full" type="submit">{register?'Crear mi cuenta':'Iniciar sesión'}</button>
          </form>
          <p className="auth-switch">{register?'¿Ya tienes una cuenta?':'¿Es tu primera visita?'} <button type="button" onClick={()=>setRegister(!register)}>{register?'Inicia sesión':'Regístrate'}</button></p>
        </>}
      </div>
      <div className="auth-demo"><span>Modo demostración</span><p id="account-demo-note">Utiliza datos ficticios. {user?'Esta sesión es temporal.':'Introduce un correo y una contraseña de prueba. La contraseña no se guarda ni se envía; no se crea una cuenta real.'}</p></div>
    </dialog>
  </>;
}
