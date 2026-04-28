const products = [
  {
    name: "농업용 PE 필름",
    description:
      "비닐하우스, 멀칭, 보온 및 차광 환경에 대응하는 안정적인 농업용 필름 생산",
  },
  {
    name: "도로포장용 필름",
    description:
      "현장 작업성과 내구성을 고려한 포장 공정용 폴리에틸렌 필름 공급",
  },
  {
    name: "맞춤 압출 필름",
    description:
      "용도와 규격에 맞춘 두께, 폭, 물성 중심의 주문형 필름 대응",
  },
];

const strengths = [
  "1979년부터 이어온 필름 제조 업력",
  "대형 생산 대응을 고려한 제조 중심 운영",
  "산업 현장에 맞춘 안정적인 품질 관리",
  "상담부터 납품까지 이어지는 실무형 커뮤니케이션",
];

const process = [
  "요구 규격과 용도 확인",
  "생산 가능 조건 검토",
  "일정 및 납품 방식 협의",
  "지속 공급 및 후속 대응",
];

const marqueeItems = [
  "AGRICULTURAL FILM",
  "POLYETHYLENE",
  "INDUSTRIAL SUPPLY",
  "CUSTOM EXTRUSION",
  "B2B MANUFACTURING",
  "ROAD PAVING FILM",
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#22413f_0%,#132220_38%,#09110f_100%)] text-stone-100">
      <div className="hero-orb hero-orb-left" />
      <div className="hero-orb hero-orb-right" />

      <section className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-8 lg:px-10">
          <header className="fade-up flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/70">
                SAMHEUNG INDUSTRY
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-[0.1em] text-white">
                삼흥산업
              </h1>
            </div>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/8"
            >
              생산 문의
            </a>
          </header>

          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div className="space-y-8">
              <div className="fade-up delay-1 inline-flex items-center gap-3 rounded-full border border-emerald-200/20 bg-emerald-100/8 px-4 py-2 text-sm text-emerald-100/80">
                <span className="pulse-dot" />
                Since 1979 · 농업용 및 산업용 폴리에틸렌 필름 제조
              </div>
              <div className="space-y-5">
                <h2 className="fade-up delay-2 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl">
                  대형 생산 대응이 가능한
                  <br />
                  필름 제조 파트너
                </h2>
                <p className="fade-up delay-3 max-w-2xl text-lg leading-8 text-stone-300">
                  삼흥산업은 농업용 PE 필름과 도로포장용 폴리에틸렌 필름을
                  생산하며, 현장에 필요한 규격과 납기 조건을 실무적으로
                  맞춰가는 제조 중심 기업입니다.
                </p>
              </div>
              <div className="fade-up delay-4 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#products"
                  className="rounded-full bg-[#d9b77a] px-6 py-3 text-sm font-semibold text-[#1b1c19] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e5c892] hover:shadow-[0_14px_40px_rgba(217,183,122,0.28)]"
                >
                  제품 보기
                </a>
                <a
                  href="#company"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/8"
                >
                  회사 소개
                </a>
              </div>
            </div>

            <div className="fade-up delay-4 rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-100/60">
                Core Values
              </p>
              <div className="mt-8 grid gap-5">
                <div className="floating-panel">
                  <p className="text-4xl font-semibold text-white">46+</p>
                  <p className="mt-2 text-sm leading-6 text-stone-300">
                    1979년 설립 기준, 축적된 제조 경험
                  </p>
                </div>
                <div className="h-px bg-white/10" />
                <div className="floating-panel delay-float">
                  <p className="text-4xl font-semibold text-white">B2B</p>
                  <p className="mt-2 text-sm leading-6 text-stone-300">
                    현장 요구사항과 공급 일정을 함께 보는 거래 방식
                  </p>
                </div>
                <div className="h-px bg-white/10" />
                <div className="floating-panel">
                  <p className="text-4xl font-semibold text-white">PE Film</p>
                  <p className="mt-2 text-sm leading-6 text-stone-300">
                    농업용과 산업용을 아우르는 필름 생산 기반
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/6 py-4">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="mx-8 text-xs uppercase tracking-[0.35em] text-stone-300/70"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section id="company" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="fade-up">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-200/60">
              Company
            </p>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white">
              오랜 업력 위에
              <br />
              생산 신뢰를 쌓아온 제조사
            </h3>
          </div>
          <div className="grid gap-6 text-base leading-8 text-stone-300 md:grid-cols-2">
            <p className="fade-up delay-1">
              삼흥산업은 농업용, 도로포장용 폴리에틸렌 필름을 중심으로 산업
              현장의 안정적인 수요에 대응해온 필름 제조 기업입니다.
            </p>
            <p className="fade-up delay-2">
              단순히 제품을 공급하는 수준을 넘어, 용도에 맞는 규격과 생산
              조건을 협의하고 납품까지 연결하는 실무형 파트너십을 지향합니다.
            </p>
          </div>
        </div>
      </section>

      <section
        id="products"
        className="mx-auto max-w-7xl border-y border-white/10 px-6 py-20 lg:px-10"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="fade-up">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-200/60">
              Products
            </p>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white">
              주력 제품군
            </h3>
          </div>
          <p className="fade-up delay-1 max-w-xl text-sm leading-7 text-stone-400">
            초기 랜딩페이지 기준으로 제품 설명은 단순화해 두었고, 실제
            규격이나 라인업은 추후 상세 페이지로 확장할 수 있습니다.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {products.map((product, index) => (
            <article
              key={product.name}
              className={`fade-up delay-${index + 1} rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[#d9b77a]/40 hover:bg-white/8 hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)]`}
            >
              <p className="text-xs uppercase tracking-[0.28em] text-[#d9b77a]">
                Product
              </p>
              <h4 className="mt-5 text-2xl font-semibold text-white">
                {product.name}
              </h4>
              <p className="mt-4 text-sm leading-7 text-stone-300">
                {product.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="fade-up text-sm uppercase tracking-[0.28em] text-emerald-200/60">
              Strength
            </p>
            <h3 className="fade-up delay-1 mt-4 text-3xl font-semibold tracking-[-0.03em] text-white">
              삼흥산업이 중요한 이유
            </h3>
            <div className="mt-8 grid gap-4">
              {strengths.map((strength, index) => (
                <div
                  key={strength}
                  className={`fade-up delay-${index + 1} flex items-start gap-4 rounded-2xl border border-white/10 bg-white/4 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/7`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d9b77a] text-sm font-semibold text-[#171915]">
                    0{index + 1}
                  </div>
                  <p className="pt-1 text-base leading-7 text-stone-200">
                    {strength}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="fade-up delay-2 rounded-[2rem] border border-white/10 bg-[#d8c7a8]/8 p-8">
            <p className="text-sm uppercase tracking-[0.28em] text-[#e7cf9d]">
              Workflow
            </p>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white">
              문의부터 공급까지
              <br />
              명확하게 진행합니다
            </h3>
            <div className="mt-8 space-y-5">
              {process.map((step, index) => (
                <div
                  key={step}
                  className="flex items-center justify-between border-b border-white/10 pb-4 last:border-b-0"
                >
                  <span className="text-sm text-stone-400">STEP {index + 1}</span>
                  <span className="text-right text-base font-medium text-stone-100">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <p className="fade-up text-sm uppercase tracking-[0.28em] text-emerald-200/60">
                Contact
              </p>
              <h3 className="fade-up delay-1 mt-4 text-4xl font-semibold tracking-[-0.04em] text-white">
                필름 생산 문의가 필요하시면
                <br />
                삼흥산업과 상담해보세요
              </h3>
              <p className="fade-up delay-2 mt-5 max-w-2xl text-base leading-8 text-stone-300">
                현재 페이지는 1차 랜딩 버전입니다. 다음 단계에서 실제 대표번호,
                이메일, 공장 주소를 넣고 문의 폼이나 카카오 상담 버튼까지
                이어서 붙일 수 있습니다.
              </p>
            </div>
            <div className="fade-up delay-3 rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <p className="text-sm uppercase tracking-[0.28em] text-[#d9b77a]">
                Quick Start
              </p>
              <div className="mt-6 space-y-4 text-sm leading-7 text-stone-300">
                <p>회사명: 삼흥산업(주)</p>
                <p>주요 분야: 농업용 / 도로포장용 폴리에틸렌 필름</p>
                <p>설립: 1979년</p>
                <p>문의 정보: 실제 연락처 확정 후 반영 예정</p>
              </div>
              <a
                href="mailto:contact@samheung.kr"
                className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#18211f] transition duration-300 hover:-translate-y-0.5 hover:bg-stone-200"
              >
                문의 정보 연결 예정
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
