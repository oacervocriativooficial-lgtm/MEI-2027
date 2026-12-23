'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Check, CheckCircle2, Gift, ShieldCheck, TriangleAlert } from 'lucide-react'
import { ProductMockup } from '@/components/mei-product-art'

const avatars = [
  'https://pronunciafaciljapones.vercel.app/images/aluno-01.webp',
  'https://pronunciafaciljapones.vercel.app/images/aluna-02.webp',
  'https://pronunciafaciljapones.vercel.app/images/aluna-03.webp',
  'https://pronunciafaciljapones.vercel.app/images/aluno-04.webp',
  'https://pronunciafaciljapones.vercel.app/images/aluna-05.webp',
]

const topics = [
  'Novo limite de faturamento',
  'Faturamento, registros e excesso de receita',
  'DAS, CBS e IBS em 2027',
  'Notas fiscais e documentação das vendas',
  'Contratação de empregados',
  'Perdão de débitos elegíveis',
  'Retorno ao MEI em 2027',
  'Declaração e organização da virada do ano',
]

const identityCards = [
  ['Você lê sobre as mudanças e termina com mais dúvidas', 'Veja as informações organizadas por assunto, com explicações diretas e exemplos.'],
  ['Você se confunde com faturamento, despesas e lucro', 'Entenda a diferença e veja como separar as informações no controle do negócio.'],
  ['Você tem dúvidas sobre DAS, notas e declaração', 'Consulte as fichas e encontre os cuidados e os próximos passos de cada assunto.'],
  ['Você aprende melhor com imagens', 'As ilustrações ajudam a relacionar a explicação com situações práticas.'],
  ['Você quer consultar sem ficar procurando tudo de novo', 'Abra a ficha do tema e encontre a explicação organizada em um só lugar.'],
]

const faqItems = [
  ['Preciso entender de contabilidade para começar?', 'Não. O material usa linguagem simples, ilustrações e exemplos para facilitar a consulta. Situações específicas continuam exigindo análise adequada.'],
  ['Posso consultar pelo celular ou imprimir?', 'Sim. As fichas são digitais, em PDF, e podem ser abertas no celular, tablet ou computador. Você também pode imprimi-las.'],
  ['O que está incluso no acesso?', 'O básico de R$ 17,00 inclui as 80 fichas ilustradas. O completo de R$ 27,90 inclui as mesmas fichas e os quatro bônus apresentados na página.'],
  ['Funciona sem internet?', 'Depois de baixar os arquivos, você pode consultar o PDF sem internet. Links e serviços oficiais online precisam de conexão.'],
  ['Como recebo o material?', 'Após a confirmação do pagamento, você recebe as instruções pelo canal informado na compra. Os arquivos disponíveis correspondem ao plano escolhido.'],
  ['Como funciona a garantia?', 'Você pode conhecer o material durante 7 dias. Se decidir que não é para você, solicite o reembolso dentro desse prazo.'],
]

const testimonials = [
  { src: '/images/depoimentos/camila.webp', alt: 'Conversa de WhatsApp com Camila mostrando fichas impressas sobre a mesa e elogiando a leitura dos exemplos' },
  { src: '/images/depoimentos/juliana.webp', alt: 'Conversa de WhatsApp com Juliana mostrando a ficha 14 impressa e contando que está gostando do material' },
  { src: '/images/depoimentos/andre.webp', alt: 'Conversa de WhatsApp com André mostrando fichas impressas ao lado do computador' },
  { src: '/images/depoimentos/rafael.webp', alt: 'Conversa de WhatsApp com Rafael mostrando duas fichas impressas sobre faturamento' },
]

function OfferBar() {
  const [today, setToday] = useState('')
  useEffect(() => {
    setToday(new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date()))
  }, [])
  return <div className="offer-bar"><span aria-label="Atenção" className="offer-warning" role="img"><TriangleAlert aria-hidden="true" /></span><span>Essa oferta vai se encerrar no dia </span><time suppressHydrationWarning>{today}</time></div>
}

