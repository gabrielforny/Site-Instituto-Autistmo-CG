import { useRef, useState } from 'react'
import Icon from '../Icons'
import Field from './Field'
import PrivacyNote from './Privacy'
import useForm from './useForm'
import { whatsappLink } from '../../config'
import { track } from '../../analytics'

// Formulário curto que, depois de validado, abre o WhatsApp oficial do Instituto com a mensagem
// pronta. Nada é enviado pelo site: a pessoa só envia ao tocar em "enviar" no WhatsApp, por isso a
// interface nunca fala em inscrição confirmada. Cada fluxo define só seus campos e a mensagem.
//
// config: { id, fields: [{ name, label, rule(s), ...props do Field }], buildMessage(values),
//           purpose, submit, notice }
// Eventos (sem dados pessoais): `${id}_form_valid` e `${id}_whatsapp_click`.
export default function WhatsappForm({ config, initial = {} }) {
  const { id, fields, buildMessage, purpose, submit = 'Continuar no WhatsApp', notice } = config
  const startValues = Object.fromEntries(fields.map((f) => [f.name, initial[f.name] ?? '']))
  const rules = Object.fromEntries(fields.filter((f) => f.rules).map((f) => [f.name, f.rules]))
  const form = useForm(startValues, rules)
  const formRef = useRef(null)
  const [link, setLink] = useState('')

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!form.validateAll(formRef.current)) return
    const url = whatsappLink(buildMessage(form.values))
    track(`${id}_form_valid`, { form_id: id })
    track(`${id}_whatsapp_click`, { form_id: id, source: 'submit' })
    window.open(url, '_blank', 'noopener')
    setLink(url)
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <div className="form__grid">
        {fields.map(({ rules: _r, wide, ...f }) => (
          <div key={f.name} className={wide ? 'form__wide' : undefined}>
            <Field {...f} form={form} />
          </div>
        ))}
      </div>

      <PrivacyNote purpose={purpose} />

      {Object.keys(form.errors).length > 0 && (
        <p className="form__alert" role="alert">
          Revise os campos destacados para continuar.
        </p>
      )}

      {link && (
        <div className="form__notice" role="status">
          <p>
            <strong>Abrimos o WhatsApp com a sua mensagem pronta.</strong> Para concluir, toque em enviar por lá. O
            Instituto só recebe quando você envia.
          </p>
          {notice && <p className="form__small">{notice}</p>}
          <p className="form__small">
            Não abriu?{' '}
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(`${id}_whatsapp_click`, { form_id: id, source: 'retry' })}
            >
              Abrir o WhatsApp novamente
            </a>
            .
          </p>
        </div>
      )}

      <button type="submit" className="btn btn--primary form__submit">
        <Icon name="whatsapp" size={22} />
        {submit}
      </button>
    </form>
  )
}
