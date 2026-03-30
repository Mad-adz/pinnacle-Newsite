import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { introImgS6, service6 } from "../../assets/images";
import { PanoramicBanner, ServiceCard } from "../../components";

const WHAT_WE_OFFER_S6 = [
  { id: 1, title: "Loan Restructuring Support", description: "We help renegotiate your home or property loan terms with lenders to reduce EMI amounts, extend tenure, or get temporary relief in payment schedules.", icon: "https://via.placeholder.com/600x400" },
  { id: 2, title: "Debt Settlement Assistance", description: "Facing high overdue amounts? We mediate between you and the lender to settle debt for a lower amount under fair and legal frameworks.", icon: "https://via.placeholder.com/600x400" },
  { id: 3, title: "NPA Resolution", description: "If your loan account is classified as NPA, we assist in preparing a repayment strategy, legal response, and negotiation plan to protect your assets.", icon: "https://via.placeholder.com/600x400" },
  { id: 4, title: "Foreclosure Prevention", description: "If your property is at risk of repossession, we intervene early to propose alternative payment options, refinance routes, or settlements before auction steps are taken.", icon: "https://via.placeholder.com/600x400" },
  { id: 5, title: "Legal and Compliance Guidance", description: "Our legal team helps you understand your rights, reviews lender notices, and prepares responses to banks or courts in case of legal action or SARFAESI notices.", icon: "https://via.placeholder.com/600x400" },
  { id: 6, title: "Financial Counseling & Planning", description: "We guide you on improving credit health, managing your real estate portfolio responsibly, and avoiding future loan stress through better budgeting and investment planning.", icon: "https://via.placeholder.com/600x400" },
];

const LoanDebtResolutionServices = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const fadeInUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }, };
  const animProps = { initial: "hidden", whileInView: "visible", viewport: { once: true } };

  return (
    <main className="relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50" style={{ scaleX }} />
      <PanoramicBanner  bgImg={service6}  title="Loan & Debt Resolution Services"  description="Helping you navigate the complex world of debt and loans." />

      {/* Intro Section */}
      <section className="py-16 md:py-24 container px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div {...animProps} variants={fadeInUp} className="lg:col-span-7 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-slate-100 text-[#003D4D] text-xs md:text-sm font-semibold uppercase tracking-wider"> Pinnacle Financial </div>
            <h3 className="text-3xl md:text-5xl font-serif text-[#003D4D] leading-tight">  Loan & Debt Resolution Services:</h3>
            <div className="space-y-6 text-slate-600 font-light text-base md:text-lg leading-relaxed text-justify md:text-left">
              <p> At Pinnacle, we specialize in helping individuals and businesses navigate complex property-related financial challenges. Whether you're dealing with missed loan payments, high EMIs, or rising debt pressure, our expert team provides tailored solutions to regain control of your finances. We assess your unique situation and develop a clear strategy to protect your investments and credit health.</p>
              <p> From loan restructuring and debt negotiation to legal support and foreclosure prevention, we handle every step with care and confidentiality. Our goal is to secure your property, reduce your financial burden, and guide you toward long-term stability with trusted, transparent solutions. </p>
            </div>
          </motion.div>

          {/* Animated Image Content */}
          <motion.div  initial={{ opacity: 0, scale: 0.95 }}  whileInView={{ opacity: 1, scale: 1 }}  transition={{ duration: 1 }}  viewport={{ once: true }}  className="lg:col-span-5 flex justify-center items-center" >
            <div className="relative p-3 md:p-4 bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-slate-50">
              <motion.img  animate={{ y: [0, -15, 0] }}  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}  src={introImgS6}  alt="Loan and Debt Resolution"  className="w-full h-auto max-h-[500px] object-contain rounded-2xl"  />
              <div className="absolute -inset-2 border-2 border-[#C5A059]/10 rounded-[2.5rem] md:rounded-[3rem] -z-10" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <motion.div {...animProps} variants={fadeInUp} className="text-center mb-16">
            <p className="text-[#C5A059] font-medium text-xs md:text-sm tracking-[0.3em] mb-3 uppercase"> Services</p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#003D4D] mb-4"> What We Offer?</h2>
            <div className="w-20 h-1 bg-[#C5A059]/40 mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {WHAT_WE_OFFER_S6.map((service, index) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1, duration: 0.6 }} viewport={{ once: true }} whileHover={{ y: -10 }} className="h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-slate-100">
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default LoanDebtResolutionServices;