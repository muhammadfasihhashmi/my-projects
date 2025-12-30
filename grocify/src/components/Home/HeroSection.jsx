function Hero() {
  return (
    <section className=" max-w-[1400px] mx-auto px-10 grid md:grid-cols-2 gap-5 justify-center items-center">
      <div className=" flex flex-col gap-3 md:gap-5 max-w-[600px] ">
        <p className="bg-orange-100 text-orange-500 md:text-lg px-3 py-2 rounded-full inline-block self-start">
          Export best quality...
        </p>
        <h1 className="text-zinc-800 text-4xl md:text-7xl font-bold">
          Tasty organic <span className="text-orange-500">fruits</span> &
          <span className="text-orange-500"> veggies</span> in you city
        </h1>
        <p className="text-zinc-500 font-semibold max-w-[480px] text-sm">
          bred for a high content of beneficial substance. Our products are all
          fresh and healthy
        </p>
        <button className="hidden md:inline-block text-white bg-gradient-to-b from-orange-400 to-orange-600 px-6 py-2 rounded-lg self-start">
          shop now
        </button>
      </div>
      <div className=" text-center ">
        <img src="/grocery.png" alt="hero img" className="mb-5" />
        <button className="md:hidden text-white bg-gradient-to-b from-orange-400 to-orange-600 px-6 py-2 rounded-lg">
          shop now
        </button>
      </div>
    </section>
  );
}

export default Hero;
