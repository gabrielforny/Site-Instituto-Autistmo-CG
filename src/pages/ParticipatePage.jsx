import Shell, { BackLink } from './Shell'
import Icon from '../components/Icons'
import VolunteerForm from '../components/forms/VolunteerForm'
import DonationPanel from '../components/forms/DonationPanel'
import PartnerForm from '../components/forms/PartnerForm'

const PAGES = {
  voluntario: {
    crumb: 'Seja um voluntário',
    title: 'Seja um voluntário',
    lead: 'Faça parte do nosso time de voluntários e nos ajude a fazer esse evento acontecer. Conte um pouco sobre você e como gostaria de ajudar; entraremos em contato.',
    Form: VolunteerForm,
  },
  doador: {
    crumb: 'Seja um doador',
    title: 'Seja um doador',
    lead: 'Sua doação ajuda o Instituto a manter e ampliar as ações de conscientização, o acolhimento às famílias e a realização da Caminhada. Escolha a forma que preferir e fale direto com a nossa equipe.',
    Form: DonationPanel,
  },
  parceiro: {
    crumb: 'Seja um parceiro ou anunciante',
    title: 'Seja um parceiro ou anunciante',
    lead: 'Clínicas, espaços, empresas e profissionais podem apoiar o Instituto, patrocinar o evento ou divulgar o seu negócio aqui no site.',
    Form: PartnerForm,
    extra: (
      <ul className="checklist way-panel__list">
        <li><Icon name="check" size={18} />Parceiro: seu estabelecimento apresentado na área de Parceiros, com contato direto por WhatsApp.</li>
        <li><Icon name="check" size={18} />Patrocínio: apoio à Caminhada e às ações do Instituto.</li>
        <li><Icon name="check" size={18} />Anúncio: divulgação comercial do seu negócio no site.</li>
      </ul>
    ),
  },
}

export default function ParticipatePage({ kind }) {
  const page = PAGES[kind]
  const { Form } = page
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
          <p className="eyebrow">Faça parte desse movimento</p>
          <h1 className="fpage__title">{page.title}</h1>
          <p className="fpage__lead">{page.lead}</p>
        </header>

        <div className="way-panel fpage__card">
          {page.extra}
          <Form />
        </div>
      </section>
    </Shell>
  )
}
