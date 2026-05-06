import Link from 'next/link'

export default function Footer() {
  return (
    <footer
      className="border-t border-white/[0.06] py-12 mt-auto"
      style={{ background: 'rgba(5,15,30,0.9)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-accent font-black text-xl">AI</span>
              <span className="text-white/80 font-semibold text-sm">Parenting Global Academy</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Empowering the next generation of AI Architects. Not just consumers.
            </p>
          </div>

          <div>
            <h4 className="text-white/60 font-semibold mb-4 text-xs uppercase tracking-widest">
              Programme
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Course', href: '/course' },
                { label: 'Hidden Language Lab', href: '/lab' },
                { label: 'Assessment', href: '/quiz' },
                { label: 'Certificate', href: '/certificate' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href}
                    className="text-gray-500 hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/60 font-semibold mb-4 text-xs uppercase tracking-widest">
              Get Certified
            </h4>
            <p className="text-gray-500 text-sm mb-5 leading-relaxed">
              Join families building AI literacy together. Complete in one hour. £5 only.
            </p>
            <Link
              href="/signup"
              className="inline-block bg-accent text-primary font-bold px-6 py-2.5 rounded-full text-sm hover:shadow-glow hover:scale-105 transition-all duration-200">
              Start Now — £5
            </Link>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <span>© {new Date().getFullYear()} AI Parenting Global Academy. All rights reserved.</span>
          <span>Powered by Firebase · Next.js · No backend</span>
        </div>
      </div>
    </footer>
  )
}
