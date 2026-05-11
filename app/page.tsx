'use client'
import { useState } from 'react'

const faqs = [
  {
    q: 'Who is this for?',
    a: 'Freelancers, consultants, and self-employed professionals earning $50k+ annually who need to track and save for quarterly estimated tax payments.'
  },
  {
    q: 'How does the calculator work?',
    a: 'Enter your gross income, deductible expenses, and state. We estimate your federal + state tax liability and tell you exactly how much to set aside each quarter.'
  },
  {
    q: 'Is my data safe?',
    a: 'Guest calculations stay in your browser via local storage. Subscribers get encrypted cloud storage and full payment history — never sold, never shared.'
  }
]

export default function Home() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* NAV */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg tracking-tight">FreelanceTax</span>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="bg-[#58a6ff] text-[#0d1117] text-sm font-semibold px-4 py-2 rounded-md hover:bg-[#79b8ff] transition-colors"
        >
          Get Started
        </a>
      </nav>

      {/* HERO */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Built for freelancers earning $50k+
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop Guessing Your{' '}
          <span className="text-[#58a6ff]">Quarterly Taxes</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Enter your income, expenses, and state — get the exact amount to bucket away each quarter. No spreadsheets, no surprises.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-base"
          >
            Start Saving Correctly — $15/mo
          </a>
          <a
            href="#pricing"
            className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-md hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors text-base"
          >
            See Pricing
          </a>
        </div>
        <p className="text-[#8b949e] text-sm mt-4">Free guest calculator · No credit card to try</p>
      </section>

      {/* FEATURES STRIP */}
      <section className="bg-[#161b22] border-y border-[#21262d] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { icon: '🧮', title: 'Instant Estimate', desc: 'Federal + state tax calculated in seconds' },
            { icon: '📅', title: 'Quarterly Buckets', desc: 'Know exactly what to save Q1–Q4' },
            { icon: '📊', title: 'Payment History', desc: 'Track every payment with your dashboard' }
          ].map((f) => (
            <div key={f.title}>
              <div className="text-3xl mb-2">{f.icon}</div>
              <div className="text-white font-semibold mb-1">{f.title}</div>
              <div className="text-[#8b949e] text-sm">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="max-w-md mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-4">PRO</span>
          <div className="text-5xl font-extrabold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited tax calculations',
              'Federal + all 50 state rates',
              'Quarterly payment dashboard',
              'Payment history & export',
              'Email reminders before due dates',
              'Priority support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-base"
          >
            Subscribe Now
          </a>
          <p className="text-[#8b949e] text-xs mt-3">Secured by Lemon Squeezy · 30-day money-back guarantee</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-[#161b22] border border-[#21262d] rounded-lg overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left px-5 py-4 flex justify-between items-center text-white font-medium hover:text-[#58a6ff] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="text-[#58a6ff] text-lg">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-[#8b949e] text-sm leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#21262d] py-6 text-center text-[#8b949e] text-xs">
        © {new Date().getFullYear()} FreelanceTax · Not a substitute for professional tax advice
      </footer>
    </main>
  )
}
