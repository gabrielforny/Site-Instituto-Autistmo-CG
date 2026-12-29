import { useEffect, useRef, useState } from 'react'
import Icon from './Icons'
import Reveal from './Reveal'
import { PartnerCard, PartnerModal } from './partners/parts'
import { PARTNERS, featuredPartners } from '../data/partners'
import { partnerParams, track } from '../analytics'

// Vitrine da página inicial: parceiros em destaque num carrossel (controles só se houver o que rolar).
export default function Partners() {
  const list = featuredPartners()
  const trackRef = useRef(null)
  const [overflow, setOverflow] = useState(false)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const check = () => setOverflow(el.scrollWidth > el.clientWidth + 4)
    check()
    const ro = new ResizeObserver(check)
    ro.observe(el)
    return () => ro.disconnect()
  }, [list.length])

  const openPartner = (p) => {
    setActive(p)
    track('partner_modal_open', partnerParams(p))
  }

  // Link direto: /#parceiro-ma-team abre o modal do parceiro.
  useEffect(() => {
    const m = window.location.hash.match(/^#parceiro-(.+)$/)
    const found = m && PARTNERS.find((p) => p.id === m[1])
    if (found) openPartner(found)
  }, [])

  const scrollBy = (dir) => {
    const el = trackRef.current
    const card = el?.firstElementChild
    if (!el || !card) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section id="parceiros" className="section partners">
      <div className="container phome">
        <div className="phome__head">
          <Reveal as="p" className="eyebrow">
            Parceiros
          </Reveal>
          <Reveal as="h2" className="h2" delay={80}>
            Quem caminha junto com o Instituto.
          </Reveal>
          <Reveal as="p" className="sec-head__lead" delay={140}>
            Clínicas, espaços esportivos e empresas que acolhem famílias e apoiam a inclusão em Campo Grande.
          </Reveal>
          <Reveal className="phome__cta" delay={180}>
            <a className="btn btn--primary" href="/parceiros/" onClick={() => track('partner_list_cta_click', { origin: 'home' })}>
              Conheça todos os nossos parceiros
              <Icon name="arrow" size={18} />
            </a>
          </Reveal>
        </div>

        <Reveal className="pcarousel" delay={120}>
          <div
            ref={trackRef}
            className="pcarousel__track"
            role="group"
            aria-roledescription="carrossel"
            aria-label="Parceiros em destaque"
            tabIndex={overflow ? 0 : undefined}
          >
            {list.map((p) => (
              <PartnerCard key={p.id} partner={p} onOpen={openPartner} />
            ))}
          </div>
          {overflow && (
            <div className="pcarousel__nav">
              <button type="button" onClick={() => scrollBy(-1)} aria-label="Parceiros anteriores">
                <Icon name="arrow" size={20} className="flip" />
              </button>
              <button type="button" onClick={() => scrollBy(1)} aria-label="Próximos parceiros">
                <Icon name="arrow" size={20} />
              </button>
            </div>
          )}
        </Reveal>
      </div>

      <PartnerModal partner={active} onClose={() => setActive(null)} />
    </section>
  )
}
