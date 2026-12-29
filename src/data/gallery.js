// ---------------------------------------------------------------------------
// Galeria. Organizada por evento/edição. Para adicionar conteúdo:
//  • fotos: coloque o arquivo (e uma miniatura ~640px) em src/assets/gallery/<edição>/,
//    importe abaixo e acrescente em `photos` da edição (ou crie uma edição nova);
//  • vídeos: coloque o .mp4 (H.264, até ~720p) e o pôster em public/videos/ e acrescente em
//    `videos` ({ id, title, src: '/videos/arquivo.mp4', poster: '/videos/poster.jpg', width, height }).
// Use `hidden: true` para ocultar uma foto sem apagá-la do código. Fotos sem
// autorização de uso de imagem NÃO devem ser incluídas no projeto (tudo que está em src/assets
// vai para o site publicado).
// ---------------------------------------------------------------------------

import g1 from '../assets/gallery/1a-caminhada/galeria-1.jpg'
import g1t from '../assets/gallery/1a-caminhada/galeria-1-thumb.jpg'
import g2 from '../assets/gallery/1a-caminhada/galeria-2.jpg'
import g2t from '../assets/gallery/1a-caminhada/galeria-2-thumb.jpg'
import g3 from '../assets/gallery/1a-caminhada/galeria-3.jpg'
import g3t from '../assets/gallery/1a-caminhada/galeria-3-thumb.jpg'
import g4 from '../assets/gallery/1a-caminhada/galeria-4.jpg'
import g4t from '../assets/gallery/1a-caminhada/galeria-4-thumb.jpg'
import g5 from '../assets/gallery/1a-caminhada/galeria-5.jpg'
import g5t from '../assets/gallery/1a-caminhada/galeria-5-thumb.jpg'

export const EDITIONS = [
  {
    id: '1a-caminhada',
    title: '1ª Caminhada pela Conscientização do Autismo em Campo Grande',
    photos: [
      {
        id: 'galeria-1',
        src: g1,
        thumb: g1t,
        width: 1400,
        height: 916,
        alt: 'Mulher rindo com uma criança no colo durante a caminhada, em meio ao público',
        caption: 'Alegria no meio da caminhada',
      },
      {
        id: 'galeria-4',
        src: g4,
        thumb: g4t,
        width: 1600,
        height: 1200,
        alt: 'Quatro participantes com as mãos unidas em frente ao banner da 1ª Caminhada pela Conscientização do Autismo em Campo Grande',
        caption: 'Mãos unidas pela causa',
      },
      {
        id: 'galeria-3',
        src: g3,
        thumb: g3t,
        width: 1200,
        height: 1600,
        alt: 'Duas participantes sorrindo em uma selfie, com as camisetas oficiais da caminhada',
        caption: 'Participantes com as camisetas oficiais',
      },
      {
        id: 'galeria-2',
        src: g2,
        thumb: g2t,
        width: 1200,
        height: 1600,
        alt: 'Duas participantes posam em frente ao painel de apoiadores da caminhada, apontando para os logos',
        caption: 'Painel de apoiadores do evento',
      },
      {
        id: 'galeria-5',
        src: g5,
        thumb: g5t,
        width: 1600,
        height: 1200,
        alt: 'Quatro pessoas sorrindo em uma selfie em frente ao banner do evento',
        caption: 'Encontro de voluntários e apoiadores',
      },
    ],
    videos: [],
  },
]

export const visiblePhotos = (edition) => edition.photos.filter((p) => !p.hidden)
export const allVideos = () => EDITIONS.flatMap((e) => e.videos.map((v) => ({ ...v, edition: e.title })))
