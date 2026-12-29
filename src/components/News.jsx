import { useEffect, useState } from 'react'
import Icon from './Icons'
import Modal from './Modal'
import Reveal from './Reveal'
import { formatDateBR, newsSorted } from '../data/news'
import { track } from '../analytics'

function Article({ item, onClose }) {
  return (
    <Modal open={!!item} onClose={onClose} labelledBy="news-title" className="modal--news">
      {item && (
        <article className="nmodal">
          <img className="nmodal__img" src={item.image} alt={item.imageAlt} decoding="async" />
          <div className="nmodal__body">
            <p className="ntag">
              {item.type} · <time dateTime={item.date}>{formatDateBR(item.date)}</time>
            </p>
            <h3 id="news-title" className="nmodal__title">
              {item.title}
            </h3>
            {item.body.map((par, i) => (
              <p key={i}>{par}</p>
            ))}
          </div>
        </article>
      )}
    </Modal>
  )
}

export default function News() {
  const list = newsSorted()
  const [active, setActive] = useState(null)

  const open = (item) => {
    setActive(item)
    track('news_open', { news_id: item.id, news_type: item.type })
  }

  // Link direto: /#noticia-<id>
  useEffect(() => {
    const m = window.location.hash.match(/^#noticia-(.+)$/)
    const found = m && list.find((n) => n.id === m[1])
    if (found) setActive(found)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section id="noticias" className="section news">
      <div className="container">
        <div className="sec-head">
          <div>
            <Reveal as="p" className="eyebrow">
              Notícias e eventos
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              O que está acontecendo no Instituto.
            </Reveal>
          </div>
        </div>

        <ul className="ngrid">
          {list.map((n, i) => (
            <Reveal as="li" key={n.id} delay={i * 80}>
              <article className="ncard">
                <button type="button" className="ncard__img" onClick={() => open(n)} tabIndex={-1} aria-hidden="true">
                  <img src={n.thumb} alt="" width="900" height="600" loading="lazy" decoding="async" />
                </button>
                <div className="ncard__body">
                  <p className="ntag">
                    {n.type} · <time dateTime={n.date}>{formatDateBR(n.date)}</time>
                  </p>
                  <h3 className="ncard__title">{n.title}</h3>
                  <p className="ncard__text">{n.summary}</p>
                  <button type="button" className="btn btn--link ncard__more" onClick={() => open(n)}>
                    Ler notícia completa
                    <Icon name="arrow" size={16} />
                    <span className="sr-only">: {n.title}</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>

      <Article item={active} onClose={() => setActive(null)} />
    </section>
  )
}
