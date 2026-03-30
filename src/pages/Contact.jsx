import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import { contactBanner } from "../assets/images";
import { PanoramicBanner } from "../components";
// import { apiClient } from "../api/axios";

// Animation Variants from About page
const fadeInUp = {  hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } };
const Contact = () => {
  // Smooth Scroll Progress Logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
// const [mailData, setMailData] = useState(null);
  const [resetData, setResetData] = useState(false);
  const formSchema = z.object({
    fname: z.string().min(1, "First Name is required!").min(3, { message: "First name must be at least 3 characters!" }),
    lname: z.string().min(1, "Last Name is required!"),
    email: z.string().min(1, { message: "Email is required!" }).email({ message: "Email format is incorrect!" }),
    message: z.string().min(1, "Message is required!"),
  });
   const form = useForm({
    defaultValues: { fname: "", lname: "", email: "", message: "" },
    resolver: zodResolver(formSchema),
  });
  const { handleSubmit, reset, register, formState: { errors } } = form;

  useEffect(() => {
    if (errors.fname || errors.lname || errors.email || errors.message) {
      toast.dismiss();
    }
    if (errors.fname) {
      toast.error(errors.fname.message);
    } else if (errors.lname) {
      toast.error(errors.lname.message);
    } else if (errors.email) {
      toast.error(errors.email.message);
    } else if (errors.message) {
      toast.error(errors.message.message);
    }
  }, [errors]);

  // UNDO CODE PRESERVED
  // useEffect(() => {
  //   if (mailData) {
  //     reset();
  //   }
  // }, [mailData, reset]);
  useEffect(() => {
    if (resetData) {
      reset();
    }
  }, [resetData, reset]);

  const onSubmit = async (data) => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      from_name: `${data.fname} ${data.lname}`,
      to_name: "Pinnacle",
      message: data.message,
      email: data.email,
      reply_to: data.email,
    };

    const toastId = toast.loading("Sending your message...", { duration: 3000 });

    try {
      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      if (response?.status === 200) {
        setResetData(true);
        toast.success("Message sent successfully!", { id: toastId, duration: 2000 });
      }
    } catch (error) {
      toast.error("Error submitting form! Try again.", { id: toastId, duration: 2000 });
    }

    // UNDO CODE PRESERVED
    // try {
    //   const response = await apiClient.post("api/contact/send", data);
    //   setMailData(response?.data);
    //   toast.success(response.data.message || "Message sent successfully!", { id: toastId, duration: 2000 });
    // } catch (error) {
    //   toast.error(error.response?.data?.message || "Error submitting form! Try again.", { id: toastId, duration: 2000 });
    // }
  };

  return (
    <main className="relative overflow-x-hidden">
      {/* Global Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sky-600 origin-left z-50" style={{ scaleX }} />
      <PanoramicBanner bgImg={contactBanner} title={"Contact Us"} />
 {/* Header Section */}
      <section className="py-16 bg-zinc-50">
        <div className="container">
          <motion.div   initial="hidden"  whileInView="visible"  viewport={{ once: true }}  variants={fadeInUp}  className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1 mb-4 border border-sky-400/30 bg-sky-400/10 text-sky-600 text-sm tracking-widest uppercase rounded-full"> Get In Touch </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-zinc-900 leading-tight">  Reach Out for Personalized Support </h2>
            <p className="text-lg text-zinc-600 font-light leading-relaxed"> Reach out to our team for personalized support with property investments,  legal queries, or financial services. We’re here to help you every step of the way. </p>
          </motion.div>
        </div>
      </section>
 {/* Contact Content Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12 items-start">
              {/* Contact Cards */}
            <motion.div  initial={{ opacity: 0, x: -30 }}  whileInView={{ opacity: 1, x: 0 }}  transition={{ duration: 0.8 }}  viewport={{ once: true }}  className="col-span-1 lg:col-span-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Visit Our Office */}
                <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-zinc-100 group transition-all duration-500 hover:-translate-y-2">
                  <div className="px-8 py-6 bg-zinc-900 text-white">
                    <h3 className="text-xl font-serif font-bold">Visit Our Office</h3>
                  </div>
                  <address className="flex flex-col gap-3 p-8 not-italic">
                    <h3 className="text-lg text-sky-600 font-bold">Pinnacle Finance & Real Estate</h3>
                    <p className="text-zinc-600 font-light">No. 3/360, Kagithapuram, 4th Street, Kovilambakkam, Chennai - 600117</p>
                    <p className="text-zinc-600 font-light">Tamil Nadu, India</p>
                  </address>
                </div>
         {/* 24/7 Quick Contact */}
                <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-zinc-100 group transition-all duration-500 hover:-translate-y-2">
                  <div className="px-8 py-6 bg-sky-600 text-white">
                    <h3 className="text-xl font-serif font-bold">24/7 Quick Contact</h3>
                  </div>
                  <div className="p-8 space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-widest text-sky-600 font-bold">Email</p>
                      <a href="mailto:pinnaclefinance2024@gmail.com" className="text-zinc-900 font-medium hover:text-sky-600 transition-colors">pinnaclefinance2024@gmail.com</a>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-widest text-sky-600 font-bold">Mobile / Landline</p>
                      <a href="tel:+919042557589" className="block text-zinc-900 font-medium">+91 9042557589</a>
                      <a href="tel:04431528443" className="block text-zinc-900 font-medium">044-31528443</a>
                    </div>
                    <div className="pt-4 border-t border-zinc-100">
                      <p className="text-xs uppercase tracking-widest text-zinc-400 mb-2">Office Hours</p>
                      <p className="text-sm text-zinc-600">Mon - Sat: 10AM-1PM & 5PM-8PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
 {/* Form Section */}
            <motion.div  initial={{ opacity: 0, x: 30 }}  whileInView={{ opacity: 1, x: 0 }}  transition={{ duration: 0.8 }}  viewport={{ once: true }}  className="col-span-1 lg:col-span-5">
              <form className="flex flex-col gap-6 bg-zinc-50 p-8 rounded-[2.5rem] border border-zinc-200 shadow-inner" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-zinc-700">First Name</label>
                    <input {...register("fname")} placeholder="First Name" className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2"> <label className="text-sm font-bold uppercase tracking-wider text-zinc-700">Last Name</label> <input {...register("lname")} placeholder="Last Name" className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2"><label className="text-sm font-bold uppercase tracking-wider text-zinc-700">Email Address</label> <input {...register("email")} placeholder="name@email.com" className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all" />
                </div>
                <div className="space-y-2"> <label className="text-sm font-bold uppercase tracking-wider text-zinc-700">Your Message</label> <textarea {...register("message")} className="w-full h-32 px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all resize-none" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="w-full py-5 bg-zinc-900 text-white font-bold uppercase tracking-[0.2em] text-sm rounded-2xl hover:bg-sky-600 transition-all duration-500 shadow-lg shadow-zinc-200">  Send Message </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;