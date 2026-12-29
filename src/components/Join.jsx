import Icon from './Icons'
import PuzzlePiece from './PuzzlePiece'
import Reveal from './Reveal'
import { CONTACT } from '../config'
import { track } from '../analytics'

const WAYS = [
  {
    id: 'voluntario',
    href: '/participe/voluntario/',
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
    title: 'Seja um parceiro ou anunciante',
    text: 'Clínicas, espaços, empresas e profissionais podem apoiar o Instituto, patrocinar o evento ou divulgar o seu negócio aqui no site.',
    cta: 'Quero ser parceiro',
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
            <a className="way" href={w.href} onClick={() => track('participate_option_select', { option: w.id })}>
              <span className="way__icon">
                <Icon name={w.icon} size={26} />
              </span>
              <span className="way__title">{w.title}</span>
              <span className="way__text">{w.text}</span>
              <span className="way__cta">
                {w.cta}
                <Icon name="arrow" size={18} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
