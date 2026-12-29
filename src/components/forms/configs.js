// Definição dos formulários que terminam no WhatsApp (doador, parceiro, anunciante, feirinha).
// Mensagens e rótulos ficam aqui; número e helper do WhatsApp vêm de src/config.js.
import { fullName, maskPhone, minLen, phoneBR, required } from './validators'

const nome = { name: 'nome', label: 'Nome completo', autoComplete: 'name', rules: [required('Informe seu nome.'), fullName] }
const whatsapp = {
  name: 'whatsapp',
  label: 'WhatsApp',
  type: 'tel',
  inputMode: 'tel',
  autoComplete: 'tel-national',
  mask: maskPhone,
  placeholder: '(21) 90000-0000',
  rules: [required('Informe seu WhatsApp.'), phoneBR],
}

const INTERESTS = {
  doacao: { label: 'Doação', phrase: 'fazer uma doação ao Instituto Autismo Campo Grande' },
  parceria: { label: 'Parceria', phrase: 'ser parceiro do Instituto Autismo Campo Grande' },
  anuncio: { label: 'Anúncio no site', phrase: 'anunciar no site do Instituto Autismo Campo Grande' },
}
const INTEREST_OPTIONS = Object.entries(INTERESTS).map(([value, i]) => ({ value, label: i.label }))

// Doador, parceiro e anunciante compartilham os mesmos campos; muda só o tipo pré-selecionado
// e se a empresa é obrigatória (não é para doador individual).
function interestForm(id, interest, companyRequired) {
  return {
    id,
    interest,
    fields: [
      nome,
      whatsapp,
      {
        name: 'empresa',
        label: 'Empresa ou instituição',
        autoComplete: 'organization',
        optional: !companyRequired,
        hint: companyRequired ? undefined : 'Preencha apenas se estiver representando uma empresa ou instituição.',
        rules: companyRequired ? [required('Informe a empresa ou instituição.')] : [],
      },
      { name: 'interesse', label: 'Tipo de interesse', type: 'select', options: INTEREST_OPTIONS, rules: [required('Escolha o tipo de interesse.')] },
      {
        name: 'mensagem',
        label: 'Como deseja contribuir?',
        type: 'textarea',
        rows: 3,
        maxLength: 500,
        wide: true,
        hint: 'Conte em poucas palavras.',
        rules: [required('Conte brevemente como deseja contribuir.'), minLen(10, 'Escreva pelo menos 10 caracteres.')],
      },
    ],
    purpose: 'Ao continuar, abriremos o WhatsApp do Instituto com a sua mensagem pronta; ela só é enviada quando você tocar em enviar.',
    buildMessage: (v) =>
      [
        `Olá! Conheci o site do Instituto Autismo Campo Grande e tenho interesse em ${INTERESTS[v.interesse].phrase}.`,
        '',
        `Nome: ${v.nome.trim()}`,
        `WhatsApp: ${v.whatsapp}`,
        v.empresa.trim() ? `Empresa/instituição: ${v.empresa.trim()}` : null,
        `Tipo de interesse: ${INTERESTS[v.interesse].label}`,
        `Como desejo contribuir: ${v.mensagem.trim()}`,
      ]
        .filter((l) => l !== null)
        .join('\n'),
  }
}

export const FORMS = {
  doacao: interestForm('donation', 'doacao', false),
  parceria: interestForm('partnership', 'parceria', true),
  anuncio: interestForm('advertiser', 'anuncio', true),
  feirinha: {
    id: 'feirinha',
    fields: [
      nome,
      whatsapp,
      { name: 'segmento', label: 'Segmento de atuação', placeholder: 'Ex.: artesanato, alimentação, moda', rules: [required('Informe seu segmento de atuação.')] },
      {
        name: 'descricao',
        label: 'Sobre o empreendimento, produto ou serviço',
        type: 'textarea',
        rows: 4,
        maxLength: 500,
        wide: true,
        rules: [required('Descreva brevemente seu empreendimento.'), minLen(10, 'Escreva pelo menos 10 caracteres.')],
      },
    ],
    purpose: 'Ao continuar, abriremos o WhatsApp do Instituto com a sua mensagem pronta; ela só é enviada quando você tocar em enviar.',
    notice: 'Abrir o WhatsApp não confirma a sua inscrição: a participação depende do contato e da validação da equipe do Instituto.',
    buildMessage: (v) =>
      [
        'Olá! Conheci a Feirinha de Empreendedorismo pelo site do Instituto Autismo Campo Grande e tenho interesse em participar como expositor.',
        '',
        `Nome: ${v.nome.trim()}`,
        `WhatsApp: ${v.whatsapp}`,
        `Segmento de atuação: ${v.segmento.trim()}`,
        `Sobre meu empreendimento: ${v.descricao.trim()}`,
        '',
        'Gostaria de receber mais informações sobre a participação.',
      ].join('\n'),
  },
}
