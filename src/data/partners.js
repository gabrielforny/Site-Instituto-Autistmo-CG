// ---------------------------------------------------------------------------
// Parceiros do Instituto. Para incluir um novo estabelecimento, basta acrescentar
// um objeto em PARTNERS (e, se for uma categoria nova, em PARTNER_CATEGORIES).
// Nenhum componente ou layout precisa mudar. Campos opcionais podem ser omitidos:
// o cartão e o modal só exibem o que existir. Modelo completo: docs/CADASTRO-PARCEIROS.md
//
// Obrigatórios: id, category, name, summary, whatsapp (ou phone/email/maps/instagram — ao
//               menos um canal de contato)
// Opcionais:    featured (aparece no carrossel da página inicial), logoBg, whatsappMessage, shortName, initials (monograma provisório sem logo), logo, photos[], description, services[], benefits[], address{},
//               phone, email, website, instagram, facebook, maps, hours
// ---------------------------------------------------------------------------

import maTeamLogo from '../assets/partners/ma-team-logo.jpg'
import benacLogo from '../assets/partners/benac-kids-logo.webp'
import desenvolvaLogo from '../assets/partners/instituto-desenvolva-logo.webp'

export const PARTNER_CATEGORIES = [
  {
    id: 'clinicas',
    name: 'Clínicas multidisciplinares',
    description: 'Atendimento terapêutico e de desenvolvimento para crianças, jovens e adultos.',
  },
  {
    id: 'esportes',
    name: 'Espaços esportivos',
    description: 'Atividade física e esporte com acolhimento e possibilidade de inclusão.',
  },
]

export const PARTNERS = [
  {
    id: 'ma-team',
    category: 'esportes',
    name: 'MA Team — Martial Arts e Fitness',
    shortName: 'MA Team',
    initials: 'MA',
    kind: 'Escola de Lutas',
    featured: true,
    // Sem logo, o site mostra um monograma provisório com as iniciais.
    logo: maTeamLogo,
    logoBg: '#000',
    photos: [],
    summary: 'Escola de lutas com aulas individualizadas para crianças autistas e turmas abertas à inclusão.',
    description:
      'Escola de lutas e fitness em Campo Grande, parceira do Instituto Autismo Campo Grande, com atenção às necessidades de cada aluno.',
    services: [],
    benefits: [
      'Aulas individualizadas para crianças autistas',
      'Turmas com possibilidade de inclusão',
      'Aceita TotalPass e Wellhub',
    ],
    address: { street: 'Rua Guerreiro de Farias, 352', district: 'Campo Grande', city: 'Rio de Janeiro', uf: 'RJ' },
    phone: '',
    whatsapp: '5521972730177',
    email: 'mateamoficial@gmail.com',
    instagram: 'https://www.instagram.com/escolamateam/',
    maps: 'https://share.google/13GZzpKjDFTS8En7v',
  },
  {
    id: 'instituto-desenvolva',
    category: 'esportes',
    name: 'Instituto Desenvolva — Corpo e mente em movimento',
    shortName: 'Instituto Desenvolva',
    initials: 'ID',
    kind: 'Arte marcial inclusiva',
    featured: true,
    logo: desenvolvaLogo,
    logoBg: '#fff',
    photos: [],
    summary: 'Arte marcial inclusiva para o desenvolvimento de crianças, adolescentes, jovens e adultos autistas.',
    description:
      'Projeto de arte marcial inclusiva voltado ao desenvolvimento de crianças, adolescentes, jovens e adultos autistas, parceiro do Instituto Autismo Campo Grande. Funciona no mesmo endereço da MA Team.',
    services: [],
    benefits: ['Arte marcial inclusiva', 'Para crianças, adolescentes, jovens e adultos autistas'],
    address: { street: 'Rua Guerreiro de Farias, 352', district: 'Campo Grande', city: 'Rio de Janeiro', uf: 'RJ' },
    phone: '',
    whatsapp: '5521982265388',
    instagram: 'https://www.instagram.com/instituto_desenvolva/',
    maps: 'https://share.google/13GZzpKjDFTS8En7v',
  },
  {
    id: 'benac-kids',
    category: 'clinicas',
    name: 'BENAC KIDS — Espaço Multidisciplinar',
    shortName: 'Benac Kids',
    initials: 'BK',
    kind: 'Clínica multidisciplinar',
    featured: true,
    logo: benacLogo, // logo oficial enviada pela cliente
    logoBg: '#fff',
    photos: [],
    summary: 'Clínica multidisciplinar dedicada ao cuidado infantojuvenil, com equipe de várias especialidades.',
    description:
      'Clínica multidisciplinar dedicada ao cuidado infantojuvenil. A missão da Benac Kids é semear, acolher e desenvolver vidas, oferecendo às crianças e às suas famílias um ambiente acolhedor e seguro.',
    services: [
      'Psicologia',
      'Fonoaudiologia',
      'Nutrição',
      'Terapia ocupacional',
      'Fisioterapia',
      'Musicoterapia',
      'Psicopedagogia',
      'Psicomotricidade',
      'Orientação parental',
    ],
    benefits: ['Atendimento infantojuvenil', 'Orientação e acolhimento da família'],
    address: { street: 'Rua Ituaçu, 100', district: 'Campo Grande', city: 'Rio de Janeiro', uf: 'RJ' },
    hours: 'Segunda a sexta-feira, das 8h às 20h',
    phone: '',
    whatsapp: '5521991214239',
    email: 'recepcao@benackids.com',
    website: 'https://benackids.com.br/',
    instagram: 'https://www.instagram.com/benac.kids/',
    // maps: o link do Google Meu Negócio redireciona ao site; o mapa usa uma busca pelo endereço.
  },
]

// ---------------------------------------------------------------------------
// Utilitários
// ---------------------------------------------------------------------------

export const partnerWhatsappMessage = (p) =>
  p.whatsappMessage ||
  `Olá! Conheci a ${p.shortName || p.name} pelo site do Instituto Autismo Campo Grande e gostaria de saber mais sobre as atividades oferecidas.`

export const formatPhoneBR = (digits) => {
  const d = String(digits).replace(/\D/g, '').replace(/^55/, '')
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return digits
}

export const formatAddress = (a) => (a ? a.street || '' : '')

export const formatCity = (a) =>
  a ? [[a.district, a.city].filter(Boolean).join(' · '), a.uf].filter(Boolean).join('/') : ''

export const partnerInitials = (p) =>
  p.initials ||
  (p.shortName || p.name)
    .split(/\s+/)
    .filter((w) => /^[\p{L}\d]/u.test(w) && w.length > 1)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

// Categorias com parceiros primeiro; as vazias ficam no fim, como "em breve".
export function partnersByCategory() {
  return PARTNER_CATEGORIES.map((c) => ({ ...c, partners: PARTNERS.filter((p) => p.category === c.id) })).sort(
    (a, b) => Number(b.partners.length > 0) - Number(a.partners.length > 0),
  )
}

export const categoryName = (id) => PARTNER_CATEGORIES.find((c) => c.id === id)?.name || ''

export const featuredPartners = () => PARTNERS.filter((p) => p.featured)

// Link do Google Maps: o informado pelo parceiro ou, na falta, uma busca pelo endereço.
export const mapsUrl = (p) =>
  p.maps ||
  (p.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([p.address.street, p.address.district, p.address.city, p.address.uf].filter(Boolean).join(', '))}`
    : '')
