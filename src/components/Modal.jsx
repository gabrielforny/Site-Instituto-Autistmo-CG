import { useEffect, useRef } from 'react'

// Diálogo acessível baseado no <dialog> nativo: foco preso, Esc fecha, foco volta ao gatilho.
export default function Modal({ open, onClose, labelledBy, className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (open && !dlg.open) {
      dlg.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (!open && dlg.open) dlg.close()
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby={labelledBy}
      onClose={() => {
        document.documentElement.style.overflow = ''
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close()
      }}
    >
      {open && (
        <div className="modal__panel">
          <button type="button" className="modal__close" onClick={() => ref.current?.close()} aria-label="Fechar">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}
