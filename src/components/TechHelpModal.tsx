import {useState, useMemo} from 'react';
import {useShop} from '../store';

interface GlossaryTerm {
  id: string;
  term: string;
  category: 'llantas' | 'suspension' | 'aerodinamica' | 'escape' | 'frenos' | 'homologacion';
  categoryLabel: string;
  definition: string;
  whyItMatters: string;
  example: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'et',
    term: 'ET o Desplazamiento (Offset / Einpresstiefe)',
    category: 'llantas',
    categoryLabel: 'Llantas y Ruedas',
    definition: 'Distancia en milímetros entre la línea central imaginaria de la llanta y la superficie de apoyo contra el buje de la rueda.',
    whyItMatters: 'Determina si la llanta queda más metida hacia el amortiguador (ET alto) o si sobresale hacia la aleta exterior (ET bajo). Un ET incorrecto puede provocar roces en el paso de rueda o afectar negativamente a la geometría de dirección.',
    example: 'En una llanta 8×18 ET35, la superficie de fijación está desplazada 35 mm hacia el exterior respecto a la mitad de la garganta.'
  },
  {
    id: 'anclaje',
    term: 'Anclaje o Patrón de Tornillos (PCD)',
    category: 'llantas',
    categoryLabel: 'Llantas y Ruedas',
    definition: 'Número de tornillos de sujeción de la llanta y el diámetro en milímetros del círculo imaginario que trazan sus centros.',
    whyItMatters: 'Es la medida geométrica imprescindible para montar una llanta en tu buje sin adaptadores. No se puede variar sin cambiar el buje o usar separadores adaptadores específicos.',
    example: '5×112 significa 5 tornillos distribuidos sobre un círculo de 112 mm de diámetro (estándar en Grupo VAG y BMW modernos). 4×130 es el clásico de VW Beetle.'
  },
  {
    id: 'bujo-cb',
    term: 'Buje / Diámetro Central (Center Bore - CB)',
    category: 'llantas',
    categoryLabel: 'Llantas y Ruedas',
    definition: 'Diámetro del agujero central de la llanta que ajusta milimétricamente sobre el eje motriz o mangueta del automóvil.',
    whyItMatters: 'El peso del vehículo debe descansar sobre el labio del buje, no sobre los tornillos. Si el buje es más grande que el del coche, se requieren aros centradores de plástico o aluminio para evitar vibraciones en el volante.',
    example: 'Buje VAG estándar: 57,1 mm (Golf V/VI) o 66,6 mm (Audi / Golf VIII / BMW modernos).'
  },
  {
    id: 'garganta-j',
    term: 'Garganta y Ancho de Llanta (Pulgadas "J")',
    category: 'llantas',
    categoryLabel: 'Llantas y Ruedas',
    definition: 'Ancho interior de la llanta donde calza el neumático, medido en pulgadas de pestaña a pestaña.',
    whyItMatters: 'Condiciona la medida mínima y máxima de neumático compatible sin que quede excesivamente estirado ni abombado.',
    example: '8.5J×19: Ancho de 8,5 pulgadas (~216 mm), ideal para neumáticos 225/35 R19 o 235/35 R19.'
  },
  {
    id: 'separadores',
    term: 'Separadores con Doble Centrado',
    category: 'llantas',
    categoryLabel: 'Llantas y Ruedas',
    definition: 'Discos mecanizados de aleación de aluminio que se intercalan entre el buje original y la llanta para ensanchar el ancho de vías.',
    whyItMatters: 'El "doble centrado" replica el saliente del buje del coche sobre la cara exterior del separador, asegurando un giro sin descentramientos ni temblores en autopista.',
    example: 'Kit de 15 mm por rueda: ensancha la vía en 30 mm totales y requiere tornillos 15 mm más largos (mínimo 6-7 vueltas de rosca).'
  },
  {
    id: 'coilover',
    term: 'Suspensión Roscada (Coilover)',
    category: 'suspension',
    categoryLabel: 'Chasis y Suspensión',
    definition: 'Conjunto integrado de amortiguador deportivo y muelle con rosca exterior que permite ajustar la altura del coche al milímetro.',
    whyItMatters: 'Baja el centro de gravedad del coche, reduce drásticamente el balanceo en curva y permite regular las alturas independientes en cada eje para un reparto de masas óptimo.',
    example: 'Rango de descenso: 25 a 65 mm. Ajustable mediante llave de almenas incluida en el kit.'
  },
  {
    id: 'camber',
    term: 'Caída de Rueda (Camber) y Copelas Regulables',
    category: 'suspension',
    categoryLabel: 'Chasis y Suspensión',
    definition: 'Ángulo de inclinación de la rueda respecto al plano vertical de la carretera cuando el vehículo se observa de frente.',
    whyItMatters: 'Una caída negativa moderada (-1,5° a -2,5°) maximiza el contacto de la banda de rodadura en apoyos de curva agresivos. Las copelas regulables sustituyen los soportes de torreta superiores para graduar este ángulo.',
    example: 'Copelas uniball regulables con escala graduada en grados para circuito o uso mixto.'
  },
  {
    id: 'achslast',
    term: 'Carga Máxima por Eje (Achslast)',
    category: 'suspension',
    categoryLabel: 'Chasis y Suspensión',
    definition: 'Peso máximo legal autorizado que puede soportar cada eje (delantero / trasero) según la ficha de homologación del fabricante.',
    whyItMatters: 'Las suspensiones y muelles Kerscher se fabrican con tarados de muelle distintos según si el coche equipa motor diésel, tracción 4x4 o caja manual/automática. Consultar la placa VIN del coche.',
    example: 'Eje delantero: hasta 1080 kg / Eje trasero: hasta 980 kg (común en Golf GTI/Cupra).'
  },
  {
    id: 'splitter',
    term: 'Splitter Frontal / Labio Aerodinámico',
    category: 'aerodinamica',
    categoryLabel: 'Carrocería y Aerodinámica',
    definition: 'Elemento aerodinámico horizontal montado en la parte inferior del paragolpes delantero que canaliza el flujo del viento.',
    whyItMatters: 'Genera sustentación negativa ("downforce") creando una zona de alta presión encima y baja presión por debajo, pegando el morro del coche al asfalto a más de 100 km/h y mejorando la tracción.',
    example: 'Splitter Kerscher en fibra de carbono real con fijaciones al subchasis delantero.'
  },
  {
    id: 'difusor',
    term: 'Difusor Trasero',
    category: 'aerodinamica',
    categoryLabel: 'Carrocería y Aerodinámica',
    definition: 'Pieza aerodinámica con aletas verticales en la zona inferior trasera que evacua y expande el flujo de aire que viene bajo el coche.',
    whyItMatters: 'Acelera el paso de aire por el fondo plano del vehículo y minimiza las turbulencias de succión traseras, incrementando la estabilidad a alta velocidad en autopista o recta.',
    example: 'Difusor en plástico ABS negro satinado con salidas dobles de escape integradas.'
  },
  {
    id: 'carbono-abs',
    term: 'Fibra de Carbono Pre-preg vs Plástico ABS',
    category: 'aerodinamica',
    categoryLabel: 'Carrocería y Aerodinámica',
    definition: 'Materiales nobles de fabricación aerodinámica y carrocería de alto estándar.',
    whyItMatters: 'El ABS ofrece flexibilidad ante golpes de bordillos y excelente adherencia de pintura; la fibra de carbono aporta ligereza extrema, rigidez estructural aeroespacial y aspecto deportivo visible con laca anti-UV.',
    example: 'Splitters de competición en carbono multicapa curado en autoclave.'
  },
  {
    id: 'catback',
    term: 'Línea de Escape Cat-Back',
    category: 'escape',
    categoryLabel: 'Escapes y Rendimiento',
    definition: 'Sistema de escape deportivo que reemplaza todas las secciones desde la salida del catalizador hasta las colas de escape traseras.',
    whyItMatters: 'Incrementa el caudal de escape, mejora el sonido sin llegar a ser estridente y no altera los niveles de emisiones contaminantes de la ITV al conservar el catalizador de serie intacto.',
    example: 'Fabricado en acero inoxidable austenítico AISI 304 con tuberías curvadas por mandril de 70 mm.'
  },
  {
    id: 'downpipe',
    term: 'Downpipe Deportivo (Bajante de Turbo)',
    category: 'escape',
    categoryLabel: 'Escapes y Rendimiento',
    definition: 'Tramo inicial del escape que canaliza los gases directamente desde la caracola de turbina hacia los catalizadores.',
    whyItMatters: 'Al aumentar el diámetro y reducir la restricción interna, permite que el turbo gire más libremente, baje la temperatura de la cámara de combustión y responda con mucho menor retraso (menor turbo-lag).',
    example: 'Downpipe con catalizador deportivo de 200 celdas de alto flujo (200 CPSI).'
  },
  {
    id: 'valvetronic',
    term: 'Escape con Válvulas Activas (Bypass)',
    category: 'escape',
    categoryLabel: 'Escapes y Rendimiento',
    definition: 'Sistema con mariposas motorizadas que abren o cierran un conducto directo en el silencioso trasero mediante mando o selector de modos.',
    whyItMatters: 'Permite un sonido discreto y homologado para viajes largos o ciudad (modo Confort) y un sonido deportivo gutural y directo cuando se activa el modo Sport o circuito.',
    example: 'Válvulas electrónicas de accionamiento instantáneo en 0,2 segundos con botón inalámbrico.'
  },
  {
    id: 'frenos-multpiston',
    term: 'Pinzas de Freno Multipistón (4 / 6 pistones)',
    category: 'frenos',
    categoryLabel: 'Sistemas de Frenado',
    definition: 'Pinzas fijas de aluminio de alta resistencia que empujan las pastillas de freno desde ambos lados con pistones opuestos.',
    whyItMatters: 'Frente a las pinzas flotantes de un solo pistón de serie, reparten la presión de manera completamente uniforme sobre toda la pastilla, eliminando el tacto esponjoso y acortando la distancia de frenado.',
    example: 'Pinzas monobloque forjadas de 4 pistones con discos flotantes de 330 mm.'
  },
  {
    id: 'frenos-perforados',
    term: 'Discos Ventilados, Perforados y Rayados',
    category: 'frenos',
    categoryLabel: 'Sistemas de Frenado',
    definition: 'Discos de freno con canales de aireación interiores, perforaciones pasantes transversales y ranuras oblicuas.',
    whyItMatters: 'Los orificios expulsan los gases liberados por la resina de las pastillas a altas temperaturas (evitando el fenómeno de "fading"), limpian el agua de lluvia y mejoran la mordida inicial.',
    example: 'Rotores con tratamiento térmico de alto contenido en carbono para evitar alabeos.'
  },
  {
    id: 'tuv',
    term: 'Homologación TÜV (Teilegutachten)',
    category: 'homologacion',
    categoryLabel: 'Homologaciones y Legalidad',
    definition: 'Dictamen técnico emitido por los organismos alemanes TÜV (Technischer Überwachungsverein) tras rigurosos ensayos de choque, fatiga y rotura.',
    whyItMatters: 'Acredita oficialmente que la pieza cumple con las tolerancias de seguridad europeas y permite legalizar la reforma en la ITV mediante certificado de taller.',
    example: 'Número de dictamen oficial TÜV impreso en la placa de identificación de cada componente Kerscher.'
  },
  {
    id: 'abe',
    term: 'Certificado ABE (Allgemeine Betriebserlaubnis)',
    category: 'homologacion',
    categoryLabel: 'Homologaciones y Legalidad',
    definition: 'Autorización general de circulación otorgada por la Autoridad Federal Alemana del Transporte (KBA).',
    whyItMatters: 'Si la pieza posee ABE para tu modelo exacto de vehículo y el resto de elementos de suspensión/frenos están de serie, la pieza es 100% legal para circular sin necesidad de proyecto técnico individual.',
    example: 'Documento oficial con sello KBA que acompaña a las llantas y splitters de montaje directo.'
  },
  {
    id: 'itv',
    term: 'Reforma de Importancia e ITV en España',
    category: 'homologacion',
    categoryLabel: 'Homologaciones y Legalidad',
    definition: 'Procedimiento de anotación en la Ficha Técnica del vehículo exigido por el Real Decreto de Reformas de Vehículos.',
    whyItMatters: 'Elementos como suspensiones roscadas, cambios de ancho de vía superiores a 30 mm o splitters con cantos pronunciados requieren pasar por la ITV con Certificado de Taller e Informe de Conformidad para circular con total tranquilidad ante la autoridad.',
    example: 'Kerscher facilita las fichas técnicas y certificados de material necesarios para que tu ingeniero homologador tramite la reforma.'
  },
  {
    id: 'chasis',
    term: 'Código de Chasis / Plataforma (ej. Golf MK7, W117, E46)',
    category: 'homologacion',
    categoryLabel: 'Homologaciones y Legalidad',
    definition: 'Código alfanumérico único con el que los constructores automotrices designan cada generación técnica de un modelo.',
    whyItMatters: 'El año de matriculación a veces coincide entre dos generaciones distintas (año de transición). El código de chasis garantiza que las piezas encajen al 100% en anclajes, suspensiones y carrocería.',
    example: 'VW Golf GTI MK7 (chasis 5G) vs Golf GTI MK8 (chasis CD1); BMW Serie 3 E46 (1998-2005) vs E90 (2005-2012).'
  }
];

