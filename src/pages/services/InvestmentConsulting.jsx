import React from "react"; // Added React import for safety
import { motion, useScroll, useSpring } from "framer-motion";
import { introImgS1, service1 } from "../../assets/images";
import { PanoramicBanner, ServiceCard } from "../../components";
const InvestmentConsulting = () => {
  // --- Progress Bar Logic ---
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
 const whatWeOfferS1 = [
    {
      id: 1,
      title: "Personalized Investment Planning",
      description: "We evaluate your financial goals, budget, risk profile, and timeline to craft a real estate investment strategy that fits you perfectly.",
      icon: "https://via.placeholder.com/600x400",
    },
    {
      id: 2,
      title: "Market Research & Trend Analysis",
      description: "Our consultants provide insights into high-growth areas, upcoming zones, and evolving market trends to help you make timely and high-yield decisions.",
      icon: "https://via.placeholder.com/600x400",
    },
    {
      id: 3,
      title: "Risk & ROI Assessment",
      description: "We help you weigh the risks and rewards of each investment by calculating projected returns, rental yields, and potential appreciation.",
      icon: "https://via.placeholder.com/600x400",
    },
    {
      id: 4,
      title: "Property Shortlisting & Evaluation",
      description: "Based on your objectives, we help shortlist suitable properties—residential, commercial, or plots—and conduct in-depth evaluations for each option.",
      icon: "https://via.placeholder.com/600x400",
    },
    {
      id: 5,
      title: "Legal & Compliance Checks",
      description: "Our legal team ensures your investment is safe and compliant by verifying land records, builder credentials, RERA registrations, and contract clauses.",
      icon: "https://via.placeholder.com/600x400",
    },
    {
      id: 6,
      title: "End-to-End Support",
      description: "From site visits and negotiations to legal checks and final documentation, our team is with you every step of the way.",
      icon: "https://via.placeholder.com/600x400",
    },
  ];
   const fadeInUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }};
 return (
    <main className="relative overflow-x-hidden">
      {/* Global Progress Bar */}
      <motion.div   className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50"  style={{ scaleX }} />
     <PanoramicBanner  bgImg={service1} title={"Investment Consulting"} description={"Strategic guidance to help you invest smartly in real estate and grow long-term wealth."} />
{/* Intro Section */}
      <section className="py-16 md:py-24">
        <div className="container px-6 mx-auto">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
               {/* Text Side - Balanced Alignment */}
              <motion.div  initial="hidden"  whileInView="visible"  viewport={{ once: true }} variants={fadeInUp} className="lg:col-span-7 space-y-6" >
                <div className="inline-block px-4 py-1 rounded-full bg-slate-100 text-[#003D4D] text-xs md:text-sm font-semibold tracking-wider uppercase">   Pinnacle Consulting </div>
                <h3 className="text-3xl md:text-5xl font-serif text-[#003D4D] leading-tight">  Investment Consulting:</h3>
                <div className="space-y-6 text-slate-600 font-light">
                  <p className="text-base md:text-lg leading-relaxed text-justify md:text-left">  At Pinnacle, we recognize that investing in real estate isn't  just a financial decision—it's a life decision that can shape  your future security and financial growth. With markets  constantly evolving and opportunities often hidden beneath  layers of complexity, making the right choice can be  challenging.</p>
                <p className="text-base md:text-lg leading-relaxed text-justify md:text-left"> Our Investment Consulting service is built to simplify that journey. We provide expert, research-driven guidance that  aligns your personal financial goals, risk appetite, and  timeline with real-time, high-potential market opportunities. Whether you're a first-time investor or expanding your portfolio, we help you make smart, confident, and profitable real estate investments with clarity and peace of mind. </p>
                </div>
              </motion.div>
                   {/* Image Side - Centered & Adaptive */}
              <motion.div   initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} viewport={{ once: true }} className="lg:col-span-5 flex justify-center items-center" >
                <div className="relative p-3 md:p-4 bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-50">
                  <motion.img  animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} src={introImgS1}  alt="Investment Consulting" 
                    className="w-full h-auto max-h-[400px] md:max-h-[500px] object-contain rounded-2xl"  />
                  {/* Luxury Accent Border */}
                  <div className="absolute -inset-2 border-2 border-[#C5A059]/10 rounded-[2.5rem] md:rounded-[3rem] -z-10"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
 {/* Services Section */}
      <section className="py-5 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <motion.div  initial="hidden"  whileInView="visible"  viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <p className="text-[#C5A059] font-medium text-xs md:text-sm tracking-[0.3em] mb-3 uppercase"> Services </p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#003D4D] mb-4"> What We Offer? </h2>
            <div className="w-20 h-1 bg-[#C5A059]/40 mx-auto rounded-full"></div>
          </motion.div>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {whatWeOfferS1?.map((service, index) => (
              <motion.div  key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1, duration: 0.6 }} viewport={{ once: true }} whileHover={{ y: -10 }} className="h-full">
                <div className="h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 border border-transparent hover:border-slate-100">   <ServiceCard service={service} />  </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default InvestmentConsulting;