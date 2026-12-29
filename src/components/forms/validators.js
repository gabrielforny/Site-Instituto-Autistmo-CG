// Validações simples e mensagens em português. Cada regra devolve a mensagem de erro ou ''.
export const digits = (s = '') => s.replace(/\D/g, '')

export const required = (msg = 'Preencha este campo.') => (v) => (String(v ?? '').trim() ? '' : msg)
export const minLen = (n, msg) => (v) =>
  String(v ?? '').trim().length >= n || !String(v ?? '').trim() ? '' : msg || `Escreva pelo menos ${n} caracteres.`
export const fullName = (v) =>
  String(v ?? '').trim() && String(v).trim().split(/\s+/).length < 2 ? 'Informe nome e sobrenome.' : ''
export const email = (v) =>
  !String(v ?? '').trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim()) ? '' : 'Informe um e-mail válido, como nome@exemplo.com.'
export const phoneBR = (v) => {
  const d = digits(v).replace(/^55(?=\d{10,11}$)/, '')
  if (!d) return ''
  return d.length === 10 || d.length === 11 ? '' : 'Informe o WhatsApp com DDD, por exemplo (21) 98226-5388.'
}
export const mustBeTrue = (msg) => (v) => (v ? '' : msg)

// (21) 98226-5388 enquanto a pessoa digita
export function maskPhone(value) {
  const d = digits(value).slice(0, 11)
  if (d.length <= 2) return d ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function runRules(values, rules) {
  const errors = {}
  for (const [name, list] of Object.entries(rules)) {
    for (const rule of list) {
      const msg = rule(values[name], values)
      if (msg) {
        errors[name] = msg
        break
      }
    }
  }
  return errors
}
