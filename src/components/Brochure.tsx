import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Cctv, 
  Network, 
  Cpu, 
  Lock, 
  Server, 
  Activity, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Globe, 
  MapPin,
  ChevronRight,
  Zap,
  Eye,
  Settings,
  Download
} from 'lucide-react';
import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';

const LOGO_URL = "https://storage.googleapis.com/static.aistudio.google.com/docs/fastep_logo.png"; // Placeholder for the provided logo

const PageWrapper = ({ children, className = "", id }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section 
    id={id}
    className={`min-h-screen md:min-h-[1123px] w-full max-w-[794px] mx-auto relative overflow-hidden shadow-2xl my-4 md:my-8 first:mt-0 last:mb-0 brochure-page ${className}`}
  >
    {children}
  </section>
);

const SectionHeader = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="mb-8 md:mb-12 border-l-4 border-amber-500 pl-4 md:pl-6">
    <h2 className={`text-2xl md:text-4xl font-black uppercase tracking-tighter ${light ? 'text-white' : 'text-brand-navy'}`}>{title}</h2>
    {subtitle && <p className={`font-bold mt-1 md:mt-2 uppercase tracking-widest text-xs md:text-sm ${light ? 'text-white' : 'text-brand-navy'}`}>{subtitle}</p>}
  </div>
);

