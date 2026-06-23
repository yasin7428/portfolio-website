function Contact() {
  return (
    <section className="py-24" id="contact">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Contact
        </h2>

        <p className="mt-4 text-slate-400">
          Feel free to reach out if you'd like to work together or discuss a project.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold text-white">
            MD Yasin Ali
          </h3>

          <p className="mt-3 text-slate-400">
            Email: yashinkhan9823@gmail.com
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-blue-600 px-5 py-3 text-center font-medium text-white hover:bg-blue-700 transition"
            >
              GitHub
            </a>

            <a
              href="mailto:yashinkhan9823@gmail.com"
              className="rounded-lg border border-slate-700 px-5 py-3 text-center font-medium text-white hover:bg-slate-800 transition"
            >
              Email Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;