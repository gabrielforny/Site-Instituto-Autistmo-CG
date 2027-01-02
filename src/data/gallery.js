// ---------------------------------------------------------------------------
// Galeria organizada por evento (álbum). Para incluir um novo álbum, acrescente um objeto em EVENTS:
//  • id: identificador usado na URL (/galeria/?evento=<id>) — não altere depois de publicado;
//  • title, date (AAAA-MM-DD, opcional — sem data o álbum vai para o fim), place (opcional),
//    credits (opcional), cover (id de uma foto; padrão: a primeira);
//  • photos: { id, src, thumb (~640px), width, height, alt } — arquivos em src/assets/gallery/<evento>/;
//  • videos: { id, title, youtube: '<id do vídeo>', poster: <capa local> } (o player só carrega ao clicar).
// Use `hidden: true` para ocultar uma foto. Fotos sem autorização de uso de imagem (principalmente de
// crianças) NÃO devem ser incluídas: tudo que está em src/assets vai para o site publicado.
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

import p1 from '../assets/gallery/2a-caminhada/foto-01.webp'
import p1t from '../assets/gallery/2a-caminhada/foto-01-thumb.webp'
import p2 from '../assets/gallery/2a-caminhada/foto-02.webp'
import p2t from '../assets/gallery/2a-caminhada/foto-02-thumb.webp'
import p3 from '../assets/gallery/2a-caminhada/foto-03.webp'
import p3t from '../assets/gallery/2a-caminhada/foto-03-thumb.webp'
import p4 from '../assets/gallery/2a-caminhada/foto-04.webp'
import p4t from '../assets/gallery/2a-caminhada/foto-04-thumb.webp'
import p5 from '../assets/gallery/2a-caminhada/foto-05.webp'
import p5t from '../assets/gallery/2a-caminhada/foto-05-thumb.webp'
import p6 from '../assets/gallery/2a-caminhada/foto-06.webp'
import p6t from '../assets/gallery/2a-caminhada/foto-06-thumb.webp'
import p7 from '../assets/gallery/2a-caminhada/foto-07.webp'
import p7t from '../assets/gallery/2a-caminhada/foto-07-thumb.webp'
import p8 from '../assets/gallery/2a-caminhada/foto-08.webp'
import p8t from '../assets/gallery/2a-caminhada/foto-08-thumb.webp'
import p9 from '../assets/gallery/2a-caminhada/foto-09.webp'
import p9t from '../assets/gallery/2a-caminhada/foto-09-thumb.webp'
import p10 from '../assets/gallery/2a-caminhada/foto-10.webp'
import p10t from '../assets/gallery/2a-caminhada/foto-10-thumb.webp'
import p11 from '../assets/gallery/2a-caminhada/foto-11.webp'
import p11t from '../assets/gallery/2a-caminhada/foto-11-thumb.webp'
import p12 from '../assets/gallery/2a-caminhada/foto-12.webp'
import p12t from '../assets/gallery/2a-caminhada/foto-12-thumb.webp'
import p13 from '../assets/gallery/2a-caminhada/foto-13.webp'
import p13t from '../assets/gallery/2a-caminhada/foto-13-thumb.webp'
import p14 from '../assets/gallery/2a-caminhada/foto-14.webp'
import p14t from '../assets/gallery/2a-caminhada/foto-14-thumb.webp'
import p15 from '../assets/gallery/2a-caminhada/foto-15.webp'
import p15t from '../assets/gallery/2a-caminhada/foto-15-thumb.webp'
import p16 from '../assets/gallery/2a-caminhada/foto-16.webp'
import p16t from '../assets/gallery/2a-caminhada/foto-16-thumb.webp'
import p17 from '../assets/gallery/2a-caminhada/foto-17.webp'
import p17t from '../assets/gallery/2a-caminhada/foto-17-thumb.webp'
import p18 from '../assets/gallery/2a-caminhada/foto-18.webp'
import p18t from '../assets/gallery/2a-caminhada/foto-18-thumb.webp'
import p19 from '../assets/gallery/2a-caminhada/foto-19.webp'
import p19t from '../assets/gallery/2a-caminhada/foto-19-thumb.webp'
import p20 from '../assets/gallery/2a-caminhada/foto-20.webp'
import p20t from '../assets/gallery/2a-caminhada/foto-20-thumb.webp'
import v1 from '../assets/gallery/2a-caminhada/video-parte-1.webp'
import v2 from '../assets/gallery/2a-caminhada/video-parte-2.webp'
import v3 from '../assets/gallery/2a-caminhada/video-parte-3.webp'
import vc1 from '../assets/gallery/2a-caminhada/video-acolhimento.webp'
import vc2 from '../assets/gallery/2a-caminhada/video-melhores-momentos.webp'
import vc3 from '../assets/gallery/2a-caminhada/video-circuito.webp'
import vc4 from '../assets/gallery/2a-caminhada/video-autonomia.webp'
import vc5 from '../assets/gallery/2a-caminhada/video-inclusao.webp'
import vretro from '../assets/gallery/1a-caminhada/video-retrospectiva.webp'

