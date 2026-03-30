import { useState, useRef } from "react";
import { intro } from "../assets/images";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay } from "swiper/modules";
import { heroSliderData } from "../data/hero";
import { ExploreServiceCard } from "../components";
import { serviceCardData } from "../data/services";
import { faqItems } from "../data/faq";
import { LuChevronDown, LuArrowRight } from "react-icons/lu";
import { Link } from "react-router-dom";
// Advanced Animation Variants
const fadeInUp = { hidden: { opacity: 0, y: 60 }, visible: {  opacity: 1,  y: 0,  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }};
const staggerContainer = { hidden: { opacity: 0 }, visible: {  opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }};
const imageReveal = { hidden: { clipPath: "inset(0 100% 0 0)" }, visible: {  clipPath: "inset(0 0% 0 0)",  transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] }  }};
const Home = () => {
  const [openIndex, setOpenIndex] = useState(null); const containerRef = useRef(null);
  // Smooth Scroll Progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30,  restDelta: 0.001});
const toggleFAQ = (index) => { setOpenIndex(openIndex === index ? null : index); };
  return (
    <main ref={containerRef} className="relative overflow-x-hidden bg-white selection:bg-sky-100 selection:text-sky-900">
        {/* Global Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50" style={{ scaleX }} />
      {/* Hero Section */}
      <section className="h-screen relative group">
        <Swiper centeredSlides={true}  autoplay={{ delay: 5000, disableOnInteraction: false }} loop={true} speed={1200} modules={[Autoplay]}
          className="mySwiper h-full">
          {heroSliderData.map((slide, index) => (
            <SwiperSlide key={index} className="h-full relative overflow-hidden">
              <motion.div initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: "linear" }} className="absolute inset-0 bg-center bg-cover bg-no-repeat" style={{ backgroundImage: `url(${slide?.bgImg})` }} />
              <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
               <div className="container h-full relative z-20">
                <div className="w-full lg:w-2/3 h-full flex items-center">
                  <div className="max-w-2xl">
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.5 }} >
                    <span className="mt-20 inline-block px-4 py-1 mb-6 border border-sky-400/30 bg-sky-400/10 text-sky-300 text-sm tracking-widest uppercase rounded-full backdrop-blur-sm">  Premier Real Estate Solutions </span>
                      <h2 className="text-5xl lg:text-7xl text-white font-bold mb-6 leading-[1.1]">  {slide?.title} </h2>
                      <p className="text-lg lg:text-xl text-zinc-200 mb-10 font-light leading-relaxed">  {slide?.description} </p>
                      <Link to={slide?.path} className="group relative flex items-center gap-3 w-fit text-lg font-semibold px-8 py-4 bg-white text-zinc-900 hover:bg-sky-600 hover:text-white transition-all duration-500 rounded-full shadow-2xl" > Explore Now <LuArrowRight className="group-hover:translate-x-2 transition-transform" /> </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
 {/* Intro Section */}
      <section className="relative py-24 lg:py-15 bg-white overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-sky-50 rounded-full blur-3xl opacity-50" />
         <div className="container relative z-10">
          <motion.div  initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="max-w-3xl mx-auto text-center pb-20">
            <p className="text-sky-600 font-medium tracking-[0.2em] mb-4 uppercase text-sm"> Real Estate Finance, Simplified.</p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-zinc-900"> Build, Buy, or Invest with <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">Confidence</span> through Pinnacle. </h2>
            <p className="text-sky-600 font-medium tracking-[0.2em] -sm"> From expert investment advice to legal support and loan settlements, Pinnacle is your trusted partner for smart, secure property decisions across India.</p>< br />
            <div className="h-1.5 w-20 bg-sky-600 mx-auto rounded-full" />
          </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={imageReveal} className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl group" >
              <img src={intro} alt="About" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 border-[15px] border-white/10 m-4 rounded-xl pointer-events-none" />
            </motion.div>
              <motion.div  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-8" >
              <motion.h3 variants={fadeInUp} className="text-3xl font-bold text-zinc-800 leading-tight"> Finance with Confidence. <br /><span className="text-sky-600">Invest with Clarity.</span> </motion.h3>
               <div className="space-y-6 text-lg text-zinc-600 leading-relaxed">
                <motion.p variants={fadeInUp} className="relative pl-8 border-l-2 border-sky-100">  <span className="text-sky-600 font-bold uppercase tracking-wider text-sm mr-2">Pinnacle</span>  is more than just a real estate company; we are your strategic financial partner in every property-related decision. </motion.p>
                <motion.p variants={fadeInUp}> With a team of investment consultants, legal advisors, and valuation experts, we ensure your property transactions are smooth, smart, and successful. </motion.p>
                <motion.p variants={fadeInUp}> From navigating property laws to securing profitable investments and resolving debt, our mission is to help you move forward with clarity and confidence. </motion.p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
   {/* Services Section */}
      <section className="py-15 bg-zinc-900 relative text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 pointer-events-none" />
        <div className="container relative z-10">
          <motion.div  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-20">
            <p className="text-sky-400 font-medium tracking-widest mb-4 uppercase text-sm">Our Services</p>
            <h2 className="text-4xl font-bold mb-6">  Expert Solutions for Every Stage</h2>
            <p className="max-w-2xl mx-auto text-zinc-400 text-lg">A complete suite of services to support you through every stage of your real estate journey.</p>
          </motion.div>
       <motion.div  variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCardData?.map((service) => (
              <motion.div  key={service.id}  variants={fadeInUp} whileHover={{ y: -15 }} className="bg-zinc-800/50 backdrop-blur-md border border-zinc-700 p-2 rounded-[2rem] hover:border-sky-500/50 transition-all duration-500">
                <ExploreServiceCard service={service} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
  {/* FAQ Section */}
      <section className="py-15 bg-zinc-50 relative overflow-hidden">
        <div className="container relative z-10">
          <motion.div  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-zinc-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-zinc-500 max-w-xl mx-auto">Everything you need to know about our services and process.</p>
          </motion.div>
         <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqItems?.map((item, index) => (
                <motion.div  key={index}  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group">
                  <button   className={`flex justify-between items-center w-full p-6 text-left transition-all duration-300 rounded-2xl border ${openIndex === index ? "bg-white border-sky-200 shadow-xl shadow-sky-500/5"  : "bg-white border-transparent hover:border-sky-100"}`}  onClick={() => toggleFAQ(index)}>  <span className={`text-lg font-semibold transition-colors ${openIndex === index ? "text-sky-600" : "text-zinc-800"}`}>  {item.question} </span>   <div className={`p-2 rounded-full transition-all duration-500 ${openIndex === index ? "bg-sky-600 text-white rotate-180" : "bg-zinc-100 text-zinc-500"}`}> <LuChevronDown className="h-5 w-5" /> </div> </button>
          <AnimatePresence>  {openIndex === index && (   <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}  >  <div className="px-8 pb-6 pt-2 text-zinc-600 leading-relaxed text-lg">  {item.answer}</div></motion.div> )} </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;