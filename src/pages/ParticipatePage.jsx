import { useEffect } from 'react'
import Shell, { BackLink } from './Shell'
import Icon from '../components/Icons'
import WhatsappForm from '../components/forms/WhatsappForm'
import { FORMS } from '../components/forms/configs'
import { track } from '../analytics'

// Cada página: conteúdo + qual formulário (config em components/forms/configs.js).
// O voluntariado não tem página aqui: abre o Google Forms oficial (LINKS.volunteerForm).
const PAGES = {
  doador: {
    crumb: 'Seja um doador',
    title: 'Seja um doador',
    lead: 'Sua doação ajuda o Instituto a manter e ampliar as ações de conscientização, o acolhimento às famílias e a realização da Caminhada. Conte como deseja contribuir e fale direto com a nossa equipe.',
    form: FORMS.doacao,
    note: 'Por segurança, o site não pede dados bancários nem de cartão. Os detalhes da doação são combinados pelo WhatsApp oficial do Instituto.',
  },
  parceiro: {
    crumb: 'Seja um parceiro',
    title: 'Seja um parceiro',
    lead: 'Clínicas, espaços, empresas e profissionais podem apoiar o Instituto e apresentar o seu trabalho na nossa área de Parceiros.',
    form: FORMS.parceria,
    extra: (
      <ul className="checklist way-panel__list">
        <li><Icon name="check" size={18} />Seu estabelecimento apresentado na área de Parceiros, com contato direto por WhatsApp.</li>
        <li><Icon name="check" size={18} />Apoio à Caminhada e às ações do Instituto.</li>
      </ul>
    ),
  },
  anunciante: {
    crumb: 'Anuncie no site',
    title: 'Anuncie no site',
    lead: 'Divulgue sua marca para famílias e apoiadores do Instituto e ajude a financiar as ações do movimento. Conte sobre o seu negócio e retornaremos pelo WhatsApp.',
    form: FORMS.anuncio,
  },
  feirinha: {
    crumb: 'Feirinha de Empreendedorismo',
    title: 'Seja um expositor da nossa feirinha',
    eyebrow: 'Feirinha · 10 de abril de 2027',
    lead: 'Você é empreendedor ou artesão e quer divulgar seu trabalho? Participe da nossa Feirinha de Empreendedorismo e faça parte dessa iniciativa de inclusão e geração de oportunidades.',
    form: FORMS.feirinha,
    event: 'feirinha_page_view',
  },
}

export default function ParticipatePage({ kind }) {
  const page = PAGES[kind]
  useEffect(() => {
    if (page.event) track(page.event)
  }, [page.event])

  return (
    <Shell>
      <section className="container fpage">
        <BackLink fallback="/#participe">Voltar</BackLink>
        <nav className="crumbs" aria-label="Você está em">
          <a href="/">Início</a>
          <span aria-hidden="true">›</span>
          <a href="/#participe">Participe</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{page.crumb}</span>
        </nav>

        <header className="fpage__head">
          <p className="eyebrow">{page.eyebrow || 'Faça parte desse movimento'}</p>
          <h1 className="fpage__title">{page.title}</h1>
          <p className="fpage__lead">{page.lead}</p>
        </header>

        <div className="way-panel fpage__card">
          {page.extra}
          <WhatsappForm config={page.form} initial={page.form.interest ? { interesse: page.form.interest } : {}} />
          {page.note && <p className="form__small">{page.note}</p>}
        </div>
      </section>
    </Shell>
  )
}
