import {useShop} from '../store';

export default function PdfViewerModal() {
  const {activePdf, setModal, closePdfModal} = useShop();

  if (!activePdf) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadFile = () => {
    const blob = new Blob([activePdf.content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePdf.ref || 'Kerscher_Documento'}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="pdf-viewer-dialog">
      <div className="dialog-head">
        <div>
          <span className="dialog-eyebrow">DOCUMENTO OFICIAL TÉCNICO KERSCHER</span>
          <h2 id="dialog-title">{activePdf.title}</h2>
          <small className="dialog-ref">Dictamen / Ref: {activePdf.ref}</small>
        </div>
        <button type="button" className="close-btn" onClick={closePdfModal} aria-label="Cerrar documento">
          ×
        </button>
      </div>

      <div className="pdf-document-paper">
        <div className="doc-watermark">KERSCHER</div>
        <div className="doc-header">
          <div className="doc-brand">
            <strong>KERSCHER TUNING GMBH</strong>
            <span>Schrannenweg 2 · 84307 Eggenfelden · Alemania</span>
            <span>Tel: +49 (0) 8721 969-0 · info@kerscher-tuning.de</span>
          </div>
          <div className="doc-seal">
            <span className="seal-text">PRÜFSTELLE</span>
            <strong>TÜV / KBA</strong>
            <span className="seal-year">DE-BY-1982</span>
          </div>
        </div>

        <hr className="doc-divider"/>

        <div className="doc-body">
          <pre>{activePdf.content}</pre>
        </div>

        <div className="doc-footer">
          <div className="signature-box">
            <span>Firma y sello técnico autorizado:</span>
            <strong>Dipl.-Ing. H. Kerscher</strong>
            <small>Jefe de Homologación e Ingeniería Automotriz</small>
          </div>
          <div className="doc-verification">
            <span>Código de verificación: <strong>{activePdf.ref}</strong></span>
            <small>Documento emitido para inspección técnica oficial (ITV / TÜV / MOT).</small>
          </div>
        </div>
      </div>

      <div className="dialog-footer">
        <button type="button" className="light" onClick={closePdfModal}>
          Cerrar
        </button>
        <button type="button" className="light" onClick={handlePrint}>
          🖨️ Imprimir documento
        </button>
        <button type="button" className="button orange-btn" onClick={handleDownloadFile}>
          📥 Guardar archivo (.txt / .pdf)
        </button>
      </div>
    </div>
  );
}
