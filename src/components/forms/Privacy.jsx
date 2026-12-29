// Aviso de privacidade exibido em todos os formulários.
export default function PrivacyNote({ purpose }) {
  return (
    <p className="form__privacy">
      {purpose} Usamos os dados apenas para esse contato, sem vendê-los ou usá-los em publicidade, conforme a LGPD.
      Saiba mais na <a href="/privacidade.html">Política de Privacidade</a>.
    </p>
  )
}
