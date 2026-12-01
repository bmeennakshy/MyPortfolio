
const artworks = [
  {
    title: "A Little Art",
    category: "Drawings",
    image: "/art/art.jpeg",
    size: "tall",
  },
  {
    title: "Patterns & Details",
    category: "Sketching",
    image: "/art/pattern.jpeg",
    size: "normal",
  },
  {
    title: "A Cake I Baked",
    category: "Baking",
    image: "/art/cake.jpeg",
    size: "normal",
  },
  {
    title: "Homemade Prawn Fry",
    category: "Cooking",
    image: "/art/prawns.jpeg",
    size: "normal",
  },
  {
    title: "Noodles from Scratch",
    category: "Cooking",
    image: "/art/noodles.jpeg",
    size: "tall",
  },
  {
    title: "Onam Sadya",
    category: "Traditions",
    image: "/art/sadhya.jpeg",
    size: "tall",
  },
  {
    title: "Onam Pookalam",
    category: "Festivities",
    image: "/art/onam.jpeg",
    size: "normal",
  },
  {
    title: "Little Blooms I Found",
    category: "Photography",
    image: "/art/flower1.jpeg",
    size: "normal",
  },
  {
    title: "Nature's Colours",
    category: "Photography",
    image: "/art/flower2.jpeg",
    size: "normal",
  },
  {
    title: "Flower Moments",
    category: "Photography",
    image: "/art/flower3.jpeg",
    size: "normal",
  },
  {
    title: "A Trip to Munnar",
    category: "Travel",
    image: "/art/munnar.jpeg",
    size: "tall",
  },
  {
    title: "My Favourite Little Friend",
    category: "My Cat",
    image: "/art/cat.jpeg",
    size: "tall",
  },
];

function Arts() {
  return (
    <section
      id="project"
      className="min-h-screen bg-[#582b39] text-[#fff6f3] px-5 sm:px-10 lg:px-20 py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-14">
          <p className="uppercase tracking-[0.3em] text-sm text-[#e6b8c4]">
            Beyond Academics
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4">
            Beyond the Code<span className="text-[#f4a6b8]">.</span>
          </h2>

          <p className="mt-5 text-[#f0dce2] text-base sm:text-lg max-w-2xl leading-relaxed">
            Not everything I create involves code. From drawings and
            experiments in the kitchen to little adventures and everyday
            moments, here's a collection of things I love.
          </p>
        </div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">

          {artworks.map((art, index) => (
            <div
              key={index}
              className="break-inside-avoid group mb-6"
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#fff6f3] shadow-lg">

                <img
  src={art.image}
  alt={art.title}
  loading="lazy"
  className="w-full h-auto object-contain rounded-xl transition-transform duration-500 group-hover:scale-105"
/>

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90" />

                {/* Image details */}
                <div className="absolute bottom-0 left-0 p-5 w-full">
                  <p className="text-xs uppercase tracking-widest text-[#f4c6d1] mb-2">
                    {art.category}
                  </p>

                  <h3 className="text-xl font-semibold text-white">
                    {art.title}
                  </h3>
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Closing text */}
        <div className="mt-20 text-center">
          <p className="text-[#e6b8c4] italic text-lg">
            A little creativity makes everyday life special.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Arts;
