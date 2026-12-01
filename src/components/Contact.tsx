
function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#fff6f3] text-[#582b39] px-5 sm:px-10 lg:px-20 py-24 flex items-center"
    >
      <div className="max-w-5xl mx-auto w-full">
        <p className="uppercase tracking-[0.3em] text-sm mb-4">
          Get in touch
        </p>

        <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
          Let's Connect.
        </h2>

        <p className="text-lg sm:text-xl max-w-2xl leading-relaxed mb-10">
          Have an opportunity, an interesting idea, or just want to say hello?
          I'd love to hear from you!
        </p>

        <a
          href="mailto:your-email@gmail.com"
          className="inline-block border border-[#582b39] px-8 py-4 rounded-full hover:bg-[#582b39] hover:text-[#fff6f3] transition duration-300"
        >
          Say Hello →
        </a>

        <div className="flex flex-wrap gap-6 mt-12 text-sm sm:text-base">
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/your-username"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            LinkedIn ↗
          </a>

          <a
            href="mailto:your-email@gmail.com"
            className="hover:underline"
          >
            Email ↗
          </a>
        </div>

        <p className="mt-24 text-sm opacity-70">
          © {new Date().getFullYear()} · Designed & built with care.
        </p>
      </div>
    </section>
  );
}

export default Contact;
