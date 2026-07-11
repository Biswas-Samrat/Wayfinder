import Container from "../../common/Container";
import Card from "../../common/Card";
import { Leaf, Globe, Ship, BarChart3, ArrowRight } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="space-y-12 py-12 sm:py-16">
      {/* SECTION 1: Industries */}
      <Container>
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-[#0B1F33] sm:text-3xl">
            Industries
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="flex items-center gap-4 p-4 border border-gray-100 hover:shadow-sm transition-shadow">
            <div className="text-[#0B1F33] p-1.5 bg-gray-50 rounded-md shrink-0">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-[#0B1F33] leading-snug">
              Environment &<br />
              Energy
            </h3>
          </Card>

          <Card className="flex items-center gap-4 p-4 border border-gray-100 hover:shadow-sm transition-shadow">
            <div className="text-[#0B1F33] p-1.5 bg-gray-50 rounded-md shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-[#0B1F33] leading-snug">
              Transport &<br />
              Logistics
            </h3>
          </Card>

          <Card className="flex items-center gap-4 p-4 border border-gray-100 hover:shadow-sm transition-shadow">
            <div className="text-[#0B1F33] p-1.5 bg-gray-50 rounded-md shrink-0">
              <Ship className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-[#0B1F33] leading-snug">
              Travel and
              <br />
              Tourism
            </h3>
          </Card>

          <Card className="flex items-center gap-4 p-4 border border-gray-100 hover:shadow-sm transition-shadow">
            <div className="text-[#0B1F33] p-1.5 bg-gray-50 rounded-md shrink-0">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-semibold text-[#0B1F33] leading-snug">
              Marketing &<br />
              Sales
            </h3>
          </Card>
        </div>
      </Container>

      {/* NEW SECTION: Meet Consulting Hero Split Banner */}
      <div className="bg-[#051329] grid md:grid-cols-2 items-center overflow-hidden min-h-[360px]">
        {/* Left Content Column */}
        <div className="px-6 py-12 sm:px-12 md:px-20 lg:px-32 text-white flex flex-col justify-center h-full">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[11px] font-bold tracking-widest text-gray-300 uppercase">
              Meet Consulting
            </span>
            <div className="w-8 h-[2px] bg-[#2F2F2F]"></div>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-8">
            Developing people.
            <br />
            Delivering results.
          </h2>

          <div>
            <button className="bg-[#FFDE17] text-[#0B1F33] font-bold text-sm px-6 py-3 rounded-sm hover:bg-[#e5c715] transition-colors shadow-sm">
              Buy consulting
            </button>
          </div>
        </div>

        {/* Right Graphic/Photo Column */}
        <div
          className="h-64 md:h-full min-h-[300px] md:min-h-[440px] bg-cover bg-center w-full"
          style={{ backgroundImage: "url('/All/Busness.jpg')" }}
        />
      </div>
      {/* SECTION 3: CTA Banner */}
      <Container>
        <div className="bg-[#FFDE17] rounded-sm px-6 py-6 md:px-12 md:py-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <h2 className="text-xl md:text-2xl font-bold text-[#0B1F33] text-center md:text-left tracking-tight">
            Looking for a First-Class Business Plan Consultant?
          </h2>
          <button className="whitespace-nowrap flex items-center gap-2 bg-[#0B1F33] text-white px-5 py-2.5 rounded text-sm font-medium hover:bg-[#0f2944] transition-colors group">
            Contact us
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </Container>

      {/* SECTION 2: The Wayfinder Process */}
      <div
        className="relative bg-[#051329] text-white py-12 overflow-hidden bg-cover bg-right"
        style={{ backgroundImage: "url('/All/Process.png')" }}
      >
        <div className="absolute inset-0 bg-[#051329]/85 md:bg-transparent md:bg-gradient-to-r md:from-[#051329] md:via-[#051329]/90 md:to-transparent" />

        <Container className="relative z-10">
          <div className="text-center mb-8">
            <span className="text-[10px] font-semibold tracking-widest text-[#D4AF37] uppercase block mb-1">
              The Wayfinder Process
            </span>
            <div className="w-8 h-[1px] bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Step 1 */}
            <div className="text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#B8860B] text-base font-bold shadow-[0_0_10px_rgba(184,134,11,0.4)] mb-3">
                1
              </div>
              <h3 className="text-lg font-serif mb-1">Ideas</h3>
              <p className="text-gray-300 text-xs leading-relaxed max-w-xs mx-auto">
                Understanding your business, goals and challenges.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#B8860B] text-base font-bold shadow-[0_0_10px_rgba(184,134,11,0.4)] mb-3">
                2
              </div>
              <h3 className="text-lg font-serif mb-1">Plans</h3>
              <p className="text-gray-300 text-xs leading-relaxed max-w-xs mx-auto">
                Creating a clear, realistic strategy tailored to you.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#B8860B] text-base font-bold shadow-[0_0_10px_rgba(184,134,11,0.4)] mb-3">
                3
              </div>
              <h3 className="text-lg font-serif mb-1">Action</h3>
              <p className="text-gray-300 text-xs leading-relaxed max-w-xs mx-auto">
                Putting the plan into practice with confidence.
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#B8860B] text-base font-bold shadow-[0_0_10px_rgba(184,134,11,0.4)] mb-3">
                4
              </div>
              <h3 className="text-lg font-serif mb-1">Results</h3>
              <p className="text-gray-300 text-xs leading-relaxed max-w-xs mx-auto">
                Measurable growth, stronger customes and a better business.
              </p>
            </div>
          </div>
        </Container>
      </div>


    </section>
  );
}
