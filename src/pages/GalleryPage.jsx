import { useEffect, useState } from 'react'
import Shell from './Shell'
import Icon from '../components/Icons'
import { Lightbox, PhotoGrid, VideoCard } from '../components/gallery/shared'
import { EVENTS_SORTED, albumUrl, allVideos, coverOf, getEvent, visiblePhotos } from '../data/gallery'
import { formatDateBR } from '../data/news'
import { track } from '../analytics'

const TITLE = 'Galeria de fotos e vídeos | Instituto Autismo Campo Grande'
const readParam = () => new URLSearchParams(location.search).get('evento')

const countLabel = (n) => `${n} ${n === 1 ? 'foto' : 'fotos'}`

function AlbumCard({ event, onOpen }) {
  const cover = coverOf(event)
  const n = visiblePhotos(event).length
  return (
    <li>
      <a className="acard" href={albumUrl(event.id)} onClick={(e) => onOpen(e, event)}>
        <span className="acard__media">
          <img src={cover.thumb} alt="" width={cover.width} height={cover.height} loading="lazy" decoding="async" />
        </span>
        <span className="acard__body">
          <span className="acard__title">{event.title}</span>
          <span className="acard__meta">
            {event.date && <time dateTime={event.date}>{formatDateBR(event.date)}</time>}
            <span>{countLabel(n)}</span>
          </span>
          <span className="btn btn--link acard__cta">
            Ver fotos
            <Icon name="arrow" size={16} />
            <span className="sr-only">: {event.title}</span>
          </span>
        </span>
      </a>
    </li>
  )
}

export default function GalleryPage() {
  const [eventId, setEventId] = useState(() => (getEvent(readParam()) ? readParam() : null))
  const [lightbox, setLightbox] = useState(null)
  const event = eventId ? getEvent(eventId) : null
  const photos = event ? visiblePhotos(event) : []
  const videos = allVideos()

  useEffect(() => {
    const onPop = () => setEventId(getEvent(readParam()) ? readParam() : null)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.title = event ? `${event.title} — Galeria | Instituto Autismo Campo Grande` : TITLE
    setLightbox(null)
  }, [event])

  const go = (id, e) => {
    e?.preventDefault()
    history.pushState(null, '', id ? albumUrl(id) : '/galeria/')
    setEventId(id)
    window.scrollTo({ top: 0 })
    if (id) track('gallery_album_open', { event_id: id, origin: 'gallery' })
  }

  // acesso direto por URL (ex.: vindo de uma notícia)
  useEffect(() => {
    if (eventId) track('gallery_album_open', { event_id: eventId, origin: 'direct' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const open = (id) => {
    setLightbox(photos.findIndex((p) => p.id === id))
    track('gallery_photo_open', { photo_id: id, event_id: event.id, origin: 'gallery' })
  }

  return (
    <Shell>
      <section className="container ppage">
        <nav className="crumbs" aria-label="Você está em">
          <a href="/">Início</a>
          <span aria-hidden="true">›</span>
          {event ? (
            <>
              <a href="/galeria/" onClick={(e) => go(null, e)}>
                Galeria
              </a>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{event.title}</span>
            </>
          ) : (
            <span aria-current="page">Galeria</span>
          )}
        </nav>

        {event ? (
          <>
            <header className="ppage__head">
              <p className="eyebrow">Álbum</p>
              <h1 className="ppage__title">{event.title}</h1>
              <p className="gpage__meta">
                {event.date && <time dateTime={event.date}>{formatDateBR(event.date)}</time>}
                {event.place && <span>{event.place}</span>}
                <span>{countLabel(photos.length)}</span>
              </p>
              {event.credits && <p className="gpage__credits">{event.credits}</p>}
            </header>
            <PhotoGrid photos={photos} onOpen={open} />
            <p className="gpage__back">
              <a className="btn btn--outline" href="/galeria/" onClick={(e) => go(null, e)}>
                <Icon name="arrow" size={18} className="flip" />
                Todos os álbuns
              </a>
            </p>
            <Lightbox items={photos} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} />
          </>
        ) : (
          <>
            <header className="ppage__head">
              <p className="eyebrow">Galeria</p>
              <h1 className="ppage__title">Momentos que fazem o movimento crescer.</h1>
              <p className="ppage__lead">Fotos e vídeos dos eventos do Instituto, organizados por álbum.</p>
            </header>
            <ul className="agrid">
              {EVENTS_SORTED.filter((e) => visiblePhotos(e).length).map((e) => (
                <AlbumCard key={e.id} event={e} onOpen={(ev) => go(e.id, ev)} />
              ))}
            </ul>
            {videos.length > 0 && (
              <section className="gpage__videos" aria-labelledby="gp-videos">
                <h2 id="gp-videos" className="gedition__title">
                  Vídeos
                </h2>
                <div className="vgrid">
                  {videos.map((v) => (
                    <VideoCard key={v.id} video={v} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </section>
    </Shell>
  )
}
