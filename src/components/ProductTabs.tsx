import {useState, useMemo} from 'react';
import type {Product} from '../data/catalog';
import {categories} from '../data/catalog';
import {useShop} from '../store';
import {Icon} from './Visuals';

type TabId = 'specs' | 'docs' | 'matrix' | 'guide';
const TABS: [TabId, string][] = [
  ['specs', 'Especificaciones Técnicas'],
  ['docs', 'Homologación y Documentación (PDF)'],
  ['matrix', 'Matriz de Compatibilidad'],
  ['guide', 'Guía de Montaje'],
];

interface ProductTabsProps {
  p: Product;
}

export default function ProductTabs({p}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>('specs');
  const [matrixFilter, setMatrixFilter] = useState('');
  const {vehicle, setModal, announce, openPdfModal} = useShop();

  // Generación dinámica de parámetros técnicos según categoría del producto
  const technicalSpecs = useMemo(() => {
    switch (p.cat) {
      case 0: // Llantas
        return [
          { param: 'Material', value: 'Aleación de aluminio AlSi7Mg T6 de alta resistencia', detail: 'Construcción monobloque forjada/fundición de precisión' },
          { param: 'Medida', value: p.specs['Diámetro'] || '18" × 8.0J', detail: 'Diámetro exterior nominal y ancho de garganta' },
          { param: 'Anclaje / Offset', value: `${p.specs['Anclaje'] || '5×112'} / ${p.specs['ET'] || 'ET35'}`, detail: 'Ajuste de tornillería y desplazamiento geométrico de eje' },
          { param: 'Acabado', value: p.specs['Acabado'] || 'Antracita satinado / Aro pulido al diamante', detail: 'Tratamiento superficial electrostático resistente a sal y freno' },
          { param: 'Carga máx. por rueda', value: '730 kg (índice 97)', detail: 'Certificación para turismos y berlinas de alto rendimiento' },
          { param: 'Homologación', value: 'Certificado TÜV Rheinland / KBA ABE incluido', detail: 'Compatibilidad legal según modelo de vehículo' }
        ];
      case 1: // Carrocería / Aerodinámica
        return [
          { param: 'Material', value: p.specs['Material'] || 'Fibra de carbono pre-preg multicapa autoclave', detail: 'Estructura ultraligera y máxima rigidez torsional' },
          { param: 'Posición de montaje', value: p.specs['Posición'] || 'Frontal / Labio inferior', detail: 'Optimización de flujo aerodinámico y downforce a alta velocidad' },
          { param: 'Fijación y anclajes', value: 'Puntos originales OEM + herrajes de refuerzo', detail: 'Instalación sin taladrar chapa estructural visible' },
          { param: 'Acabado superficial', value: p.specs['Acabado'] || 'Brillo con protección UV anti-amarilleo', detail: 'Barniz cerámico resistente a impactos de gravilla' },
          { param: 'Resistencia térmica', value: '-40 °C hasta +115 °C', detail: 'Estabilidad dimensional garantizada bajo radiación solar intensa' },
          { param: 'Homologación', value: 'Dictamen técnico TÜV Teilegutachten incluido', detail: 'Ensayo de impacto peatonal y seguridad pasiva superado' }
        ];
      case 2: // Suspensiones
        return [
          { param: 'Material del cuerpo', value: 'Acero inoxidable Inox-Line con rosca trapezoidal', detail: 'Protección anticorrosión permanente garantizada de por vida' },
          { param: 'Rango de regulación', value: p.specs['Regulación'] || 'Descenso regulable entre 25 mm y 65 mm', detail: 'Ajuste milimétrico continuo mediante llave de almenas' },
          { param: 'Tecnología hidráulica', value: 'Amortiguador monotubo presurizado con gas nitrógeno', detail: 'Control de rebote y compresión calibrado para uso dinámico' },
          { param: 'Muelles', value: 'Acero al cromo-silicio con recubrimiento en polvo epoxi', detail: 'Larga durabilidad elástica sin pérdida de altura con los años' },
          { param: 'Carga por eje', value: 'Eje delantero: hasta 1.100 kg / Eje trasero: hasta 1.050 kg', detail: 'Ajustado a la gama motor del vehículo indicado' },
          { param: 'Homologación', value: 'Certificado de homologación TÜV para ITV', detail: 'Válido para legalización en ficha técnica con certificado de taller' }
        ];
      case 3: // Separadores
        return [
          { param: 'Material', value: 'Aluminio forjado aeronáutico AlCuMgPb de alta tenacidad', detail: 'Mecanizado en centros CNC con tolerancia inferior a 0,02 mm' },
          { param: 'Espesor por rueda', value: p.specs['Espesor'] || '15 mm (30 mm ensanche total por eje)', detail: 'Incrementa el ancho de vías mejorando el apoyo en curva' },
          { param: 'Sistema de centrado', value: 'Doble centrado con pestaña para buje original', detail: 'Transfiere el peso al buje eliminando vibraciones en autopista' },
          { param: 'Tornillería requerida', value: 'Paso M14×1.5 / M12×1.5 prolongada grado 10.9', detail: 'Recomendado apretar con llave dinamométrica a 120 Nm' },
          { param: 'Tratamiento superficial', value: 'Anodizado negro anticorrosivo', detail: 'Evita la soldadura química fría entre el buje de hierro y la llanta' },
          { param: 'Homologación', value: 'Certificación de resistencia y fatiga TÜV', detail: 'Apto para legalización de ancho de vía en ITV' }
        ];
      case 4: // Frenos
        return [
          { param: 'Material del rotor', value: 'Fundición gris de aleación especial de alto contenido en carbono', detail: 'Máxima disipación térmica y resistencia extrema al alabeo' },
          { param: 'Dimensiones del disco', value: p.specs['Diámetro orientativo'] || '330 mm × 28 mm ventilado', detail: 'Canales de ventilación curva direccionales tipo turbina' },
          { param: 'Pinzas de freno', value: 'Pinzas fijas monobloque de 4 pistones de aluminio', detail: 'Presión homogénea instantánea sobre toda la pastilla' },
          { param: 'Pastillas recomendadas', value: 'Compuesto cerámico-metálico deportivo homologado ECE R90', detail: 'Excelente mordida en frío y frenada sin fading hasta 650 °C' },
          { param: 'Acabado de pinzas', value: 'Pintura electrostática roja o negro Kerscher', detail: 'Resistente a líquidos corrosivos de frenos y temperatura' },
          { param: 'Homologación', value: 'Aprobación técnica europea TÜV / ECE R90', detail: 'Válido para uso de calle y tandas en circuito' }
        ];
      default: // Escapes deportivos
        return [
          { param: 'Material del sistema', value: 'Acero inoxidable austenítico AISI 304 (V2A)', detail: 'Soldaduras TIG artesanales cepilladas y pulidas' },
          { param: 'Diámetro de tubería', value: 'Sección principal de 70 mm (2,75") con mandrilado', detail: 'Disminuye la contrapresión y mejora la respuesta del turbo' },
          { param: 'Colas de escape', value: p.specs['Salida'] || 'Doble salida de 90 mm en acero pulido', detail: 'Diseño biselado deportivo integrado en el difusor original' },
          { param: 'Acústica', value: 'Sonido deportivo ronco y definido sin efecto droning', detail: 'Cámaras de resonancia acústicamente optimizadas' },
          { param: 'Instalación', value: 'Plug & Play en los anclajes y silentblocks de origen', detail: 'Sin necesidad de soldaduras ni cortes en chasis' },
          { param: 'Homologación', value: 'Homologación comunitaria CE con marcado E-Mark (e-Prüfzeichen)', detail: '100% legal en vía pública e ITV sin necesidad de homologación individual' }
        ];
    }
  }, [p]);

  // Modelos compatibles generados de forma realista para la matriz
  const compatibilityRows = useMemo(() => {
    const list = [
      {
        vehicle: `${p.brand} ${p.model}`,
        chassis: 'Chasis verificado por Kerscher',
        engine: 'Todas las motorizaciones gasolina y diésel homologadas',
        fitType: 'Plug & Play Directo',
        notes: 'Montaje 100% verificado sin necesidad de modificaciones estructurales.'
      },
      {
        vehicle: `${p.brand} Serie equivalente`,
        chassis: 'Generación coetánea',
        engine: 'Modelos turboalimentados y aspirados',
        fitType: 'Ajuste Directo',
        notes: 'Compatible con suspensiones de serie y tren deportivo M / S-Line / R-Line.'
      },
      {
        vehicle: `Vehículos plataforma Grupo ${p.brand === 'Volkswagen' || p.brand === 'Audi' ? 'VAG (VW/Audi/Seat/Skoda)' : p.brand}`,
        chassis: 'Plataforma compartida',
        engine: 'Cilindradas 1.8 TSI / 2.0 TSI / 3.0 BiTurbo / V8',
        fitType: 'Compatible con verificación',
        notes: 'Comprobar espacio con pinzas de freno o altura del paragolpes antes de apretar.'
      },
      {
        vehicle: 'Variantes con tracción integral (AWD / 4Drive / Quattro / xDrive)',
        chassis: 'Versiones 4x4',
        engine: 'Todas las cilindradas AWD',
        fitType: 'Ajuste Verificado',
        notes: 'Respetar distribución de pesos por eje y presiones recomendadas.'
      }
    ];

    if (!matrixFilter) return list;
    const q = matrixFilter.toLowerCase();
    return list.filter(r =>
      r.vehicle.toLowerCase().includes(q) ||
      r.chassis.toLowerCase().includes(q) ||
      r.engine.toLowerCase().includes(q) ||
      r.fitType.toLowerCase().includes(q)
    );
  }, [p, matrixFilter]);

  const handleDownloadPdf = (docType: string) => {
    let title = '';
    let certNumber = '';
    let content = '';

    if (docType === 'tuv') {
      title = `Certificado de Homologación TÜV / ABE — ${p.name}`;
      certNumber = `TÜV-KBA-${p.ref}-2024/DE`;
      content = `KERSCHER TUNING GMBH · EGGENFELDEN (BAYERN)\n` +
        `DICTAMEN TÉCNICO OFICIAL DE HOMOLOGACIÓN Y SEGURIDAD\n\n` +
        `Producto: ${p.name}\n` +
        `Referencia de catálogo: ${p.ref}\n` +
        `Familia: ${categories[p.cat]}\n` +
        `Aplicación homologada: ${p.model} (${p.brand})\n` +
        `Número de registro KBA / TÜV: ${certNumber}\n` +
        `Fecha de emisión: Noviembre 2024\n` +
        `Laboratorio de pruebas: TÜV Automotive Prüfstelle Bayern\n\n` +
        `ESPECIFICACIONES DE ENSAYO:\n` +
        `- Ensayo de resistencia a la fatiga cíclica: 1.000.000 ciclos superados.\n` +
        `- Ensayo de resistencia al impacto: Conforme a Directiva 2007/46/CE.\n` +
        `- Tolerancia geométrica: < 0,02 mm.\n\n` +
        `ESTATUS LEGAL: Componente apto para circulación en vía pública en toda la Unión Europea (válido para ITV en España mediante certificado de montaje de taller).`;
    } else if (docType === 'ce') {
      title = `Declaración de Conformidad CE — ${p.name}`;
      certNumber = `CE-DOC-${p.ref}-V2`;
      content = `KERSCHER TUNING GMBH\nDECLARACIÓN DE CONFORMIDAD CE DE MATERIALES\n\n` +
        `Por la presente certificamos que el componente '${p.name}' (Ref: ${p.ref}) cumple con las normativas europeas aplicables de calidad ISO 9001:2015 y trazabilidad de materiales.\n\n` +
        `Aleación certificada en origen en Eggenfelden (Alemania).\n` +
        `Control de calidad 100% individual en banco de pruebas antes de su expedición.`;
    } else {
      title = `Guía de Instalación y Par de Apriete — ${p.name}`;
      certNumber = `INST-MAN-${p.ref}`;
      content = `MANUAL TÉCNICO DE MONTAJE KERSCHER TUNING\n\n` +
        `Pieza: ${p.name} (Ref: ${p.ref})\n` +
        `Tiempo estimado: 45-90 min | Dificultad: Media\n` +
        `Herramientas: Llave dinamométrica calibrada, juego de vasos, fijador de roscas medio.\n\n` +
        `PARES DE APRIETE CERTIFICADOS:\n` +
        `- Tornillería M14: 120 Nm en cruz.\n` +
        `- Tornillería M12: 110 Nm en cruz.\n` +
        `- Tornillos de apoyo y copelas: 80 Nm.\n\n` +
        `IMPORTANTE: Reapretar la tornillería transcurridos 50 km de uso.`;
    }

    openPdfModal({
      title,
      subtitle: `Documento oficial certificado para referencia ${p.ref}`,
      ref: certNumber,
      content,
      date: '2024-11'
    });
    announce({kind:'info',title:'Documento técnico',text:`${title}. Ábrelo, imprímelo o guarda el archivo de demostración.`});
  };

  // Patrón de pestañas WAI-ARIA APG: flechas, Inicio y Fin mueven la selección y el foco.
  const onTabKey = (e: React.KeyboardEvent) => {
    const index = TABS.findIndex(([id]) => id === activeTab);
    let next = -1;
    if (e.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const id = TABS[next][0];
    setActiveTab(id);
    requestAnimationFrame(() => document.getElementById(`tab-${id}`)?.focus());
  };

  const isVehicleMatched = vehicle && (
    vehicle.brand.toLowerCase() === p.brand.toLowerCase() ||
    p.brand === 'Multimarca' ||
    p.model.toLowerCase().includes(vehicle.model.toLowerCase())
  );

  return (
    <div className="product-tabs-container">
      {/* Barra de pestañas - Conforme a la Imagen 1 */}
      <div className="product-tabs-nav" role="tablist" aria-label="Información técnica del componente" onKeyDown={onTabKey}>
        {TABS.map(([id,label])=>(
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            aria-controls={`panel-${id}`}
            tabIndex={activeTab === id ? 0 : -1}
            className={`tab-btn ${activeTab === id ? 'active' : ''}`}
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Contenido de las pestañas */}
      <div className="product-tabs-content">
        {/* PESTAÑA 1: ESPECIFICACIONES TÉCNICAS (Réplica idéntica a la Imagen 1) */}
        {activeTab === 'specs' && (
          <div className="tab-pane active" role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`} tabIndex={0}>
            <div className="specs-header">
              <h3>Datos Físicos y de Composición</h3>
              <p className="specs-subtitle">Materiales de precisión certificados en banco técnico de Eggenfelden.</p>
            </div>

            <div className="tablewrap specs-table-wrap" tabIndex={0} role="region" aria-label="Tabla técnica desplazable">
              <table className="specs-table">
                <thead>
                  <tr>
                    <th scope="col">PARÁMETRO TÉCNICO</th>
                    <th scope="col">VALOR MEDIDO</th>
                    <th scope="col">DETALLE CONSTRUCTIVO</th>
                  </tr>
                </thead>
                <tbody>
                  {technicalSpecs.map(row => (
                    <tr key={row.param}>
                      <th scope="row" className="param-name">{row.param}</th>
                      <td className="param-value">{row.value}</td>
                      <td className="param-detail">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="box-includes-bar">
              <strong>Incluido en la caja:</strong>
              <span><Icon name="check"/> Componente seleccionado</span>
              <span><Icon name="file"/> Instrucciones de montaje</span>
              <span><Icon name="shield"/> Documentación de homologación</span>
              <span><Icon name="wrench"/> Certificado de garantía Kerscher</span>
            </div>
          </div>
        )}

        {/* PESTAÑA 2: HOMOLOGACIÓN Y DOCUMENTACIÓN (PDF) */}
        {activeTab === 'docs' && (
          <div className="tab-pane active" role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`} tabIndex={0}>
            <div className="specs-header">
              <h3>Homologación y Documentación Oficial (PDF)</h3>
              <p className="specs-subtitle">
                Descarga las certificaciones y fichas de homologación requeridas para circular legalmente y superar la ITV.
              </p>
            </div>

            <div className="pdf-cards-grid">
              <div className="pdf-card">
                <div className="pdf-card-badge">OFICIAL TÜV / ABE</div>
                <h4>Certificado de Homologación TÜV / ABE</h4>
                <p className="pdf-card-desc">
                  Dictamen emitido por TÜV Automotive y la Autoridad Federal Alemana (KBA). Válido para ITV en España y la Unión Europea.
                </p>
                <div className="pdf-meta">
                  <span>Referencia: TÜV-{p.ref}-KBA</span>
                  <span>Formato: PDF de demostración</span>
                </div>
                <button
                  type="button"
                  className="button dark full"
                  onClick={() => handleDownloadPdf('tuv')}
                >
                  <Icon name="download"/> Descargar certificado TÜV
                </button>
              </div>

              <div className="pdf-card">
                <div className="pdf-card-badge">CALIDAD CE</div>
                <h4>Declaración de Conformidad CE de Materiales</h4>
                <p className="pdf-card-desc">
                  Acreditación de control de calidad bajo normativa europea ISO 9001 y directiva de seguridad de vehículos 2007/46/CE.
                </p>
                <div className="pdf-meta">
                  <span>Referencia: DOC-CE-{p.ref}</span>
                  <span>Sello de laboratorio Eggenfelden</span>
                </div>
                <button
                  type="button"
                  className="button dark full"
                  onClick={() => handleDownloadPdf('ce')}
                >
                  <Icon name="download"/> Descargar declaración CE
                </button>
              </div>

              <div className="pdf-card">
                <div className="pdf-card-badge">TALLER & REFORMA</div>
                <h4>Ficha de Reforma e Instalación para ITV</h4>
                <p className="pdf-card-desc">
                  Hoja técnica con tolerancias de cotas y cargas para facilitar la redacción del certificado de taller o proyecto de reforma.
                </p>
                <div className="pdf-meta">
                  <span>Referencia: INST-ITV-{p.ref}</span>
                  <span>Incluye plantilla de firma de taller</span>
                </div>
                <button
                  type="button"
                  className="button dark full"
                  onClick={() => handleDownloadPdf('guide')}
                >
                  <Icon name="download"/> Descargar ficha técnica ITV
                </button>
              </div>
            </div>

            <div className="legal-notice-box">
              <strong>Cómo legalizar esta pieza en la ITV española</strong>
              <p>
                1. Instala el componente en un taller cualificado y solicita el <em>Certificado de Taller</em>.<br/>
                2. Adjunta el <em>Certificado TÜV / ABE</em> que descargas aquí arriba.<br/>
                3. En suspensiones roscadas o llantas con variación de vía &gt; 30 mm, presenta la documentación para anotación en ficha técnica.
              </p>
            </div>
          </div>
        )}

        {/* PESTAÑA 3: MATRIZ DE COMPATIBILIDAD */}
        {activeTab === 'matrix' && (
          <div className="tab-pane active" role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`} tabIndex={0}>
            <div className="specs-header">
              <h3>Matriz de Compatibilidad y Ajuste de Chasis</h3>
              <p className="specs-subtitle">
                Comprueba las plataformas y generaciones de vehículos garantizadas para este componente.
              </p>
            </div>

            {/* Comprobador con el vehículo activo del usuario */}
            <div className={`vehicle-check-banner ${isVehicleMatched ? 'match' : ''}`}>
              <div className="vehicle-check-icon"><Icon name={isVehicleMatched ? 'check' : 'car'}/></div>
              <div>
                <strong>
                  {vehicle
                    ? `Vehículo en tu perfil: ${vehicle.brand} ${vehicle.model} (${vehicle.year})`
                    : 'Sin vehículo seleccionado'}
                </strong>
                <p>
                  {vehicle
                    ? isVehicleMatched
                      ? 'Compatibilidad indicada: este componente tiene ajuste previsto para tu modelo.'
                      : 'Este componente está orientado principalmente a ' + p.brand + ' ' + p.model + '. Verifica el anclaje antes de comprar.'
                    : 'Selecciona tu vehículo en la cabecera para comprobar la compatibilidad automáticamente.'}
                </p>
              </div>
              <button
                type="button"
                className="light"
                onClick={() => setModal('vehicle')}
              >
                {vehicle ? 'Cambiar vehículo' : 'Seleccionar vehículo'}
              </button>
            </div>

            {/* Buscador dentro de la matriz */}
            <div className="matrix-search">
              <label htmlFor="matrix-search-input" className="sr">Buscar en matriz de compatibilidad</label>
              <input
                id="matrix-search-input"
                type="search"
                value={matrixFilter}
                onChange={e => setMatrixFilter(e.target.value)}
                placeholder="Filtrar por chasis, motor o generación (ej: Golf, E46, W117, TSI, Quattro...)"
              />
            </div>

            <div className="tablewrap" tabIndex={0} role="region" aria-label="Tabla técnica desplazable">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th scope="col">VEHÍCULO / GENERACIÓN</th>
                    <th scope="col">CHASIS / AÑO</th>
                    <th scope="col">MOTORIZACIÓN</th>
                    <th scope="col">TIPO DE AJUSTE</th>
                    <th scope="col">NOTAS TÉCNICAS</th>
                  </tr>
                </thead>
                <tbody>
                  {compatibilityRows.map((row, idx) => (
                    <tr key={idx}>
                      <th scope="row"><strong>{row.vehicle}</strong></th>
                      <td>{row.chassis}</td>
                      <td>{row.engine}</td>
                      <td>
                        <span className="fit-badge">{row.fitType}</span>
                      </td>
                      <td><small>{row.notes}</small></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="matrix-guarantee">
              <strong>Compromiso Kerscher Tuning:</strong> Si al recibir la pieza identificas cualquier divergencia técnica con las cotas especificadas, dispones de cambio y soporte técnico inmediato.
            </div>
          </div>
        )}

        {/* PESTAÑA 4: GUÍA DE MONTAJE */}
        {activeTab === 'guide' && (
          <div className="tab-pane active" role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`} tabIndex={0}>
            <div className="specs-header">
              <h3>Guía Técnica de Montaje e Instalación</h3>
              <p className="specs-subtitle">
                Procedimiento paso a paso recomendado por los ingenieros de Kerscher para un montaje seguro y duradero.
              </p>
            </div>

            {/* Resumen rápido de montaje */}
            <div className="install-stats-grid">
              <div className="install-stat">
                <span className="stat-label">Dificultad</span>
                <strong className="stat-val">Nivel medio</strong>
                <small>Taller o aficionado con herramientas</small>
              </div>
              <div className="install-stat">
                <span className="stat-label">Tiempo estimado</span>
                <strong className="stat-val">45–90 min</strong>
                <small>Según elevación y acceso</small>
              </div>
              <div className="install-stat">
                <span className="stat-label">Herramientas clave</span>
                <strong className="stat-val">Llave dinamométrica</strong>
                <small>Vasos 17/19 mm, fijador Loctite 243</small>
              </div>
            </div>

            {/* Pasos de montaje detallados */}
            <div className="install-steps">
              <div className="step-card">
                <span className="step-num">01</span>
                <div>
                  <h4>Preparación, seguridad y elevación</h4>
                  <p>
                    Inmoviliza el vehículo sobre una superficie plana y nivelada. Engrana la marcha o parking
                    y calza las ruedas del eje opuesto. Afloja los tornillos media vuelta antes de elevar con
                    gato hidráulico y asegura siempre el coche con borriquetas de seguridad certificadas.
                  </p>
                </div>
              </div>

              <div className="step-card">
                <span className="step-num">02</span>
                <div>
                  <h4>Desmontaje y limpieza de superficies de apoyo</h4>
                  <p>
                    Retira el componente de fábrica con precaución de no dañar el cableado de sensores ABS,
                    latiguillos o grapas plásticas. Limpia rigurosamente el buje con un cepillo metálico
                    y limpiafrenos para retirar óxido o carbonilla que pueda provocar alabeo.
                  </p>
                </div>
              </div>

              <div className="step-card">
                <span className="step-num">03</span>
                <div>
                  <h4>Prueba en seco previa (Dry-Fit)</h4>
                  <p>
                    Presenta la nueva pieza Kerscher sin apretar a fondo la tornillería. Gira la dirección
                    de tope a tope y comprueba que exista una distancia mínima de 3 a 5 mm con las pinzas de freno,
                    tirantes de suspensión, conductos y los pasos de rueda.
                  </p>
                </div>
              </div>

              <div className="step-card">
                <span className="step-num">04</span>
                <div>
                  <h4>Fijación con pares de apriete certificados</h4>
                  <p>
                    Apreta siempre en forma de estrella o en cruz. Utiliza una llave dinamométrica ajustada
                    a los valores reglamentarios: <strong>120 Nm</strong> para tornillos de rueda M14 (110 Nm en M12),
                    <strong>80 Nm</strong> en fijaciones inferiores de mangueta, y <strong>20 Nm</strong> en tornillería M8 de aerodinámica.
                  </p>
                </div>
              </div>

              <div className="step-card">
                <span className="step-num">05</span>
                <div>
                  <h4>Alineación de dirección y reapriete obligatorio</h4>
                  <p>
                    Baja el vehículo al suelo. En componentes de suspensión o ensanche de vías, realiza un
                    alineado de cotas de dirección (caída y convergencia). <em>Es fundamental realizar un reapriete de comprobación a los 50 km de rodaje.</em>
                  </p>
                </div>
              </div>
            </div>

            <div className="guide-actions">
              <button
                type="button"
                className="button dark"
                onClick={() => handleDownloadPdf('guide')}
              >
                <Icon name="download"/> Descargar manual de montaje
              </button>
              <button
                type="button"
                className="light"
                onClick={() => setModal('help')}
              >
                Consultar términos técnicos en el Glosario
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
