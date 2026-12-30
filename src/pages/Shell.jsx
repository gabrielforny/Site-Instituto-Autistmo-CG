import Header from '../components/Header'
import Footer from '../components/Footer'
import CookieBanner from '../components/CookieBanner'
import FloatingWhatsapp from '../components/FloatingWhatsapp'

// Moldura das páginas internas: cabeçalho, conteúdo, rodapé e aviso de privacidade.
export default function Shell({ children }) {
  return (
    <>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="page">
        {children}
      </main>
      <Footer />
      <CookieBanner />
      <FloatingWhatsapp />
    </>
  )
}

// "Voltar": retorna à página anterior do site; se a pessoa chegou direto, vai para a seção de origem.
export function BackLink({ fallback, children }) {
  const onClick = (e) => {
    try {
      if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
        e.preventDefault()
        history.back()
      }
    } catch {
      /* segue o link normal */
    }
  }
  return (
    <a className="backlink" href={fallback} onClick={onClick}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" />
      </svg>
      {children}
    </a>
  )
}
