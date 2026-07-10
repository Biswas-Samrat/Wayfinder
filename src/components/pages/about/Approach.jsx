import Container from "../../common/Container";

export default function Approach() {
  // Values cards data
  const values = [
    {
      title: "Honest Advice",
      desc: "I tell you what you need to hear, not just what you want to hear.",
      icon: (
        <svg
          className="w-8 h-8 text-[#A87C43]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13" />
        </svg>
      ),
    },
    {
      title: "Practical Solutions",
      desc: "No complicated jargon. Just clear, actionable strategies that work in the real world.",
      icon: (
        <svg
          className="w-8 h-8 text-[#A87C43]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
          />
        </svg>
      ),
    },
    {
      title: "Tailored Support",
      desc: "Every business is unique. I create solutions that fit your goals, your customers and your way of working.",
      icon: (
        <svg
          className="w-8 h-8 text-[#A87C43]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 013.15 0v1.5m-3.15 0l.075.03c.456.18 1 .27 1.555.27a4.125 4.125 0 004.125-4.125v-.375M3.75 18v1.5c0 .621.504 1.125 1.125 1.125h14.25c.621 0 1.125-.504 1.125-1.125V18M3.75 18v-6.75A2.25 2.25 0 016 9h12a2.25 2.25 0 012.25 2.25V18M3.75 18h16.5"
          />
        </svg>
      ),
    },
    {
      title: "Results Focused",
      desc: "It's not just about ideas – it's about taking action and achieving results.",
      icon: (
        <svg
          className="w-8 h-8 text-[#A87C43]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v5.25c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 013 18.375v-5.25zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125v-9.75zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v14.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
          />
        </svg>
      ),
    },
    {
      title: "Long-Term Partner",
      desc: "I'm here for the journey, helping you adapt, grow and succeed over time.",
      icon: (
        <svg
          className="w-8 h-8 text-[#A87C43]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
          />
        </svg>
      ),
    },
  ];

  // Timeline data
  const timeline = [
    { year: "1990s", text: "Began my career in publishing." },
    {
      year: "2000s",
      text: "Led projects in marketing, editing and communications.",
    },
    {
      year: "2010s",
      text: "Supported businesses with branding, content and strategy.",
    },
    {
      year: "2020s",
      text: "Focused on helping small businesses grow with clarity and confidence.",
    },
    {
      year: "Today",
      text: "The Business Wayfinder – helping businesses find their way.",
    },
  ];

  return (
    <section className="bg-[#FAF8F5] py-16 sm:py-24 text-[#2F2F2F] font-sans antialiased overflow-hidden">
      <Container>
        {/* ================= SECTION 1: MEET JULES ================= */}
        <div className="grid gap-12 lg:grid-cols-12 items-center mb-24">
          {/* Left: Professional Headshot */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-[#A87C43]/10 rounded-2xl transform translate-x-3 translate-y-3 transition-transform group-hover:translate-x-1 group-hover:translate-y-1"></div>
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
              alt="Jules - The Business Wayfinder"
              className="relative z-10 w-full h-[450px] object-cover rounded-2xl shadow-md filter contrast-[1.02]"
            />
          </div>

          {/* Right: Intro Text */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A87C43] mb-3 inline-flex items-center gap-2">
              Meet Jules <span className="w-8 h-[1px] bg-[#A87C43]"></span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#0B1E33] leading-tight mb-6">
              The person behind <br className="hidden sm:inline" />
              <span className="italic font-normal text-[#A87C43]">
                The Business Wayfinder.
              </span>
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[#4A4A4A] leading-relaxed max-w-2xl">
              <p>
                I'm Jules, a marketer, strategist, writer and problem solver
                with more than
                <strong> 30 years of real-world experience</strong> helping
                businesses grow.
              </p>
              <p>
                My background includes working in publishing for over three
                decades, which taught me the power of great communication,
                compelling storytelling and building meaningful connections.
              </p>
              <p>
                Today, I use that experience to help business owners cut through
                the noise, find clarity and take practical action that drives
                results.
              </p>
            </div>
            <span className="font-serif italic text-2xl text-[#A87C43] mt-6 block">
              Jules
            </span>
          </div>
        </div>

        {/* Highlight Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 border-t border-b border-[#EBE6DD] py-8 mb-24 text-center">
          {[
            { metric: "30+", label: "Years Experience" },
            { metric: "100+", label: "Businesses Supported" },
            { metric: "100%", label: "Practical Solutions" },
            { metric: "Proven", label: "Real-World Results" },
            { metric: "Direct", label: "Guiding Businesses Every Step" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="p-2 col-span-1 last:col-span-2 md:last:col-span-1"
            >
              <div className="text-xl sm:text-2xl font-serif text-[#A87C43] mb-1">
                {stat.metric}
              </div>
              <div className="text-xs sm:text-sm text-[#666] tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* ================= SECTION 2: MY STORY ================= */}
        <div className="grid gap-12 lg:grid-cols-12 items-center mb-28">
          {/* Left: Text copy */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A87C43] mb-3 inline-flex items-center gap-2">
              My Story <span className="w-8 h-[1px] bg-[#A87C43]"></span>
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-[#0B1E33] mb-6">
              From publishing to{" "}
              <span className="italic font-normal text-[#A87C43]">
                practical business support.
              </span>
            </h3>
            <div className="space-y-4 text-base sm:text-lg text-[#4A4A4A] leading-relaxed max-w-2xl">
              <p>
                My career began in publishing, where I spent over 30 years
                working with authors, entrepreneurs and organisations to bring
                ideas to life through words, design and strategy.
              </p>
              <p>
                Over time, I realised that the challenges businesses face are
                often the same: unclear direction, inconsistent marketing,
                communication that doesn't connect and not enough time to focus
                on what really moves the business forward.
              </p>
              <p>
                That's why I created <strong>The Business Wayfinder</strong> –
                to bring together my experience, skills and passion to help
                businesses navigate those challenges with confidence.
              </p>
            </div>
          </div>

          {/* Right: Themed Object Frame */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-sm aspect-square bg-[#0B1E33] rounded-2xl p-8 flex flex-col justify-between shadow-xl text-white overflow-hidden">
              <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-white/5 rounded-full pointer-events-none"></div>
              <div className="border border-white/20 p-6 h-full flex flex-col justify-center items-center text-center rounded-xl">
                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#F3EFE6]">
                  "A good map doesn't just show you where you are. It helps you
                  decide where to go next."
                </p>
                <div className="w-12 h-[1px] bg-[#A87C43] my-4"></div>
                <span className="text-xs uppercase tracking-widest text-[#A87C43]">
                  The Navigator's Rule
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 3: VALUES & APPROACH ================= */}
        <div className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A87C43] block mb-2">
              My Values & Approach
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-[#0B1E33]">
              How I work with you.
            </h3>
          </div>

          {/* Horizontal Scroller on mobile, Grid on desktop */}
          <div className="flex overflow-x-auto pb-6 -mx-4 px-4 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-0 lg:mx-0 lg:px-0 scrollbar-none">
            {values.map((item, index) => (
              <div
                key={index}
                className="min-w-[280px] w-[280px] sm:w-[320px] lg:w-full snap-center bg-white border border-[#EBE6DD] rounded-xl p-6 mr-4 lg:mr-0 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="mb-4 p-3 bg-[#FAF8F5] rounded-full">
                  {item.icon}
                </div>
                <h4 className="text-lg font-serif text-[#0B1E33] mb-3">
                  {item.title}
                </h4>
                <p className="text-sm text-[#555] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= TIMELINE SECTION ================= */}
        <div className="mt-20 bg-[#0B1E33] rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#A87C43_1px,transparent_1px)] [background-size:16px_16px]"></div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#A87C43] block mb-1">
                A Life of Experience
              </span>
              <div className="w-12 h-[2px] bg-[#A87C43] mx-auto"></div>
            </div>

            {/* Responsive Timeline Container */}
            <div className="relative flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4 paths-connecting">
              {/* Desktop Connecting Line */}
              <div className="hidden md:block absolute top-[26px] left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-[#A87C43]/20 via-[#A87C43] to-[#A87C43]/20 z-0"></div>

              {timeline.map((step, idx) => (
                <div
                  key={idx}
                  className="relative z-10 flex md:flex-col items-start md:items-center gap-4 md:gap-0 md:text-center flex-1 w-full"
                >
                  {/* Indicator Dot */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#0B1E33] border-2 border-[#A87C43] flex items-center justify-center font-serif text-xs font-bold text-[#A87C43] md:mb-4 shadow-lg backdrop-blur-sm">
                    {step.year === "Today" ? "★" : "•"}
                  </div>

                  {/* Content block */}
                  <div>
                    <h5 className="font-serif text-[#A87C43] text-lg md:mb-1">
                      {step.year}
                    </h5>
                    <p className="text-sm text-gray-300 leading-relaxed max-w-[200px] md:mx-auto">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