export default function TechHelpModal() {
  const {setModal} = useShop();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'Todos los términos' },
    { id: 'llantas', label: 'Llantas y Ruedas' },
    { id: 'suspension', label: 'Suspensión y Chasis' },
    { id: 'aerodinamica', label: 'Aerodinámica' },
    { id: 'escape', label: 'Escapes y Rendimiento' },
    { id: 'frenos', label: 'Frenos Deportivos' },
    { id: 'homologacion', label: 'Homologación e ITV' }
  ];

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter(item => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery = !q || 
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.whyItMatters.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  const handleDownloadGlossary = () => {
    const lines = [
      '========================================================================',
      'KERSCHER TUNING GMBH — GLOSARIO TÉCNICO Y GUÍA AUTOMOTRIZ',
      'Eggenfelden, Alemania · Ingeniería y componentes desde 1982',
      '========================================================================\n',
      ...GLOSSARY_TERMS.map(t => 
        `[${t.categoryLabel.toUpperCase()}] ${t.term}\n` +
        `• Qué significa: ${t.definition}\n` +
        `• Por qué es importante: ${t.whyItMatters}\n` +
        `• Ejemplo o valor práctico: ${t.example}\n` +
        '------------------------------------------------------------------------'
      )
    ].join('\n\n');

    const blob = new Blob([lines], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Kerscher_Glosario_Tecnico_Automotriz.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="tech-help-modal">
      <div className="dialog-head">
        <div>
          <span className="dialog-eyebrow">SOPORTE TÉCNICO KERSCHER · EGGENFELDEN</span>
          <h2 id="dialog-title">Ayuda técnica y glosario automotriz</h2>
        </div>
        <button type="button" className="close-btn" onClick={() => setModal(null)} aria-label="Cerrar ventana">
          Cerrar ×
        </button>
      </div>

      <p className="dialog-intro">
        Encuentra aquí la explicación técnica clara y detallada de cada medida, sigla y especificación
        de los componentes de nuestro catálogo (ET, anclajes, suspensiones roscadas, TÜV, splitters, etc.).
      </p>

      {/* Buscador de términos */}
      <div className="tech-search-bar">
        <label htmlFor="tech-search" className="sr">Buscar término automotriz</label>
        <div className="search-input-wrap">
          <input
            id="tech-search"
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar término (ej: ET, coilover, downpipe, camber, anclaje, TÜV, buje...)"
          />
          {query && (
            <button type="button" className="clear-search-btn" onClick={() => setQuery('')}>
              ×
            </button>
          )}
        </div>
      </div>

      {/* Píldoras de filtrado por categoría */}
      <div className="tech-cat-pills" role="tablist" aria-label="Categorías del glosario">
        {categories.map(cat => (
          <button
            key={cat.id}
            type="button"
            className={`pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
            role="tab"
            aria-selected={activeCategory === cat.id}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="tech-results-count">
        Mostrando <strong>{filteredTerms.length}</strong> de {GLOSSARY_TERMS.length} términos técnicos
      </div>

      {/* Lista de términos */}
      <div className="tech-terms-list">
        {filteredTerms.length > 0 ? (
          filteredTerms.map(t => {
            const isExpanded = expandedId === t.id;
            return (
              <article key={t.id} className="tech-term-card">
                <header className="term-header" onClick={() => setExpandedId(isExpanded ? null : t.id)}>
                  <div>
                    <span className="term-category-badge">{t.categoryLabel}</span>
                    <h3 className="term-title">{t.term}</h3>
                  </div>
                  <button
                    type="button"
                    className="term-toggle-icon"
                    aria-expanded={isExpanded}
                    aria-label={`Detalles de ${t.term}`}
                  >
                    {isExpanded ? '▲' : '▼'}
                  </button>
                </header>

                <div className="term-body">
                  <div className="term-section">
                    <strong>¿Qué significa de forma sencilla?</strong>
                    <p>{t.definition}</p>
                  </div>

                  <div className="term-section highlight-sec">
                    <strong>¿Por qué es crucial para tu vehículo?</strong>
                    <p>{t.whyItMatters}</p>
                  </div>

                  <div className="term-section example-sec">
                    <strong>Ejemplo práctico / valores reales:</strong>
                    <code>{t.example}</code>
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="empty-terms">
            <p>No se encontraron términos para "{query}".</p>
            <button type="button" className="light" onClick={() => { setQuery(''); setActiveCategory('all'); }}>
              Restablecer búsqueda
            </button>
          </div>
        )}
      </div>

      {/* Guía rápida de preguntas frecuentes */}
      <div className="tech-faq-section">
        <h3>Preguntas frecuentes de compatibilidad y compra</h3>
        <details>
          <summary>¿Cómo compruebo si una llanta roza en mi paso de rueda?</summary>
          <p>
            Debes verificar tanto el ET (desplazamiento) como el ancho (J) y el neumático instalado.
            Un cambio de ET menor a 15 mm respecto al original suele requerir comprobar la distancia con
            la aleta exterior, especialmente si el coche lleva suspensión deportiva o rebajada.
          </p>
        </details>
        <details>
          <summary>¿Las suspensiones roscadas Kerscher son válidas para ITV?</summary>
          <p>
            Sí, todos nuestros kits de suspensión incluyen Certificado TÜV (Teilegutachten). En España
            requieren la emisión de un certificado de montaje por tu taller de confianza y el informe
            técnico para quedar anotadas en la ficha verde (o electrónica) del vehículo.
          </p>
        </details>
        <details>
          <summary>¿Puedo consultar directamente al equipo de ingeniería?</summary>
          <p>
            Para proyectos a medida o adaptaciones en coches clásicos (VW Beetle, BMW E30/E46),
            puedes contactar a través del selector de vehículo o el formulario de demostración
            indicando el código de motor y chasis.
          </p>
        </details>
      </div>

      <div className="dialog-footer">
        <button type="button" className="light" onClick={handleDownloadGlossary}>
          📥 Descargar Glosario Completo (.txt)
        </button>
        <button type="button" className="button orange-btn" onClick={() => setModal(null)}>
          Entendido, cerrar
        </button>
      </div>
    </div>
  );
}
