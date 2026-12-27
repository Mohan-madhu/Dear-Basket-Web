import React from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, Check, Clock3, MapPin, Menu, ShieldCheck, ShoppingBasket, X } from 'lucide-react'
import './styles.css'

const categories = [
  { emoji: '🥛', title: 'Fresh Milk', text: 'Reliable daily milk delivery, made simple.' },
  { emoji: '🛒', title: 'Groceries', text: 'Everyday essentials from your neighbourhood.' },
  { emoji: '🍱', title: 'Food Delivery', text: 'Freshly prepared meals delivered with care.' },
]

const promises = [
  ['Fresh every day', 'Quality products selected for your home.'],
  ['On-time delivery', 'Clear delivery windows and live order updates.'],
  ['Simple and secure', 'A trusted checkout and helpful customer support.'],
]

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-cream text-slate-900">
      <header className="sticky top-0 z-30 border-b border-basket-100/80 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Dear Basket home">
            <img src="/dear-basket-logo.jpg" alt="Dear Basket logo" className="h-11 w-11 rounded-2xl object-cover shadow-soft" />
            <div>
              <div className="font-display text-2xl font-bold leading-none text-basket-900">Dear Basket</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-basket-600">Freshness, delivered</div>
            </div>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-basket-700">Services</a>
            <a href="#how-it-works" className="transition hover:text-basket-700">How it works</a>
            <a href="#contact" className="transition hover:text-basket-700">Contact</a>
            <a href="#download" className="rounded-full bg-basket-600 px-5 py-3 text-white shadow-sm transition hover:bg-basket-700">Get started <ArrowRight className="ml-1 inline h-4 w-4" /></a>
          </nav>
          <button className="rounded-xl p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && <nav className="border-t border-basket-100 px-5 py-4 md:hidden"><div className="flex flex-col gap-4 font-semibold"><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></div></nav>}
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-basket-100 bg-white px-4 py-2 text-sm font-bold text-basket-700 shadow-sm"><span className="h-2 w-2 rounded-full bg-basket-500" /> Serving your everyday needs</div>
              <h1 className="max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight text-basket-900 sm:text-6xl lg:text-7xl">Everything your home needs, in one <span className="text-basket-500">dear</span> basket.</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Fresh milk, groceries and prepared food delivered with care. Dear Basket makes everyday ordering dependable, transparent and easy.</p>
              <div className="mt-9 flex flex-wrap gap-3"><a href="#services" className="rounded-full bg-basket-600 px-6 py-3.5 font-bold text-white shadow-soft transition hover:bg-basket-700">Explore our services <ArrowRight className="ml-2 inline h-4 w-4" /></a><a href="#contact" className="rounded-full border border-basket-200 bg-white px-6 py-3.5 font-bold text-basket-700 transition hover:border-basket-400">Talk to us</a></div>
              <div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold text-slate-500"><span><Check className="mr-1 inline h-4 w-4 text-basket-500" />Reliable delivery</span><span><ShieldCheck className="mr-1 inline h-4 w-4 text-basket-500" />Secure checkout</span></div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-basket-100 blur-2xl" /><div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-amber-100 blur-2xl" />
              <div className="relative rounded-[2rem] border border-white bg-white p-4 shadow-soft"><div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-basket-100 via-white to-amber-50 p-7"><div className="flex items-start justify-between"><span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-basket-700">TODAY'S BASKET</span><ShoppingBasket className="h-6 w-6 text-basket-600" /></div><div className="py-14 text-center"><div className="text-8xl">🥛 🥬 🍎</div><h2 className="mt-8 font-display text-3xl font-bold text-basket-900">Fresh starts here.</h2><p className="mt-2 text-slate-600">Milk, groceries and meals for your day.</p></div><div className="flex items-center justify-between rounded-2xl bg-white/80 p-4 text-sm"><span className="font-semibold text-slate-600"><Clock3 className="mr-2 inline h-4 w-4 text-basket-500" />Scheduled delivery</span><span className="font-bold text-basket-700">On time</span></div></div></div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-white py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-basket-500">What we deliver</p><h2 className="mt-3 font-display text-4xl font-bold text-basket-900 sm:text-5xl">The essentials, made effortless.</h2><p className="mt-4 text-lg leading-8 text-slate-600">Choose what you need today, or build a dependable routine for tomorrow.</p></div><div className="mt-10 grid gap-5 md:grid-cols-3">{categories.map((category) => <article key={category.title} className="rounded-3xl border border-slate-100 bg-cream p-7 transition hover:-translate-y-1 hover:shadow-soft"><div className="text-4xl">{category.emoji}</div><h3 className="mt-6 text-xl font-bold text-basket-900">{category.title}</h3><p className="mt-2 leading-7 text-slate-600">{category.text}</p><a href="#contact" className="mt-6 inline-flex items-center font-bold text-basket-600">Learn more <ArrowRight className="ml-2 h-4 w-4" /></a></article>)}</div></div></section>

        <section id="how-it-works" className="py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-basket-500">How it works</p><h2 className="mt-3 font-display text-4xl font-bold text-basket-900 sm:text-5xl">A better way to stock your home.</h2></div><p className="max-w-xl text-lg leading-8 text-slate-600">From choosing your products to receiving them at your door, every step is designed to feel clear and dependable.</p></div><div className="mt-12 grid gap-6 md:grid-cols-3">{['Choose what you need', 'Pick a delivery window', 'Enjoy your delivery'].map((title, index) => <div key={title} className="relative rounded-3xl bg-basket-900 p-7 text-white"><div className="text-5xl font-display text-basket-100/40">0{index + 1}</div><h3 className="mt-8 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-basket-100">{['Browse milk, groceries and food in one place.', 'See clear prices and convenient delivery options.', 'Track your order and get support when you need it.'][index]}</p></div>)}</div></div></section>

        <section className="bg-basket-50 py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-6 md:grid-cols-3">{promises.map(([title, text]) => <div key={title} className="rounded-2xl bg-white p-6"><Check className="h-6 w-6 text-basket-500" /><h3 className="mt-5 font-bold text-basket-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}</div></div></section>

        <section id="download" className="px-5 py-20 lg:px-8"><div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-basket-600 px-7 py-12 text-center text-white shadow-soft sm:px-12"><MapPin className="mx-auto h-8 w-8 text-basket-100" /><h2 className="mt-5 font-display text-4xl font-bold">Your everyday basket is closer than you think.</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-basket-100">Download the Dear Basket app or contact our team to learn about delivery in your area.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><a href="#contact" className="rounded-full bg-white px-6 py-3 font-bold text-basket-700">Contact Dear Basket</a><span className="rounded-full border border-white/30 px-6 py-3 font-bold text-white">App coming soon</span></div></div></section>
      </main>

      <footer id="contact" className="border-t border-basket-100 bg-white"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1fr_auto_auto] lg:px-8"><div><div className="font-display text-2xl font-bold text-basket-900">Dear Basket</div><p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">Fresh milk, groceries and food delivery for everyday homes.</p><p className="mt-5 text-sm font-semibold text-slate-600">Customer support: support@dearbasket.in</p></div><div><h3 className="font-bold text-basket-900">Company</h3><div className="mt-4 space-y-3 text-sm text-slate-600"><a className="block hover:text-basket-600" href="#services">Services</a><a className="block hover:text-basket-600" href="#how-it-works">How it works</a><a className="block hover:text-basket-600" href="#contact">Contact us</a></div></div><div><h3 className="font-bold text-basket-900">Policies</h3><div className="mt-4 space-y-3 text-sm text-slate-600"><a className="block hover:text-basket-600" href="#contact">Privacy policy</a><a className="block hover:text-basket-600" href="#contact">Terms and conditions</a><a className="block hover:text-basket-600" href="#contact">Refund policy</a><a className="block hover:text-basket-600" href="#contact">Delivery policy</a></div></div></div><div className="border-t border-basket-100 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} Dear Basket. All rights reserved.</div></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
