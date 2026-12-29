import { useRef, useState } from 'react'
import Icon from '../Icons'
import Field from './Field'
import PrivacyNote from './Privacy'
import useForm from './useForm'
import { email, fullName, maskPhone, phoneBR, required } from './validators'
import { whatsappLink } from '../../config'
import { track } from '../../analytics'

const INTERESTS = [
  {
    value: 'parceiro',
    label: 'Ser parceiro (aparecer na área de Parceiros)',
    intro: 'Quero ser parceiro do Instituto Autismo Campo Grande e apresentar meu estabelecimento no site.',
  },
  {
    value: 'patrocinio',
    label: 'Patrocinar a Caminhada e as ações do Instituto',
    intro: 'Tenho interesse em patrocinar a Caminhada e as ações do Instituto Autismo Campo Grande.',
  },
  {
    value: 'anuncio',
    label: 'Anunciar / divulgar meu negócio no site',
    intro: 'Tenho interesse em anunciar e divulgar meu negócio no site do Instituto Autismo Campo Grande.',
  },
  {
    value: 'outro',
    label: 'Outro tipo de apoio',
    intro: 'Gostaria de conversar sobre outra forma de apoiar o Instituto Autismo Campo Grande.',
  },
]

const INITIAL = { nome: '', empresa: '', whatsapp: '', email: '', interesse: '', mensagem: '' }
const RULES = {
  nome: [required('Informe seu nome.'), fullName],
  empresa: [required('Informe o nome da empresa ou instituição.')],
  whatsapp: [required('Informe seu WhatsApp.'), phoneBR],
  email: [required('Informe seu e-mail.'), email],
  interesse: [required('Escolha o tipo de interesse.')],
}

// Mensagem pré-definida de acordo com o tipo de interesse.
export function buildPartnerMessage(v) {
  const opt = INTERESTS.find((i) => i.value === v.interesse)
  return [
    `Olá! ${opt.intro}`,
    '',
    `Nome: ${v.nome.trim()}`,
    `Empresa/instituição: ${v.empresa.trim()}`,
    `WhatsApp: ${v.whatsapp}`,
    `E-mail: ${v.email.trim()}`,
    v.mensagem.trim() && `Mensagem: ${v.mensagem.trim()}`,
    '',
    'Enviado pelo formulário do site do Instituto.',
  ]
    .filter((l) => l !== false)
    .join('\n')
}

export default function PartnerForm() {
  const form = useForm(INITIAL, RULES)
  const formRef = useRef(null)
  const [link, setLink] = useState('')

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!form.validateAll(formRef.current)) return
    const url = whatsappLink(buildPartnerMessage(form.values))
    track('partnership_interest', { interest_type: form.values.interesse })
    window.open(url, '_blank', 'noopener')
    setLink(url)
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <div className="form__grid">
        <Field name="nome" label="Nome" form={form} autoComplete="name" />
        <Field name="empresa" label="Empresa ou instituição" form={form} autoComplete="organization" />
        <Field name="whatsapp" label="WhatsApp" form={form} type="tel" inputMode="tel" autoComplete="tel-national" mask={maskPhone} placeholder="(21) 90000-0000" />
        <Field name="email" label="E-mail" form={form} type="email" autoComplete="email" />
        <Field name="interesse" label="Tipo de interesse" form={form} type="select" options={INTERESTS} />
        <Field name="mensagem" label="Breve mensagem" form={form} type="textarea" rows={3} maxLength={500} optional />
      </div>

      <PrivacyNote purpose="Ao enviar, abriremos o WhatsApp do Instituto com a sua mensagem pronta; ela só é enviada quando você tocar em enviar." />

      {Object.keys(form.errors).length > 0 && (
        <p className="form__alert" role="alert">
          Revise os campos destacados para continuar.
        </p>
      )}

      {link && (
        <div className="form__notice" role="status">
          <p>
            <strong>Abrimos o WhatsApp com a sua mensagem pronta.</strong> Para concluir, toque em enviar por lá — o
            Instituto só recebe quando você envia.
          </p>
          <p className="form__small">
            Não abriu? <a href={link} target="_blank" rel="noopener noreferrer">Abrir o WhatsApp novamente</a>.
          </p>
        </div>
      )}

      <button type="submit" className="btn btn--primary form__submit">
        <Icon name="whatsapp" size={22} />
        Continuar no WhatsApp
      </button>
    </form>
  )
}
