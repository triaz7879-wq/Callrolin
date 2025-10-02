// src/pages/HomePage.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const videoRef = useRef(null);

  // Slow down video
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 0.5;
  }, []);

  const features = [
    {
      title: "Build Agents",
      icon: "fas fa-robot",
      desc: "Create custom voice agents with our intuitive builder and pre-built templates.",
    },
    {
      title: "Test in Playground",
      icon: "fas fa-flask",
      desc: "Simulate conversations and refine your agents before deployment.",
    },
    {
      title: "Deploy Everywhere",
      icon: "fas fa-rocket",
      desc: "Integrate with phone systems, websites, WhatsApp, and more.",
    },
    {
      title: "Monitor Performance",
      icon: "fas fa-chart-line",
      desc: "Track conversations, analyze metrics, and optimize continuously.",
    },
  ];

  const useCases = [
    {
      title: "Customer Support",
      img: "https://plus.unsplash.com/premium_photo-1661764559869-f6052a14b4c9?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc:
        "Provide 24/7 support with AI agents that understand context, resolve issues, and escalate when needed.",
    },
    {
      title: "Sales",
      img: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=806&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc:
        "Engage prospects, qualify leads, and schedule demos with AI voice agents that grow your pipeline.",
    },
    {
      title: "Bookings & Appointments",
      img: "https://images.unsplash.com/photo-1522241112606-b5d35a468795?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc:
        "Automate scheduling with intelligent calendar integrations, reminders and rescheduling.",
    },
  ];

  const testimonials = [
    {
      name: "John Doe",
      role: "CEO",
      company: "Devrolin",
      feedback:
        "Callrolin has transformed our customer support operations. We've reduced response times by 80% and improved customer satisfaction significantly.",
    },
    {
      name: "Sarah Miller",
      role: "Sales Director",
      company: "Devrolin",
      feedback:
        "The AI voice agents from Callrolin have helped us qualify leads 3x faster. Our sales team focuses on closing — not outreach.",
    },
    {
      name: "Robert Johnson",
      role: "Operations Manager",
      company: "Devrolin",
      feedback:
        "We've automated appointment scheduling with Callrolin. No more double bookings or missed appointments!",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative w-full h-screen flex flex-col justify-between text-center text-white overflow-hidden font-['Poppins']">
        {/* video background */}
        {/* video background (fixed across page) */}
<video
  ref={videoRef}
  className="fixed inset-0 w-full h-full object-cover -z-10"
  src="/videos/hero-background.mp4"
  autoPlay
  loop
  muted
  playsInline
/>
<div className="fixed inset-0 bg-black/55 -z-10"></div>


        {/* NAV */}
        <nav className="absolute top-0 left-0 w-full z-30 bg-transparent backdrop-blur-md">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="h-9 w-9 rounded-full bg-gradient-to-r from-blue-900 to-sky-500 flex items-center justify-center">
                  <i className="fas fa-phone text-white"></i>
                </div>
                <span className="font-bold text-lg text-white">Callrolin</span>
              </div>

              {/* centered menu */}
              <div className="hidden md:flex md:space-x-8 items-center justify-center flex-1">
                <Link to="/" className="text-white hover:text-sky-200 py-2 px-1 text-sm font-medium">
                  Home
                </Link>
                <Link to="/features" className="text-white hover:text-sky-200 py-2 px-1 text-sm font-medium">
                  Features
                </Link>
                <Link to="/pricing" className="text-white hover:text-sky-200 py-2 px-1 text-sm font-medium">
                  Pricing
                </Link>
                <Link to="/contact" className="text-white hover:text-sky-200 py-2 px-1 text-sm font-medium">
                  Contact
                </Link>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  to="/dashboard"
                  className="hidden md:inline-block px-4 py-2 rounded-md text-sm text-white bg-gradient-to-r from-blue-900 to-sky-500 hover:from-sky-600 hover:to-blue-900 shadow-lg transform hover:-translate-y-1 transition"
                >
                  Dashboard
                </Link>

                <button
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((s) => !s)}
                  className="md:hidden p-2 rounded-md text-white hover:bg-white/10"
                >
                  <i className="fas fa-bars"></i>
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden mt-2 px-3 pb-4 bg-black/60 backdrop-blur-md rounded-b-lg border border-white/10">
                <Link to="/" className="block px-3 py-2 rounded-md text-base text-white hover:bg-white/5">
                  Home
                </Link>
                <Link to="/features" className="block px-3 py-2 rounded-md text-base text-white hover:bg-white/5">
                  Features
                </Link>
                <Link to="/pricing" className="block px-3 py-2 rounded-md text-base text-white hover:bg-white/5">
                  Pricing
                </Link>
                <Link to="/contact" className="block px-3 py-2 rounded-md text-base text-white hover:bg-white/5">
                  Contact
                </Link>
                <Link to="/dashboard" className="block mt-2 px-3 py-2 rounded-md text-base text-white bg-gradient-to-r from-blue-900 to-sky-500">
                  Dashboard
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* HERO CONTENT */}
        <div className="relative z-20 flex flex-col items-center justify-center flex-1 px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Callrolin –{" "}
            <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
              AI Voice Agents
            </span>{" "}
            for Smarter Conversations
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto animate-fade-in-up">
            Build, test, deploy, and monitor intelligent voice agents that transform customer interactions across all channels.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/dashboard"
              className="px-8 py-3 bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium rounded-lg shadow-lg hover:from-sky-600 hover:to-blue-900 transform hover:-translate-y-1 transition"
            >
              Get Started
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 bg-white/10 backdrop-blur-md text-white font-medium rounded-lg border border-white/20 hover:bg-white/20 transform hover:-translate-y-1 transition"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
            Powerful Features
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl glass-card transition-transform transform hover:-translate-y-3 hover:shadow-sky-500/40"
              >
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4">
                  <i className={`${f.icon} text-2xl text-sky-300`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section id="use-cases" className="relative py-20 bg-gradient-to-b from-black to-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent animate-fade-in-up">
            Transform Your Business with AI Voice
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {useCases.map((u, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl glass-card hover:scale-105 transition-transform"
              >
                <img src={u.img} alt={u.title} className="rounded-lg mb-4 w-full object-cover h-48" />
                <h3 className="text-2xl font-bold mb-2">{u.title}</h3>
                <p className="text-gray-300">{u.desc}</p>
                <Link to="/contact" className="inline-block mt-4 text-sky-300 font-medium hover:underline">
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" className="relative py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
            Trusted by Leading Companies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="p-6 rounded-xl glass-card shadow-lg">
                <p className="italic text-gray-200 mb-4">“{t.feedback}”</p>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sky-300 font-semibold">{t.name}</h4>
                    <div className="text-sm text-gray-400">
                      {t.role} · {t.company}
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold text-white">
                    {t.name.split(" ").map(n => n[0]).slice(0,2).join("")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

   {/* FOOTER */}
<footer className="relative bg-white/5 backdrop-blur-lg border-t border-white/10 py-12 text-gray-300">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
    
    {/* Brand */}
    <div>
      <h3 className="text-2xl font-bold text-sky-300">Callrolin</h3>
      <p className="mt-4 text-sm text-gray-400 leading-relaxed">
        Driving customer experience with intelligent voice automation and digital innovation.
      </p>
      <div className="mt-5 flex space-x-3">
        <a href="https://www.linkedin.com/company/devrolin/ " className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-400/20 transition">
          <i className="fab fa-linkedin text-sm"></i>
        </a>
         <a href="https://www.instagram.com/callrolin/?igsh=MWd0N2t5ZGt6cDl2Nw%3D%3D#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-400/20 transition">
          <i className="fab fa-instagram text-sm"></i>
        </a>
        <a href="https://share.google/iT5B1Y9PYBJjKhuID " className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-sky-400/20 transition">
          <i className="fab fa-facebook-f text-sm"></i>
        </a>
      </div>
    </div>

    {/* Quick Links */}
    <div>
      <h4 className="text-lg font-semibold text-white">Quick Links</h4>
      <ul className="mt-4 space-y-2 text-sm">
        <li><a href="#features" className="hover:text-sky-300 transition">Features</a></li>
        <li><a href="#use-cases" className="hover:text-sky-300 transition">Use Cases</a></li>
        <li><a href="#pricing" className="hover:text-sky-300 transition">Pricing</a></li>
        <li><a href="#reviews" className="hover:text-sky-300 transition">Reviews</a></li>
      </ul>
    </div>

    {/* Resources */}
    <div>
      <h4 className="text-lg font-semibold text-white">Resources</h4>
      <ul className="mt-4 space-y-2 text-sm">
        <li><a href="#" className="hover:text-sky-300 transition">About Us</a></li>
        <li><a href="#" className="hover:text-sky-300 transition">Blog</a></li>
        <li><a href="#" className="hover:text-sky-300 transition">Help Center</a></li>
        <li><a href="#" className="hover:text-sky-300 transition">Privacy Policy</a></li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h4 className="text-lg font-semibold text-white">Contact</h4>
      <p className="mt-4 text-sm">📍 Alpha Square NASTP, Rawalpindi, Pakistan</p>
      <p className="text-sm mt-3">📞 +92 332 0001691</p>
      <p className="text-sm">✉️ support@callrolin.com</p>
      <p className="text-sm">🕒 Mon – Fri · 9 AM – 5 PM (PKT)</p>
    </div>
  </div>

  {/* Bottom */}
  <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500 text-sm">
    © {new Date().getFullYear()} <span className="text-sky-300 font-medium">Callrolin</span>. All rights reserved.
  </div>
</footer>


      {/* STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

        :root { --glass-bg: rgba(255,255,255,0.06); }

        .glass-card {
          background: var(--glass-bg);
          border-radius: 1rem;
          padding: 1.25rem;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.08);
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease forwards;
        }

        /* small responsive tweaks */
        @media (max-width: 640px) {
          .font-['Poppins'] { font-family: 'Poppins', sans-serif; }
        }
      `}</style>
    </>
  );
};

export default HomePage;
