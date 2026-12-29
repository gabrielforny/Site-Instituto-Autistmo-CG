import Icon from './Icons'
import PuzzlePiece from './PuzzlePiece'
import Reveal from './Reveal'
import { CONTACT, LINKS } from '../config'
import { track } from '../analytics'

const WAYS = [
  {
    id: 'voluntario',
    href: LINKS.volunteerForm,
    external: true,
    icon: 'users',
    title: 'Seja um voluntário',
    text: 'Faça parte do nosso time de voluntários e nos ajude a fazer esse evento acontecer.',
    cta: 'Quero ser voluntário',
  },
  {
    id: 'doador',
    href: '/participe/doador/',
    icon: 'gift',
    title: 'Seja um doador',
    text: 'Sua doação ajuda o Instituto a manter e ampliar as ações de conscientização, o acolhimento às famílias e a realização da Caminhada.',
    cta: 'Quero doar',
  },
  {
    id: 'parceiro',
    href: '/participe/parceiro/',
    icon: 'handshake',
    title: 'Seja um parceiro',
    text: 'Clínicas, espaços, empresas e profissionais podem apoiar o Instituto e aparecer na nossa área de Parceiros.',
    cta: 'Quero ser parceiro',
  },
  {
    id: 'anunciante',
    href: '/participe/anunciante/',
    icon: 'megaphone',
    title: 'Anuncie no site',
    text: 'Divulgue sua marca para famílias e apoiadores do Instituto e ajude a financiar as ações do movimento.',
    cta: 'Quero anunciar',
  },
]

export default function Join() {
  return (
    <section id="participe" className="join-wrap">
      <Reveal className="container join">
        <PuzzlePiece color="yellow" size={120} className="join__piece join__piece--a" />
        <PuzzlePiece color="red" size={80} className="join__piece join__piece--b" />
        <h2 className="join__title">
          Faça parte desse <br className="join__br" />
          movimento.
        </h2>
        <p className="join__text">
          Famílias, profissionais e apoiadores são parte essencial da construção do projeto. Escolha como quer
          participar das iniciativas do Instituto.
        </p>
        <a className="btn btn--white" href={CONTACT.whatsappSupportUrl} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={20} />
          Entrar no grupo de apoio
          <Icon name="arrow" size={16} />
          <span className="sr-only"> (abre o grupo de apoio no WhatsApp, em nova aba)</span>
        </a>
      </Reveal>

      <ul className="container ways">
        {WAYS.map((w) => (
          <li key={w.id}>
            <a
              className="way"
              href={w.href}
              {...(w.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              onClick={() => {
                track('participate_option_select', { option: w.id })
                if (w.external) track('volunteer_form_click', { origin: 'participe' })
              }}
            >
              <span className="way__icon">
                <Icon name={w.icon} size={26} />
              </span>
              <span className="way__title">{w.title}</span>
              <span className="way__text">{w.text}</span>
              <span className="way__cta">
                {w.cta}
                <Icon name={w.external ? 'external' : 'arrow'} size={18} />
                {w.external && <span className="sr-only"> (abre o formulário em nova aba)</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
