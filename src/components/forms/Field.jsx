import { useId } from 'react'

// Campo de formulário acessível: rótulo visível, ajuda, erro associado (aria-describedby/aria-invalid).
export default function Field({
  name,
  label,
  form,
  type = 'text',
  options,
  hint,
  optional = false,
  rows = 4,
  mask,
  ...rest
}) {
  const uid = useId()
  const id = `${uid}-${name}`
  const error = form.errors[name]
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    name,
    value: form.values[name],
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy,
    'aria-required': !optional || undefined,
    onChange: (e) => form.setValue(name, mask ? mask(e.target.value) : e.target.value),
    onBlur: () => form.blur(name),
    ...rest,
  }

  let control
  if (type === 'textarea') control = <textarea rows={rows} {...common} />
  else if (type === 'select')
    control = (
      <select {...common}>
        <option value="">Selecione…</option>
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
    )
  else control = <input type={type} {...common} />

  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__opt"> (opcional)</span>}
      </label>
      {control}
      {hint && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__err" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  )
}
