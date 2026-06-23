function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <p className="text-blue-400 font-medium tracking-wide uppercase">
          Frontend Developer
        </p>

        <h1 className="mt-4 text-5xl md:text-7xl font-bold leading-tight">
          <span className="text-white">MD</span>{" "}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Yasin Ali
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-400 leading-8">
          I build modern, responsive web applications using React,
          JavaScript, and Tailwind CSS with a focus on clean UI,
          performance, and great user experience.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:scale-105"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-slate-800 hover:scale-105"
          >
            Contact Me
          </a>
        </div>

        {/* Quick Stats */}
        <div className="mt-12 flex flex-wrap gap-8">
          <div>
            <h3 className="text-3xl font-bold text-white">1+</h3>
            <p className="text-slate-400">Years Learning</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-white">2+</h3>
            <p className="text-slate-400">Projects Built</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-white">React</h3>
            <p className="text-slate-400">Primary Stack</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;