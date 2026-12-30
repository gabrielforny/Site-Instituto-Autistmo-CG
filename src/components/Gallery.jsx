import { useState } from 'react'
import Icon from './Icons'
import Reveal from './Reveal'
import { Lightbox, PhotoGrid, VideoCard } from './gallery/shared'
import { EVENTS_SORTED, allVideos, visiblePhotos } from '../data/gallery'
import { formatDateBR } from '../data/news'
import { track } from '../analytics'

const PREVIEW = 3

// Vitrine compacta da página inicial: fotos do evento mais recente + link para a galeria completa.
export default function Gallery() {
  const [tab, setTab] = useState('fotos')
  const [lightbox, setLightbox] = useState(null)

  const event = EVENTS_SORTED.find((e) => visiblePhotos(e).length)
  const photos = visiblePhotos(event)
  const videos = allVideos()

  const open = (id) => {
    const i = photos.findIndex((p) => p.id === id)
    setLightbox(i)
    track('gallery_photo_open', { photo_id: id, event_id: event.id, origin: 'home' })
  }

  const tabs = [
    { id: 'fotos', label: 'Fotos', icon: 'photo', count: photos.length },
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
          <div className="gedition">
            <h3 className="gedition__title">
              {event.title}
              {event.date && <span className="gedition__date"> · {formatDateBR(event.date)}</span>}
            </h3>
            <PhotoGrid photos={photos} onOpen={open} limit={PREVIEW} />
            <div className="gedition__actions">
              {photos.length > PREVIEW && (
                <button type="button" className="btn btn--outline" onClick={() => open(photos[PREVIEW].id)}>
                  Ver mais fotos ({photos.length - PREVIEW})
                  <Icon name="arrow" size={18} />
                </button>
              )}
              <a className="btn btn--primary" href="/galeria/" onClick={() => track('gallery_page_cta_click', { origin: 'home' })}>
                Veja toda a nossa galeria
                <Icon name="arrow" size={18} />
              </a>
            </div>
          </div>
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

      <Lightbox items={photos} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} />
    </section>
  )
}
