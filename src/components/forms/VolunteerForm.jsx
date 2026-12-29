import { useRef, useState } from 'react'
import Icon from '../Icons'
import Field from './Field'
import PrivacyNote from './Privacy'
import useForm from './useForm'
import { email, fullName, maskPhone, mustBeTrue, minLen, phoneBR, required } from './validators'
import { CONTACT, VOLUNTEER_FORM, volunteerFormReady, whatsappLink } from '../../config'
import { track } from '../../analytics'

const INITIAL = { nome: '', whatsapp: '', email: '', atuacao: '', disponibilidade: '', contribuicao: '', aceite: false }

const RULES = {
  nome: [required('Informe seu nome completo.'), fullName],
  whatsapp: [required('Informe seu WhatsApp.'), phoneBR],
  email: [required('Informe seu e-mail.'), email],
  atuacao: [required('Conte sua área de atuação ou profissão.'), minLen(3)],
  disponibilidade: [required('Escolha sua disponibilidade.')],
  contribuicao: [required('Conte como deseja contribuir.'), minLen(10, 'Escreva uma frase um pouco maior (mín. 10 caracteres).')],
  aceite: [mustBeTrue('Para continuar, marque a caixa de concordância.')],
}

const DISPONIBILIDADE = [
  'Dias de semana',
  'Fins de semana',
  'Apenas no dia do evento',
  'Horários flexíveis / a combinar',
]

const summary = (v) =>
  [
    'Inscrição de voluntário(a) — Instituto Autismo Campo Grande',
    '',
    `Nome: ${v.nome.trim()}`,
    `WhatsApp: ${v.whatsapp}`,
    `E-mail: ${v.email.trim()}`,
    `Área de atuação / profissão: ${v.atuacao.trim()}`,
    `Disponibilidade: ${v.disponibilidade}`,
    `Como deseja contribuir: ${v.contribuicao.trim()}`,
  ].join('\n')

async function sendToGoogleForms(v) {
  const e = VOLUNTEER_FORM.entries
  const body = new URLSearchParams({
    [e.nome]: v.nome.trim(),
    [e.whatsapp]: v.whatsapp,
    [e.email]: v.email.trim(),
    [e.atuacao]: v.atuacao.trim(),
    [e.disponibilidade]: v.disponibilidade,
    [e.contribuicao]: v.contribuicao.trim(),
  })
  // O Google Forms não devolve resposta legível a outros domínios (no-cors): se a requisição
  // chegar a ser enviada sem erro de rede, consideramos enviada.
  await fetch(`https://docs.google.com/forms/d/e/${VOLUNTEER_FORM.id}/formResponse`, {
    method: 'POST',
    mode: 'no-cors',
    body,
  })
}

export default function VolunteerForm() {
  const form = useForm(INITIAL, RULES)
  const formRef = useRef(null)
  // idle | sending | sent | error | fallback
  const [status, setStatus] = useState('idle')

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (!form.validateAll(formRef.current)) {
      setStatus('idle')
      return
    }
    if (!volunteerFormReady()) {
      // Integração ainda não configurada: não simulamos envio. Oferecemos canais reais.
      setStatus('fallback')
      return
    }
    setStatus('sending')
    try {
      await sendToGoogleForms(form.values)
      track('volunteer_submit', { method: 'form' })
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const mailHref = () =>
    `mailto:${CONTACT.email}?subject=${encodeURIComponent('Inscrição de voluntário(a) — 3ª Caminhada')}&body=${encodeURIComponent(summary(form.values))}`
  const waHref = () => whatsappLink(summary(form.values))

  if (status === 'sent') {
    return (
      <div className="form__done" role="status">
        <Icon name="check" size={32} />
        <h4>Inscrição enviada!</h4>
        <p>Obrigado por querer fazer parte. O Instituto entrará em contato pelo WhatsApp ou e-mail informados.</p>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => setStatus('idle')}>
          Fazer outra inscrição
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <div className="form__grid">
        <Field name="nome" label="Nome completo" form={form} autoComplete="name" />
        <Field name="whatsapp" label="WhatsApp" form={form} type="tel" inputMode="tel" autoComplete="tel-national" mask={maskPhone} placeholder="(21) 90000-0000" />
        <Field name="email" label="E-mail" form={form} type="email" autoComplete="email" />
        <Field name="atuacao" label="Área de atuação ou profissão" form={form} autoComplete="organization-title" />
        <Field name="disponibilidade" label="Disponibilidade" form={form} type="select" options={DISPONIBILIDADE} />
        <Field
          name="contribuicao"
          label="Como deseja contribuir?"
          form={form}
          type="textarea"
          hint="Ex.: apoio na organização, hidratação, recepção, fotografia, divulgação…"
          maxLength={600}
        />
      </div>

      <div className={`check ${form.errors.aceite ? 'has-error' : ''}`}>
        <label>
          <input
            type="checkbox"
            name="aceite"
            checked={form.values.aceite}
            onChange={(e) => form.setValue('aceite', e.target.checked)}
            aria-invalid={form.errors.aceite ? 'true' : undefined}
            aria-describedby={form.errors.aceite ? 'aceite-err' : undefined}
          />
          <span>Concordo em compartilhar esses dados com o Instituto para contato sobre o voluntariado.</span>
        </label>
        {form.errors.aceite && (
          <p className="field__err" id="aceite-err">
            {form.errors.aceite}
          </p>
        )}
      </div>

      <PrivacyNote purpose="Seus dados serão usados para entrar em contato sobre o voluntariado." />

      {Object.keys(form.errors).length > 0 && (
        <p className="form__alert" role="alert">
          Revise os campos destacados para continuar.
        </p>
      )}

      {status === 'error' && (
        <div className="form__alert" role="alert">
          <p>Não foi possível enviar agora. Verifique sua conexão e tente de novo, ou use um destes canais:</p>
          <div className="form__alt">
            <a className="btn btn--outline btn--sm" href={mailHref()} onClick={() => track('volunteer_submit', { method: 'email' })}>
              <Icon name="mail" size={18} /> Enviar por e-mail
            </a>
            <a className="btn btn--outline btn--sm" href={waHref()} target="_blank" rel="noopener noreferrer" onClick={() => track('volunteer_submit', { method: 'whatsapp' })}>
              <Icon name="whatsapp" size={18} /> Enviar pelo WhatsApp
            </a>
          </div>
        </div>
      )}

      {status === 'fallback' ? (
        <div className="form__notice" role="status">
          <p>
            <strong>Seus dados ainda não foram enviados.</strong> O envio automático das inscrições está sendo
            ativado. Para não perder a sua inscrição, escolha como enviar agora, com tudo já preenchido:
          </p>
          <div className="form__alt">
            <a className="btn btn--primary btn--sm" href={mailHref()} onClick={() => track('volunteer_submit', { method: 'email' })}>
              <Icon name="mail" size={18} /> Enviar por e-mail
            </a>
            <a className="btn btn--outline btn--sm" href={waHref()} target="_blank" rel="noopener noreferrer" onClick={() => track('volunteer_submit', { method: 'whatsapp' })}>
              <Icon name="whatsapp" size={18} /> Enviar pelo WhatsApp
            </a>
          </div>
          <p className="form__small">
            O e-mail abre no seu aplicativo, endereçado a {CONTACT.email}; falta só apertar em enviar.
          </p>
        </div>
      ) : (
        <button type="submit" className="btn btn--primary form__submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Quero ser voluntário'}
          <Icon name="arrow" size={18} />
        </button>
      )}
    </form>
  )
}