import c1 from '../assets/gallery/1o-congresso/foto-01.webp'
import c1t from '../assets/gallery/1o-congresso/foto-01-thumb.webp'
import c2 from '../assets/gallery/1o-congresso/foto-02.webp'
import c2t from '../assets/gallery/1o-congresso/foto-02-thumb.webp'
import c3 from '../assets/gallery/1o-congresso/foto-03.webp'
import c3t from '../assets/gallery/1o-congresso/foto-03-thumb.webp'
import c4 from '../assets/gallery/1o-congresso/foto-04.webp'
import c4t from '../assets/gallery/1o-congresso/foto-04-thumb.webp'
import c5 from '../assets/gallery/1o-congresso/foto-05.webp'
import c5t from '../assets/gallery/1o-congresso/foto-05-thumb.webp'
import c6 from '../assets/gallery/1o-congresso/foto-06.webp'
import c6t from '../assets/gallery/1o-congresso/foto-06-thumb.webp'
import c7 from '../assets/gallery/1o-congresso/foto-07.webp'
import c7t from '../assets/gallery/1o-congresso/foto-07-thumb.webp'
import c8 from '../assets/gallery/1o-congresso/foto-08.webp'
import c8t from '../assets/gallery/1o-congresso/foto-08-thumb.webp'
import c9 from '../assets/gallery/1o-congresso/foto-09.webp'
import c9t from '../assets/gallery/1o-congresso/foto-09-thumb.webp'
import c10 from '../assets/gallery/1o-congresso/foto-10.webp'
import c10t from '../assets/gallery/1o-congresso/foto-10-thumb.webp'
import c11 from '../assets/gallery/1o-congresso/foto-11.webp'
import c11t from '../assets/gallery/1o-congresso/foto-11-thumb.webp'
import c12 from '../assets/gallery/1o-congresso/foto-12.webp'
import c12t from '../assets/gallery/1o-congresso/foto-12-thumb.webp'
import c13 from '../assets/gallery/1o-congresso/foto-13.webp'
import c13t from '../assets/gallery/1o-congresso/foto-13-thumb.webp'
import c14 from '../assets/gallery/1o-congresso/foto-14.webp'
import c14t from '../assets/gallery/1o-congresso/foto-14-thumb.webp'
import c15 from '../assets/gallery/1o-congresso/foto-15.webp'
import c15t from '../assets/gallery/1o-congresso/foto-15-thumb.webp'
import c16 from '../assets/gallery/1o-congresso/foto-16.webp'
import c16t from '../assets/gallery/1o-congresso/foto-16-thumb.webp'
import c17 from '../assets/gallery/1o-congresso/foto-17.webp'
import c17t from '../assets/gallery/1o-congresso/foto-17-thumb.webp'
import c18 from '../assets/gallery/1o-congresso/foto-18.webp'
import c18t from '../assets/gallery/1o-congresso/foto-18-thumb.webp'
import c19 from '../assets/gallery/1o-congresso/foto-19.webp'
import c19t from '../assets/gallery/1o-congresso/foto-19-thumb.webp'
import c20 from '../assets/gallery/1o-congresso/foto-20.webp'
import c20t from '../assets/gallery/1o-congresso/foto-20-thumb.webp'
import c21 from '../assets/gallery/1o-congresso/foto-21.webp'
import c21t from '../assets/gallery/1o-congresso/foto-21-thumb.webp'
import c22 from '../assets/gallery/1o-congresso/foto-22.webp'
import c22t from '../assets/gallery/1o-congresso/foto-22-thumb.webp'
import c23 from '../assets/gallery/1o-congresso/foto-23.webp'
import c23t from '../assets/gallery/1o-congresso/foto-23-thumb.webp'
import c24 from '../assets/gallery/1o-congresso/foto-24.webp'
import c24t from '../assets/gallery/1o-congresso/foto-24-thumb.webp'
import c25 from '../assets/gallery/1o-congresso/foto-25.webp'
import c25t from '../assets/gallery/1o-congresso/foto-25-thumb.webp'
import c26 from '../assets/gallery/1o-congresso/foto-26.webp'
import c26t from '../assets/gallery/1o-congresso/foto-26-thumb.webp'
import c27 from '../assets/gallery/1o-congresso/foto-27.webp'
import c27t from '../assets/gallery/1o-congresso/foto-27-thumb.webp'
import c28 from '../assets/gallery/1o-congresso/foto-28.webp'
import c28t from '../assets/gallery/1o-congresso/foto-28-thumb.webp'
import c29 from '../assets/gallery/1o-congresso/foto-29.webp'
import c29t from '../assets/gallery/1o-congresso/foto-29-thumb.webp'
import c30 from '../assets/gallery/1o-congresso/foto-30.webp'
import c30t from '../assets/gallery/1o-congresso/foto-30-thumb.webp'
import c31 from '../assets/gallery/1o-congresso/foto-31.webp'
import c31t from '../assets/gallery/1o-congresso/foto-31-thumb.webp'
import c32 from '../assets/gallery/1o-congresso/foto-32.webp'
import c32t from '../assets/gallery/1o-congresso/foto-32-thumb.webp'
import c33 from '../assets/gallery/1o-congresso/foto-33.webp'
import c33t from '../assets/gallery/1o-congresso/foto-33-thumb.webp'
import c34 from '../assets/gallery/1o-congresso/foto-34.webp'
import c34t from '../assets/gallery/1o-congresso/foto-34-thumb.webp'
import c35 from '../assets/gallery/1o-congresso/foto-35.webp'
import c35t from '../assets/gallery/1o-congresso/foto-35-thumb.webp'
import c36 from '../assets/gallery/1o-congresso/foto-36.webp'
import c36t from '../assets/gallery/1o-congresso/foto-36-thumb.webp'
import c37 from '../assets/gallery/1o-congresso/foto-37.webp'
import c37t from '../assets/gallery/1o-congresso/foto-37-thumb.webp'
import c38 from '../assets/gallery/1o-congresso/foto-38.webp'
import c38t from '../assets/gallery/1o-congresso/foto-38-thumb.webp'
import c39 from '../assets/gallery/1o-congresso/foto-39.webp'
import c39t from '../assets/gallery/1o-congresso/foto-39-thumb.webp'
import c40 from '../assets/gallery/1o-congresso/foto-40.webp'
import c40t from '../assets/gallery/1o-congresso/foto-40-thumb.webp'
import c41 from '../assets/gallery/1o-congresso/foto-41.webp'
import c41t from '../assets/gallery/1o-congresso/foto-41-thumb.webp'
import c42 from '../assets/gallery/1o-congresso/foto-42.webp'
import c42t from '../assets/gallery/1o-congresso/foto-42-thumb.webp'

