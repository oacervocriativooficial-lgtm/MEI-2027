const bonusCovers = [
  { number: 'BÔNUS 1', title: 'Planilha de Controle de Faturamento e Despesas', format: 'XLSX', tone: 'cover-green' },
  { number: 'BÔNUS 2', title: 'Calendário Visual de Obrigações do MEI', format: 'PDF', tone: 'cover-yellow' },
  { number: 'BÔNUS 3', title: 'Checklist Mensal do MEI Organizado', format: 'PDF', tone: 'cover-blue' },
  { number: 'BÔNUS 4', title: 'Guia Rápido dos Portais Oficiais do MEI', format: 'PDF COM LINKS', tone: 'cover-white' },
]

export function ProductMockup({ priority = false }: { priority?: boolean }) {
  return (
    <div className="product-art">
      <img
        className="product-mockup-image"
        src="/mei-product-mockup.webp"
        alt="Mockup do guia MEI 2027 com 80 fichas ilustradas em computador, tablet e celular, além dos quatro bônus do plano completo."
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </div>
  )
}

export function SheetPlaceholder({ index }: { index: number }) {
  return (
    <div className="sheet-placeholder" aria-label={`Espaço substituível para a ficha MEI ${index}`}>
      <div className="sheet-paper">
        <span className="sheet-index">FICHA {String(index).padStart(2, '0')}</span>
        <span className="sheet-mark" aria-hidden="true" />
        <span className="sheet-label">IMAGEM REAL<br />A INSERIR</span>
        <span className="sheet-footer">ESPAÇO SUBSTITUÍVEL</span>
      </div>
    </div>
  )
}

export const meiBonus = bonusCovers
