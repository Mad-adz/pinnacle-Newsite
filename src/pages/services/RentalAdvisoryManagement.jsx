import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { introImgS5, service5 } from "../../assets/images";
import { PanoramicBanner, ServiceCard } from "../../components";

const WHAT_WE_OFFER_S5 = [
  { id: 1, title: "Tenant Search & Screening", description: "We help landlords find genuine, trustworthy tenants through a verified network. Background checks, income verification, and reference calls are done for peace of mind.", icon: "https://via.placeholder.com/600x400" },
  { id: 2, title: "Property Listing & Marketing", description: "Your rental property gets listed on top platforms and promoted in our network to attract quality tenants quickly and reduce vacancy time.", icon: "https://via.placeholder.com/600x400" },
  { id: 3, title: "Rental Agreement Drafting", description: "We create legally binding, RERA-compliant rental agreements that protect both landlord and tenant interests, with clear terms and conditions.", icon: "https://via.placeholder.com/600x400" },
  { id: 4, title: "Rent Collection & Tracking", description: "We set up systems to collect rent on time and provide regular updates or alerts on payments, dues, and receipts.", icon: "https://via.placeholder.com/600x400" },
  { id: 5, title: "Move-in & Move-out Support", description: "From handover checklists to property inspections, we manage smooth transitions for both parties—ensuring accountability and reducing damage disputes.", icon: "https://via.placeholder.com/600x400" },
  { id: 6, title: "Ongoing Lease Management", description: "We manage renewals, maintenance coordination, tenant queries, and ensure compliance with state rental laws throughout the lease period.", icon: "https://via.placeholder.com/600x400" },
];

const RentalAdvisoryManagement = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const fadeInUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }, };
  const animProps = { initial: "hidden", whileInView: "visible", viewport: { once: true } };
  
  return (
    <main className="relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50" style={{ scaleX }} />
      <PanoramicBanner  bgImg={service5}  title="Rental Advisory & Management"   description="Streamlined rental solutions for landlords and tenants alike." />

      {/* Intro Section */}
      <section className="py-16 md:py-24 container px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div {...animProps} variants={fadeInUp} className="lg:col-span-7 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-slate-100 text-[#003D4D] text-xs md:text-sm font-semibold uppercase tracking-wider"> Pinnacle Management </div>
            <h3 className="text-3xl md:text-5xl font-serif text-[#003D4D] leading-tight"> Rental Advisory & Management: </h3>
            <div className="space-y-6 text-slate-600 font-light text-base md:text-lg leading-relaxed text-justify md:text-left">
              <p>  At Pinnacle, we make renting simple and stress-free—whether you're a homeowner seeking steady rental income or a tenant searching for the right place to live. We understand the challenges on both sides and offer expert support to bridge the gap with ease, speed, and transparency.</p>
              <p> Our Rental Advisory & Management services cover the entire process—from property listing and tenant screening to legal agreement drafting, rent collection, and handover coordination. With our professional team by your side, you can enjoy a smooth rental experience without the hassle of managing day-to-day tasks or legal concerns. </p>
            </div>
          </motion.div>

          {/* Animated Image Content */}
          <motion.div  initial={{ opacity: 0, scale: 0.95 }}  whileInView={{ opacity: 1, scale: 1 }}  transition={{ duration: 1 }}  viewport={{ once: true }}  className="lg:col-span-5 flex justify-center items-center">
            <div className="relative p-3 md:p-4 bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-slate-50">
              <motion.img  animate={{ y: [0, -15, 0] }}  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}  src={introImgS5}  alt="Rental Management"  className="w-full h-auto max-h-[500px] object-contain rounded-2xl" />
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
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#003D4D] mb-4"> What We Offer? </h2>
            <div className="w-20 h-1 bg-[#C5A059]/40 mx-auto rounded-full" />
          </motion.div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {WHAT_WE_OFFER_S5.map((service, index) => (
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

export default RentalAdvisoryManagement;