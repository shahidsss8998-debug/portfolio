import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    honeypot: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const socialProfiles = [
    {
      name: 'WhatsApp',
      handle: '+91 75920 37434',
      url: 'https://wa.me/+917592037434',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412 0 12.048c0 2.12.54 4.142 1.588 5.945L.057 24l6.105-1.602a11.834 11.834 0 005.885 1.554h.005c6.632 0 12.042-5.412 12.046-12.048a11.811 11.811 0 00-3.48-8.513" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      handle: 'in/shahyid',
      url: 'https://www.linkedin.com/in/shahyid/',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'GitHub',
      handle: 'shahidsss8998-debug',
      url: 'https://github.com/shahidsss8998-debug',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      handle: '@sha.hyid',
      url: 'https://www.instagram.com/sha.hyid/',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.honeypot) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email, and message.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const apiBaseUrl = import.meta.env.VITE_API_URL || 'https://portfolio-backend-917v.onrender.com';
      
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message was sent successfully. I will get back to you shortly.',
        });
        setFormData({ name: '', email: '', message: '', honeypot: '' });
      } else {
        throw new Error(data?.message || `Service responded with status ${response.status}`);
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setStatus({
        type: 'error',
        message: 'Could not send message right now. Feel free to email me directly at shahidsss8998@gmail.com.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-[#111214]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18191D] border border-[#292A30] text-xs font-mono text-[#A72BC2] mb-3">
            <span>06</span>
            <span className="w-1 h-1 rounded-full bg-[#A72BC2]" />
            <span>CONTACT ME</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-tight mb-2">
            Contact Me
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-xl">
            Have a project idea or want to work together? Send me a message. I'll be happy to hear from you.
          </p>
        </div>

        {/* 2-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Info & Profiles (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <a
                href="mailto:shahidsss8998@gmail.com"
                className="p-4 rounded-xl bg-[#18191D] border border-[#292A30] hover:border-[#A72BC2]/50 flex items-center gap-3.5 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#111214] border border-[#292A30] text-[#A72BC2] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-mono text-[#A1A1AA]">Email Address</p>
                  <p className="text-sm font-semibold text-[#F5F5F5] truncate">
                    shahidsss8998@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/+917592037434"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#18191D] border border-[#292A30] hover:border-[#A72BC2]/50 flex items-center gap-3.5 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#111214] border border-[#292A30] text-[#A72BC2] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412 0 12.048c0 2.12.54 4.142 1.588 5.945L.057 24l6.105-1.602a11.834 11.834 0 005.885 1.554h.005c6.632 0 12.042-5.412 12.046-12.048a11.811 11.811 0 00-3.48-8.513" />
                  </svg>
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-mono text-[#A1A1AA]">WhatsApp</p>
                  <p className="text-sm font-semibold text-[#F5F5F5] truncate">
                    +91 75920 37434
                  </p>
                </div>
              </a>

              <div className="p-4 rounded-xl bg-[#18191D] border border-[#292A30] flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#111214] border border-[#292A30] text-[#A72BC2] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono text-[#A1A1AA]">Location</p>
                  <p className="text-sm font-semibold text-[#F5F5F5]">
                    Pattambi, Kerala, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="pt-2">
              <p className="text-xs font-mono text-[#A1A1AA] mb-3">Connect Online</p>
              <div className="grid grid-cols-2 gap-2.5">
                {socialProfiles.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-[#18191D] border border-[#292A30] hover:border-[#A72BC2]/50 flex items-center gap-2.5 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-md flex items-center justify-center bg-[#111214] border border-[#292A30] text-[#A72BC2] shrink-0">
                      {s.icon}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-semibold text-[#F5F5F5] truncate">
                        {s.name}
                      </p>
                      <p className="text-[10px] text-[#A1A1AA] font-mono truncate">
                        {s.handle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#18191D] border border-[#292A30]">
              <h3 className="text-lg font-bold text-[#F5F5F5] mb-1">
                Send a Message
              </h3>
              <p className="text-xs text-[#A1A1AA] mb-5">
                Fill in the form below and I'll get back to you as soon as possible.
              </p>

              {/* Status Alert */}
              {status.type && (
                <div
                  className={`p-3.5 rounded-lg mb-5 text-xs sm:text-sm flex items-start gap-2.5 border ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                  }`}
                  role="alert"
                >
                  <span className="font-semibold">{status.type === 'success' ? '✓' : '!'}</span>
                  <span>{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  tabIndex="-1"
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">
                      Your Name <span className="text-[#A72BC2]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      disabled={loading}
                      className="w-full bg-[#111214] border border-[#292A30] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#F5F5F5] placeholder-[#555866] focus:outline-none focus:border-[#A72BC2] transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">
                      Your Email <span className="text-[#A72BC2]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      disabled={loading}
                      className="w-full bg-[#111214] border border-[#292A30] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#F5F5F5] placeholder-[#555866] focus:outline-none focus:border-[#A72BC2] transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">
                    Your Message <span className="text-[#A72BC2]">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Write your message here..."
                    disabled={loading}
                    className="w-full bg-[#111214] border border-[#292A30] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#F5F5F5] placeholder-[#555866] focus:outline-none focus:border-[#A72BC2] transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#A72BC2] hover:bg-[#A72BC2]/90 transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
