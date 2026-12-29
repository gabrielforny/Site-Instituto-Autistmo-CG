import art1000 from '../assets/event/feirinha-1000.webp'
import art560 from '../assets/event/feirinha-560.webp'
import Icon from './Icons'
import Reveal from './Reveal'
import { EVENT, FEIRINHA } from '../config'
import { track } from '../analytics'

export default function Feirinha() {
  return (
    <section id="feirinha" className="section feira" aria-labelledby="feira-title">
      <div className="container feira__grid">
        <Reveal>
          <a
            className="feira__art"
            href={FEIRINHA.href}
            onClick={() => track('feirinha_art_click', { origin: 'home' })}
            aria-label="Feirinha de Empreendedorismo: ir para a página de inscrição de expositores"
          >
            <img
              src={art1000}
              srcSet={`${art560} 560w, ${art1000} 1000w`}
              sizes="(min-width: 900px) 440px, 90vw"
              width="1000"
              height="1063"
              alt="Arte de divulgação da Feirinha de Empreendedorismo da 3ª Caminhada: barracas de feira ao ar livre e o convite para expositores"
              loading="lazy"
              decoding="async"
            />
          </a>
        </Reveal>

        <div className="feira__body">
          <Reveal as="p" className="eyebrow">
            Durante a 3ª Caminhada
          </Reveal>
          <Reveal as="h2" className="h2" id="feira-title" delay={80}>
            {FEIRINHA.name}
          </Reveal>
          <Reveal as="p" className="feira__date" delay={120}>
            <Icon name="calendar" size={20} />
            {EVENT.dateLabel}
          </Reveal>
          <Reveal as="p" className="feira__text" delay={160}>
            Um espaço especial para empreendedores, artesãos e iniciativas locais divulgarem seus trabalhos durante a
            3ª Caminhada pela Conscientização do Autismo. Faça parte dessa iniciativa de inclusão, visibilidade e
            geração de oportunidades.
          </Reveal>
          <Reveal delay={200}>
            <a
              className="btn btn--primary"
              href={FEIRINHA.href}
              onClick={() => track('feirinha_cta_click', { origin: 'home' })}
            >
              Quero participar da feirinha
              <Icon name="arrow" size={18} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
