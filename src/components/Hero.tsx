import ParticlesBackground from "./ParticlesBackground";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-black text-white overflow-hidden"
    >
      <ParticlesBackground />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="text-center">

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">
            Hi, I'm
            <span className="text-red-700">
              {" "}
              Meennakshy
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-gray-300">
            M.Tech CSE Student | Full Stack Developer
          </p>

          <button className="mt-8 rounded-lg bg-red-700 px-6 py-3 hover:bg-red-800 transition">
            View My Projects
          </button>

        </div>
      </div>
    </section>
  );
}

export default Hero;