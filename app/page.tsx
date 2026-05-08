export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Optimization
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Split Test AI Prompts<br />
          <span className="text-[#58a6ff]">with Traffic Routing</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Route production AI traffic between prompt versions, track conversion metrics, and automatically promote winning variants — no guesswork, just data.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Free Trial — $49/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">No credit card required to start. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { title: 'Traffic Splitting', desc: 'Route requests between prompt variants by percentage with zero latency overhead.' },
          { title: 'Conversion Tracking', desc: 'Collect experiment results via webhooks and measure what actually matters.' },
          { title: 'Auto-Promotion', desc: 'Statistically significant winners get promoted automatically — no manual work.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$49</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · billed monthly</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited prompt experiments',
              'API proxy with traffic splitting',
              'Webhook result collection',
              'Auto-promote winning variants',
              'Dashboard & analytics',
              'Email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does the traffic routing work?',
              a: 'You define prompt variants and assign traffic percentages. Our API proxy intercepts your AI requests and routes each one to the correct variant, logging the result for analysis.'
            },
            {
              q: 'What counts as a conversion?',
              a: 'You define it. Send a webhook event when a user completes any action you care about — a purchase, a click, a rating — and we tie it back to the prompt variant that generated the response.'
            },
            {
              q: 'When does auto-promotion trigger?',
              a: 'Once a variant reaches statistical significance (p < 0.05) with enough samples, PromptRouter automatically shifts 100% of traffic to the winner and notifies you.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} PromptRouter. All rights reserved.
      </footer>
    </main>
  )
}
