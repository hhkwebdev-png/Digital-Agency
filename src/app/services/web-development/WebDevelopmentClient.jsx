'use client';

import React, { useState } from 'react';
import Popup from "@/components/Popup";
import Link from 'next/link';
import Image from "next/image";
import { motion } from 'framer-motion';
import {
  ArrowRight, Zap, Smartphone, ShieldCheck, TrendingUp,
  Search, Layers, Server, Database
} from "lucide-react";

export default function WebDevelopmentServicePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-white font-sans antialiased overflow-x-hidden min-h-screen text-[#1C3636] selection:bg-[#1C3636] selection:text-emerald-300">

      {/* 1. HERO SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-6 pb-6 px-6 sm:px-6 lg:px-8 max-w-[1280px] mx-auto relative overflow-hidden bg-white"
      >
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#1C3636]/[0.03] rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-xl bg-slate-100 text-[#1C3636] font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
              Web Development Services
            </span>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.05]">
              <span className="text-[#1C3636]">Custom Websites</span>{" "}
              <span className="text-[#1CA186]">Built</span>{" "}
              <span className="text-[#0F766E]">for</span>{" "}
              <span className="text-[#1C3636]">Business Growth</span>
            </h1>

            <p className="text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
              Looking for professional web development services? We build fast, responsive, and SEO-friendly websites that help businesses strengthen their online presence, connect with customers, and generate more opportunities. From business websites and landing pages to custom web applications, every solution is developed around your goals.
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 max-w-xl shadow-sm">
              <p className="text-sm font-medium text-slate-700 leading-relaxed">
                Complete website development solutions — from planning and design to development, launch, and ongoing website support.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => setIsPopupOpen(true)}
                className="bg-[#1C3636] text-white px-5 py-3 rounded-xl font-bold shadow-xl shadow-[#1C3636]/15 hover:bg-[#142929] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 group cursor-pointer"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => setIsPopupOpen(true)}
                className="bg-slate-50 border-2 border-slate-200 text-[#1C3636] px-5 py-3 rounded-xl font-bold hover:border-[#1C3636] hover:bg-white transition-all duration-300 cursor-pointer"
              >
                Get a Free Consultation
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/3] group">
              <Image
                src="/Website-Engineered.jpg"
                alt="Professional web development services and website performance dashboard"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C3636]/90 via-[#1C3636]/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <p className="text-xs font-mono tracking-widest text-emerald-300 uppercase font-bold">Performance Focused</p>
                <p className="text-lg font-bold">Websites Built for Results</p>
              </div>

              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-slate-200 px-3.5 py-2 rounded-2xl shadow-lg space-y-0.5">
                <div className="text-base font-black text-[#1C3636]">SEO</div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">Friendly Structure</div>
              </div>

              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-slate-200 px-3.5 py-2 rounded-2xl shadow-lg space-y-0.5 text-right">
                <div className="text-base font-black text-[#1C3636]">100%</div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">Responsive Design</div>
              </div>

              <div className="absolute bottom-20 right-4 bg-white/90 backdrop-blur-md border border-slate-200 px-3.5 py-2 rounded-2xl shadow-lg space-y-0.5 text-right">
                <div className="text-base font-black text-[#1C3636]">Fast</div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">Website Performance</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 2. PERFORMANCE HIGHLIGHTS */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="pt-6 pb-6 px-6 sm:px-6 lg:px-8 bg-[#1C3636] text-white relative"
      >
        <div className="max-w-[1280px] mx-auto space-y-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 pb-4">
            <span className="inline-block px-4 py-1.5 rounded-xl bg-white/10 text-emerald-300 font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
              Website Performance
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              <span className="text-[#F9FAFA]">Professional Development. </span>
              <span className="bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
                Better Online Results.
              </span>
            </h2>

            <p className="text-emerald-100/70 text-sm md:text-base font-normal leading-relaxed">
              A successful website needs more than an attractive design. Our web development approach focuses on loading speed, mobile usability, website security, search engine optimization, and user experience. These important elements help create a reliable website that supports your business and gives visitors a better experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Zap, title: "Fast Loading Speed", desc: "Optimized website performance for smoother browsing." },
              { icon: Smartphone, title: "Mobile Responsive", desc: "Websites that adapt to phones, tablets, and desktops." },
              { icon: ShieldCheck, title: "Website Security", desc: "Security-conscious development and reliable structure." },
              { icon: TrendingUp, title: "User-Friendly Design", desc: "Clear layouts that guide visitors toward useful actions." },
              { icon: Search, title: "SEO-Friendly Development", desc: "Search-friendly structure and technical foundations." },
              { icon: Layers, title: "Scalable Websites", desc: "Flexible solutions that can grow with your business." }
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div key={idx} className="relative pt-[2.5em] pb-[2em] group">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="relative bg-[#244343] p-5 pt-8 rounded-[15px] border border-emerald-950/40 shadow-xl overflow-hidden transition-all duration-400 ease-in-out h-[7.5em] hover:h-[12em] hover:p-5 hover:-translate-y-[1.25em] flex flex-col items-start z-10"
                  >
                    <div className="space-y-2 w-full transition-all duration-400 ease-in-out">
                      <h3 className="text-lg font-bold text-white tracking-tight transition-all duration-400 ease-in-out group-hover:translate-y-[2.2em] group-hover:translate-x-[2.3em]">{item.title}</h3>
                      <p className="text-xs text-emerald-100/80 leading-relaxed font-normal transition-all duration-400 ease-in-out group-hover:translate-y-[4.2em] group-hover:translate-x-[3.5em]">{item.desc}</p>
                    </div>
                  </motion.div>

                  <div className="absolute top-[0.5em] left-[1.5em] w-[50px] h-[50px] transition-all duration-400 ease-in-out z-20 pointer-events-none group-hover:rotate-[360deg] group-hover:h-[100px] group-hover:w-[100px] group-hover:left-[3em] group-hover:-top-[3.5em] flex items-center justify-center bg-[#1C3636] group-hover:bg-emerald-500 backdrop-blur-sm rounded-2xl border border-emerald-500/30 group-hover:border-emerald-400 shadow-lg">
                    <IconComponent className="w-6 h-6 group-hover:w-8 group-hover:h-8 text-emerald-300 group-hover:text-black transition-all duration-400" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 3. SERVICE OVERVIEW */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="pt-6 pb-6 px-6 sm:px-6 lg:px-8 bg-white text-[#1C3636]"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[16/10] group">
              <Image
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80"
                alt="Web developers planning and building a professional business website"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C3636]/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono tracking-widest text-emerald-300 uppercase font-bold">Our Development Approach</p>
                  <p className="text-base font-bold">Design Meets Functionality</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/25 backdrop-blur-md flex items-center justify-center relative">
                  <div className="relative w-5 h-5 inline-block">
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-xl bg-[#1C3636]/10 text-[#1C3636] font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
              Website Development Solutions
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.1]">
              <span className="text-[#1C3636]">More Than a Website —</span>{" "}
              <span className="text-[#1CA186]">A Digital Foundation</span>{" "}
              <span className="text-[#0F766E]">for Your</span>{" "}
              <span className="text-[#1C3636]">Business</span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed">
              Your website is an important part of how customers discover and evaluate your business. We provide custom website development services that combine professional design, reliable functionality, and easy navigation. Whether you need a new business website or want to improve an existing one, we create solutions that represent your brand and serve your customers.
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              Our website development process considers your business objectives, target audience, content, and future requirements. From responsive layouts and contact forms to database integration and custom features, we focus on building a website that is useful, accessible, and ready to support your online growth.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsPopupOpen(true)}
                className="inline-flex items-center gap-2 bg-[#1C3636] text-white px-5 py-3 rounded-xl font-bold text-sm shadow-md hover:bg-[#142929] transition-all cursor-pointer"
              >
                Discuss Your Website Requirements
                <div className="relative w-4 h-4 inline-block">
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 4. WHAT WE DELIVER */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="pt-6 pb-6 px-6 sm:px-6 lg:px-8 bg-[#1C3636] text-white relative overflow-hidden"
      >
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

        <div className="max-w-[1280px] mx-auto space-y-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-block px-4 py-1.5 rounded-xl bg-white/10 text-emerald-300 font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
                Our Web Development Services
              </span>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
                <span className="text-[#F9FAFA]">Complete </span>
                <span className="bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
                  Website Development Solutions
                </span>
              </h2>
            </div>

            <p className="text-emerald-100/70 text-sm font-mono max-w-sm">
              Practical website solutions for different business needs, built around usability, functionality, and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Business Website Development", desc: "Professional business websites that explain your services, build trust, and help customers contact you." },
              { title: "Corporate Website Development", desc: "Well-structured corporate websites for businesses that need a clear and professional online presence." },
              { title: "Landing Page Development", desc: "Focused landing pages that present your offer clearly and encourage visitors to take action." },
              { title: "Portfolio Website Development", desc: "Personal and professional portfolio websites to showcase your work, experience, and services." },
              { title: "E-Commerce Website Development", desc: "Online stores with product pages, shopping features, and convenient customer experiences." },
              { title: "Custom Web Application Development", desc: "Custom web applications with features and functionality designed around your business processes." },
              { title: "Website Redesign & Development", desc: "Modernize an existing website with improved layouts, usability, responsiveness, and performance." },
              { title: "CMS Website Development", desc: "Content management solutions that make it easier to update and manage your website." },
              { title: "API & Third-Party Integrations", desc: "Connect your website with APIs, business tools, databases, and supported third-party services." },
              { title: "Website Maintenance & Support", desc: "Ongoing website updates, troubleshooting, maintenance, and technical support." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 2) * 0.1 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-[#244343] p-5 rounded-xl border border-emerald-500/20 shadow-md hover:border-emerald-400 hover:bg-[#284a4a] transition-all duration-300 flex items-start gap-4 overflow-hidden"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center font-mono font-bold text-emerald-300 text-xs shrink-0 group-hover:bg-emerald-400 group-hover:text-[#1C3636] transition-colors">
                  0{idx + 1}
                </div>

                <div className="slide-content space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">{item.title}</h3>
                    <div className="relative w-5 h-5 flex items-center justify-center">
                      <Image
                        src="https://api.iconify.design/lucide:check-circle-2.svg?color=%2334D399"
                        alt="Included website development service"
                        width={20}
                        height={20}
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-emerald-100/75 leading-relaxed font-normal">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. WHY YOUR BUSINESS NEEDS A PROFESSIONAL WEBSITE */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="pt-6 pb-6 px-6 sm:px-6 lg:px-8 bg-white text-[#1C3636]"
      >
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-xl bg-slate-100 text-[#1C3636] font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
              Benefits of Professional Website Development
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              <span className="text-[#1C3636]">Why Your Business Needs</span>{" "}
              <span className="text-[#1CA186]">a Professional</span>{" "}
              <span className="text-[#0F766E]">Business</span>{" "}
              <span className="text-[#1C3636]">Website</span>
            </h2>

            <p className="text-slate-600 text-sm leading-relaxed">
              Customers often search online before choosing a product or service. A professional website gives them a place to learn about your business, explore your services, and contact you. A well-developed website also supports your digital marketing and provides a foundation for improving your online visibility over time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 group">
            {[
              { title: "Build Customer Trust", desc: "Present your business professionally and give visitors clear information." },
              { title: "Generate More Opportunities", desc: "Make it easier for potential customers to discover and contact you." },
              { title: "Strengthen Your Brand", desc: "Create a consistent online presence that reflects your business identity." },
              { title: "Improve User Experience", desc: "Help visitors find information through clear navigation and responsive layouts." },
              { title: "Support Search Visibility", desc: "Use an SEO-friendly website structure to support your search optimization efforts." },
              { title: "Prepare for Business Growth", desc: "Build a flexible website that can support new services and changing needs." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 space-y-3 duration-[400ms] transition-all hover:scale-[1.1] hover:!blur-none hover:z-20 group-hover:not-hover:blur-[10px] group-hover:not-hover:scale-[0.9]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1C3636] text-white flex items-center justify-center font-mono font-bold text-sm shadow-md group-hover:scale-110 transition-transform">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-[#1C3636] tracking-tight">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setIsPopupOpen(true)}
              className="bg-[#1C3636] text-white px-5 py-3 rounded-xl font-bold shadow-lg hover:bg-[#142929] transition-all cursor-pointer"
            >
              Get Your Free Website Assessment
            </button>
          </div>
        </div>
      </motion.section>

      {/* 6. OUR DEVELOPMENT PROCESS */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="pt-6 pb-6 px-6 sm:px-6 lg:px-8 bg-[#1C3636] text-white"
      >
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-4"
            >
              <span className="inline-block px-4 py-1.5 rounded-xl bg-white/10 text-emerald-300 font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
                Our Website Development Process
              </span>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
                <span className="text-[#F9FAFA]">From Planning </span>
                <span className="bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
                  to Website Launch
                </span>
              </h2>

              <p className="text-emerald-100/70 text-base font-mono">
                A clear process helps turn your website idea into a working solution.
              </p>

              <p className="text-sm text-emerald-100/80 leading-relaxed">
                Every website project follows a structured development process. We begin by understanding your requirements, plan the website structure, build the design and functionality, test the result, and prepare it for launch. This approach keeps the project organized and focused on your business needs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[16/9] border border-emerald-950/40 shadow-2xl">
                <Image
                  src="/Proven-Path.jpg"
                  alt="Website development planning, design, testing, and project collaboration"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { step: "01", title: "Discovery & Requirements", desc: "We learn about your business, target audience, website goals, and required features." },
              { step: "02", title: "Planning & Structure", desc: "We organize the pages, content, navigation, and technical requirements." },
              { step: "03", title: "Design & Development", desc: "We build your website with responsive layouts and the functionality your project needs." },
              { step: "04", title: "Testing & Optimization", desc: "We check website performance, responsiveness, usability, and key features." },
              { step: "05", title: "Launch & Support", desc: "We prepare your website for launch and can assist with ongoing improvements." }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-[#244343] p-4.5 rounded-[26px] backdrop-blur-[7px] border border-emerald-950/40 flex flex-col justify-between space-y-4 transition-all duration-300 cursor-pointer shadow-[35px_35px_68px_0px_rgba(0,0,0,0.3),inset_-8px_-8px_16px_0px_rgba(0,0,0,0.4),inset_0px_11px_28px_0px_rgba(255,255,255,0.05)] hover:shadow-[35px_35px_68px_0px_rgba(52,211,153,0.25)] active:scale-[0.95] active:border-emerald-400"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold tracking-widest text-emerald-300 bg-white/10 px-2.5 py-1 rounded-xl">
                    {item.step}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white tracking-tight">{item.title}</h3>
                  <p className="text-xs text-emerald-100/75 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-white">Have a website project in mind?</h3>
              <p className="text-sm text-emerald-100/80">Tell us what you need, and let's discuss a practical development plan for your business website.</p>
            </div>

            <button
              type="button"
              onClick={() => setIsPopupOpen(true)}
              className="bg-white text-[#1C3636] px-5 py-3 rounded-xl font-bold text-sm shadow-md hover:bg-slate-100 transition-all shrink-0 cursor-pointer"
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      </motion.section>

      {/* 7. TECHNOLOGIES WE USE */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="pt-10 pb-10 px-6 sm:px-6 lg:px-8 bg-slate-50 text-[#1C3636] border-y border-slate-200/60 overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-xl bg-white text-[#1C3636] font-mono text-xs font-bold tracking-wider uppercase shadow-sm border border-slate-200/80">
              Website Development Technologies
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              <span className="text-[#1C3636]">Modern Development.</span>{" "}
              <span className="text-[#1CA186]">Reliable</span>{" "}
              <span className="text-[#0F766E]">Technology.</span>
            </h2>

            <p className="text-slate-600 text-sm">
              We use modern web technologies to build responsive websites, connect backend services, and manage website data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                layer: "Layer 01",
                title: "Frontend",
                tech: "React · Next.js · HTML5 · CSS3 · JavaScript",
                features: ["Responsive Interfaces", "Server-Side Rendering", "Optimized Assets", "Interactive Experiences"]
              },
              {
                icon: Server,
                layer: "Layer 02",
                title: "Backend",
                tech: "Node.js · Express.js",
                features: ["RESTful APIs", "Backend Integration", "Server-Side Logic", "Application Functionality"]
              },
              {
                icon: Database,
                layer: "Layer 03",
                title: "Database",
                tech: "MongoDB",
                features: ["Data Management", "Flexible Schema", "Database Queries", "Structured Storage"]
              }
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/80 p-7 rounded-2xl shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-500 relative group cursor-pointer overflow-hidden flex flex-col justify-between min-h-[210px]"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none transition-transform duration-500 group-hover:scale-125" />

                  <div className="space-y-5 transition-transform duration-500 ease-out group-hover:-translate-x-[115%]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-emerald-50/80 border border-emerald-500/20 shadow-sm flex items-center justify-center text-emerald-700 transition-transform duration-500 group-hover:scale-110">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600">{item.layer}</span>
                          <h3 className="font-extrabold text-lg text-[#1C3636]">{item.title}</h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-mono font-bold text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 shadow-sm">
                      {item.tech}
                    </p>
                  </div>

                  <div className="absolute inset-0 p-7 bg-white/95 backdrop-blur-sm translate-x-[105%] group-hover:translate-x-0 transition-all duration-500 ease-out flex flex-col justify-center space-y-4">
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600">{item.layer} Capabilities</span>
                      <h4 className="font-extrabold text-base text-[#1C3636]">{item.title} Technologies</h4>
                    </div>

                    <ul className="flex flex-col gap-2.5">
                      {item.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="inline-flex gap-2.5 items-center text-xs font-semibold text-slate-700 opacity-0 group-hover:opacity-100 transition-all duration-300"
                          style={{ transitionDelay: `${(fIdx + 1) * 80}ms` }}
                        >
                          <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                            <svg strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" className="stroke-emerald-700" stroke="currentColor" fill="none" viewBox="0 0 24 24" height="12" width="12" xmlns="http://www.w3.org/2000/svg">
                              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                              <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 8. WHY CHOOSE OUR AGENCY */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="pt-6 pb-6 px-6 sm:px-6 lg:px-8 bg-[#1C3636] text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1280px] mx-auto space-y-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-xl bg-white/10 text-emerald-300 font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
                Why Choose Our Web Development Services
              </span>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                <span className="text-[#F9FAFA]">A Website Built Around </span>
                <span className="bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
                  Your Business Needs
                </span>
              </h2>

              <p className="text-emerald-100/80 text-base leading-relaxed">
                Choosing the right web development partner matters. Your website should reflect your business, work smoothly for your visitors, and support your goals. We focus on understanding your requirements before building a solution, using modern technologies and practical development methods to create a website that fits your needs.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/30 aspect-[16/10] group">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80"
                  alt="Professional website development team discussing a digital project"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1C3636]/80 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-mono tracking-widest text-emerald-300 uppercase font-bold">Your Project, Our Focus</p>
                  <p className="text-sm font-bold">Practical Digital Solutions</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Layers,
                title: "Custom Website Solutions",
                desc: "We consider your goals and requirements to build a website suited to your business."
              },
              {
                icon: Server,
                title: "Modern Technologies",
                desc: "We use modern development tools and frameworks for maintainable website solutions."
              },
              {
                icon: Zap,
                title: "Performance & Usability",
                desc: "We focus on responsive layouts, efficient loading, and straightforward navigation."
              },
              {
                icon: ShieldCheck,
                title: "Ongoing Website Support",
                desc: "We can help with maintenance, updates, troubleshooting, and future improvements."
              }
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-gradient-to-br from-[#244343] to-[#1a3333] p-5 rounded-xl border border-emerald-500/20 shadow-xl flex flex-col justify-center items-center text-center hover:border-emerald-400 transition-all relative group cursor-pointer overflow-hidden min-h-[220px]"
                >
                  <div className="flex flex-col items-center justify-center space-y-3 transition-transform duration-500 ease-out group-hover:-translate-y-16">
                    <div className="w-12 h-12 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full bg-[#142929]/95 backdrop-blur-md p-4 h-[2.8rem] group-hover:h-[8.5rem] transition-all duration-500 ease-in-out overflow-hidden flex flex-col items-center text-center border-t border-emerald-500/20">
                    <h4 className="font-bold text-teal-200 group-hover:text-white text-sm mb-1.5 shrink-0 transition-colors duration-300">
                      {item.title}
                    </h4>
                    <p className="text-xs text-emerald-100/75 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="pt-6 pb-6 px-6 sm:px-6 lg:px-8 bg-white text-[#1C3636]"
      >
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            <div className="lg:col-span-5 text-left space-y-6 lg:sticky lg:top-8">
              <span className="inline-block px-4 py-1.5 rounded-xl bg-slate-100 text-[#1C3636] font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
                Web Development FAQs
              </span>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
                <span className="text-[#1C3636]">Frequently Asked</span>{" "}
                <span className="text-[#1CA186]">Questions</span>
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Have questions about our website development services? Find answers about project timelines, responsive design, website redesign, SEO-friendly development, and ongoing support.
              </p>

              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200/80 space-y-4 shadow-sm hidden lg:block">
                <h3 className="font-bold text-base text-[#1C3636]">Planning a new website for your business?</h3>
                <p className="text-xs text-slate-600 leading-relaxed">Tell us about your requirements and explore a website solution that fits your goals.</p>

                <button
                  type="button"
                  onClick={() => setIsPopupOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#1C3636] text-white px-5 py-3 rounded-xl font-bold text-xs shadow-md hover:bg-[#142929] transition-all cursor-pointer"
                >
                  Let's Talk
                  <div className="relative w-3.5 h-3.5 inline-block">
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {[
                {
                  q: "How long does it take to develop a website?",
                  a: "The timeline depends on the size, features, and complexity of your project. A simple business website generally takes less time than a large e-commerce website or custom web application. We discuss your requirements and provide an estimated timeline before development begins."
                },
                {
                  q: "Will my website work on mobile phones and tablets?",
                  a: "Yes. We build responsive websites designed to adapt to different screen sizes, including desktops, laptops, tablets, and mobile phones. We also consider navigation, readability, and usability across devices."
                },
                {
                  q: "Can you redesign my existing business website?",
                  a: "Yes. We can help modernize an existing website by improving its layout, responsiveness, navigation, functionality, and overall user experience. We can also review its existing content and structure as part of the redesign process."
                },
                {
                  q: "Do you provide website maintenance and support?",
                  a: "Yes. Website maintenance can include content updates, technical troubleshooting, software updates, performance checks, and improvements. The support required depends on your website and project needs."
                },
                {
                  q: "Do you build SEO-friendly websites?",
                  a: "Yes. We consider important technical SEO foundations during development, including page structure, mobile responsiveness, metadata, heading organization, and performance. These practices help search engines understand your website, but they do not guarantee rankings or indexing."
                },
                {
                  q: "Can you build a custom web application?",
                  a: "Yes. We can develop custom web applications based on your requirements, including interactive features, database integration, API connections, and backend functionality."
                },
                {
                  q: "What technologies do you use for website development?",
                  a: "Our development stack includes technologies such as React, Next.js, JavaScript, HTML, CSS, Node.js, Express.js, and MongoDB. The technology choices depend on the needs and scope of your project."
                },
                {
                  q: "Why should I choose a custom website instead of a template?",
                  a: "A custom website gives you more flexibility over its layout, features, and functionality. It can be planned around your brand, business processes, and future requirements rather than relying on a generic design."
                }
              ].map((faq, idx) => (
                <div key={idx} className="border border-slate-200/80 bg-white rounded-xl overflow-hidden transition-all duration-300 hover:border-[#1C3636]">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left py-3.5 px-4 sm:px-5 flex justify-between items-center gap-4 focus:outline-none"
                  >
                    <span className="font-bold text-sm sm:text-base text-[#1C3636]">{faq.q}</span>

                    <div className={`w-6 h-6 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${openFaq === idx ? 'bg-[#1C3636] text-white rotate-180' : 'bg-slate-100 text-slate-700'}`}>
                      <div className={`relative w-3.5 h-3.5 inline-block transition-transform duration-300 ${openFaq === idx ? 'filter invert' : ''}`}>
                        <Image
                          src="https://api.iconify.design/lucide:chevron-down.svg"
                          alt="Expand answer"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </button>

                  {openFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-white"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 10. FINAL CALL TO ACTION */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full bg-[#1C3636] text-white pt-6 pb-6 px-6 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />

        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-6">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-xl bg-white/10 text-emerald-300 font-mono text-xs font-bold tracking-wider uppercase shadow-sm">
              Start Your Website Project
            </span>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.05]">
              <span className="text-[#F9FAFA]">Need a Professional Website? </span>
              <span className="bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
                Let's Build It Together
              </span>
            </h2>

            <p className="text-base md:text-lg text-emerald-100/80 leading-relaxed font-normal">
              Whether you need a new business website, a website redesign, an e-commerce store, or a custom web application, we're ready to discuss your project. Get a website built around your business requirements, with responsive design, useful functionality, and an SEO-friendly technical foundation.
            </p>

            <p className="text-xs text-emerald-100/70 font-mono">
              Share your idea, explain your requirements, and take the first step toward your new website.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsPopupOpen(true)}
                className="bg-white text-[#1C3636] px-5 py-3 rounded-xl font-bold text-sm shadow-md hover:bg-slate-100 transition-all flex items-center gap-2 cursor-pointer"
              >
                Schedule a Free Consultation
                <div className="relative w-4 h-4 inline-block">
                  <ArrowRight className="w-4 h-4 text-[#1C3636] group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsPopupOpen(true)}
                className="bg-transparent border-2 border-white/20 text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-white/5 hover:border-white transition-all cursor-pointer"
              >
                Discuss Your Project
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#244343] p-6 sm:p-8 rounded-xl border border-emerald-950/60 space-y-5 shadow-2xl">
            <h3 className="text-lg font-bold text-white border-b border-white/10 pb-3">Website Development Features</h3>

            <div className="space-y-3">
              {[
                "Custom Website Development",
                "Responsive Website Design",
                "SEO-Friendly Structure",
                "Modern Web Technologies",
                "Website Maintenance & Support",
                "Performance-Focused Development"
              ].map((bullet, index) => (
                <div key={index} className="flex items-center gap-3 text-xs sm:text-sm font-medium text-emerald-100/90">
                  <div className="w-4 h-4 rounded-xl bg-emerald-400/20 flex items-center justify-center shrink-0">
                    <div className="relative w-3 h-3 inline-block">
                      <Image
                        src="https://api.iconify.design/lucide:check.svg?color=%236EE7B7"
                        alt="Included feature"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-emerald-100/60 italic pt-2 border-t border-white/10">
              Every project begins with understanding your requirements and discussing the right development approach.
            </p>
          </div>
        </div>
      </motion.section>

      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />

    </div>
  );
}