// Canais oficiais do Instituto (fonte: Brand Book, página 20).
export const CONTACT = {
  whatsappDisplay: '(21) 98226-5388',
  whatsappNumber: '5521982265388',
  whatsappUrl:
    'https://wa.me/5521982265388?text=' +
    encodeURIComponent('Olá! Gostaria de saber mais sobre o Instituto Autismo Campo Grande.'),
  // Grupo de apoio no WhatsApp (link de convite, sem parâmetros de rastreamento)
  whatsappSupportUrl: 'https://chat.whatsapp.com/Kx02xrWC3RkBhxBCGzuuQw',
  instagramHandle: '@autismocampogranderj',
  instagramUrl: 'https://www.instagram.com/autismocampogranderj/',
  email: 'autismocampogranderj@gmail.com',
}

// Evento em destaque (fonte: reunião com a cliente).
export const EVENT = {
  name: '3ª Caminhada pela Conscientização do Autismo em Campo Grande',
  shortName: '3ª Caminhada pela Conscientização do Autismo',
  date: '2027-04-10',
  dateLabel: '10 de abril de 2027',
}

export const NAV = [
  { href: '/#quem-somos', label: 'Quem somos' },
  { href: '/#nossa-historia', label: 'História' },
  { href: '/#missao', label: 'Missão e valores' },
  { href: '/parceiros/', label: 'Parceiros' },
  { href: '/#galeria', label: 'Galeria' },
  { href: '/#noticias', label: 'Notícias' },
  { href: '/#contato', label: 'Contato' },
]

// Link de WhatsApp do Instituto com mensagem pronta.
export const whatsappLink = (message, number = CONTACT.whatsappNumber) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`

// ---------------------------------------------------------------------------
// Integrações externas — preenchidas por variáveis de ambiente (.env.local).
// Enquanto vazias, nada é enviado e o site avisa o visitante com transparência.
// Veja .env.example e docs/ANALYTICS.md.
// ---------------------------------------------------------------------------
const env = import.meta.env

// Google Analytics 4 (ex.: G-XXXXXXXXXX). Só é carregado com consentimento.
export const GA_MEASUREMENT_ID = (env.VITE_GA_MEASUREMENT_ID || '').trim()

// Google Forms do voluntariado. `id` é o trecho entre /d/e/ e /viewform na URL pública do
// formulário; `entries` mapeia cada campo ao seu "entry.NNNNNNN" (obtidos em "Preencher
// previamente" > inspecionar). Com o Forms ligado a uma planilha, as respostas centralizam
// no Google Sheets e o Forms pode notificar o e-mail do Instituto.
export const VOLUNTEER_FORM = {
  id: (env.VITE_VOLUNTEER_FORM_ID || '').trim(),
  entries: {
    nome: env.VITE_VOLUNTEER_ENTRY_NOME || '',
    whatsapp: env.VITE_VOLUNTEER_ENTRY_WHATSAPP || '',
    email: env.VITE_VOLUNTEER_ENTRY_EMAIL || '',
    atuacao: env.VITE_VOLUNTEER_ENTRY_ATUACAO || '',
    disponibilidade: env.VITE_VOLUNTEER_ENTRY_DISPONIBILIDADE || '',
    contribuicao: env.VITE_VOLUNTEER_ENTRY_CONTRIBUICAO || '',
  },
}
export const volunteerFormReady = () =>
  !!VOLUNTEER_FORM.id && Object.values(VOLUNTEER_FORM.entries).every(Boolean)
