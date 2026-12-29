// ---------------------------------------------------------------------------
// Google Analytics 4 — carregado SOMENTE com (1) ID configurado e (2) consentimento de
// estatísticas. Nenhum dado pessoal de formulário (nome, e-mail, telefone, mensagem) é
// enviado: os eventos carregam apenas identificadores de conteúdo (ex.: partner_id).
// Catálogo de eventos: docs/ANALYTICS.md
// ---------------------------------------------------------------------------
import { GA_MEASUREMENT_ID } from './config'
import { getConsent } from './consent'

let loaded = false
const pending = []

const allowed = () => !!GA_MEASUREMENT_ID && getConsent()?.analytics === true

function load() {
  if (loaded || !allowed()) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true, allow_google_signals: false })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`
  document.head.appendChild(s)
  pending.splice(0).forEach(([name, params]) => window.gtag('event', name, params))
}

function revoke() {
  if (!GA_MEASUREMENT_ID) return
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true
}

export function initAnalytics() {
  if (allowed()) load()
  window.addEventListener('consent-change', (e) => {
    if (e.detail?.analytics) {
      window[`ga-disable-${GA_MEASUREMENT_ID}`] = false
      load()
    } else {
      revoke()
    }
  })
}

/**
 * Registra um evento padronizado. Sem ID/consentimento, não faz nada (e nada é guardado).
 * Parâmetros devem ser apenas identificadores/categorias — nunca dados digitados em formulários.
 */
export function track(name, params = {}) {
  if (import.meta.env.DEV) console.debug('[analytics]', name, params)
  if (!allowed()) return
  if (!loaded) {
    pending.push([name, params])
    load()
    return
  }
  window.gtag('event', name, params)
}

// Parâmetros padrão de um parceiro (base dos relatórios individuais).
export const partnerParams = (p) => ({
  partner_id: p.id,
  partner_name: p.shortName || p.name,
  partner_category: p.category,
})
