export function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Turn Your Vision
          </span>
          <br />
          Into Reality with AI
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          We integrate cutting-edge AI capabilities into your business,
          transforming ambitious ideas into powerful, intelligent solutions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/25"
          >
            Start Your Journey
          </a>
          <a
            href="#showcases"
            className="px-8 py-4 border border-gray-700 rounded-lg font-semibold text-gray-300 hover:border-gray-500 hover:text-white transition-all"
          >
            See Our Work
          </a>
        </div>
      </div>
    </section>
  )
}
