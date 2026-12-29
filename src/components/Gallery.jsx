import { useEffect, useRef, useState } from 'react'
import Icon from './Icons'
import Modal from './Modal'
import Reveal from './Reveal'
import { EDITIONS, allVideos, visiblePhotos } from '../data/gallery'
import { track } from '../analytics'

const PREVIEW = 3

function Lightbox({ items, index, onIndex, onClose }) {
  const open = index !== null
  const item = open ? items[index] : null
  const touch = useRef(null)
  const go = (d) => onIndex((index + d + items.length) % items.length)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index, items.length])

  // gesto de deslizar no celular: esquerda = próxima, direita = anterior
  const onTouchStart = (e) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const onTouchEnd = (e) => {
    const t = touch.current
    touch.current = null
    if (!t || items.length < 2) return
    const dx = e.changedTouches[0].clientX - t.x
    const dy = e.changedTouches[0].clientY - t.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1)
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="lightbox-caption" className="modal--lightbox">
      {item && (
        <figure className="lightbox" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <img src={item.src} alt={item.alt} width={item.width} height={item.height} decoding="async" />
          <figcaption id="lightbox-caption" className="sr-only">
            {item.alt} (foto {index + 1} de {items.length})
          </figcaption>
          {items.length > 1 && (
            <>
              <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Foto anterior">
                <Icon name="arrow" size={24} className="flip" />
              </button>
              <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Próxima foto">
                <Icon name="arrow" size={24} />
              </button>
            </>
          )}
        </figure>
      )}
    </Modal>
  )
}

function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false)
  const ratio = video.width && video.height ? `${video.width} / ${video.height}` : '16 / 9'
  return (
    <figure className="vcard">
      <div className="vcard__media" style={{ aspectRatio: ratio }}>
        {playing && video.youtube ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : playing ? (
          <video src={video.src} poster={video.poster} controls autoPlay playsInline preload="metadata">
            {video.captions && <track kind="captions" src={video.captions} srcLang="pt-BR" label="Português" default />}
          </video>
        ) : (
          <button
            type="button"
            className="vcard__play"
            onClick={() => {
              setPlaying(true)
              track('gallery_video_play', { video_id: video.id })
            }}
          >
            {video.poster && <img src={video.poster} alt="" loading="lazy" />}
            <span className="vcard__icon">
              <Icon name="play" size={28} />
            </span>
            <span className="sr-only">Reproduzir vídeo: {video.title}</span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{video.title}</strong>
        <span>{video.edition}</span>
      </figcaption>
    </figure>
  )
}

export default function Gallery() {
  const [tab, setTab] = useState('fotos')
  const [lightbox, setLightbox] = useState(null)

  const editions = EDITIONS.map((e) => ({ ...e, shown: visiblePhotos(e) })).filter((e) => e.shown.length)
  const items = editions.flatMap((e) => e.shown.map((p) => ({ ...p, edition: e.title, editionId: e.id })))
  const videos = allVideos()

  const open = (id) => {
    const i = items.findIndex((p) => p.id === id)
    setLightbox(i)
    track('gallery_photo_open', { photo_id: id, edition_id: items[i].editionId })
  }

  const tabs = [
    { id: 'fotos', label: 'Fotos', icon: 'photo', count: items.length },
    { id: 'videos', label: 'Vídeos', icon: 'film', count: videos.length },
  ]

  return (
    <section id="galeria" className="section gallery">
      <div className="container">
        <div className="sec-head">
          <div>
            <Reveal as="p" className="eyebrow">
              Galeria
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Momentos que fazem o movimento crescer.
            </Reveal>
          </div>
          <Reveal className="tabs" delay={120}>
            <div role="tablist" aria-label="Tipo de conteúdo da galeria">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`gtab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls={`gpanel-${t.id}`}
                  tabIndex={tab === t.id ? 0 : -1}
                  className="tabs__btn"
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      const next = tab === 'fotos' ? 'videos' : 'fotos'
                      setTab(next)
                      document.getElementById(`gtab-${next}`)?.focus()
                    }
                  }}
                >
                  <Icon name={t.icon} size={20} />
                  {t.label}
                  <span className="tabs__count">{t.count}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div role="tabpanel" id="gpanel-fotos" aria-labelledby="gtab-fotos" hidden={tab !== 'fotos'}>
          {editions.map((e) => (
            <div key={e.id} className="gedition">
              <h3 className="gedition__title">{e.title}</h3>
              <ul className="gphotos">
                {e.shown.slice(0, PREVIEW).map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => open(p.id)}>
                      <img
                        src={p.thumb}
                        alt={p.alt}
                        width={p.width}
                        height={p.height}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="sr-only">Ampliar foto</span>
                    </button>
                  </li>
                ))}
              </ul>
              {e.shown.length > PREVIEW && (
                <button type="button" className="btn btn--outline gedition__more" onClick={() => open(e.shown[PREVIEW].id)}>
                  Ver mais fotos ({e.shown.length - PREVIEW})
                  <Icon name="arrow" size={18} />
                </button>
              )}
            </div>
          ))}
        </div>

        <div role="tabpanel" id="gpanel-videos" aria-labelledby="gtab-videos" hidden={tab !== 'videos'}>
          {videos.length ? (
            <div className="vgrid">
              {videos.map((v) => (
                <VideoCard key={v.id} video={v} />
              ))}
            </div>
          ) : (
            <div className="gempty">
              <Icon name="film" size={34} />
              <p>
                Os vídeos das caminhadas e das ações do Instituto serão publicados aqui. Acompanhe também o nosso
                Instagram.
              </p>
            </div>
          )}
        </div>
      </div>

      <Lightbox items={items} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} />
    </section>
  )
}
