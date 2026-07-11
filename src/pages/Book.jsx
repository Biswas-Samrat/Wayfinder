import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import Container from "../components/common/Container";
import {
  User,
  Briefcase,
  Mail,
  Phone,
  Calendar,
  Clock,
  Compass,
  Check,
  Users,
  BookOpen,
  Coffee,
  Plus,
  Minus,
  Lock
} from "lucide-react";

// FAQs from the screenshot
const faqsList = [
  {
    question: "Is the demo call really free?",
    answer:
      "Yes, completely free. No card details required, no obligations, and no sales pressure. It's simply a 30-45 minute chat to see if we're a good fit for each other."
  },
  {
    question: "How long does the call take?",
    answer:
      "Usually between 30 and 45 minutes depending on your questions. We respect your time and keep it highly focused."
  },
  {
    question: "What happens after I book?",
    answer:
      "You will receive an automatic email confirmation with the call details. We'll connect at your preferred time to discuss your business direction."
  },
  {
    question: "Do I need to prepare anything?",
    answer:
      "No preparation is required. Just come ready to share your current goals, challenges, and what you're looking to achieve next."
  },
  {
    question: "Is there any obligation after the call?",
    answer:
      "Absolutely none. You'll walk away with clear recommendations that you are free to implement on your own, or choose to work with us further."
  }
];

