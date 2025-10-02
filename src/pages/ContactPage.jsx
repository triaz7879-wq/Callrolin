// src/pages/ContactPage.js
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const ContactPage = () => {
  const videoRef = useRef(null);
  const formRef = useRef(null);
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success'|'error', msg: '' }

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // slow motion background
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;

    setSending(true);
    setStatus(null);

    const formData = new FormData(formRef.current);

    try {
      // Netlify expects a POST request with URL-encoded data
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      setStatus({ type: "success", msg: "Message sent — thank you! We'll reply soon." });
      formRef.current.reset();
    } catch (err) {
      console.error("Netlify Form error:", err);
      setStatus({ type: "error", msg: "Failed to send. Please try again or email directly." });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-white overflow-hidden">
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
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 z-20 px-5 py-2 rounded-lg bg-gradient-to-r from-blue-900 to-sky-500 text-white font-medium shadow-lg 
                     hover:from-sky-600 hover:to-blue-900 transition-all transform hover:-translate-y-1 hover:shadow-sky-500/40"
        >
          ← Back
        </button>

        {/* Main Content */}
        <div className="relative z-10 w-full max-w-6xl px-6 md:px-10">
          <h1 className="glitch-text text-5xl md:text-6xl font-extrabold text-center mb-12 animate-fade-in-up">
            CONTACT US
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Contact Form */}
            <div className="glass-card p-8 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              <h2 className="text-2xl font-bold mb-6 text-sky-300">Get in Touch</h2>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                name="contact"
                method="POST"
                data-netlify="true"
                className="space-y-6"
                 data-netlify-honeypot="bot-field"
              >
                {/* Required hidden input for Netlify */}
                <input type="hidden" name="form-name" value="contact" />

                <input
                  id="user_name"
                  name="user_name"
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:ring-2 focus:ring-sky-400 backdrop-blur-md"
                  required
                />

                <input
                  id="user_email"
                  name="user_email"
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:ring-2 focus:ring-sky-400 backdrop-blur-md"
                  required
                />

               <select
  id="subject"
  name="subject"
  className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:ring-2 focus:ring-sky-400 backdrop-blur-md appearance-none"
  required
>
  <option value="" className="bg-gray-900 text-white">Select a subject</option>
  <option value="General Inquiry" className="bg-gray-900 text-white">General Inquiry</option>
  <option value="Sales" className="bg-gray-900 text-white">Sales</option>
  <option value="Support" className="bg-gray-900 text-white">Support</option>
  <option value="Partnership" className="bg-gray-900 text-white">Partnership</option>
  <option value="Careers" className="bg-gray-900 text-white">Careers</option>
</select>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:ring-2 focus:ring-sky-400 backdrop-blur-md"
                  required
                />

                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="w-full py-3 px-6 bg-gradient-to-r from-blue-900 to-sky-500 rounded-lg font-medium shadow-lg hover:from-sky-600 hover:to-blue-900 transition-all disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send Message"}
                </button>

                {status && (
                  <div
                    role="status"
                    className={`text-sm mt-2 ${status.type === "success" ? "text-green-300" : "text-rose-300"}`}
                  >
                    {status.msg}
                  </div>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className="glass-card p-8 animate-fade-in-up" style={{ animationDelay: "1s" }}>
              <h2 className="text-2xl font-bold mb-6 text-sky-300">Contact Information</h2>
              <div className="space-y-6 text-gray-200">
                <p>
                  <strong>Headquarters:</strong>
                  <br />
                  Alpha Square
                  <br />
                  NASTP
                  <br />
                  Rawalpindi, Pakistan
                </p>
                <p>
                  <strong>Email:</strong>
                  <br />
                  <a href="mailto:hello@callrolin.com" className="hover:text-sky-400">hello@callrolin.com</a>
                  <br />
                  <a href="mailto:im_bilalraja@devrolin.com" className="hover:text-sky-400">im_bilalraja@devrolin.com</a>
                  <br />
                  <a href="mailto:support@callrolin.com" className="hover:text-sky-400">support@callrolin.com</a>
                </p>
                <p>
                  <strong>Phone:</strong>
                  <br />
                  <a href="tel:+923320001691" className="hover:text-sky-400">+92 332 0001691</a>
                  <br />
                  Mon–Fri 9 AM–5 PM PST
                </p>
              </div>

              <div className="mt-8">
                <h3 className="font-semibold mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <a
                    href="https://www.linkedin.com/company/devrolin/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-600 hover:text-white transition-all"
                  >
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a
                    href="https://www.facebook.com/devrolin"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-600 hover:text-white transition-all"
                  >
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a
                    href="https://www.instagram.com/callrolin/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-600 hover:text-white transition-all"
                  >
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Styles */}
      <style>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.06);
          border-radius: 1rem;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.10);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .glass-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 40px rgba(2,6,23,0.6);
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fadeInUp 1.2s ease forwards; }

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
          content: "CONTACT US";
          position: absolute;
          left: 0;
          right: 0;
          background: transparent;
          overflow: hidden;
          clip: rect(0, 900px, 0, 0);
        }
        .glitch-text::before { animation: glitchTop 2s infinite linear alternate-reverse; color: #00f7ff; }
        .glitch-text::after { animation: glitchBottom 2s infinite linear alternate-reverse; color: #ff00ea; }
        @keyframes glitchTop { 0%{clip:rect(0,9999px,0,0);} 5%,15%{clip:rect(10px,9999px,50px,0);transform:translate(-2px,-2px);} 20%,100%{clip:rect(0,9999px,0,0);transform:none;} }
        @keyframes glitchBottom { 0%{clip:rect(0,9999px,0,0);} 5%,15%{clip:rect(60px,9999px,100px,0);transform:translate(2px,2px);} 20%,100%{clip:rect(0,9999px,0,0);transform:none;} }

        @media (max-width: 640px) { .glitch-text { font-size: 2rem; } }
      `}</style>
    </>
  );
};

export default ContactPage;
