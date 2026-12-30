import { useEffect, useRef, useState } from 'react'
import Icon from '../Icons'
import Modal from '../Modal'
import { track } from '../../analytics'

export function Lightbox({ items, index, onIndex, onClose }) {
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

export function VideoCard({ video }) {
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
        <span>{video.event}</span>
      </figcaption>
    </figure>
  )
}

// Grade uniforme de miniaturas (todas no mesmo formato); a foto inteira abre no Lightbox.
export function PhotoGrid({ photos, onOpen, limit }) {
  return (
    <ul className="gphotos">
      {(limit ? photos.slice(0, limit) : photos).map((p) => (
        <li key={p.id}>
          <button type="button" onClick={() => onOpen(p.id)}>
            <img src={p.thumb} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
            <span className="sr-only">Ampliar foto</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