function SectionHeading({ eyebrow, tag, title, description }: { eyebrow?: string; tag?: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="handwritten">{eyebrow}</p>}
      {tag && <span className="section-tag">{tag}</span>}
      <h2 className="font-serif">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function CTA({ children, href = '#preco', variant = 'primary' }: { children: React.ReactNode; href?: string; variant?: 'primary' | 'subtle' }) {
  return <a className={`cta cta-${variant}`} href={href}>{children}<ArrowRight aria-hidden="true" /></a>
}

function AvatarProof() {
  return (
    <div className="avatar-proof">
      <div className="avatar-stack" aria-label="Cinco fotografias de alunos">
        {avatars.map((src, index) => <img key={src} src={src} alt="" loading="lazy" width="36" height="36" />)}
      </div>
      <strong>+580 alunos satisfeitos!</strong>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-identification">MEI 2027 em Fichas</p>
          <h1 className="font-serif" id="hero-title"><span className="hero-title-line">Entenda as mudanças do MEI</span>{' '}<span className="hero-title-line">em 2027 com <strong>80 fichas ilustradas</strong></span>{' '}<span className="hero-title-line">sobre faturamento, impostos</span>{' '}<span className="hero-title-line">e obrigações do seu negócio.</span></h1>
          <div className="hero-media"><ProductMockup priority /></div>
          <p className="hero-description">Um material visual de consulta sobre faturamento, contratação, DAS, notas fiscais e declaração anual, com exemplos práticos e orientações para saber quais regras seguir e como cumprir suas obrigações em 2027.</p>
          <CTA>Quero minhas 80 fichas do MEI</CTA>
          <p className="hero-security"><ShieldCheck aria-hidden="true" />Compra segura · 7 dias de garantia</p>
          <AvatarProof />
        </div>
      </div>
    </section>
  )
}

const sheetsTop = [
  ['01', 'Qual é o limite do MEI em 2027?'],
  ['06', 'Abri meu MEI no meio do ano: qual é meu limite?'],
  ['10', 'R$ 110 mil ou R$ 140 mil: qual valor usar?'],
  ['14', 'Todo Pix recebido é faturamento?'],
  ['24', 'Vou pagar uma porcentagem sobre cada venda?'],
  ['25', 'Como conferir o valor do meu DAS de 2027?'],
]

const sheetsBottom = [
  ['31', 'O que muda nas regras de documento fiscal?'],
  ['41', 'Quantos empregados o MEI pode ter em 2027?'],
  ['54', 'O perdão apaga todo DAS atrasado?'],
  ['58', 'Que pagamentos preciso manter em dia?'],
  ['61', 'Quem pode retornar ao MEI em 2027?'],
  ['71', 'A declaração entregue em 2027 informa qual ano?'],
]

function MovingSheets({ sheets, reverse = false }: { sheets: string[][]; reverse?: boolean }) {
  const loop = [...sheets, ...sheets, ...sheets, ...sheets]
  return (
    <div className={`sheet-marquee${reverse ? ' sheet-marquee-reverse' : ''}`} aria-label={reverse ? 'Segunda faixa de prévias das fichas' : 'Primeira faixa de prévias das fichas'}>
      <div className="sheet-track">
        {loop.map(([number, title], position) => (
          <figure className="sheet-image" key={`${number}-${position}`} aria-hidden={position >= sheets.length ? true : undefined}>
            <img src={`/images/fichas/ficha-${number}.webp`} alt={`Ficha ${number}: ${title}`} width={1024} height={1536} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </div>
  )
}

function InsideSection() {
  return (
    <section className="inside section-blue" aria-labelledby="inside-title">
      <SectionHeading eyebrow="Conheça o material" tag="Prévia das páginas" title="Veja como o material é por dentro" description="Fichas ilustradas e organizadas por assunto, com explicações simples, exemplos práticos e próximos passos para ajudar você a consultar as regras e organizar a rotina do MEI." />
      <div className="sheet-bands"><MovingSheets sheets={sheetsTop} /><MovingSheets sheets={sheetsBottom} reverse /></div>
      <div className="inside-details">
        <p className="inside-count">80 fichas ilustradas em 8 blocos para entender o MEI em 2027 e consultar no dia a dia.</p>
        <h3>Encontre orientações sobre:</h3>
        <ul className="topic-list">{topics.map((topic) => <li key={topic}><Check aria-hidden="true" />{topic}</li>)}</ul>
        <p className="inside-closing">Tudo com explicações visuais, exemplos e orientações para consultar quando surgir uma dúvida na rotina do seu negócio.</p>
        <CTA>Quero minhas 80 fichas do MEI</CTA>
      </div>
    </section>
  )
}

function IdentitySection() {
  return (
    <section className="identity-section section-white" aria-labelledby="identity-title">
      <SectionHeading eyebrow="Para quem é" tag="VOCÊ SE IDENTIFICA?" title="Este material é para você se…" />
      <div className="identity-grid">
        {identityCards.map(([title, text], index) => <article className="identity-card" key={title}><span className="identity-mark" aria-hidden="true">{['🤔', '💰', '🧾', '🖼️', '🔎'][index]}</span><h3>{title}</h3><p>{text}</p></article>)}
      </div>
      <div className="problem-block">
        <h3><span>Suas dúvidas do MEI,</span> <span>organizadas em um só lugar.</span></h3>
        <p>Faturamento, DAS, notas fiscais e declaração ficam mais fáceis de acompanhar com explicações simples e exemplos visuais. As fichas reúnem esses assuntos para você esclarecer dúvidas, encontrar o próximo passo e organizar a rotina do seu negócio.</p>
      </div>
      <CTA>Quero conhecer as fichas</CTA>
    </section>
  )
}

const bonusCards = [
  { label: 'Bônus 1', title: 'Planilha de Controle de Faturamento e Despesas', image: '/images/bonus-1-planilha.webp', value: 'R$ 29,90', text: 'Campos para registrar vendas, despesas e formas de pagamento, acompanhar o faturamento acumulado e conferir os números do seu negócio.' },
  { label: 'Bônus 2', title: 'Calendário Visual de Obrigações do MEI', image: '/images/bonus-2-calendario.webp', value: 'R$ 19,90', text: 'Uma visão do ano para organizar os lembretes do DAS, dos registros e da declaração anual, sem deixar tudo para conferir na última hora.' },
  { label: 'Bônus 3', title: 'Checklist Mensal do MEI Organizado', image: '/images/bonus-3-checklist.webp', value: 'R$ 14,90', text: 'Uma lista prática para conferir receitas, documentos, comprovantes e pagamentos antes de fechar o mês.' },
  { label: 'Bônus 4', title: 'Guia Rápido dos Portais Oficiais do MEI', image: '/images/bonus-4-guia.webp', value: 'R$ 19,90', text: 'Links e caminhos de acesso para consultar o DAS, conferir sua situação no Simei, acessar a NFS-e e encontrar informações do seu cadastro.' },
]

function BonusesSection() {
  return (
    <section className="bonuses-section section-blue" aria-labelledby="bonuses-title">
      <div className="section-heading bonus-heading">
        <p className="handwritten">Extras</p>
        <span className="section-tag">BÔNUS EXCLUSIVOS</span>
        <h2 className="font-serif bonus-title" id="bonuses-title"><span>4 bônus para ajudar você a se preparar</span>{' '}<span>para as mudanças do MEI em 2027</span></h2>
        <p className="section-description bonus-description">Além das fichas, receba uma planilha de controle, um calendário de obrigações, um checklist mensal e um guia dos portais oficiais para usar no dia a dia.</p>
      </div>
      <div className="bonus-grid">
        {bonusCards.map((bonus) => <article className="bonus-card" key={bonus.label}>
          <div className="bonus-card-image"><img src={bonus.image} alt={`Capa do livro ${bonus.title}`} width={1024} height={1536} loading="lazy" /></div>
          <div className="bonus-card-copy"><span className="bonus-number">{bonus.label}</span><h3>{bonus.title}</h3><p>{bonus.text}</p><span className="bonus-value">Valor estimado: <del>{bonus.value}</del></span><span className="free-note">Grátis no plano completo</span></div>
        </article>)}
      </div>
      <CTA href="#plano-completo">Quero as fichas com os 4 bônus</CTA>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="testimonials-section section-white" aria-labelledby="testimonials-title">
      <div className="section-heading testimonials-heading">
        <span className="section-tag">DEPOIMENTOS</span>
        <h2 className="font-serif testimonials-title" id="testimonials-title">Veja o que dizem sobre o material</h2>
        <p className="section-description testimonials-description">A opinião de quem já recebeu e consultou as fichas.</p>
      </div>
      <div className="sheet-marquee testimonial-marquee" aria-label="Carrossel com prints de depoimentos de clientes">
        <div className="sheet-track testimonial-track">
          {[...testimonials, ...testimonials, ...testimonials].map((item, position) => <figure className="testimonial-slot" key={position} aria-hidden={position >= testimonials.length ? true : undefined}><img src={item.src} alt={position >= testimonials.length ? '' : item.alt} width={788} height={1600} loading="lazy" decoding="async" /></figure>)}
        </div>
      </div>
    </section>
  )
}

const basicBenefits = ['80 fichas ilustradas do MEI 2027.', 'Conteúdo organizado em 8 blocos.', 'Material digital para estudar na tela ou imprimir', 'Garantia de 7 dias.']
const completeBenefits = ['80 fichas ilustradas do MEI 2027.', 'Conteúdo organizado em 8 blocos.', 'Explicações simples e exemplos práticos.', 'Material digital para consultar ou imprimir.', 'Garantia de 7 dias.', 'Bônus 1: Planilha de Controle de Faturamento e Despesas.', 'Bônus 2: Calendário Visual de Obrigações do MEI.', 'Bônus 3: Checklist Mensal do MEI Organizado.', 'Bônus 4: Guia Rápido dos Portais Oficiais do MEI.']

function PlanBenefits({ items, complete = false }: { items: string[]; complete?: boolean }) {
  return <ul className={`plan-benefits${complete ? ' complete-benefits' : ''}`}>{items.map((item, index) => {
    const isBonus = complete && index > 4
    return <li key={item}>{isBonus ? <Gift className="bonus-gift" aria-hidden="true" /> : <CheckCircle2 aria-hidden="true" />}{item}</li>
  })}</ul>
}

const CHECKOUT_BASIC_URL = 'https://pay.cakto.com.br/pmu9yvf_1535048?sck=pagina-de-vendas'
const CHECKOUT_COMPLETE_URL = 'https://pay.cakto.com.br/36ojd6d_1534920?sck=pagina-de-vendas'

function PriceSection() {
  return (
    <section className="price-section" id="preco" aria-labelledby="price-title">
      <div className="price-inner">
        <div className="section-heading"><h2 className="font-serif price-title" id="price-title">ESCOLHA O SEU ACESSO</h2></div>
        <div className="plans-grid">
          <article className="plan-card basic-plan" aria-labelledby="basic-title">
            <span className="plan-name" id="basic-title">Plano Básico</span>
            <PlanBenefits items={basicBenefits} />
            <p className="price-prefix">POR APENAS</p>
            <div className="plan-price">R$ 17,00</div>
            <p className="payment-note">Pagamento único</p>
            <a className="checkout-link basic-checkout-trigger" href={CHECKOUT_BASIC_URL}>Quero o plano básico<ArrowRight aria-hidden="true" /></a>
            <p className="basic-offer-warning">ATENÇÃO: Logo abaixo temos uma oferta ainda mais VANTAJOSA para você! Veja <ArrowDown className="offer-arrow" aria-hidden="true" /></p>
          </article>
          <article className="plan-card complete-plan" id="plano-completo" aria-labelledby="complete-title">
            <span className="exclusive-badge"><strong>Mais vantajoso</strong></span>
            <span className="complete-label" id="complete-title">ACESSO COMPLETO</span>
            <div className="complete-mockup"><ProductMockup /></div>
            <PlanBenefits items={completeBenefits} complete />
            <p className="original-price">De <del>R$ 89,90</del></p>
            <p className="price-prefix complete-price-prefix">POR APENAS</p>
            <div className="plan-price complete-price">R$ 27,90</div>
            <p className="payment-note complete-payment-note">Pagamento único</p>
            <a className="checkout-link" href={CHECKOUT_COMPLETE_URL}>Quero o acesso completo<ArrowRight aria-hidden="true" /></a>
            <p className="complete-security"><strong>🔒 Pagamento seguro · Acesso imediato</strong></p>
          </article>
        </div>
        <div className="trust-block"><div><strong>Sua confiança é nossa prioridade.</strong><span>Compra 100% segura com criptografia SSL.</span></div></div>
      </div>
    </section>
  )
}

function GuaranteeSection() {
  return (
    <section className="guarantee-section section-white" aria-labelledby="guarantee-title">
      <img className="guarantee-seal-image" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Selo_de_Garantia_de_7_Dias_PNG_Transparente_Sem_Fundo-1-1-bPN1wICLnmtClWb6VawkdJiksyFScd.webp" alt="Selo dourado de garantia de 7 dias" width="220" height="220" />
      <h2 id="guarantee-title">Garantia de 7 dias</h2>
      <p>Você pode conhecer as fichas durante 7 dias. Se decidir que o material não é para você, solicite o reembolso dentro desse prazo.</p>
      <small><strong>Consulte as condições e o canal de solicitação da garantia</strong></small>
      <CTA>Quero conhecer as fichas</CTA>
    </section>
  )
}

function AccessSection() {
  const steps = [
    ['Faça o pedido', 'Clique no botão de compra e finalize o pedido na página de pagamento seguro.'],
    ['Receba no WhatsApp', 'Enviaremos para você o link de acesso via WhatsApp e e-mail logo após a confirmação de pagamento.'],
    ['Baixe e imprima', 'Após a confirmação do pagamento, baixe as fichas em PDF e imprima para ter as explicações e os exemplos sempre à mão.'],
  ]
  return (
    <section className="access-section section-blue" aria-labelledby="access-title">
      <SectionHeading eyebrow="Simples assim" tag="SIMPLES ASSIM" title="Como tenho acesso ao material?" />
      <div className="steps-grid">{steps.map(([title, text], index) => <article className="step-card" key={title}><span className="step-number">{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className="access-note"><h3>Acesso vitalício</h3><p>Acesse o material sempre que precisar e baixe os arquivos para consultar ou imprimir quando quiser.</p></div>
    </section>
  )
}

function FAQSection() {
  return (
    <section className="faq-section section-blue" aria-labelledby="faq-title">
      <SectionHeading eyebrow="Perguntas frequentes" title="Dúvidas frequentes" />
      <div className="faq-list">{faqItems.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      <CTA>Quero minhas 80 fichas do MEI</CTA>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <strong>MEI 2027 em Fichas</strong>
      <p>Material educativo independente. Não substitui orientação contábil individual.</p>
      <small>© {year} MEI 2027 em Fichas. Todos os direitos reservados.</small>
    </footer>
  )
}

export default function MeiLanding() {
  return <><OfferBar /><main><Hero /><InsideSection /><IdentitySection /><BonusesSection /><TestimonialsSection /><PriceSection /><GuaranteeSection /><AccessSection /><FAQSection /></main><Footer /></>
}