export const EVENTS = [
  {
    id: '1o-congresso-orientacao-parental',
    title: '1º Congresso de Orientação Parental',
    date: '2026-09-12',
    place: 'Auditório da FEUC',
    credits: 'Fotos: Íris Stefany e Samira Costa',
    cover: 'cg-foto-05',
    photos: [
      { id: 'cg-foto-01', src: c1, thumb: c1t, width: 1066, height: 1600, alt: "Banner do 1º Congresso de Orientação Parental, 12 de setembro de 2026, com a logo do Instituto Autismo Campo Grande e dos apoiadores" },
      { id: 'cg-foto-02', src: c2, thumb: c2t, width: 1600, height: 1066, alt: "Três pessoas posam diante do banner do 1º Congresso de Orientação Parental" },
      { id: 'cg-foto-03', src: c3, thumb: c3t, width: 1066, height: 1600, alt: "Mulher de vestido vermelho em frente ao banner do congresso, na entrada do evento" },
      { id: 'cg-foto-04', src: c4, thumb: c4t, width: 1066, height: 1600, alt: "Mulher de vestido vermelho e homem de preto no palco, em frente ao telão do congresso" },
      { id: 'cg-foto-05', src: c5, thumb: c5t, width: 1600, height: 1066, alt: "Mulher de vestido vermelho fala ao microfone no palco do congresso" },
      { id: 'cg-foto-06', src: c6, thumb: c6t, width: 1600, height: 1066, alt: "Homem e mulher conversam diante do banner do congresso" },
      { id: 'cg-foto-07', src: c7, thumb: c7t, width: 1066, height: 1600, alt: "Quatro pessoas no palco segurando arranjos de flores" },
      { id: 'cg-foto-08', src: c8, thumb: c8t, width: 1066, height: 1600, alt: "Três pessoas posam no palco com um livro sobre autismo, em frente ao telão do sorteio" },
      { id: 'cg-foto-09', src: c9, thumb: c9t, width: 1066, height: 1600, alt: "Três pessoas no palco durante o sorteio de livros" },
      { id: 'cg-foto-10', src: c10, thumb: c10t, width: 1066, height: 1600, alt: "Mulher e músico com violão no palco, segurando um objeto do sorteio" },
      { id: 'cg-foto-11', src: c11, thumb: c11t, width: 1066, height: 1600, alt: "Músico toca violão no palco do auditório" },
      { id: 'cg-foto-12', src: c12, thumb: c12t, width: 1066, height: 1600, alt: "Palestrante de blazer preto fala ao microfone no palco" },
      { id: 'cg-foto-13', src: c13, thumb: c13t, width: 1066, height: 1600, alt: "Palestrante de camisa preta e calça branca fala ao microfone" },
      { id: 'cg-foto-14', src: c14, thumb: c14t, width: 1066, height: 1600, alt: "Palestrante de blazer xadrez sorri enquanto fala ao microfone" },
      { id: 'cg-foto-15', src: c15, thumb: c15t, width: 1066, height: 1600, alt: "Palestrante fala ao microfone diante do telão com slides" },
      { id: 'cg-foto-16', src: c16, thumb: c16t, width: 1066, height: 1600, alt: "Palestrante de camisa social gesticula durante sua apresentação" },
      { id: 'cg-foto-17', src: c17, thumb: c17t, width: 1066, height: 1600, alt: "Mulher de blazer branco apresenta o evento no palco" },
      { id: 'cg-foto-18', src: c18, thumb: c18t, width: 1066, height: 1600, alt: "Duas mulheres no palco durante a programação do congresso" },
      { id: 'cg-foto-19', src: c19, thumb: c19t, width: 1066, height: 1600, alt: "Palestrante de pé no palco, ao lado de uma mesa decorada em laranja" },
      { id: 'cg-foto-20', src: c20, thumb: c20t, width: 1600, height: 1066, alt: "Professor palestra sobre autismo e exercício físico, com o slide projetado ao fundo" },
      { id: 'cg-foto-21', src: c21, thumb: c21t, width: 1600, height: 1066, alt: "Palestrante em apresentação no auditório, com o slide do congresso ao fundo" },
      { id: 'cg-foto-22', src: c22, thumb: c22t, width: 1600, height: 1066, alt: "Palestrante apresenta slides no auditório, diante do público" },
      { id: 'cg-foto-23', src: c23, thumb: c23t, width: 1600, height: 1066, alt: "Palestrante apresenta no telão um slide com um girassol" },
      { id: 'cg-foto-24', src: c24, thumb: c24t, width: 1066, height: 1600, alt: "Público atento na plateia do auditório" },
      { id: 'cg-foto-25', src: c25, thumb: c25t, width: 1600, height: 1066, alt: "Plateia do auditório durante uma das palestras" },
      { id: 'cg-foto-26', src: c26, thumb: c26t, width: 1066, height: 1600, alt: "Duas pessoas assistem a uma palestra na plateia" },
      { id: 'cg-foto-27', src: c27, thumb: c27t, width: 1600, height: 1066, alt: "Voluntária entrevista um convidado diante do banner do congresso" },
      { id: 'cg-foto-28', src: c28, thumb: c28t, width: 1600, height: 1066, alt: "Equipe de recepção sentada em mesas de credenciamento ao ar livre" },
      { id: 'cg-foto-29', src: c29, thumb: c29t, width: 1066, height: 1600, alt: "Voluntárias com camisetas do evento na entrada do congresso" },
      { id: 'cg-foto-30', src: c30, thumb: c30t, width: 1280, height: 1600, alt: "Duas mulheres posam com um livro e uma mochila laranja do evento" },
      { id: 'cg-foto-31', src: c31, thumb: c31t, width: 1280, height: 1600, alt: "Homem e mulher posam com um livro e uma mochila laranja do evento" },
      { id: 'cg-foto-32', src: c32, thumb: c32t, width: 1066, height: 1600, alt: "Homem e mulher posam com um livro do evento" },
      { id: 'cg-foto-33', src: c33, thumb: c33t, width: 1066, height: 1600, alt: "Duas mulheres posam com um livro do evento" },
      { id: 'cg-foto-34', src: c34, thumb: c34t, width: 1600, height: 1066, alt: "Duas mulheres riem juntas durante o congresso" },
      { id: 'cg-foto-35', src: c35, thumb: c35t, width: 1200, height: 1600, alt: "Duas pessoas posam em frente ao telão com o convite para o Instagram do Instituto" },
      { id: 'cg-foto-36', src: c36, thumb: c36t, width: 1125, height: 1379, alt: "Duas mulheres se abraçam diante do banner do congresso" },
      { id: 'cg-foto-37', src: c37, thumb: c37t, width: 1125, height: 1292, alt: "Duas mulheres posam em frente ao banner do congresso" },
      { id: 'cg-foto-38', src: c38, thumb: c38t, width: 900, height: 1600, alt: "Cinco pessoas posam juntas em frente ao banner do congresso" },
      { id: 'cg-foto-39', src: c39, thumb: c39t, width: 1600, height: 1066, alt: "Mesa de café da manhã com bolos e frutas para os participantes" },
      { id: 'cg-foto-40', src: c40, thumb: c40t, width: 1600, height: 1066, alt: "Livros do Instituto Autismo Campo Grande sobre uma mesa laranja" },
      { id: 'cg-foto-41', src: c41, thumb: c41t, width: 1066, height: 1600, alt: "Troféus em formato de peças de quebra-cabeça do 1º Congresso de Orientação Parental" },
      { id: 'cg-foto-42', src: c42, thumb: c42t, width: 1600, height: 1066, alt: "Folhetos “Por um mundo com mais amor” sobre a mesa" },
    ],
    videos: [],
  },
  {
    id: '2a-caminhada',
    title: '2ª Caminhada pela Conscientização do Autismo',
    date: '2026-04-11', // data dos arquivos originais; confirmar com a cliente
    photos: [
      {
        id: '2a-foto-01',
        src: p1,
        thumb: p1t,
        width: 785,
        height: 1400,
        alt: "Grupo de participantes em pé no palco, em frente ao banner da 2ª Caminhada pela Conscientização do Autismo em Campo Grande",
        caption: "Equipe no palco da 2ª Caminhada",
      },
      {
        id: '2a-foto-02',
        src: p2,
        thumb: p2t,
        width: 785,
        height: 1400,
        alt: "Mulher ao lado de um painel sobre o autismo, em frente às arquibancadas",
        caption: "Conscientização no evento",
      },
      {
        id: '2a-foto-03',
        src: p3,
        thumb: p3t,
        width: 785,
        height: 1400,
        alt: "Mulher de camiseta colorida do evento fala ao público",
        caption: "Palavras ao público",
      },
      {
        id: '2a-foto-04',
        src: p4,
        thumb: p4t,
        width: 785,
        height: 1400,
        alt: "Mulher e homem de camisetas coloridas com mãos pintadas conversam durante o evento",
        caption: "Voz de quem constrói o movimento",
      },
      {
        id: '2a-foto-05',
        src: p5,
        thumb: p5t,
        width: 787,
        height: 1400,
        alt: "Dois voluntários sorriem em uma selfie durante o evento",
        caption: "Voluntários em clima de alegria",
      },
      {
        id: '2a-foto-06',
        src: p6,
        thumb: p6t,
        width: 785,
        height: 1400,
        alt: "Pessoa fantasiada de personagem com saia colorida se diverte no evento à noite",
        caption: "Personagem animando a noite",
      },
      {
        id: '2a-foto-07',
        src: p7,
        thumb: p7t,
        width: 785,
        height: 1400,
        alt: "Cão dourado de assistência com colete preto, visto de costas",
        caption: "Cão de assistência",
      },
      {
        id: '2a-foto-08',
        src: p8,
        thumb: p8t,
        width: 785,
        height: 1400,
        alt: "Quatro mulheres de pé no palco, durante a programação do evento",
        caption: "Programação no palco",
      },
      {
        id: '2a-foto-09',
        src: p9,
        thumb: p9t,
        width: 785,
        height: 1400,
        alt: "Mulher e homem conversam ao ar livre, com árvores e o parque ao fundo",
        caption: "Conversa no parque",
      },
      {
        id: '2a-foto-10',
        src: p10,
        thumb: p10t,
        width: 785,
        height: 1400,
        alt: "Dois bonecos de papelão de crianças praticando judô, um com cabelo loiro e óculos e outro com cabelo escuro",
        caption: "Personagens do evento",
      },
      {
        id: '2a-foto-11',
        src: p11,
        thumb: p11t,
        width: 720,
        height: 1280,
        alt: "Voluntária de camiseta laranja do evento atende em uma tenda",
        caption: "Voluntária atendendo na tenda",
      },
      {
        id: '2a-foto-12',
        src: p12,
        thumb: p12t,
        width: 785,
        height: 1400,
        alt: "Bonecos de papelão ao lado de um banner, sob uma tenda no evento",
        caption: "Espaço de atividades",
      },
      {
        id: '2a-foto-13',
        src: p13,
        thumb: p13t,
        width: 720,
        height: 1280,
        alt: "Mulher e homem sorriem durante conversa no evento",
        caption: "Momento de descontração",
      },
      {
        id: '2a-foto-14',
        src: p14,
        thumb: p14t,
        width: 785,
        height: 1400,
        alt: "Artista caracterizado em apresentação no palco, ao lado de uma mulher com microfone",
        caption: "Apresentação artística",
      },
      {
        id: '2a-foto-15',
        src: p15,
        thumb: p15t,
        width: 785,
        height: 1400,
        alt: "Expositor sentado em sua barraca, em meio à área gramada do parque",
        caption: "Feirinha no parque",
      },
      {
        id: '2a-foto-16',
        src: p16,
        thumb: p16t,
        width: 785,
        height: 1400,
        alt: "Público caminhando pela praça durante a 2ª Caminhada",
        caption: "Público no parque",
      },
      {
        id: '2a-foto-17',
        src: p17,
        thumb: p17t,
        width: 785,
        height: 1400,
        alt: "Três pessoas abraçadas, sorrindo para a foto à noite, durante o evento",
        caption: "Abraço no fim da noite",
      },
      {
        id: '2a-foto-18',
        src: p18,
        thumb: p18t,
        width: 785,
        height: 1400,
        alt: "Participantes seguram cartazes durante o evento à noite",
        caption: "Cartazes pela causa",
      },
      {
        id: '2a-foto-19',
        src: p19,
        thumb: p19t,
        width: 785,
        height: 1400,
        alt: "Três adultos posam juntos à noite, ao lado de uma estrutura branca do parque",
        caption: "Encontro de amigos e apoiadores",
      },
      {
        id: '2a-foto-20',
        src: p20,
        thumb: p20t,
        width: 785,
        height: 1400,
        alt: "Mulher de camiseta colorida fala ao ar livre, com o parque ao fundo",
        caption: "Mensagem de conscientização",
      },
    ],
    videos: [
      { id: 'v2a-1', title: 'Parte 1: Chegada e voluntários', youtube: 's5vUQkPgKL8', poster: v1, width: 1920, height: 1080 },
      { id: 'v2a-2', title: 'Parte 2: Programação no palco', youtube: 'P-LV4ip5kXs', poster: v2, width: 1920, height: 1080 },
      { id: 'v2a-3', title: 'Parte 3: A noite e a caminhada', youtube: 'ztpYoDfjcyY', poster: v3, width: 1920, height: 1080 },
      { id: 'v2a-4', title: 'Acolhimento e solidariedade', youtube: 'k6e2qE_BF68', poster: vc1, width: 1920, height: 1080 },
      { id: 'v2a-5', title: 'Melhores momentos', youtube: 'X3qCD0c5Rto', poster: vc2, width: 1920, height: 1080 },
      { id: 'v2a-6', title: 'Circuito de atividades', youtube: 'x6d9tKMSFzE', poster: vc3, width: 1920, height: 1080 },
      { id: 'v2a-7', title: 'Autonomia se constrói com apoio', youtube: 'F8gwTkCBws8', poster: vc4, width: 1920, height: 1080 },
      { id: 'v2a-8', title: 'Inclusão em cada detalhe', youtube: 'fT8VOgDtES4', poster: vc5, width: 1920, height: 1080 },
    ],
  },
  {
    id: '1a-caminhada',
    title: '1ª Caminhada pela Conscientização do Autismo',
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
    videos: [
      { id: 'v1a-1', title: 'Retrospectiva', youtube: 'EldNNqWsBx0', poster: vretro, width: 1920, height: 1080 },
    ],
  },
]

export const EVENTS_SORTED = [...EVENTS].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
export const getEvent = (id) => EVENTS.find((e) => e.id === id)
export const visiblePhotos = (event) => event.photos.filter((p) => !p.hidden)
export const coverOf = (event) => {
  const list = visiblePhotos(event)
  return list.find((p) => p.id === event.cover) || list[0]
}
export const allVideos = () => EVENTS_SORTED.flatMap((e) => e.videos.map((v) => ({ ...v, event: e.title })))
export const albumUrl = (id) => `/galeria/?evento=${id}`
