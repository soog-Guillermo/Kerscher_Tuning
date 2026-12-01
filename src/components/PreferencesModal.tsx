import {useState} from 'react';
import {useShop, COUNTRIES, CURRENCIES, LANGUAGES, type Preferences} from '../store';

export default function PreferencesModal() {
  const {preferences, setPreferences, setModal, announce} = useShop();
  const [form, setForm] = useState<Preferences>(preferences);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setPreferences(form);
    const country = COUNTRIES.find(c => c.code === form.country)?.name || form.country;
    announce({kind:'success',title:'Preferencias actualizadas',text:`Envíos y precios según ${country} · ${form.currency}.`});
    setModal(null);
  };

  const handleCountryChange = (countryCode: string) => {
    const found = COUNTRIES.find(c => c.code === countryCode);
    setForm(prev => ({
      ...prev,
      country: countryCode,
      currency: found ? found.defaultCurrency : prev.currency
    }));
  };

  return (
    <div className="preferences-dialog">
      <div className="dialog-head">
        <h2 id="dialog-title">Preferencias</h2>
        <button type="button" className="close-btn" onClick={() => setModal(null)} aria-label="Cerrar modal">
          ×
        </button>
      </div>

      <form onSubmit={handleSave} className="preferences-form">
        <div className="pref-field">
          <label htmlFor="pref-country">Destino del envío</label>
          <div className="select-wrap">
            <select
              id="pref-country"
              value={form.country}
              onChange={e => handleCountryChange(e.target.value)}
            >
              {COUNTRIES.map(c => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="pref-field">
          <label htmlFor="pref-currency">Moneda</label>
          <div className="select-wrap">
            <select
              id="pref-currency"
              value={form.currency}
              onChange={e => setForm(prev => ({ ...prev, currency: e.target.value }))}
            >
              {Object.entries(CURRENCIES).map(([code, cur]) => (
                <option key={code} value={code}>
                  {cur.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="pref-field">
          <label htmlFor="pref-lang">Idioma</label>
          <div className="select-wrap">
            <select
              id="pref-lang"
              value={form.language}
              onChange={e => setForm(prev => ({ ...prev, language: e.target.value }))}
            >
              {LANGUAGES.map(l => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <section className="voice-preference" aria-labelledby="voice-title">
          <label className="checklabel" htmlFor="pref-voice">
            <input id="pref-voice" type="checkbox" checked={!!form.voice}
              disabled={!('speechSynthesis' in window)}
              onChange={e=>setForm(prev=>({...prev,voice:e.target.checked}))}/>
            <span><strong id="voice-title">Avisos de voz</strong><small>Escucha «Producto agregado a la cesta» y «Pedido realizado» al completar cada acción.</small></span>
          </label>
          {!('speechSynthesis' in window)&&<p className="hint">Este navegador no admite avisos de voz.</p>}
        </section>
        <fieldset className="a11y-preferences">
          <legend>Accesibilidad</legend>
          <div className="pref-field">
            <span className="pref-sublabel" id="text-size-label">Tamaño del texto</span>
            <div className="segmented" role="radiogroup" aria-labelledby="text-size-label">
              {([['normal','A','Normal'],['large','A+','Grande'],['xlarge','A++','Muy grande']] as const).map(([value,mark,label])=>(
                <label key={value} className={`segment ${ (form.textSize||'normal')===value?'is-active':''}`}>
                  <input type="radio" name="text-size" value={value} checked={(form.textSize||'normal')===value}
                    onChange={()=>setForm(prev=>({...prev,textSize:value}))}/>
                  <span className={`segment-mark mark-${value}`} aria-hidden="true">{mark}</span>
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>
          <label className="checklabel" htmlFor="pref-contrast">
            <input id="pref-contrast" type="checkbox" checked={!!form.contrast}
              onChange={e=>setForm(prev=>({...prev,contrast:e.target.checked}))}/>
            <span><strong>Alto contraste</strong><small>Textos secundarios más oscuros, bordes marcados y enlaces subrayados.</small></span>
          </label>
          <label className="checklabel" htmlFor="pref-motion">
            <input id="pref-motion" type="checkbox" checked={!!form.reduceMotion}
              onChange={e=>setForm(prev=>({...prev,reduceMotion:e.target.checked}))}/>
            <span><strong>Reducir animaciones</strong><small>Desactiva transiciones y movimientos de los avisos.</small></span>
          </label>
        </fieldset>
        <div className="pref-actions">
          <button type="button" className="light" onClick={() => setModal(null)}>
            CANCELAR
          </button>
          <button type="submit" className="button orange-btn">
            GUARDAR
          </button>
        </div>
      </form>
    </div>
  );
}
