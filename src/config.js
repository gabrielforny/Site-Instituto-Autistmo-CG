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
  { href: '/galeria/', label: 'Galeria' },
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

// Links externos oficiais. Formulários extensos ficam no Google Forms da cliente e abrem em nova
// aba (não são reproduzidos no site). Para trocar o link, altere apenas aqui.
export const LINKS = {
  volunteerForm: 'https://docs.google.com/forms/d/17aLrZagaWqR8G3YDYNp_uKRwon2SLLepnTTeREk55FI/viewform',
}

// Feirinha de Empreendedorismo (acontece durante a Caminhada).
export const FEIRINHA = {
  name: 'Feirinha de Empreendedorismo',
  href: '/participe/feirinha/',
}
