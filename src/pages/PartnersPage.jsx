import { useEffect, useState } from 'react'
import Shell from './Shell'
import Icon from '../components/Icons'
import { PartnerCard, PartnerModal } from '../components/partners/parts'
import { PARTNERS, partnersByCategory } from '../data/partners'
import { partnerParams, track } from '../analytics'

export default function PartnersPage() {
  const cats = partnersByCategory()
  const initial = new URLSearchParams(location.search).get('categoria')
  const [filter, setFilter] = useState(cats.some((c) => c.id === initial) ? initial : 'todas')
  const [active, setActive] = useState(null)

  const openPartner = (p) => {
    setActive(p)
    track('partner_modal_open', partnerParams(p))
  }

  useEffect(() => {
    const m = window.location.hash.match(/^#parceiro-(.+)$/)
    const found = m && PARTNERS.find((p) => p.id === m[1])
    if (found) openPartner(found)
  }, [])

  const choose = (id) => {
    setFilter(id)
    track('partner_filter_select', { category: id })
    const url = new URL(location.href)
    if (id === 'todas') url.searchParams.delete('categoria')
    else url.searchParams.set('categoria', id)
    history.replaceState(null, '', url)
  }

  const shown = filter === 'todas' ? cats : cats.filter((c) => c.id === filter)
  const chips = [{ id: 'todas', name: 'Todos', count: PARTNERS.length }, ...cats.map((c) => ({ id: c.id, name: c.name, count: c.partners.length }))]

  return (
    <Shell>
      <section className="container ppage">
        <nav className="crumbs" aria-label="Você está em">
          <a href="/">Início</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Parceiros</span>
        </nav>

        <header className="ppage__head">
          <p className="eyebrow">Parceiros</p>
          <h1 className="ppage__title">Quem caminha junto com o Instituto.</h1>
          <p className="ppage__lead">
            Clínicas, espaços esportivos e empresas que acolhem famílias e apoiam a inclusão em Campo Grande.
            Conheça cada parceiro e fale diretamente com ele.
          </p>
          <a className="btn btn--primary" href="/participe/parceiro/" onClick={() => track('partner_cta_click', { origin: 'page' })}>
            <Icon name="handshake" size={22} />
            Quero ser parceiro
          </a>
        </header>

        <div className="pfilters" role="group" aria-label="Filtrar parceiros por categoria">
          {chips.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={filter === c.id} onClick={() => choose(c.id)}>
              {c.name}
              <span className="chip__count">{c.count}</span>
            </button>
          ))}
        </div>

        <div className="pcatsec-list" aria-live="polite">
          {shown.map((c) => (
            <section key={c.id} className="pcatsec" aria-labelledby={`cat-${c.id}`}>
              <h2 id={`cat-${c.id}`} className="pcatsec__title">
                {c.name}
              </h2>
              <p className="pcatsec__desc">{c.description}</p>
              {c.partners.length ? (
                <div className="pgrid">
                  {c.partners.map((p) => (
                    <PartnerCard key={p.id} partner={p} onOpen={openPartner} />
                  ))}
                </div>
              ) : (
                <div className="pcat__empty">
                  <p>Novos parceiros desta categoria serão apresentados aqui. A sua clínica pode ser a próxima.</p>
                  <a className="btn btn--outline btn--sm" href="/participe/parceiro/" onClick={() => track('partner_cta_click', { origin: c.id })}>
                    Quero ser parceiro
                  </a>
                </div>
              )}
            </section>
          ))}
        </div>

        <aside className="pbanner">
          <div>
            <h2>Seu negócio também pode caminhar com a gente.</h2>
            <p>Seja parceiro, patrocine a Caminhada ou divulgue seu estabelecimento para as famílias da região.</p>
          </div>
          <a className="btn btn--white" href="/participe/parceiro/" onClick={() => track('partner_cta_click', { origin: 'banner' })}>
            Falar com o Instituto
            <Icon name="arrow" size={18} />
          </a>
        </aside>
      </section>

      <PartnerModal partner={active} onClose={() => setActive(null)} />
    </Shell>
  )
}
