import { ArrowRight, Phone } from 'lucide-react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Pains from './components/Pains'
import Coatings from './components/Coatings'
import Portfolio from './components/Portfolio'
import Process from './components/Process'
import Calculator from './components/Calculator'
import Guarantee from './components/Guarantee'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StickyCta from './components/StickyCta'
import Reveal from './components/Reveal'
import { contacts } from './data/site'

function CtaBand() {
  return (
    <section className="px-4 md:px-6 lg:px-10 py-8 md:py-12">
      <Reveal className="max-w-[1400px] mx-auto cut-media border border-line bg-surface px-8 py-12 md:px-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <h2 className="lg:col-span-7 text-ink text-2xl sm:text-3xl md:text-[2.4rem] font-medium leading-[1.1] tracking-[-0.035em]">
            Не нашли свой тип объекта?
            <br className="hidden md:block" /> Значит, задача интереснее обычной
          </h2>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="text-ink-2 text-base leading-relaxed">
              Расскажите, что за помещение, какая техника ездит и чем моете пол. Подберём систему и
              назовём вилку цены прямо в разговоре.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="px-7 py-3.5 bg-ink text-surface text-sm font-medium flex items-center justify-center gap-2 hover:bg-ink-2 transition-colors group btn-cut"
              >
                <span>Обсудить объект</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={contacts.phoneHref}
                className="on-surface px-7 py-3.5 text-ink text-sm font-medium btn-cut-border"
              >
                <span className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  {contacts.phone}
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default function App() {
  return (
    <div className="bg-bg font-inter min-h-screen">
      <Nav />
      <Hero />
      <Marquee />
      <Pains />
      <Coatings />
      <Portfolio />
      <CtaBand />
      <Process />
      <Calculator />
      <Guarantee />
      <Faq />
      <Contact />
      <Footer />
      <StickyCta />
    </div>
  )
}
