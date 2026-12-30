import Icon from './Icons'
import { CONTACT, whatsappLink } from '../config'
import { track } from '../analytics'

const MESSAGE = 'Olá! Estou entrando em contato pelo site do Instituto Autismo Campo Grande e gostaria de mais informações.'

// Botão flutuante de WhatsApp (todas as páginas). Some quando há modal aberto ou, no celular,
// enquanto o aviso de cookies está na tela (ver .wa-float em features.css).
export default function FloatingWhatsapp() {
  return (
    <a
      className="wa-float"
      href={whatsappLink(MESSAGE, CONTACT.whatsappNumber)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_float_click', { origin: location.pathname })}
    >
      <Icon name="whatsapp" size={30} />
      <span className="sr-only">Falar com o Instituto no WhatsApp (abre em nova aba)</span>
    </a>
  )
}
