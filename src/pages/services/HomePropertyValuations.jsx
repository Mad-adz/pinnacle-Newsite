import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { introImgS3, service3 } from "../../assets/images";
import { PanoramicBanner, ServiceCard } from "../../components";

const WHAT_WE_OFFER_S3 = [
  { id: 1, title: "Loan & Mortgage Valuations", description: "We provide certified valuation reports required by banks and financial institutions for home loans, mortgages, and refinancing approvals.", icon: "https://via.placeholder.com/600x400" },
  { id: 2, title: "Sale & Purchase Valuation", description: "Planning to sell or buy? Our experts assess the true market value so you can set or offer the right price with confidence.", icon: "https://via.placeholder.com/600x400" },
  { id: 3, title: "Insurance Valuation", description: "We calculate property replacement costs and risk values to help you insure your home or commercial space accurately.", icon: "https://via.placeholder.com/600x400" },
  { id: 4, title: "Investment Assessment", description: "For real estate investors, we estimate rental yields, capital appreciation potential, and overall ROI to guide smart purchases.", icon: "https://via.placeholder.com/600x400" },
  { id: 5, title: "Legal & Tax Purposes", description: "We provide valuations for property division, inheritance, disputes, and taxation to ensure compliance with legal and financial requirements.", icon: "https://via.placeholder.com/600x400" },
  { id: 6, title: "Builder & Developer Projects", description: "We offer large-scale valuation support for builders and developers, including land, apartment blocks, and commercial assets.", icon: "https://via.placeholder.com/600x400" },
];

const HomePropertyValuations = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const animProps = { initial: "hidden", whileInView: "visible", viewport: { once: true } };

  return (
    <main className="relative overflow-x-hidden">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50" style={{ scaleX }} />

      <PanoramicBanner bgImg={service3} title="Home & Property Valuations" description="Certified property valuations trusted for loans, sales, insurance, and investments." />

      <section className="py-16 md:py-24 container px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div {...animProps} variants={fadeInUp} className="lg:col-span-7 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-slate-100 text-[#003D4D] text-xs md:text-sm font-semibold uppercase tracking-wider">Pinnacle Valuations</div>
            <h3 className="text-3xl md:text-5xl font-serif text-[#003D4D] leading-tight">Home & Property Valuations:</h3>
            <div className="space-y-6 text-slate-600 font-light text-base md:text-lg leading-relaxed text-justify md:text-left">
              <p>Whether you're buying, selling, applying for a loan, or insuring your property, knowing its accurate value is essential. At Pinnacle, we provide certified property valuation services that are accepted by banks, trusted by investors, and backed by real-time market analysis. With our expert evaluations, you get clarity, transparency, and confidence in every real estate decision.</p>
              <p>A reliable valuation protects you from overpaying, helps you price correctly, strengthens your loan application, and gives you the upper hand in negotiations. Our expert valuers use a blend of data, location insights, and asset condition to give you a fair, objective estimate of your property's market value.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} viewport={{ once: true }} className="lg:col-span-5 flex justify-center items-center">
            <div className="relative p-3 md:p-4 bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-slate-50">
              <motion.img animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} src={introImgS3} alt="Property Valuation" className="w-full h-auto max-h-[500px] object-contain rounded-2xl" />
              <div className="absolute -inset-2 border-2 border-[#C5A059]/10 rounded-[2.5rem] md:rounded-[3rem] -z-10" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <motion.div {...animProps} variants={fadeInUp} className="text-center mb-16">
            <p className="text-[#C5A059] font-medium text-xs md:text-sm tracking-[0.3em] mb-3 uppercase">Services</p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#003D4D] mb-4">What We Offer?</h2>
            <div className="w-20 h-1 bg-[#C5A059]/40 mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {WHAT_WE_OFFER_S3.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-slate-100"
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePropertyValuations;