import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion, useScroll, useSpring } from "framer-motion";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import {
  aboutBanner,
  mission,
  vision,
  whatWeDo,
  whoWeAre,
} from "../assets/images";
import { testimonials } from "../data/testimonials";
import { BiSolidQuoteAltLeft } from "react-icons/bi";
import { LuArrowRight } from "react-icons/lu";
// Animation Variants
const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: {  opacity: 1,  y: 0,  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }};
const imageReveal = { hidden: { opacity: 0, scale: 0.95 }, visible: {  opacity: 1,  scale: 1,  transition: { duration: 1, ease: "easeOut" } }};
const About = () => {
  // Smooth Scroll Progress Logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
return (
    <main className="relative overflow-x-hidden bg-white">
      {/* Global Progress Bar */}
      <motion.div  className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50"  style={{ scaleX }} />
       {/* Hero Section with Parallax Effect */}
      <section className="h-screen relative overflow-hidden flex items-center justify-center">
        <motion.div  initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 10, ease: "linear" }} className="absolute inset-0 bg-cover bg-no-repeat bg-right lg:bg-center" style={{ backgroundImage: `url(${aboutBanner})` }} />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
        <div className="container relative z-30">
          <div className="w-full lg:w-3/5">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} >
             <span className="inline-block px-4 py-1 mb-6 border border-sky-400/30 bg-sky-400/10 text-sky-300 text-sm tracking-widest uppercase rounded-full backdrop-blur-md">  Our Story  </span>
              <h2 className="text-4xl lg:text-6xl text-white font-bold mb-6 leading-tight">  Built on Trust. <br />
                <span className="text-sky-400">Driven by Expertise.</span> </h2>
              <p className="text-lg lg:text-xl text-zinc-200 mb-10 max-w-xl font-light leading-relaxed"> Pinnacle was founded to make real estate finance transparent,accessible, and stress-free. Get to know our vision, values, and the people behind the name.</p>
              <Link to={"/contact"} className="group inline-flex items-center gap-3 uppercase text-sm tracking-widest font-bold px-8 py-4 bg-white text-zinc-900 hover:bg-sky-600 hover:text-white transition-all duration-500 rounded-full"  >Reach Us<LuArrowRight className="group-hover:translate-x-2 transition-transform" />  </Link>
            </motion.div>
          </div></div></section>
   {/* Narrative Sections */}
      <section className="py-24 bg-zinc-50 relative">
        <div className="container relative z-10">
          <div className="max-w-6xl mx-auto space-y-24">
                {/* Who We Are & What We Do */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-center">
              {/* Who We Are */}
              <motion.div  variants={imageReveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="col-span-1 md:col-span-5 relative group" >
                <div className="absolute -inset-4 bg-sky-100 rounded-[2rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500" />
                <img src={whoWeAre} alt="About" className="relative w-full rounded-2xl shadow-2xl object-cover aspect-square" />
              </motion.div>
               <motion.div  variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                 className="col-span-1 md:col-span-7">
                <h3 className="text-3xl font-bold mb-6 text-zinc-900 border-l-4 border-sky-500 pl-6">Who We Are</h3>
                <p className="text-lg text-zinc-600 leading-relaxed text-justify"> Pinnacle is a real estate finance consultancy that blends industry expertise with financial intelligence. Based in India and serving clients nationwide, we’ve built our reputation on trust, professionalism, and results. From first-time buyers to veteran investors, we help our clients navigate the real estate maze with strategic, data-driven, and legally secure solutions.</p>
              </motion.div>
           {/* What We Do - Reversed Grid */}
              <motion.div  variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="col-span-1 md:col-span-7 md:order-1 order-2">
                <h3 className="text-3xl font-bold mb-6 text-zinc-900 border-l-4 border-sky-500 pl-6">What We Do</h3>
                <p className="text-lg text-zinc-600 leading-relaxed text-justify"> At Pinnacle, we provide comprehensive real estate services that include property transactions, financial consulting, legal compliance, valuations, rentals, and debt solutions. Whether you're buying your first home, expanding a property portfolio, or facing financial challenges, we serve as your single-source advisor and execution partner. </p>
              </motion.div>
              <motion.div  variants={imageReveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="col-span-1 md:col-span-5 md:order-2 order-1 relative group" >
                <div className="absolute -inset-4 bg-zinc-200 rounded-[2rem] rotate-3 group-hover:rotate-0 transition-transform duration-500" />
                <img src={whatWeDo} alt="What We Do" className="relative w-full rounded-2xl shadow-2xl object-cover aspect-square" />
              </motion.div>
            </div>
           {/* Vision & Mission */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-center">
              {/* Vision */}
              <motion.div variants={imageReveal}  initial="hidden" whileInView="visible" viewport={{ once: true }} className="col-span-1 md:col-span-5 relative group">
                <div className="absolute -inset-4 bg-sky-100 rounded-[2rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500" />
                <img src={vision} alt="Vision" className="relative w-full rounded-2xl shadow-2xl object-cover aspect-square" />
              </motion.div>
                <motion.div  variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="col-span-1 md:col-span-7">
                <h3 className="text-3xl font-bold mb-6 text-zinc-900 border-l-4 border-sky-500 pl-6">Vision</h3>
                <p className="text-lg text-zinc-600 leading-relaxed text-justify"> Pinnacle envisions transforming real estate finance in India by delivering transparent, intelligent, and accessible solutions. We aim to empower individuals and businesses to make confident property decisions and build secure financial futures through real estate—combining expertise with innovation to create a reliable, forward-thinking ecosystem  for all property-related needs. </p>
              </motion.div>
        {/* Mission - Reversed Grid */}
              <motion.div  variants={fadeInUp}  initial="hidden" whileInView="visible" viewport={{ once: true }} className="col-span-1 md:col-span-7 md:order-1 order-2">  <h3 className="text-3xl font-bold mb-6 text-zinc-900 border-l-4 border-sky-500 pl-6">Mission</h3> <p className="text-lg text-zinc-600 leading-relaxed text-justify">Our mission is to help clients make informed, secure, and financially sound real estate decisions. Through expert consulting, legal support, valuation, and debt resolution, we offer personalized solutions tailored to every stage of the property journey—guided by integrity, professionalism, and a deep commitment to long-term client success. </p> </motion.div>
             <motion.div variants={imageReveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="col-span-1 md:col-span-5 md:order-2 order-1 relative group">  <div className="absolute -inset-4 bg-zinc-200 rounded-[2rem] rotate-3 group-hover:rotate-0 transition-transform duration-500" /> <img src={mission} alt="Mission" className="relative w-full rounded-2xl shadow-2xl object-cover aspect-square" /> </motion.div>
            </div>
           </div>
        </div>
      </section>
{/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }}whileInView={{ opacity: 1, x: 0 }}viewport={{ once: true }} className="col-span-1 lg:col-span-4">
              <span className="text-sky-600 font-bold tracking-widest uppercase text-sm">Voices of Trust</span>
              <h2 className="text-4xl font-bold mt-4 mb-6 text-zinc-900">What Our Clients Say</h2>
              <p className="text-zinc-500 text-lg leading-relaxed"> Our clients trust us to guide them through big property decisions. Here are some of their stories and experiences  working with Pinnacle.  </p>
            </motion.div>
             <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="col-span-1 lg:col-span-8">
              <div className="rounded-[3rem] overflow-hidden bg-zinc-900 shadow-2xl p-4 lg:p-12 relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">   <BiSolidQuoteAltLeft className="text-9xl text-white" /></div>
                   <Swiper   spaceBetween={30} centeredSlides={true} loop={true} autoplay={{   delay: 5000,   disableOnInteraction: false,}}   pagination={{ clickable: true }}    modules={[Autoplay, Pagination, Navigation]}     className="h-full testimonial-swiper"   >
                  {testimonials.map((item) => (
                    <SwiperSlide key={item.id} className="h-full pb-12 lg:pb-0">
                      <div className="max-w-screen-xl px-4 py-8 mx-auto text-left lg:py-10">
                        <blockquote className="text-xl lg:text-2xl font-light italic text-zinc-100 leading-relaxed mb-8"> "{item.description}"</blockquote>
                        <div className="flex items-center gap-4 border-t border-zinc-800 pt-8">
                          <img    className="w-16 h-16 rounded-full border-2 border-sky-500 object-cover"  src={item.image} alt={item.name}  loading="lazy"/> <div>
                            <div className="font-bold text-white text-lg">{item.name}</div>
                            <div className="text-sky-400 text-sm font-medium tracking-wide"> {item.place}</div>
                          </div>
                        </div>
                      </div> </SwiperSlide> ))}
                </Swiper>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;