import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Cpu, RotateCcw, ShieldCheck, Wrench } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import ScrollReveal from '../components/ScrollReveal';

const included = [
  'NOMOU monitoring node for use during your subscription',
  'Access to the connected platform and live sensor readings',
  'Warranty and maintenance while your subscription is active',
];

export default function Pricing() {
  const { isDark } = useTheme();

  const text = isDark ? 'text-white' : 'text-[#0a120e]';
  const muted = isDark ? 'text-white/55' : 'text-gray-500';
  const panel = isDark ? 'bg-white/[0.04] border-white/10' : 'bg-white border-gray-200 shadow-xl shadow-green-900/5';

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? 'bg-[#0a120e]' : 'bg-[#F7FAF7]'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <ScrollReveal className="text-center mb-12">
          <span className={`text-xs font-bold uppercase tracking-[0.2em] ${isDark ? 'text-green-light' : 'text-green-primary'}`}>
            GCC Connect Subscription
          </span>
          <h1 className={`text-4xl sm:text-6xl font-black mt-3 leading-tight ${text}`}>
            Clear pricing for <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-primary to-lime">smart growing.</span>
          </h1>
          <p className={`mt-5 text-lg max-w-2xl mx-auto ${muted}`}>
            Start with a NOMOU node and three months of service included. Continue month to month after that.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <section className={`max-w-5xl mx-auto rounded-[2rem] border overflow-hidden ${panel}`}>
            <div className="h-1.5 bg-gradient-to-r from-green-primary via-lime to-green-light" />
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className={`p-8 sm:p-10 lg:p-12 ${isDark ? 'bg-green-primary/10' : 'bg-gradient-to-br from-pale-green to-white'}`}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-primary/10 text-green-primary text-xs font-bold uppercase tracking-wider mb-7">
                  <Cpu size={14} /> NOMOU Node Subscription
                </div>

                <p className={`text-sm font-semibold ${muted}`}>Initial payment</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className={`text-6xl sm:text-7xl font-black tracking-tight ${text}`}>50</span>
                  <span className={`text-xl font-bold ${muted}`}>KWD</span>
                </div>
                <p className={`mt-2 text-sm ${muted}`}>Includes the node and the first 3 months of subscription.</p>

                <div className={`my-7 border-t ${isDark ? 'border-white/10' : 'border-green-primary/15'}`} />

                <p className={`text-sm font-semibold ${muted}`}>After the first 3 months</p>
                <p className={`mt-1 text-3xl font-black ${text}`}>4 KWD <span className={`text-base font-medium ${muted}`}>per month</span></p>

                <Link to="/contact"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-primary to-green-light px-6 py-4 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-green-primary/25">
                  Request the subscription <ArrowRight size={16} />
                </Link>
              </div>

              <div className="p-8 sm:p-10 lg:p-12">
                <h2 className={`text-2xl font-black mb-2 ${text}`}>What’s included</h2>
                <p className={`text-sm mb-7 ${muted}`}>The subscription gives you the node and ongoing NOMOU service for your farm or growing space.</p>

                <div className="space-y-4">
                  {included.map(item => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-primary/10">
                        <Check size={14} className="text-green-primary" />
                      </span>
                      <span className={`text-sm leading-6 ${isDark ? 'text-white/75' : 'text-gray-700'}`}>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-3 mt-9">
                  <div className={`rounded-2xl border p-4 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-gray-100 bg-gray-50'}`}>
                    <ShieldCheck size={20} className="text-green-primary mb-2" />
                    <p className={`text-sm font-bold ${text}`}>Covered while active</p>
                    <p className={`mt-1 text-xs leading-5 ${muted}`}>Warranty and maintenance are included during your subscription.</p>
                  </div>
                  <div className={`rounded-2xl border p-4 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-gray-100 bg-gray-50'}`}>
                    <RotateCcw size={20} className="text-green-primary mb-2" />
                    <p className={`text-sm font-bold ${text}`}>Simple cancellation</p>
                    <p className={`mt-1 text-xs leading-5 ${muted}`}>If you cancel, NOMOU arranges to retrieve its node.</p>
                  </div>
                </div>

                <div className={`mt-7 flex items-start gap-3 rounded-xl p-4 ${isDark ? 'bg-white/[0.03]' : 'bg-pale-green/60'}`}>
                  <Wrench size={17} className="text-green-primary mt-0.5 shrink-0" />
                  <p className={`text-xs leading-5 ${muted}`}>
                    The node remains NOMOU property and is provided for use while the subscription is active. Contact us to arrange service or cancellation.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal className="mt-8 text-center">
          <p className={`text-sm ${muted}`}>
            Need a multi-node or institutional arrangement? <Link to="/contact" className="text-green-primary font-semibold hover:underline">Talk to the NOMOU team</Link>.
          </p>
        </ScrollReveal>
      </div>
    </div>
  );
}
