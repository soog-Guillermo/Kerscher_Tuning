import {useEffect,useRef,useState} from 'react';
import {useShop} from '../store';
import {interpretVoice} from '../data/voice';
import {SPEECH_LANG,type Lang} from '../i18n';

/* Tipos mínimos de la Web Speech API (no incluidos en lib.dom de TypeScript). */
interface RecognitionResult {0:{transcript:string;confidence:number};isFinal:boolean}
interface RecognitionEvent {results:ArrayLike<RecognitionResult>}
interface Recognition {
  lang:string;interimResults:boolean;maxAlternatives:number;continuous:boolean;
  onresult:((e:RecognitionEvent)=>void)|null;onerror:((e:{error:string})=>void)|null;onend:(()=>void)|null;
  start():void;stop():void;abort():void;
}
type RecognitionCtor=new()=>Recognition;

const getCtor=():RecognitionCtor|undefined=>{
  const w=window as unknown as {SpeechRecognition?:RecognitionCtor;webkitSpeechRecognition?:RecognitionCtor};
  return w.SpeechRecognition||w.webkitSpeechRecognition;
};

/**
 * Botón de micrófono del buscador. Convierte una frase hablada en una búsqueda
 * o en una orden de navegación, y devuelve siempre una confirmación escrita.
 */
export default function VoiceSearch({onTranscript}:{onTranscript:(text:string)=>void}){
  const {preferences,announce,setModal,t}=useShop();
  const [listening,setListening]=useState(false);
  const [interim,setInterim]=useState('');
  const rec=useRef<Recognition|null>(null);
  const supported=typeof window!=='undefined'&&!!getCtor();

  useEffect(()=>()=>rec.current?.abort(),[]);

  const stop=()=>{rec.current?.stop();};

  const start=()=>{
    const Ctor=getCtor();
    if(!Ctor){announce({kind:'warn',title:t.voiceStart,text:t.voiceUnsupported});return;}
    const r=new Ctor();
    r.lang=SPEECH_LANG[(preferences.language||'es') as Lang]||'es-ES';
    r.interimResults=true;
    r.maxAlternatives=1;
    r.continuous=false;
    let finalText='';
    r.onresult=e=>{
      const parts=Array.from(e.results);
      const text=parts.map(x=>x[0].transcript).join(' ').trim();
      setInterim(text);
      onTranscript(text);
      if(parts.some(x=>x.isFinal)) finalText=text;
    };
    r.onerror=e=>{
      const denied=e.error==='not-allowed'||e.error==='service-not-allowed';
      if(e.error!=='aborted') announce({kind:'error',title:t.voiceStart,text:denied?t.voiceDenied:t.voiceNoMatch});
    };
    r.onend=()=>{
      setListening(false);
      setInterim('');
      if(!finalText) return;
      const action=interpretVoice(finalText);
      if(action.kind==='empty'){announce({kind:'warn',title:t.voiceStart,text:t.voiceNoMatch});return;}
      // Retroalimentación visible de lo entendido (cierra el golfo de evaluación de Norman).
      announce({kind:'info',title:`${t.voiceHeard}: «${finalText}»`,text:action.label});
      if(action.kind==='help') setModal('help');
      else if(action.kind==='route') location.hash=action.hash;
      else {onTranscript(action.query);location.hash=`buscar/${encodeURIComponent(action.query)}`;}
    };
    rec.current=r;
    try{r.start();setListening(true);}catch{setListening(false);}
  };

  return <>
    <button
      type="button"
      className={`voice-btn ${listening?'is-listening':''}`}
      onClick={listening?stop:start}
      aria-pressed={listening}
      aria-label={listening?t.voiceStop:t.voiceStart}
      title={supported?(listening?t.voiceStop:t.voiceStart):t.voiceUnsupported}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>
      </svg>
    </button>
    {listening&&<div className="voice-live" role="status" aria-live="polite">
      <span className="voice-dot" aria-hidden="true"/>
      <span>{interim?`«${interim}»`:t.voiceListening}</span>
    </div>}
  </>;
}