export default function Brochure() {
  const [isDownloading, setIsDownloading] = React.useState(false);

  const downloadPDF = async () => {
    try {
      setIsDownloading(true);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pages = document.querySelectorAll('.brochure-page');
      
      if (pages.length === 0) {
        throw new Error('No pages found to download');
      }

      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        
        // Small delay to ensure images are decoded and layout is stable
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Use html-to-image instead of html2canvas
        const imgData = await toJpeg(page, {
          quality: 0.95,
          pixelRatio: 2,
          backgroundColor: '#ffffff',
          cacheBust: true,
          skipFonts: true,
          imagePlaceholder: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==', // Tiny transparent pixel
          style: {
            transform: 'none',
            transition: 'none',
            animation: 'none'
          },
          filter: (node) => {
            // Exclude the download button itself from the PDF
            if ((node as HTMLElement).id === 'download-btn') return false;
            return true;
          }
        });
        
        if (i > 0) pdf.addPage();
        
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }
      
      pdf.save('Fastep_Arabia_Profile_2026.pdf');
    } catch (error: any) {
      console.error('PDF Generation Error:', error);
      const errorMessage = error?.message || 'Unknown error';
      alert(`Failed to generate PDF: ${errorMessage}. Please check your internet connection and try again.`);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="bg-[#18181b] py-12 px-4 flex flex-col items-center overflow-x-hidden">
      {/* PAGE 1: HERO COVER */}
      <PageWrapper id="page-1" className="brochure-page bg-[#020617] flex flex-col">
        {/* Background Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#020617]"></div>
        
        <div className="absolute inset-0 opacity-60">
          <img 
            src="https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&q=80&w=1600" 
            alt="CCTV, Network Towers & Industrial Facilities" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
          />
          <div className="absolute inset-0 bg-[#020617]/70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-[#020617]/50"></div>
        </div>

        {/* Gold Accent Lines - Engineering Style */}
        <div className="absolute top-12 right-12 w-32 h-32 border-t-2 border-r-2 border-amber-500/60"></div>
        <div className="absolute bottom-12 left-12 w-32 h-32 border-b-2 border-l-2 border-amber-500/60"></div>

        <div className="relative z-10 p-8 md:p-20 flex flex-col h-full justify-between">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-start gap-6"
          >
            <div className="p-5 border-l-4 border-amber-500">
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tighter uppercase">
                FASTEP <span className="text-amber-500">ARABIA</span>
              </h1>
            </div>
            <div className="text-left md:text-right">
              <p className="text-[10px] md:text-[12px] tracking-[0.5em] uppercase text-amber-500 font-black mb-1">Kingdom of Saudi Arabia</p>
              <div className="h-[2px] w-full bg-amber-500/50 mb-2"></div>
              <p className="text-[10px] md:text-[12px] tracking-[0.2em] uppercase text-white font-bold">Industrial Security Systems • 2026</p>
            </div>
          </motion.div>

          <div className="mt-auto mb-12 md:mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <div className="h-[3px] w-12 md:w-20 bg-amber-500"></div>
                <p className="text-amber-500 font-black tracking-[0.3em] md:tracking-[0.5em] uppercase text-xs md:text-sm">
                  Advanced Engineering Solutions
                </p>
              </div>

              <h1 className="text-5xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase mb-4">
                FASTEP <br />
                <span className="text-amber-500 drop-shadow-[0_0_30px_rgba(245,158,11,0.6)]">ARABIA</span>
              </h1>
              
              <div className="max-w-2xl mt-8 md:mt-12">
                <p className="text-xl md:text-3xl text-white font-black tracking-tight uppercase border-l-4 md:border-l-8 border-amber-500 pl-6 md:pl-10 leading-tight">
                  Integrated CCTV, Security & <br />
                  Network Infrastructure Solutions
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24 max-w-4xl">
                <div className="space-y-4">
                  <p className="text-white text-[12px] tracking-[0.4em] uppercase font-black">Core Mission</p>
                  <h2 className="text-3xl font-bold text-white leading-snug">
                    Protecting Critical Industrial & Commercial Assets
                  </h2>
                </div>
                <div className="flex flex-col justify-end border-l-0 md:border-l-2 border-white/20 pl-0 md:pl-10">
                  <p className="text-white text-[12px] tracking-[0.4em] uppercase font-black mb-4">
                    Technical Scope
                  </p>
                  <p className="text-white text-[13px] tracking-widest uppercase leading-relaxed font-black">
                    Design • Supply • Installation<br />
                    Commissioning • Maintenance
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col md:flex-row items-center justify-between border-t-2 border-white/20 pt-8 md:pt-12 gap-6"
          >
            <div className="flex items-center gap-4 md:gap-6 text-white text-[10px] md:text-[12px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-center md:text-left">
              <Shield className="w-6 h-6 md:w-8 md:h-8 text-amber-500 shrink-0" />
              Serving Industrial & Commercial Clients Across Saudi Arabia
            </div>
            <div className="text-white font-mono text-[10px] font-bold">
              REF: FA-CP-2026-V2
            </div>
          </motion.div>
        </div>
      </PageWrapper>

      {/* PAGE 2: ABOUT US */}
      <PageWrapper id="page-2" className="brochure-page p-8 md:p-20 flex flex-col bg-white text-[#0B1F3A]">
        <div className="flex-1">
          <SectionHeader title="About Us" subtitle="Corporate Identity" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="col-span-1 lg:col-span-7 space-y-8 text-lg text-[#0B1F3A] leading-relaxed">
              <p className="font-black text-[#0B1F3A] text-2xl md:text-3xl leading-tight tracking-tight">
                FASTEP ARABIA is a specialized system integrator delivering high-end security and low-current solutions for Saudi Arabia's industrial backbone.
              </p>
              <div className="h-1 w-20 bg-amber-500"></div>
              <p className="font-bold">
                We provide comprehensive engineering services for CCTV surveillance, structured cabling, and integrated security platforms. Our solutions are engineered to withstand the harsh industrial environments of the Kingdom while meeting stringent HCIS and international standards.
              </p>
              <p className="text-[#0B1F3A] text-base font-medium">
                From Aramco-certified installations to large-scale construction megaprojects, we bring technical precision and operational excellence to every project. Our end-to-end approach ensures that design, procurement, and execution are seamlessly aligned with client objectives.
              </p>
            </div>
            <div className="col-span-1 lg:col-span-5 relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 border-t-4 border-l-4 border-amber-500/20"></div>
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" 
                alt="Security Control Room" 
                className="rounded-sm shadow-2xl transition-all duration-700 object-cover h-[300px] md:h-[500px] w-full"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
              <div className="absolute bottom-6 right-6 bg-[#0B1F3A] text-white p-4 md:p-6 shadow-xl">
                <p className="text-amber-500 font-black text-3xl md:text-4xl">10+</p>
                <p className="text-[10px] uppercase tracking-widest font-bold text-white">Years of Technical Expertise</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { label: "Our Vision", text: "To be the premier technical partner for security and network infrastructure in the Saudi industrial sector." },
            { label: "Our Mission", text: "Delivering uncompromised safety and connectivity through innovative engineering and reliable technology." },
            { label: "Our Values", text: "Technical Excellence, Operational Integrity, and Unwavering Commitment to Quality." }
          ].map((item, i) => (
            <div key={i} className="bg-[#f8fafc] p-10 border-t-4 border-[#e2e8f0] hover:border-amber-500 transition-all duration-300">
              <h3 className="text-[#0B1F3A] font-black uppercase text-xs tracking-[0.2em] mb-5">{item.label}</h3>
              <p className="text-[#0B1F3A] font-bold leading-snug">{item.text}</p>
            </div>
          ))}
        </div>
      </PageWrapper>

      {/* PAGE 3: CORE SERVICES */}
      <PageWrapper id="page-3" className="brochure-page p-8 md:p-20 bg-[#f8fafc] text-[#0B1F3A]">
        <SectionHeader title="Core Services" subtitle="Engineering Portfolio" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: <Cctv />, title: "CCTV System Engineering", desc: "End-to-end design of high-definition surveillance networks for industrial complexes." },
            { icon: <Eye />, title: "Thermal & AI Surveillance", desc: "Advanced thermal imaging and AI-driven analytics for automated threat detection." },
            { icon: <Cpu />, title: "Integrated Security Systems", desc: "Unified platforms combining CCTV, access control, and intrusion detection." },
            { icon: <Network />, title: "Structured Cabling Solutions", desc: "Enterprise-grade data infrastructure including copper and fiber optic networks." },
            { icon: <Zap />, title: "Fiber Optic Infrastructure", desc: "High-capacity backbones with professional splicing, testing, and certification." },
            { icon: <Server />, title: "Data Center & Rack Setup", desc: "Precision installation of server cabinets, UPS systems, and cooling infrastructure." },
            { icon: <Lock />, title: "Access Control & Biometrics", desc: "Multi-factor authentication systems for secure facility management." },
            { icon: <Activity />, title: "Command & Control Centers", desc: "Turnkey design of monitoring stations with large-scale video wall integration." },
            { icon: <Settings />, title: "AMC & Technical Support", desc: "Dedicated maintenance contracts ensuring 99.9% system availability." },
            { icon: <Shield />, title: "Critical Infrastructure Protection", desc: "Specialized security solutions for refineries, plants, and remote sites." }
          ].map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
              className="bg-white p-8 flex gap-8 items-start shadow-sm border border-[#e2e8f0] group"
            >
              <div className="bg-[#0B1F3A] p-4 text-amber-500 rounded-sm group-hover:bg-amber-500 group-hover:text-[#0B1F3A] transition-colors">
                {React.cloneElement(service.icon as React.ReactElement, { size: 28 })}
              </div>
              <div>
                <h4 className="font-black text-[#0B1F3A] mb-2 uppercase text-sm tracking-tight">{service.title}</h4>
                <p className="text-sm text-[#0B1F3A] leading-relaxed font-bold">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4">
          <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600" alt="Server Rack" className="w-full h-40 object-cover rounded-sm" referrerPolicy="no-referrer" crossOrigin="anonymous" />
          <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600" alt="Networking" className="w-full h-40 object-cover rounded-sm" referrerPolicy="no-referrer" crossOrigin="anonymous" />
          <img src="https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&q=80&w=600" alt="Fiber Optic" className="w-full h-40 object-cover rounded-sm" referrerPolicy="no-referrer" crossOrigin="anonymous" />
        </div>
      </PageWrapper>

      {/* PAGE 4: TECHNICAL CAPABILITIES */}
      <PageWrapper id="page-4" className="brochure-page bg-[#020617] text-white p-8 md:p-20">
        <SectionHeader title="Technical Capabilities" subtitle="Uncompromising Engineering Standards" light={true} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="col-span-1 lg:col-span-6 space-y-10">
            {[
              { title: "4K & Thermal Imaging", desc: "Ultra-high definition and heat-signature detection for all-weather surveillance." },
              { title: "AI Intrusion Detection", desc: "Neural network-based analytics for perimeter protection and behavior analysis." },
              { title: "License Plate Recognition", desc: "Automated vehicle tracking and access management for industrial gates." },
              { title: "Cyber-Secure Architecture", desc: "Hardened network designs to protect security data from external threats." },
              { title: "Centralized Management", desc: "Unified control of multiple remote sites from a single command center." }
            ].map((cap, i) => (
              <div key={i} className="flex items-start gap-6 group">
                <div className="w-12 h-12 shrink-0 rounded-full border border-amber-500/30 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-brand-navy transition-all">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">{cap.title}</h4>
                  <p className="text-white text-sm leading-relaxed font-bold">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="col-span-1 lg:col-span-6 grid grid-cols-1 gap-6">
            <div className="relative group overflow-hidden rounded-sm border border-white/10">
              <img src="https://images.unsplash.com/photo-1521791136064-7986c2923216?auto=format&fit=crop&q=80&w=800" alt="CCTV Surveillance" className="w-full h-72 object-cover transition-all duration-700" referrerPolicy="no-referrer" crossOrigin="anonymous" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <p className="absolute bottom-6 left-6 text-white font-black uppercase text-[10px] tracking-widest">Advanced Surveillance Deployment</p>
            </div>
            <div className="relative group overflow-hidden rounded-sm border border-white/10">
              <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800" alt="Network Infrastructure" className="w-full h-72 object-cover transition-all duration-700" referrerPolicy="no-referrer" crossOrigin="anonymous" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <p className="absolute bottom-6 left-6 text-white font-black uppercase text-[10px] tracking-widest">Enterprise Network Backbone</p>
            </div>
          </div>
        </div>

        <div className="mt-24 p-12 border border-white/10 bg-white/5 backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
          <p className="text-white text-xl font-light italic leading-relaxed text-center max-w-3xl mx-auto">
            "We don't just install equipment; we engineer comprehensive security ecosystems that provide actionable intelligence and total peace of mind."
          </p>
        </div>
      </PageWrapper>

      {/* PAGE 5: INDUSTRIES WE SERVE */}
      <PageWrapper id="page-5" className="brochure-page p-8 md:p-20 bg-white text-[#0B1F3A]">
        <SectionHeader title="Industries We Serve" subtitle="Market Specialization" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {[
            { title: "Oil & Gas & Petrochemical", desc: "Specialized systems for refineries, rigs, and hazardous environments.", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800" },
            { title: "Construction & Infrastructure", desc: "Security for megaprojects, construction sites, and urban development.", img: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800" },
            { title: "Logistics & Warehousing", desc: "Inventory protection and operational monitoring for large-scale hubs.", img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800" },
            { title: "Government & Public Sector", desc: "High-security solutions for sensitive facilities and public infrastructure.", img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800" }
          ].map((sector, i) => (
            <div key={i} className="group relative overflow-hidden h-64 md:h-80 rounded-sm shadow-xl">
              <img 
                src={sector.img} 
                alt={sector.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/40 to-transparent p-6 md:p-10 flex flex-col justify-end">
                <h4 className="text-amber-500 font-black uppercase text-lg md:text-xl tracking-tight mb-1 md:mb-2">{sector.title}</h4>
                <p className="text-white text-xs md:text-sm font-bold leading-snug">{sector.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-20 flex flex-col md:flex-row justify-between items-center bg-[#0B1F3A] p-8 md:p-12 text-white rounded-sm gap-8 text-center md:text-left">
          <div className="max-w-md">
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-2 md:mb-4 text-white">Ready for Deployment</h3>
            <p className="text-white font-bold text-xs md:text-sm">Our teams are mobilized across the Kingdom, ready to support your next project with technical excellence.</p>
          </div>
          <div className="bg-amber-500 text-[#0B1F3A] px-6 md:px-8 py-3 md:py-4 font-black uppercase text-xs md:text-sm tracking-widest shadow-[0_0_20px_rgba(245,158,11,0.4)] whitespace-nowrap">
            Request Assessment
          </div>
        </div>
      </PageWrapper>

      {/* PAGE 6: WHY CHOOSE US */}
      <PageWrapper id="page-6" className="brochure-page p-8 md:p-20 flex flex-col justify-center bg-[#f8fafc] text-[#0B1F3A]">
        <div className="max-w-3xl mx-auto w-full">
          <SectionHeader title="Why Choose Fastep Arabia" subtitle="The Engineering Advantage" />
          
          <div className="grid grid-cols-1 gap-8">
            {[
              { title: "Certified Engineering Team", desc: "Our engineers hold certifications from global leaders like Cisco, Milestone, and major camera manufacturers." },
              { title: "Industrial Project Heritage", desc: "Extensive experience working within the strict safety and technical frameworks of Aramco and SABIC contractors." },
              { title: "Cutting-Edge Technology Stack", desc: "We deploy the latest in AI, 4K, and thermal technology to ensure future-proof security investments." },
              { title: "24/7 Mission-Critical Support", desc: "Dedicated support teams available around the clock for emergency repairs and system optimization." },
              { title: "Scalable Infrastructure Design", desc: "Our systems are designed with modularity in mind, allowing for seamless expansion as your facility grows." },
              { title: "Total Regulatory Compliance", desc: "Full compliance with Saudi HCIS, MOI, and international security standards for critical sites." }
            ].map((reason, i) => (
              <div key={i} className="flex gap-10 p-8 bg-white shadow-md border-r-4 border-amber-500 group hover:bg-[#0B1F3A] transition-all duration-300">
                <div className="bg-[#f1f5f9] p-4 rounded-full group-hover:bg-amber-500 transition-colors shrink-0">
                  <CheckCircle2 className="w-8 h-8 text-[#0B1F3A] group-hover:text-[#0B1F3A]" />
                </div>
                <div>
                  <h4 className="font-black text-[#0B1F3A] text-xl mb-2 group-hover:text-white transition-colors">{reason.title}</h4>
                  <p className="text-[#0B1F3A] group-hover:text-white transition-colors leading-relaxed font-bold">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageWrapper>

      {/* PAGE 7: CONTACT */}
      <PageWrapper id="page-7" className="brochure-page bg-[#020617] text-white flex flex-col">
        <div className="flex-1 p-8 md:p-20 flex flex-col justify-center items-center text-center">
          <div className="mb-12 md:mb-16 border-b-4 border-amber-500 pb-4 md:pb-6">
            <h2 className="text-3xl md:text-7xl font-black uppercase tracking-tighter text-white">FASTEP <span className="text-amber-500">ARABIA</span></h2>
          </div>
          
          <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-4 md:mb-6">Partner With Us</h2>
          <p className="text-amber-500 tracking-[0.2em] md:tracking-[0.4em] uppercase text-xs md:text-sm font-black mb-12 md:mb-20">Secure Your Assets With Technical Excellence</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 w-full max-w-3xl">
            <div className="space-y-12 text-left">
              <div className="flex items-center gap-6 group">
                <div className="bg-amber-500 p-4 text-[#0B1F3A] rounded-full group-hover:scale-110 transition-transform"><Phone className="w-6 h-6" /></div>
                <div>
                  <p className="text-[11px] uppercase text-white font-black tracking-widest mb-1">Direct Line</p>
                  <p className="text-xl font-bold text-white">0504426715 / 0538881426</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="bg-amber-500 p-4 text-[#0B1F3A] rounded-full group-hover:scale-110 transition-transform"><Mail className="w-6 h-6" /></div>
                <div>
                  <p className="text-[11px] uppercase text-white font-black tracking-widest mb-1">Email Inquiry</p>
                  <p className="text-xl font-bold text-white">marketing@fasteparabia.com</p>
                </div>
              </div>
            </div>
            <div className="space-y-12 text-left">
              <div className="flex items-center gap-6 group">
                <div className="bg-amber-500 p-4 text-[#0B1F3A] rounded-full group-hover:scale-110 transition-transform"><Globe className="w-6 h-6" /></div>
                <div>
                  <p className="text-[11px] uppercase text-white font-black tracking-widest mb-1">Corporate Web</p>
                  <p className="text-xl font-bold text-white">fasteparabia.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="bg-amber-500 p-4 text-[#0B1F3A] rounded-full group-hover:scale-110 transition-transform"><MapPin className="w-6 h-6" /></div>
                <div>
                  <p className="text-[11px] uppercase text-white font-black tracking-widest mb-1">Regional Office</p>
                  <p className="text-xl font-bold text-white">Jubail Industrial Area, KSA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 md:mt-24 flex flex-col md:flex-row gap-8 md:gap-12 items-center bg-white/5 p-6 md:p-10 rounded-sm border border-white/20">
            <div className="w-24 h-24 md:w-28 md:h-28 bg-white p-3 shadow-xl shrink-0">
              <div className="w-full h-full border-2 border-[#0B1F3A] flex items-center justify-center text-[#0B1F3A] text-[8px] md:text-[10px] font-black leading-none text-center">SCAN FOR<br/>PROFILE</div>
            </div>
            <div className="text-center md:text-left">
              <p className="text-[10px] md:text-[11px] uppercase text-white font-black tracking-widest mb-4">Connect With Our Team</p>
              <div className="flex gap-4 md:gap-6 justify-center md:justify-start">
                {['LinkedIn', 'Twitter', 'Instagram'].map(sm => (
                  <span key={sm} className="text-[10px] md:text-xs font-bold text-white hover:text-amber-500 cursor-pointer transition-colors uppercase tracking-widest">{sm}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-10 border-t-2 border-white/10 bg-black/60 flex flex-col md:flex-row justify-between items-center text-[9px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-white font-bold gap-4 text-center">
          <p>© 2026 FASTEP ARABIA. All Rights Reserved.</p>
          <p className="text-amber-500">Security • Connectivity • Reliability • Engineering</p>
        </div>
      </PageWrapper>

      {/* Download Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={downloadPDF}
          disabled={isDownloading}
          className={`flex items-center gap-3 px-6 py-3 rounded-full font-black uppercase text-sm tracking-widest shadow-2xl transition-all transform hover:scale-105 active:scale-95 ${
            isDownloading 
              ? 'bg-zinc-700 text-zinc-400 cursor-not-allowed' 
              : 'bg-amber-500 text-[#0B1F3A] hover:bg-amber-400'
          }`}
        >
          {isDownloading ? (
            <>
              <div className="w-4 h-4 border-2 border-[#0B1F3A] border-t-transparent rounded-full animate-spin"></div>
              Generating PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Download Profile PDF
            </>
          )}
        </button>
      </div>
    </div>
  );
}
