import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { introImgS2, service2 } from "../../assets/images";
import { PanoramicBanner, ServiceCard } from "../../components";
// Data moved outside component to optimize performance
const WHAT_WE_OFFER = [
  {
    id: 1,
    title: "Title Verification & Due Diligence",
    description: "We verify ownership, past transactions, encumbrances, and legal history of the property to ensure a clean title and zero hidden liabilities.",
    icon: "https://via.placeholder.com/600x400",
  },
  {
    id: 2,
    title: "Agreement Drafting & Review",
    description: "From sale deeds to lease agreements, we draft and review contracts that protect your rights and align with legal standards.",
    icon: "https://via.placeholder.com/600x400",
  },
  {
    id: 3,
    title: "Property Registration Support",
    description: "Our team helps you with the full registration process, including documentation, stamp duty, and local compliance saving you time and effort.",
    icon: "https://via.placeholder.com/600x400",
  },
  {
    id: 4,
    title: "RERA Compliance",
    description: "We assist with all legal processes under the Real Estate Regulation Act (RERA), ensuring builders, agents, and buyers follow the right procedures.",
    icon: "https://via.placeholder.com/600x400",
  },
  {
    id: 5,
    title: "Inheritance & Transfer Advisory",
    description: "Need to transfer property via gift, will, or inheritance? We help you navigate succession laws and manage paperwork with clarity.",
    icon: "https://via.placeholder.com/600x400",
  },
  {
    id: 6,
    title: "Dispute Resolution & Litigation",
    description: "If a legal issue arises such as boundary disputes, fraud, or delayed possession we offer expert representation and mediation to resolve matters efficiently.",
    icon: "https://via.placeholder.com/600x400",
  },
];

const LegalAssistance = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Shared animation variants
  const fadeInUp = { hidden: { opacity: 0, y: 30 },  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }, };

  return (
    <main className="relative overflow-x-hidden">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50" style={{ scaleX }} />
      <PanoramicBanner   bgImg={service2}   title="Legal Assistance"   description="Complete legal support for safe, compliant property transactions and dispute resolution."  />
 {/* Intro Section */}
      <section className="py-16 md:py-24 container px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="lg:col-span-7 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-slate-100 text-[#003D4D] text-xs md:text-sm font-semibold uppercase tracking-wider"> Pinnacle Legal </div>
            <h3 className="text-3xl md:text-5xl font-serif text-[#003D4D] leading-tight">Legal Assistance:</h3>
            <div className="space-y-6 text-slate-600 font-light text-base md:text-lg leading-relaxed text-justify md:text-left">
              <p>Real estate transactions involve complex laws, evolving regulations, and critical paperwork. At Pinnacle, our Legal Assistance services ensure that every deal you make is legally sound, transparent, and risk-free. Whether you're buying, selling, leasing, or facing disputes, our expert legal team protects your interests with precision and clarity.</p>
              <p>Buying or selling property without proper legal checks can lead to costly mistakes, ownership issues, or even fraud. Our goal is to help you avoid legal risks, comply with local and national regulations, and resolve conflicts swiftly and professionally.</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} viewport={{ once: true }} className="lg:col-span-5 flex justify-center items-center">
            <div className="relative p-3 md:p-4 bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-50">
              <motion.img animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} src={introImgS2} alt="Legal Assistance" className="w-full h-auto max-h-[400px] md:max-h-[500px] object-contain rounded-2xl" />
              <div className="absolute -inset-2 border-2 border-[#C5A059]/10 rounded-[2.5rem] md:rounded-[3rem] -z-10" />
            </div>
          </motion.div>
        </div>
      </section>
 {/* Services Section */}
      <section className="py-10 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <p className="text-[#C5A059] font-medium text-xs md:text-sm tracking-[0.3em] mb-3 uppercase">Services</p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#003D4D] mb-4">What We Offer?</h2>
            <div className="w-20 h-1 bg-[#C5A059]/40 mx-auto rounded-full" />
          </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
   {WHAT_WE_OFFER.map((service, index) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1, duration: 0.6 }} viewport={{ once: true }} whileHover={{ y: -10 }} className="h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 border border-transparent hover:border-slate-100">
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default LegalAssistance;