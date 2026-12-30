import { useEffect, useRef } from 'react'
import Icon from '../Icons'
import Modal from '../Modal'
import { whatsappLink } from '../../config'
import {
  categoryName,
  formatAddress,
  formatCity,
  formatPhoneBR,
  mapsUrl,
  partnerInitials,
  partnerWhatsappMessage,
} from '../../data/partners'
import { partnerParams, track } from '../../analytics'

export function Logo({ partner, size = 'md' }) {
  return (
    <span className={`plogo plogo--${size}`} style={partner.logoBg ? { background: partner.logoBg } : undefined}>
      {partner.logo ? (
        <img src={partner.logo} alt={`Logo ${partner.shortName || partner.name}`} loading="lazy" />
      ) : (
        <span className="plogo__mono" aria-hidden="true">
          {partnerInitials(partner)}
        </span>
      )}
    </span>
  )
}

export function PartnerCard({ partner, onOpen }) {
  const ref = useRef(null)

  // Visualização do parceiro: conta uma vez por visita, quando o cartão aparece na tela.
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          track('partner_view', partnerParams(partner))
          io.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [partner])

  return (
    <article className="pcard" ref={ref}>
      <Logo partner={partner} />
      <div className="pcard__body">
        <p className="pcard__cat">{categoryName(partner.category)}</p>
        <h3 className="pcard__name">{partner.name}</h3>
        <p className="pcard__text">{partner.summary}</p>
      </div>
      <button type="button" className="btn btn--outline btn--sm pcard__btn" onClick={() => onOpen(partner)}>
        Conheça o parceiro
        <Icon name="arrow" size={16} />
        <span className="sr-only"> {partner.shortName || partner.name}</span>
      </button>
    </article>
  )
}

export function PartnerModal({ partner, onClose }) {
  const p = partner
  const params = p ? partnerParams(p) : {}
  const address = p ? formatAddress(p.address) : ''
  const city = p ? formatCity(p.address) : ''
  const maps = p ? mapsUrl(p) : ''
  const wa = p?.whatsapp ? whatsappLink(partnerWhatsappMessage(p), p.whatsapp) : ''
  const hasRight = p && (p.benefits?.length > 0 || p.services?.length > 0)

  return (
    <Modal open={!!p} onClose={onClose} labelledBy="partner-title" className="modal--partner">
      {p && (
        <>
          <header className="pmodal__head">
            <Logo partner={p} size="lg" />
            <div>
              {p.kind && <p className="eyebrow">{p.kind}</p>}
              <h3 id="partner-title" className="pmodal__title">
                {p.name}
              </h3>
            </div>
          </header>

          {p.photos?.length > 0 && (
            <ul className="pmodal__photos" aria-label="Fotos do estabelecimento">
              {p.photos.map((ph, i) => (
                <li key={i}>
                  <img src={ph.src} alt={ph.alt} loading="lazy" />
                </li>
              ))}
            </ul>
          )}

          {p.description && <p className="pmodal__desc">{p.description}</p>}

          <div className={`pmodal__cols ${hasRight ? '' : 'pmodal__cols--one'}`}>
            <section>
              <h4 className="pmodal__h">Contato e localização</h4>
              <ul className="contacts">
                {address && (
                  <li>
                    <Icon name="pin" size={20} />
                    <a
                      href={maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track('partner_location_click', { ...params, source: 'address' })}
                    >
                      {address}
                      {city && (
                        <>
                          <br />
                          {city}
                        </>
                      )}
                      <span className="sr-only"> (abre no Google Maps, em nova aba)</span>
                    </a>
                  </li>
                )}
                {p.phone && (
                  <li>
                    <Icon name="phone" size={20} />
                    <a href={`tel:+55${p.phone.replace(/\D/g, '').replace(/^55/, '')}`} onClick={() => track('partner_phone_click', params)}>
                      {formatPhoneBR(p.phone)}
                    </a>
                  </li>
                )}
                {p.whatsapp && (
                  <li>
                    <Icon name="whatsapp" size={20} />
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${formatPhoneBR(p.whatsapp)} (abre em nova aba)`}
                      onClick={() => track('partner_whatsapp_click', { ...params, source: 'number' })}
                    >
                      {formatPhoneBR(p.whatsapp)}
                    </a>
                  </li>
                )}
                {p.hours && (
                  <li>
                    <Icon name="calendar" size={20} />
                    <span>{p.hours}</span>
                  </li>
                )}
                {p.email && (
                  <li>
                    <Icon name="mail" size={20} />
                    <a href={`mailto:${p.email}`} onClick={() => track('partner_email_click', params)}>
                      {p.email}
                    </a>
                  </li>
                )}
                {p.instagram && (
                  <li>
                    <Icon name="instagram" size={20} />
                    <a
                      href={p.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track('partner_social_click', { ...params, network: 'instagram' })}
                    >
                      @{p.instagram.replace(/\/+$/, '').split('/').pop()}
                      <span className="sr-only"> (Instagram, abre em nova aba)</span>
                    </a>
                  </li>
                )}
                {p.website && (
                  <li>
                    <Icon name="globe" size={20} />
                    <a href={p.website} target="_blank" rel="noopener noreferrer" onClick={() => track('partner_website_click', params)}>
                      Site<span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </li>
                )}
              </ul>
            </section>

            {hasRight && (
              <div className="pmodal__stack">
                {p.benefits?.length > 0 && (
                  <section>
                    <h4 className="pmodal__h">Benefícios e diferenciais</h4>
                    <ul className="checklist">
                      {p.benefits.map((b) => (
                        <li key={b}>
                          <Icon name="check" size={18} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {p.services?.length > 0 && (
                  <section>
                    <h4 className="pmodal__h">Serviços oferecidos</h4>
                    <ul className="checklist">
                      {p.services.map((s) => (
                        <li key={s}>
                          <Icon name="check" size={18} />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}
          </div>

          <div className="pmodal__cta">
            {wa && (
              <a
                className="btn btn--primary pmodal__wa"
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('partner_whatsapp_click', { ...params, source: 'button' })}
              >
                <Icon name="whatsapp" size={22} />
                Chamar no WhatsApp
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
            {maps && (
              <a
                className="btn btn--outline"
                href={maps}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('partner_location_click', { ...params, source: 'button' })}
              >
                <Icon name="pin" size={20} />
                Ver no Google Maps
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
          </div>
        </>
      )}
    </Modal>
  )
}