export default function Book() {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    discuss: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "discuss" && value.length > 500) return; // limit to 500 chars
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <Helmet>
        <title>Book a Free Demo Call | The Business Wayfinder</title>
        <meta
          name="description"
          content="Let's find the right direction for your business. Book a free, no-pressure demo call with The Business Wayfinder today."
        />
      </Helmet>

      {/* 1. HERO + FORM COMBO SECTION */}
      <section
        className="relative overflow-hidden bg-[#030d1a] bg-cover bg-center py-20 lg:py-28 border-b border-[#E3D8B8]/30"
        style={{ backgroundImage: "url('/All/book-hero.png')" }}
      >
        {/* Dark theme blend overlay */}
        <div className="absolute inset-0 bg-[#030d1a]/85 lg:bg-gradient-to-r lg:from-[#030d1a]/95 lg:via-[#030d1a]/90 lg:to-[#030d1a]/70" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            
            {/* Left Column: Info & Details */}
            <div className="lg:col-span-6 xl:col-span-7 text-white space-y-8 lg:mt-8">
              
              {/* Gold Compass Eyebrow */}
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-[#B58A43]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
                  <path d="M15.5 8.5L13 13l-4.5 2.5L11 11z" />
                </svg>
                <span className="text-xs font-semibold tracking-[0.25em] text-[#B58A43] uppercase whitespace-nowrap">
                  Book a Free Demo Call
                </span>
                <div className="h-[1px] w-24 bg-[#B58A43]/50" />
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6.5xl font-serif leading-tight">
                Let's Find the Right <br className="hidden sm:inline" />
                Direction for <span className="text-[#B58A43]">Your Business.</span>
              </h1>

              {/* Gold diamond line divider */}
              <div className="flex items-center justify-start max-w-md">
                <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-[#B58A43]" />
                <div className="mx-2 h-2 w-2 rotate-45 border border-[#B58A43] bg-transparent" />
                <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-[#B58A43]" />
              </div>

              {/* Subtitle description */}
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#F5F1E8]/90">
                A friendly, no-obligation chat to understand your goals,
                challenges and how I can help you grow with clarity
                and confidence.
              </p>

              {/* Feature Grid badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 max-w-2xl">
                
                {/* Badge 1 */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B58A43]/30 bg-[#B58A43]/10 text-[#B58A43]">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold tracking-wide text-white">30–45 Minutes</span>
                  </div>
                  <span className="text-xs text-[#F5F1E8]/75 pl-12">Focused conversation</span>
                </div>

                {/* Badge 2 */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B58A43]/30 bg-[#B58A43]/10 text-[#B58A43] font-serif text-lg font-bold">
                      £
                    </div>
                    <span className="text-sm font-semibold tracking-wide text-white">100% Free</span>
                  </div>
                  <span className="text-xs text-[#F5F1E8]/75 pl-12">No obligation</span>
                </div>

                {/* Badge 3 */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B58A43]/30 bg-[#B58A43]/10 text-[#B58A43]">
                      <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 11 2 2 4-4" />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold tracking-wide text-white">Tailored Advice</span>
                  </div>
                  <span className="text-xs text-[#F5F1E8]/75 pl-12">For your business</span>
                </div>
              </div>

              {/* Large Compass Outline overlay decoration */}
              <div className="pt-8 opacity-25 max-w-[220px]">
                <svg
                  className="w-full h-auto text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 2v20M2 12h20" />
                  <path d="m19.07 4.93-14.14 14.14M4.93 4.93l14.14 14.14" />
                </svg>
              </div>

            </div>

            {/* Right Column: Form Card */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-gray-100 text-gray-800">
                
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#B58A43]/10 text-[#B58A43]">
                      <svg
                        className="w-8 h-8"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-semibold font-serif text-[#030d1a]">Demo Call Requested!</h3>
                    <p className="text-sm text-gray-600 max-w-sm mx-auto leading-relaxed">
                      Thank you, <strong>{formData.name}</strong>. We've received your details and will send a calendar invitation to <strong>{formData.email}</strong> shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    
                    {/* Form Header */}
                    <div className="text-center pb-2">
                      <h3 className="text-2xl font-semibold font-serif text-[#030d1a]">
                        Book Your Free Demo Call
                      </h3>
                      {/* Little accent divider */}
                      <div className="mt-3 flex items-center justify-center gap-2">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#B58A43]" />
                        <div className="h-1.5 w-1.5 rotate-45 border border-[#B58A43] bg-transparent" />
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#B58A43]" />
                      </div>
                    </div>

                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 block">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:border-[#B58A43] focus:ring-1 focus:ring-[#B58A43]/30 outline-none transition bg-gray-50/55"
                        />
                      </div>
                    </div>

                    {/* Business Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 block">
                        Business Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input
                          type="text"
                          name="business"
                          required
                          value={formData.business}
                          onChange={handleInputChange}
                          placeholder="Your business name"
                          className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:border-[#B58A43] focus:ring-1 focus:ring-[#B58A43]/30 outline-none transition bg-gray-50/55"
                        />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 block">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:border-[#B58A43] focus:ring-1 focus:ring-[#B58A43]/30 outline-none transition bg-gray-50/55"
                        />
                      </div>
                    </div>

                    {/* Phone Number & Preferred Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700 block">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="Your phone number"
                            className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:border-[#B58A43] focus:ring-1 focus:ring-[#B58A43]/30 outline-none transition bg-gray-50/55"
                          />
                        </div>
                      </div>

                      {/* Date */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700 block">
                          Preferred Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                          <input
                            type="text"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            placeholder="Select a date"
                            onFocus={(e) => (e.target.type = "date")}
                            onBlur={(e) => (e.target.type = "text")}
                            className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:border-[#B58A43] focus:ring-1 focus:ring-[#B58A43]/30 outline-none transition bg-gray-50/55"
                          />
                        </div>
                      </div>

                    </div>

                    {/* Preferred Time */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 block">
                        Preferred Time
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                        <input
                          type="text"
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          placeholder="Select a time"
                          onFocus={(e) => (e.target.type = "time")}
                          onBlur={(e) => (e.target.type = "text")}
                          className="w-full pl-11 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:border-[#B58A43] focus:ring-1 focus:ring-[#B58A43]/30 outline-none transition bg-gray-50/55"
                        />
                      </div>
                    </div>

                    {/* Discussion Description */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 block">
                        What would you like to discuss? <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <textarea
                          name="discuss"
                          required
                          rows={3}
                          value={formData.discuss}
                          onChange={handleInputChange}
                          placeholder="Tell me a little about your business and what you'd like help with..."
                          className="w-full p-4 rounded-lg border border-gray-200 text-sm focus:border-[#B58A43] focus:ring-1 focus:ring-[#B58A43]/30 outline-none transition bg-gray-50/55 resize-none"
                        />
                        <span className="absolute bottom-2.5 right-3.5 text-[10px] text-gray-400 font-medium">
                          {formData.discuss.length}/500
                        </span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2.5 bg-[#030d1a] hover:bg-[#B58A43] hover:text-white text-[#F5F1E8] py-3.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 shadow-md"
                    >
                      <Calendar className="w-4 h-4" />
                      Book My Free Demo Call
                    </button>

                    {/* Privacy subtext */}
                    <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500 pt-1">
                      <Lock className="w-3.5 h-3.5 text-gray-400" />
                      <span>Your information is safe and will never be shared.</span>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 2. WHAT TO EXPECT SECTION */}
      <section className="py-20 bg-[#FDFBF7] border-b border-[#E3D8B8]/30">
        <Container>
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="h-[1px] w-8 bg-[#B58A43]" />
              <span className="text-[11px] font-bold tracking-[0.25em] text-[#B58A43] uppercase">
                What To Expect
              </span>
              <div className="h-[1px] w-8 bg-[#B58A43]" />
            </div>
            
            <h2 className="text-3xl font-serif font-semibold text-[#030d1a] tracking-tight sm:text-4xl">
              What You'll Get From Our Call
            </h2>
          </div>

          {/* Expect Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white border border-[#E3D8B8]/30 rounded-xl p-6 shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-full bg-[#FDFBF7] border border-[#B58A43]/20 flex items-center justify-center text-[#B58A43]">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-[#030d1a]">Understand Your Goals</h3>
              <p className="text-xs.5 leading-relaxed text-gray-600">
                We'll talk about your business, your goals and what success looks like for you.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-[#E3D8B8]/30 rounded-xl p-6 shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-full bg-[#FDFBF7] border border-[#B58A43]/20 flex items-center justify-center text-[#B58A43]">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-[#030d1a]">Identify Opportunities</h3>
              <p className="text-xs.5 leading-relaxed text-gray-600">
                I'll provide honest insights and spot opportunities you may not have considered.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-[#E3D8B8]/30 rounded-xl p-6 shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-full bg-[#FDFBF7] border border-[#B58A43]/20 flex items-center justify-center text-[#B58A43]">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-[#030d1a]">Create a Clear Plan</h3>
              <p className="text-xs.5 leading-relaxed text-gray-600">
                We'll discuss practical next steps to help move your business forward.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white border border-[#E3D8B8]/30 rounded-xl p-6 shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-full bg-[#FDFBF7] border border-[#B58A43]/20 flex items-center justify-center text-[#B58A43]">
                <Coffee className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-[#030d1a]">Friendly & Supportive</h3>
              <p className="text-xs.5 leading-relaxed text-gray-600">
                A relaxed, no-pressure conversation focused on helping you.
              </p>
            </div>

          </div>

        </Container>
      </section>

      {/* 3. FREQUENTLY ASKED QUESTIONS SECTION */}
      <section className="py-20 bg-[#F9F9F8]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Heading & Illustration */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold tracking-[0.25em] text-[#B58A43] uppercase">
                  FAQS
                </span>
                <div className="h-[1px] w-24 bg-[#B58A43]" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#030d1a] tracking-tight leading-tight">
                Frequently Asked <br className="hidden sm:inline" />
                Questions
              </h2>

              {/* Gold line divider */}
              <div className="flex items-center justify-start max-w-[180px]">
                <div className="h-[1px] flex-grow bg-[#B58A43]" />
                <div className="mx-2 h-1.5 w-1.5 rotate-45 border border-[#B58A43] bg-transparent" />
                <div className="h-[1px] flex-grow bg-[#B58A43]" />
              </div>

              <p className="text-sm.5 text-gray-600 leading-relaxed max-w-sm">
                Got questions? Here are some common ones about the demo call.
              </p>

              {/* Vector Lighthouse Sketch */}
              <div className="pt-8 max-w-[200px] text-[#B58A43]/20">
                <svg
                  viewBox="0 0 100 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  className="w-full h-auto"
                >
                  {/* Island Ground line */}
                  <path d="M10 90 Q 50 82 90 90" strokeWidth="1" />
                  <path d="M15 90 C 35 86, 65 86, 85 90" />
                  
                  {/* Lighthouse Base */}
                  <path d="M42 85 L44 50 L56 50 L58 85 Z" strokeWidth="1" />
                  <line x1="42" y1="85" x2="58" y2="85" />
                  
                  {/* Stripes */}
                  <line x1="43" y1="73" x2="57" y2="73" />
                  <line x1="43.5" y1="61" x2="56.5" y2="61" />
                  
                  {/* Gallery Deck */}
                  <rect x="42" y="47" width="16" height="3" rx="0.5" fill="none" strokeWidth="1" />
                  
                  {/* Lightroom */}
                  <rect x="45" y="38" width="10" height="9" fill="none" strokeWidth="1" />
                  <line x1="50" y1="38" x2="50" y2="47" />
                  
                  {/* Roof/Dome */}
                  <path d="M45 38 Q 50 30 55 38 Z" strokeWidth="1" />
                  
                  {/* Light Beams */}
                  <line x1="45" y1="42.5" x2="15" y2="28" strokeDasharray="3 3" />
                  <line x1="45" y1="42.5" x2="15" y2="38" strokeDasharray="3 3" />
                  <line x1="55" y1="42.5" x2="85" y2="28" strokeDasharray="3 3" />
                  <line x1="55" y1="42.5" x2="85" y2="38" strokeDasharray="3 3" />
                </svg>
              </div>

            </div>

            {/* Right Column: Accordion list */}
            <div className="lg:col-span-7 space-y-4">
              {faqsList.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={i}
                    className="border border-[#E3D8B8]/30 rounded-lg bg-white overflow-hidden shadow-sm"
                  >
                    <button
                      onClick={() => toggleFaq(i)}
                      className="w-full flex items-center justify-between text-left p-5 focus:outline-none group"
                    >
                      <span className="text-sm.5 font-serif font-semibold text-[#030d1a] group-hover:text-[#B58A43] transition-colors">
                        {faq.question}
                      </span>
                      <div className="ml-4 shrink-0 h-7 w-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 group-hover:border-[#B58A43]/50 group-hover:text-[#B58A43] transition-all">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-5 pb-5 pt-1 border-t border-gray-50 text-xs.5 leading-relaxed text-gray-600">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                );
              })}
            </div>

          </div>
        </Container>
      </section>
    </>
  );
}
