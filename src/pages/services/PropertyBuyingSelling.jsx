import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { introImgS4, service4 } from "../../assets/images";
import { PanoramicBanner, ServiceCard } from "../../components";

const WHAT_WE_OFFER_S4 = [
  { id: 1, title: "Personalized Property Search", description: "We help buyers find homes, land, or commercial spaces that match their budget, location preference, and lifestyle—handpicked and verified by our experts.", icon: "https://via.placeholder.com/600x400" },
  { id: 2, title: "Buyer/Seller Matchmaking", description: "Sellers benefit from access to a wide network of serious, vetted buyers. We handle buyer communication and ensure only genuine leads reach you.", icon: "https://via.placeholder.com/600x400" },
  { id: 3, title: "Pricing & Valuation Support", description: "We evaluate the property’s market value based on location, condition, and current trends—ensuring buyers don’t overpay and sellers get the best return.", icon: "https://via.placeholder.com/600x400" },
  { id: 4, title: "Legal & Title Verification", description: "We conduct thorough background checks to ensure the property is free from disputes, has a clear title, and complies with local regulations.", icon: "https://via.placeholder.com/600x400" },
  { id: 5, title: "Negotiation & Offer Handling", description: "Our experts represent your interests, guiding you through offer terms, counteroffers, and final agreements for a fair and smooth transaction.", icon: "https://via.placeholder.com/600x400" },
  { id: 6, title: "End-to-End Documentation", description: "From drafting sale agreements to managing registration and government formalities, we take care of all the paperwork—legally and efficiently.", icon: "https://via.placeholder.com/600x400" },
];

const PropertyBuyingSelling = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const fadeInUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },};
  const animProps = { initial: "hidden", whileInView: "visible", viewport: { once: true } };

  return (
    <main className="relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50" style={{ scaleX }} />
      <PanoramicBanner    bgImg={service4}  title="Property Buying & Selling"  description="Helping you navigate the complex world of buying and selling." />

      {/* Intro Section */}
      <section className="py-16 md:py-24 container px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div {...animProps} variants={fadeInUp} className="lg:col-span-7 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-slate-100 text-[#003D4D] text-xs md:text-sm font-semibold uppercase tracking-wider">  Pinnacle Real Estate </div>
            <h3 className="text-3xl md:text-5xl font-serif text-[#003D4D] leading-tight">   Property Buying / Selling: </h3>
            <div className="space-y-6 text-slate-600 font-light text-base md:text-lg leading-relaxed text-justify md:text-left">
              <p>   At Pinnacle, we understand that buying or selling property is one of the most important financial and emotional decisions in life. Whether you're searching for your dream home, a valuable investment, or planning to sell a property, our dedicated team is here to guide you every step of the way. We begin by understanding your goals and preferences to help you find the right match—be it a property or a buyer.</p>
              <p> From fair market pricing and legal verification to handling site visits, negotiations, and documentation, we manage the entire process with professionalism and care. Our goal is to make your experience smooth, secure, and rewarding—so you can make confident decisions without the usual stress or uncertainty. </p>
            </div>
          </motion.div>

          {/* Animated Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 1 }} 
            viewport={{ once: true }} 
            className="lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative p-3 md:p-4 bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-slate-50">
              <motion.img   animate={{ y: [0, -15, 0] }}   transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}  src={introImgS4}  alt="Buying and Selling"   className="w-full h-auto max-h-[500px] object-contain rounded-2xl" />
              <div className="absolute -inset-2 border-2 border-[#C5A059]/10 rounded-[2.5rem] md:rounded-[3rem] -z-10" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <motion.div {...animProps} variants={fadeInUp} className="text-center mb-16">
            <p className="text-[#C5A059] font-medium text-xs md:text-sm tracking-[0.3em] mb-3 uppercase"> Services </p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#003D4D] mb-4">  What We Offer?</h2>
            <div className="w-20 h-1 bg-[#C5A059]/40 mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {WHAT_WE_OFFER_S4.map((service, index) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1, duration: 0.6 }} viewport={{ once: true }} whileHover={{ y: -10 }} className="h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-slate-100" >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default PropertyBuyingSelling;