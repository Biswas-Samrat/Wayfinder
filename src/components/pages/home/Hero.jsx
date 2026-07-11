// import { motion } from "framer-motion";
// import Container from "../../common/Container";
// import Button from "../../common/Button";

// export default function Hero() {
//   return (
//     <section
//       className="relative overflow-hidden border-b border-[#E3D8B8] bg-cover bg-center bg-no-repeat py-24 sm:py-32 lg:py-40"
//       style={{ backgroundImage: "url('/All/hero.png')" }}
//     >
//       <div className="absolute inset-0 " />

//       <Container className="relative z-10">
//         <div className="max-w-4xl">
//           <motion.div
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//           >
//             <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
//               Clear Direction for Growing your Business
//             </h1>
//             <p className="mt-6 max-w-2xl text-lg leading-8 text-[#F5F1E8]">
//               Whether you need marketing strategy, branding, a professional
//               website, compelling copywriting, or practical business support,
//               The Business Wayfinder helps you turn ideas into clear plans and
//               lasting results.
//             </p>
//             <div className="mt-8 flex flex-wrap gap-3">
//               <Button to="/services">Explore services</Button>
//               <Button
//                 to="/contact"
//                 variant="secondary"
//                 className="bg-white/10 text-white border-white/20 hover:bg-white/20"
//               >
//                 Book a conversation
//               </Button>
//             </div>
//           </motion.div>
//         </div>
//       </Container>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import Container from "../../common/Container";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-[#E3D8B8] bg-cover bg-center bg-no-repeat py-24 sm:py-32 lg:py-40 bg-[url('/All/hero-mobile.png')] lg:bg-[url('/All/hero.png')]"
    >
      <div className="absolute inset-0 bg-black/20" />

      <Container className="relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Split Header */}
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl font-serif">
              <span className="block mb-2">Clear Direction for</span>
              <span className="block">
                <span className="text-[#B58A43]">Growing</span> your Business
              </span>
            </h1>

            {/* Golden Horizontal Line with Diamond Center Accent */}
            <div className="mt-8 flex items-center justify-start max-w-xl">
              <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-[#B58A43]" />
              <div className="mx-2 h-2 w-2 rotate-45 border border-[#B58A43] bg-transparent" />
              <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-[#B58A43]" />
            </div>

            {/* Paragraph Text */}
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#F5F1E8]">
              Whether you need marketing strategy, branding, a professional
              website, compelling copywriting, or practical business support,
              The Business Wayfinder helps you turn ideas into clear plans and
              lasting results.
            </p>

            {/* Updated Buttons */}
            <div className="mt-8 flex flex-wrap gap-4 items-center">
              {/* Button 1: Book Your Free Discovery Call (Filled Gold + Compass Icon) */}
              <a
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-[#A17738] hover:bg-[#8D652D] text-white px-7 py-3 rounded-md border border-[#B58A43] shadow-sm transition-colors duration-200 font-serif text-[15px] tracking-wide"
              >
                {/* Compass Icon */}
                <svg
                  className="w-5 h-5 text-white/90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
                  <path d="M15.5 8.5L13 13l-4.5 2.5L11 11z" />
                </svg>
                Book Your Free Discovery Call
              </a>

              {/* Button 2: Explore My Services (Outline Gold + Arrow Icon) */}
              <a
                href="/services"
                className="inline-flex items-center gap-2.5 bg-transparent hover:bg-white/5 text-white px-7 py-3 rounded-md border border-[#B58A43]/60 hover:border-[#B58A43] transition-colors duration-200 font-serif text-[15px] tracking-wide"
              >
                Explore My Services
                {/* Arrow Icon */}
                <svg
                  className="w-4 h-4 text-white/90 transform transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
