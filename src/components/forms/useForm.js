import { useState } from 'react'
import { runRules } from './validators'

export default function useForm(initial, rules) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const setValue = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    // limpa o erro assim que o campo passa a ser válido
    setErrors((e) => {
      if (!e[name]) return e
      const next = runRules({ ...values, [name]: value }, { [name]: rules[name] || [] })
      if (next[name]) return e
      const { [name]: _drop, ...rest } = e
      return rest
    })
  }

  const blur = (name) => {
    const next = runRules(values, { [name]: rules[name] || [] })
    setErrors((e) => {
      const { [name]: _drop, ...rest } = e
      return { ...rest, ...next }
    })
  }

  // valida tudo; devolve true se ok e, senão, põe o foco no primeiro campo com erro
  const validateAll = (formEl) => {
    const next = runRules(values, rules)
    setErrors(next)
    const first = Object.keys(rules).find((n) => next[n])
    if (first) formEl?.querySelector(`[name="${first}"]`)?.focus()
    return !first
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
  }

  return { values, errors, setValue, blur, validateAll, reset }
}
