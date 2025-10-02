// src/pages/PricingPage.js
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const PricingPage = () => {
  const videoRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // slow motion background
    }
  }, []);

  return (
    <>
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center text-white overflow-hidden">
        {/* Background Video */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/hero-background.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-20 px-5 py-2 rounded-lg bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium shadow-lg 
                     hover:from-sky-600 hover:to-blue-900 transition-all transform hover:-translate-y-1 hover:shadow-sky-500/40"
        >
          ← Back
        </button>

        {/* Content with Glassmorphic Background */}
        <div className="relative z-10 flex flex-col items-center justify-center px-4 mt-16 w-full max-w-3xl">
          {/* Glassmorphic Background Behind Section */}
          <div className="absolute inset-0 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl z-[-1]"></div>

          {/* Foreground Content */}
          <div className="p-8 text-center">
            <h1 className="glitch-text text-5xl md:text-6xl font-extrabold mb-6 animate-fade-in-up">
              Pricing Plans
            </h1>
            <p
              className="text-lg md:text-xl text-gray-200 max-w-xl mx-auto mb-8 animate-fade-in-up"
              style={{ animationDelay: "1s" }}
            >
              We’re crafting flexible{" "}
              <span className="font-semibold text-sky-300">plans</span> to give
              you the best value. Stay tuned — launch is coming soon 🚀
            </p>
          </div>
        </div>
      </section>

      {/* Animations + Glitch */}
      <style>{`
        /* Fade In Up */
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1.5s ease forwards;
        }

        /* Glitch Effect */
        .glitch-text {
          position: relative;
          color: transparent;
          background: linear-gradient(to right, #38bdf8, #1e3a8a);
          -webkit-background-clip: text;
          background-clip: text;
          text-transform: uppercase;
        }
        .glitch-text::before,
        .glitch-text::after {
          content: "Pricing Plans";
          position: absolute;
          left: 0;
          right: 0;
          background: transparent;
          overflow: hidden;
          clip: rect(0, 900px, 0, 0);
        }
        .glitch-text::before {
          animation: glitchTop 2s infinite linear alternate-reverse;
          color: #00f7ff;
        }
        .glitch-text::after {
          animation: glitchBottom 2s infinite linear alternate-reverse;
          color: #ff00ea;
        }
        @keyframes glitchTop {
          0% { clip: rect(0, 9999px, 0, 0); }
          5%, 15% { clip: rect(10px, 9999px, 50px, 0); transform: translate(-2px, -2px); }
          20%, 100% { clip: rect(0, 9999px, 0, 0); transform: none; }
        }
        @keyframes glitchBottom {
          0% { clip: rect(0, 9999px, 0, 0); }
          5%, 15% { clip: rect(60px, 9999px, 100px, 0); transform: translate(2px, 2px); }
          20%, 100% { clip: rect(0, 9999px, 0, 0); transform: none; }
        }
      `}</style>
    </>
  );
};

export default PricingPage;
