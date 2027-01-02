import reuniao from '../assets/news/subprefeito-reuniao.jpg'
import reuniaoThumb from '../assets/news/subprefeito-reuniao-thumb.jpg'
import cartaz from '../assets/event/caminhada-2027.jpg'
import cartazThumb from '../assets/event/caminhada-2027-800.jpg'
import tatame from '../assets/news/tatame-inclusivo.webp'
import tatameThumb from '../assets/news/tatame-inclusivo-thumb.webp'
import congresso from '../assets/news/congresso-capa.webp'
import congressoThumb from '../assets/news/congresso-capa-thumb.webp'

// ---------------------------------------------------------------------------
// Notícias e eventos. Para publicar, acrescente um objeto no topo da lista (a ordem de
// exibição é sempre da data mais recente para a mais antiga).
// type: 'Notícia' | 'Evento' | 'Reunião' | 'Podcast' | 'Ação social' | 'Comunicado'
// date: AAAA-MM-DD   body: lista de parágrafos   image/thumb: arquivos importados acima
// whatsapp: { number, display, message, label } mostra o botão verde centralizado; um item do body { text } vira o número em destaque
// imageFit: 'contain' (+ imageBg) para artes que não podem ser cortadas   gallery: { event, label } liga ao álbum da galeria
// ---------------------------------------------------------------------------

export const NEWS_TYPES = ['Notícia', 'Evento', 'Reunião', 'Podcast', 'Ação social', 'Comunicado']

