import cartaz from '../assets/event/caminhada-2027.jpg'
import cartaz800 from '../assets/event/caminhada-2027-800.jpg'
import Icon from './Icons'
import { EVENT, LINKS } from '../config'
import { track } from '../analytics'

// Dias inteiros até o evento (0 = hoje; negativo = já aconteceu).
const daysUntil = (iso) => {
  const a = new Date()
  a.setHours(0, 0, 0, 0)
  return Math.round((new Date(`${iso}T00:00:00`) - a) / 86400000)
}

export default function Hero() {
  const days = daysUntil(EVENT.date)
  const countdown =
    days > 1 ? `Faltam ${days} dias` : days === 1 ? 'É amanhã!' : days === 0 ? 'É hoje!' : null

  return (
    <section id="inicio" className="hero">
      <div className="hero__event hero__in" style={{ '--i': 0 }}>
        <span className="hero__arc" aria-hidden="true" />
        <img
          src={cartaz}
          srcSet={`${cartaz800} 800w, ${cartaz} 1600w`}
          sizes="(min-width: 900px) 52vw, 100vw"
          alt={`Salve esta data: ${EVENT.name}, ${EVENT.dateLabel}. Instituto Autismo Campo Grande.`}
          width="1600"
          height="900"
          fetchPriority="high"
        />
        {countdown && (
          <p className="hero__count">
            <Icon name="calendar" size={18} />
            {countdown}
          </p>
        )}
      </div>

      <div className="hero__copy">
        <p className="eyebrow hero__in" style={{ '--i': 1 }}>
          Movimento social comunitário · Zona Oeste do Rio
        </p>
        <h1 className="hero__title hero__in" style={{ '--i': 2 }}>
          Nenhuma família deve <em>caminhar</em> sozinha.
        </h1>
        <p className="hero__lead hero__in" style={{ '--i': 3 }}>
          Conscientização sobre o autismo, acolhimento às famílias e promoção de uma sociedade mais
          inclusiva, empática e acessível.
        </p>
        <div className="hero__cta hero__in" style={{ '--i': 4 }}>
          <a
            className="btn btn--primary"
            href={LINKS.volunteerForm}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('volunteer_form_click', { origin: 'hero' })}
          >
            Quero ser voluntário
            <Icon name="arrow" size={18} />
            <span className="sr-only"> (abre o formulário em nova aba)</span>
          </a>
          <a className="btn btn--outline" href="#quem-somos">
            Conheça o Instituto
          </a>
        </div>
      </div>
    </section>
  )
}
