interface CertificateCardProps {
  name: string
  certId: string
  date: string
}

export default function CertificateCard({ name, certId, date }: CertificateCardProps) {
  return (
    <div
      id="certificate"
      className="relative overflow-hidden rounded-3xl p-8 sm:p-14 max-w-2xl mx-auto"
      style={{
        background: 'linear-gradient(135deg, #050F1E 0%, #0B1F3A 50%, #050F1E 100%)',
        border: '2px solid rgba(0,245,212,0.5)',
        boxShadow: '0 0 60px rgba(0,245,212,0.2), inset 0 0 60px rgba(0,245,212,0.03)',
      }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      {/* Corner accents */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-accent/50 rounded-tl-lg pointer-events-none" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-accent/50 rounded-tr-lg pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-accent/50 rounded-bl-lg pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-accent/50 rounded-br-lg pointer-events-none" />

      {/* Glow orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-accent/8 blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center mb-8">
        <p className="text-accent font-black text-2xl tracking-tight glow-text">AI</p>
        <p className="text-white/50 text-xs tracking-widest uppercase font-medium mt-0.5">
          Parenting Global Academy
        </p>
        <div className="mt-5 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      </div>

      {/* Body */}
      <div className="relative z-10 text-center">
        <p className="text-gray-400 text-xs uppercase tracking-widest mb-3">This certifies that</p>

        <h2
          className="text-4xl sm:text-5xl font-black text-accent mb-6 leading-tight glow-text"
        >
          {name || 'Your Name'}
        </h2>

        <p className="text-gray-300 text-sm mb-1.5">has successfully completed</p>
        <p className="text-xl sm:text-2xl font-bold text-white mb-1">
          AI Parenting Level 1 Certification
        </p>
        <p className="text-gray-500 text-xs mb-10">AI Literacy Programme · Global Academy</p>

        {/* Footer row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-5 border-t border-white/[0.08] pt-6">
          <div className="text-center sm:text-left">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Date Issued</p>
            <p className="text-white font-semibold text-sm">{date}</p>
          </div>

          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(0,245,212,0.1)',
              border: '2px solid rgba(0,245,212,0.4)',
              boxShadow: '0 0 20px rgba(0,245,212,0.3)',
            }}
          >
            <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Certificate ID</p>
            <p className="text-white font-semibold font-mono text-xs">{certId}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