export const NEWS = [
  {
    id: 'tatame-inclusivo-ma-team-2027',
    type: 'Evento',
    date: '2027-01-02',
    title: 'MA Team recebe o primeiro treinamento de 2027: Tatame Inclusivo – Artes Marciais para Todos',
    summary:
      'No dia 9 de janeiro de 2027, a MA Team recebe o treinamento Tatame Inclusivo, voltado a profissionais das artes marciais e da Educação Física que querem ensinar com inclusão.',
    image: tatame,
    thumb: tatameThumb,
    imageFit: 'contain',
    imageBg: '#004aad',
    imageAlt:
      'Cartaz do treinamento Tatame Inclusivo – Artes Marciais para Todos, em 09/01/2027, das 9h às 14h, na Escola de Artes Marciais MA Team, com Joyce Novarino e Maicon Alarcão',
    whatsapp: {
      number: '5521982265388',
      display: '(21) 98226-5388',
      label: 'Faça já a sua inscrição pelo WhatsApp',
      message:
        'Olá! Vi a notícia do treinamento Tatame Inclusivo no site do Instituto Autismo Campo Grande e gostaria de informações e de fazer a minha inscrição.',
    },
    body: [
      'No dia 9 de janeiro de 2027, a MA Team será palco de um importante encontro de conhecimento, capacitação e conscientização: o treinamento Tatame Inclusivo – Artes Marciais para Todos.',
      'A iniciativa tem como objetivo ampliar o conhecimento de profissionais das artes marciais e da Educação Física sobre o ensino inclusivo, oferecendo ferramentas e estratégias para acolher, ensinar e potencializar o desenvolvimento de pessoas com Transtorno do Espectro Autista (TEA).',
      '📅 Data e horário: 09/01/2027, das 9h às 14h.',
      '📍 Local: MA Team – Escola de Artes Marciais, Rua Guerreiro de Farias, nº 352.',
      { text: '📲 Informações e inscrições: WhatsApp' },
      'Porque incluir vai muito além de abrir as portas: é preciso conhecer, compreender e estar preparado. A inclusão começa com a informação!',
    ],
  },
  {
    id: 'reuniao-subprefeito-3a-caminhada',
    type: 'Reunião',
    date: '2026-12-28',
    title: 'Instituto Autismo Campo Grande se reúne com subprefeito para alinhar a 3ª Caminhada pela Conscientização do Autismo',
    summary:
      'O Instituto esteve no gabinete do subprefeito Bruno Scooby, no Parque Oeste, para alinhar a realização da 3ª Caminhada, prevista para 10 de abril de 2027.',
    image: reuniao,
    thumb: reuniaoThumb,
    imageAlt:
      'O subprefeito Bruno Scooby entre duas integrantes do Instituto, segurando o livro “O que é o autismo?”',
    body: [
      'O Instituto Autismo Campo Grande esteve reunido no gabinete do subprefeito Bruno Scooby, no Parque Oeste, para alinhar a realização da 3ª Caminhada pela Conscientização do Autismo em Campo Grande, prevista para o dia 10 de abril de 2027.',
      'O encontro também abordou futuras ações voltadas à inclusão e ao desenvolvimento de oportunidades para a comunidade.',
      'O Instituto agradece ao subprefeito pela receptividade, acolhimento, orientações e apoio à causa.',
      'Seguimos trabalhando para transformar a conscientização em ações, oportunidades e mais inclusão para todos.',
    ],
  },
  {
    id: 'salve-a-data-3a-caminhada',
    type: 'Evento',
    date: '2026-12-28',
    title: 'Salve a data: 3ª Caminhada pela Conscientização do Autismo em Campo Grande',
    summary: 'A 3ª Caminhada acontece em 10 de abril de 2027. Reserve a data e faça parte.',
    image: cartaz,
    thumb: cartazThumb,
    imageAlt: 'Cartaz “Salve esta data”: 3ª Caminhada pela Conscientização do Autismo em Campo Grande, 10 de abril de 2027',
    body: [
      'A 3ª Caminhada pela Conscientização do Autismo em Campo Grande acontece em 10 de abril de 2027.',
      'Reserve a data e convide famílias, amigos e vizinhos. Quem quiser ajudar a realizar o evento pode se inscrever como voluntário, e empresas e instituições podem conversar conosco sobre apoio e parceria.',
      'Novas informações serão divulgadas por aqui e no Instagram do Instituto.',
    ],
  },
  {
    id: 'congresso-orientacao-parental',
    type: 'Evento',
    date: '2026-09-12',
    title: 'Instituto Autismo Campo Grande realiza o 1º Congresso de Orientação Parental',
    summary:
      'O Instituto Autismo Campo Grande realizou seu primeiro Congresso de Orientação Parental, reunindo famílias, cuidadores, profissionais e especialistas em um encontro dedicado ao conhecimento, acolhimento e inclusão.',
    image: congresso,
    thumb: congressoThumb,
    imageFit: 'contain',
    imageBg: '#02215a',
    imageAlt:
      'Arte de divulgação do 1º Congresso de Orientação Parental do Instituto Autismo Campo Grande: 10 especialistas, 12/09/2026, às 8h, no Auditório da Faculdade FEUC',
    gallery: { event: '1o-congresso-orientacao-parental', label: 'Veja mais fotos do congresso' },
    body: [
      'No dia 12/09/2026 ocorreu, no auditório da FEUC, o 1º Congresso de Orientação Parental do Instituto Autismo Campo Grande.',
      'Um encontro pensado especialmente para famílias de pessoas com autismo (TEA), com muito conhecimento, acolhimento e orientação.',
      '👨‍👩‍👧‍👦 Pais, mães, responsáveis e cuidadores tiveram a oportunidade de aprender com profissionais e especialistas, conhecer estratégias práticas e trocar experiências que farão a diferença no dia a dia.',
      '✨ Porque informação transforma! Uma família bem orientada se sente mais segura para participar do desenvolvimento, da inclusão e da qualidade de vida de seus filhos.',
      'O congresso também foi um espaço para construir redes de apoio, compartilhar experiências e fortalecer famílias.',
      'Em breve, informações sobre o 2º Congresso!',
      'Crédito das fotos: Íris Stefany e Samira Costa.',
    ],
  },
]

export const newsSorted = () => [...NEWS].sort((a, b) => b.date.localeCompare(a.date))

export const formatDateBR = (iso, opts = { day: '2-digit', month: 'long', year: 'numeric' }) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', opts)
