import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import {
  Leaf,
  Droplets,
  ShieldCheck,
  VolumeX,
  Home,
  UtensilsCrossed,
  Wrench,
  CalendarCheck,
  Award,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowRight,
  Zap,
  Gauge,
  Timer,
  Send,
  Recycle,
} from 'lucide-react'

/* ─── Navbar ─── */
function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'Brand Story', href: '#brand-story' },
    { label: 'Technology', href: '#technology' },
    { label: 'Products', href: '#products' },
    { label: 'Service', href: '#service' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="flex items-center group">
            <img
              src="/logo-horizontal.png"
              alt="SinkOne Eco Solutions"
              className="h-10 lg:h-12 w-auto mix-blend-multiply"
            />
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-eco after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-light transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              <Phone className="w-4 h-4" />
              무료 상담 신청
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-gray-600 hover:text-primary"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-primary hover:bg-gray-warm rounded-lg transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block mt-3 text-center px-4 py-3 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-light transition-all"
            >
              무료 상담 신청
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=2000&q=80"
          alt="Modern clean kitchen"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
      </div>

      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-eco/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-ocean/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <Leaf className="w-4 h-4 text-eco-light" />
            <span className="text-sm text-white/90 font-medium">친환경 음식물 처리 솔루션</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            자연의 순환은,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-eco-light to-ocean-light">
              당신의 주방
            </span>
            에서 시작됩니다.
          </h1>

          <p className="mt-6 text-lg lg:text-xl text-white/80 leading-relaxed max-w-xl">
            SinkOne과 함께 궁극의 친환경 음식물 처리 솔루션을 경험하세요. 자연을 생각하는 기술로, 더 깨끗한 내일을 만듭니다.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#technology"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold rounded-full border border-white/30 hover:bg-white/20 transition-all"
            >
              기술 알아보기
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-eco text-white text-sm font-semibold rounded-full hover:bg-eco-light transition-all hover:shadow-lg hover:shadow-eco/30"
            >
              견적 문의하기
              <Send className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-md">
            {[
              { num: '99.9%', label: '분해율' },
              { num: '30dB', label: '저소음' },
              { num: '3년', label: '무상 보증' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl lg:text-3xl font-bold text-white">{s.num}</div>
                <div className="text-sm text-white/60 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Brand Story ─── */
function BrandStory() {
  return (
    <section id="brand-story" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <img
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
                alt="Nature and sustainability"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-eco to-ocean flex items-center justify-center">
                  <Recycle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-primary">100% 친환경</div>
                  <div className="text-xs text-gray-500">자연으로 돌아가는 순환</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-eco/10 rounded-full mb-6">
              <Leaf className="w-4 h-4 text-eco" />
              <span className="text-sm font-semibold text-eco">Our Philosophy</span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-primary leading-tight">
              물과 자연의 조화로운 순환,<br />
              <span className="text-eco">SinkOne의 철학</span>입니다.
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed text-lg">
              SinkOne 로고에 담긴 의미 — 파란색은 깨끗한 <strong className="text-ocean">물</strong>의 흐름을,
              초록색은 <strong className="text-eco">자연과 생명</strong>의 순환을 상징합니다.
              이 두 요소의 조화로운 결합은 우리의 기술 철학 그 자체입니다.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              우리는 음식물 쓰레기를 단순히 처리하는 것이 아니라, 자연의 순환 원리를 활용하여
              환경에 무해한 방식으로 되돌려 보냅니다. 미래 세대를 위해 지금, 당신의 주방에서부터
              지속 가능한 변화를 시작하세요.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {[
                { icon: Droplets, text: '수질 보호', color: 'text-ocean' },
                { icon: Leaf, text: '탄소 절감', color: 'text-eco' },
                { icon: Recycle, text: '자원 순환', color: 'text-primary' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 px-4 py-2 bg-offwhite rounded-full">
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Technology ─── */
function Technology() {
  const techs = [
    {
      icon: Leaf,
      title: '고급 미생물 분해 기술',
      desc: '특허받은 미생물 배양 시스템으로 음식물을 99.9% 분해합니다. 유해 잔여물이 전혀 남지 않는 완전한 친환경 처리 방식입니다.',
      color: 'bg-eco/10',
      iconColor: 'text-eco',
    },
    {
      icon: Droplets,
      title: '수질 오염 방지 시스템',
      desc: '3단계 정화 필터링으로 하수로 유입되는 오염물질을 원천 차단합니다. 깨끗한 물 환경을 지킵니다.',
      color: 'bg-ocean/10',
      iconColor: 'text-ocean',
    },
    {
      icon: ShieldCheck,
      title: '스마트 안전 센서',
      desc: '어린이 안전 잠금장치와 이상 감지 자동 정지 기능을 탑재하였습니다. 가정에서도 안심하고 사용할 수 있습니다.',
      color: 'bg-amber-50',
      iconColor: 'text-amber-600',
    },
    {
      icon: VolumeX,
      title: '초저소음 BLDC 모터',
      desc: '인버터 BLDC 모터 기술로 강력한 분쇄력과 30dB 이하의 조용한 작동을 동시에 실현하였습니다.',
      color: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ]

  return (
    <section id="technology" className="py-20 lg:py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Core Technology</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-primary">
            왜 <span className="text-eco">SinkOne</span>인가?
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            독자적인 4대 핵심 기술로 완벽한 음식물 처리 솔루션을 제공합니다.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techs.map((t) => (
            <div
              key={t.title}
              className="group bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-eco/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-14 h-14 ${t.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <t.icon className={`w-7 h-7 ${t.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-primary mb-3">{t.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Products ─── */
function Products() {
  const products = [
    {
      name: 'SinkOne Home',
      subtitle: '가정용 음식물 처리기',
      desc: '모던 주방에 완벽하게 어울리는 슬림한 디자인. 4인 가족 기준 하루 음식물 쓰레기를 깔끔하게 처리합니다.',
      icon: Home,
      image: 'https://images.unsplash.com/photo-1556909114-44e3e70034e2?auto=format&fit=crop&w=800&q=80',
      specs: [
        { icon: Gauge, label: 'RPM', value: '2,800 RPM' },
        { icon: Timer, label: '처리 시간', value: '약 4시간' },
        { icon: VolumeX, label: '소음', value: '30 dB' },
      ],
      color: 'from-eco to-primary',
      badge: 'Best Seller',
    },
    {
      name: 'SinkOne Pro',
      subtitle: '업소용 음식물 처리기',
      desc: '레스토랑, 카페, 급식소 등 대용량 처리가 필요한 상업 공간을 위한 프리미엄 솔루션입니다.',
      icon: UtensilsCrossed,
      image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?auto=format&fit=crop&w=800&q=80',
      specs: [
        { icon: Gauge, label: 'RPM', value: '3,500 RPM' },
        { icon: Timer, label: '처리 시간', value: '약 3시간' },
        { icon: VolumeX, label: '소음', value: '35 dB' },
      ],
      color: 'from-ocean to-primary',
      badge: 'Professional',
    },
  ]

  return (
    <section id="products" className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-eco/10 rounded-full mb-6">
            <Recycle className="w-4 h-4 text-eco" />
            <span className="text-sm font-semibold text-eco">Product Line-up</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-primary">
            공간에 맞는 <span className="text-eco">최적의 솔루션</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            가정부터 상업 공간까지, 맞춤형 제품 라인업을 만나보세요.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {products.map((p) => (
            <div
              key={p.name}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-56 lg:h-64 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${p.color} opacity-60`} />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-white/30">
                    {p.badge}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                    <p.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{p.name}</h3>
                  <p className="text-white/80 text-sm mt-1">{p.subtitle}</p>
                </div>
              </div>

              <div className="p-6 lg:p-8">
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{p.desc}</p>

                <div className="grid grid-cols-3 gap-4">
                  {p.specs.map((s) => (
                    <div key={s.label} className="text-center p-3 bg-offwhite rounded-xl">
                      <s.icon className="w-5 h-5 text-eco mx-auto mb-2" />
                      <div className="text-xs text-gray-500 mb-1">{s.label}</div>
                      <div className="text-sm font-bold text-primary">{s.value}</div>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-light transition-all"
                >
                  상담 신청하기
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Service ─── */
function Service() {
  const steps = [
    {
      icon: Wrench,
      title: '전문 설치',
      desc: '숙련된 전문 기술자가 방문하여 최적의 위치에 안전하게 설치합니다.',
      step: '01',
    },
    {
      icon: CalendarCheck,
      title: '정기 관리 & 클리닝',
      desc: '정기적인 방문 점검과 클리닝 서비스로 항상 최상의 상태를 유지합니다.',
      step: '02',
    },
    {
      icon: Award,
      title: '3년 무상 보증',
      desc: '업계 최장 3년 무상 보증으로 안심하고 사용하실 수 있습니다.',
      step: '03',
    },
  ]

  return (
    <section id="service" className="py-20 lg:py-32 bg-primary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-eco/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-ocean/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full mb-6">
            <Award className="w-4 h-4 text-eco-light" />
            <span className="text-sm font-semibold text-eco-light">Premium Care</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            설치부터 관리까지, <span className="text-eco-light">원스톱 케어</span>
          </h2>
          <p className="mt-4 text-white/60 text-lg">
            SinkOne은 제품을 넘어 완벽한 서비스 경험을 약속합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={s.title} className="relative group">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-white/10" />
              )}

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
                <div className="text-5xl font-extrabold text-white/5 mb-4">{s.step}</div>
                <div className="w-16 h-16 bg-eco/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <s.icon className="w-8 h-8 text-eco-light" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── FAQ Accordion Item ─── */
function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden transition-all hover:border-eco/30">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 lg:p-6 text-left bg-white hover:bg-offwhite transition-colors"
      >
        <span className="text-sm lg:text-base font-semibold text-primary pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-eco' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-60' : 'max-h-0'}`}
      >
        <div className="px-5 lg:px-6 pb-5 lg:pb-6 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
          {answer}
        </div>
      </div>
    </div>
  )
}

/* ─── Contact & FAQ ─── */
function ContactFaq() {
  const faqs = [
    {
      q: '음식물 처리기 설치는 합법인가요?',
      a: '네, SinkOne은 환경부 인증을 받은 합법적인 제품입니다. 국내 관련 법규를 모두 준수하며, 하수도법 기준에 적합한 정화 시스템을 탑재하고 있습니다.',
    },
    {
      q: '이사 시 제품 이전이 가능한가요?',
      a: '물론입니다. 전문 기술자가 방문하여 안전하게 분리 및 재설치를 진행합니다. 이전 설치 비용은 별도로 안내드리며, 보증 기간은 그대로 유지됩니다.',
    },
    {
      q: '어떤 음식물까지 처리 가능한가요?',
      a: '대부분의 음식물 쓰레기(채소, 과일, 육류, 생선 등)를 처리할 수 있습니다. 단, 큰 뼈, 조개껍데기, 옥수수대 등 매우 단단한 물질은 권장하지 않습니다.',
    },
    {
      q: '전기 요금이 많이 나오나요?',
      a: '인버터 BLDC 모터를 사용하여 월 평균 전기료는 약 2,000~3,000원 수준으로 매우 경제적입니다. 음식물 종량제 봉투 비용 절감 효과가 훨씬 큽니다.',
    },
    {
      q: '냄새가 나지 않나요?',
      a: '3중 탈취 시스템을 탑재하여 처리 과정에서 냄새가 거의 발생하지 않습니다. 오히려 기존 음식물 쓰레기를 보관하는 것보다 위생적입니다.',
    },
  ]

  const [form, setForm] = useState({ name: '', phone: '', address: '', inquiry: '' })
  const [sending, setSending] = useState(false)
  const formRef = useRef()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)

    emailjs.sendForm(
      'service_sinkone',
      'template_sinkone',
      formRef.current,
      'leaoZ1AtXfrvEOpUO'
    ).then(() => {
      alert('상담 신청이 접수되었습니다. 빠른 시일 내 연락드리겠습니다.')
      setForm({ name: '', phone: '', address: '', inquiry: '' })
    }).catch(() => {
      alert('전송에 실패했습니다. 전화(1588-4237)로 문의해 주세요.')
    }).finally(() => {
      setSending(false)
    })
  }

  return (
    <section id="faq" className="py-20 lg:py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-ocean/10 rounded-full mb-6">
              <ShieldCheck className="w-4 h-4 text-ocean" />
              <span className="text-sm font-semibold text-ocean">FAQ</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-8">
              자주 묻는 질문
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <FaqItem key={f.q} question={f.q} answer={f.a} />
              ))}
            </div>
          </div>

          <div id="contact">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-eco/10 rounded-full mb-6">
              <Mail className="w-4 h-4 text-eco" />
              <span className="text-sm font-semibold text-eco">Contact</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-8">
              무료 상담 신청
            </h2>

            <form ref={formRef} onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">이름</label>
                <input
                  type="text"
                  name="from_name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="홍길동"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-eco/30 focus:border-eco transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">연락처</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="010-1234-5678"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-eco/30 focus:border-eco transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">주소</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="서울시 강남구 ..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-eco/30 focus:border-eco transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">문의 내용</label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.inquiry}
                  onChange={(e) => setForm({ ...form, inquiry: e.target.value })}
                  placeholder="궁금하신 사항을 입력해 주세요."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-eco/30 focus:border-eco transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-light transition-all hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                {sending ? '전송 중...' : '상담 신청하기'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="mb-4">
              <img
                src="/logo-horizontal.png"
                alt="SinkOne Eco Solutions"
                className="h-10 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              (주) 에코 솔루션<br />
              자연의 순환을 실현하는 친환경 기술 기업
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">고객센터</h4>
            <div className="space-y-3">
              <a href="tel:1588-4237" className="flex items-center gap-3 text-white/60 hover:text-eco transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm">1588-4237 (평일 09:00~18:00)</span>
              </a>
              <a href="mailto:sinkone0408@gmail.com" className="flex items-center gap-3 text-white/60 hover:text-eco transition-colors">
                <Mail className="w-4 h-4" />
                <span className="text-sm">sinkone0408@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="text-sm">경기도 용인시 처인구 포곡읍 성산로 401, 2층</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">바로가기</h4>
            <div className="space-y-2">
              {['Brand Story', 'Technology', 'Products', 'Service', 'FAQ'].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase().replace(' ', '-')}`}
                  className="block text-sm text-white/50 hover:text-eco transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; 2026 SinkOne Eco Solutions Co., Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/40 hover:text-white/60 transition-colors">이용약관</a>
            <a href="#" className="text-xs text-white/40 hover:text-white/60 transition-colors">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─── App ─── */
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <BrandStory />
        <Technology />
        <Products />
        <Service />
        <ContactFaq />
      </main>
      <Footer />
    </div>
  )
}
