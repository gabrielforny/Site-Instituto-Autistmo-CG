import { useState } from 'react'
import Icon from '../Icons'
import { CONTACT, whatsappLink } from '../../config'
import { track } from '../../analytics'

const OPTIONS = [
  { value: 'financeira', label: 'Doação em dinheiro', msg: 'Olá! Gostaria de fazer uma doação financeira ao Instituto Autismo Campo Grande. Como posso contribuir?' },
  { value: 'materiais', label: 'Doação de materiais ou serviços', msg: 'Olá! Gostaria de doar materiais ou serviços ao Instituto Autismo Campo Grande. Como posso contribuir?' },
  { value: 'saber-mais', label: 'Quero saber mais', msg: 'Olá! Tenho interesse em apoiar o Instituto Autismo Campo Grande com uma doação e gostaria de saber mais.' },
]

export default function DonationPanel() {
  const [choice, setChoice] = useState('saber-mais')
  const opt = OPTIONS.find((o) => o.value === choice)

  return (
    <div className="donate">
      <fieldset className="donate__options">
        <legend>Como você gostaria de ajudar?</legend>
        {OPTIONS.map((o) => (
          <label key={o.value} className={choice === o.value ? 'is-on' : ''}>
            <input type="radio" name="donation" value={o.value} checked={choice === o.value} onChange={() => setChoice(o.value)} />
            {o.label}
          </label>
        ))}
      </fieldset>

      <a
        className="btn btn--primary"
        href={whatsappLink(opt.msg)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('donation_interest', { donation_type: choice })}
      >
        <Icon name="whatsapp" size={22} />
        Conversar sobre doação
        <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
      </a>
      <p className="form__small">
        A conversa acontece no WhatsApp do Instituto, {CONTACT.whatsappDisplay}. Por segurança, o site não pede dados
        bancários nem de cartão.
      </p>
    </div>
  )
}
