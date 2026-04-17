import PortfolioImage from '/public/Portfolio.png'

function Portfolio() {
  return (
    <section
      id="Portfolio"
      className="scroll-mt-19 transition-all duration-300 ease-in-out max-lg:mb-10 max-lg:flex-col max-lg:text-center max-lg:gap-5 max-lg:items-center flex items-center justify-between mb-50"
    >
      <div className="max-lg:items-center max-w-110 flex flex-col gap-6 items-start">
        <h1 className="max-sm:text-3xl max-md:text-4xl max-lg:text-5xl text-6xl transition-all duration-300 ease-in-out font-extrabold text-gray-950">
          Portfolio
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur. Nunc viverra faucibus praesent
          elementum commodo.
        </p>
        <button className="bg-red-600 text-white rounded-2xl px-10 py-5 cursor-pointer font-bold">
          More Portfolio &rsaquo;
        </button>
      </div>
      <div className="relative">
        <img src={PortfolioImage} alt="Portfolio" />
        <div className="max-lg:hidden transition-all duration-300 ease-in-out bg-red-600 rounded-full px-5 py-2.5 absolute -bottom-15 right-14 cursor-pointer">
          <p className="text-white font-bold">&rsaquo;</p>
        </div>
        <div className="max-lg:hidden transition-all duration-300 ease-in-out bg-red-600 rounded-full px-5 py-2.5 absolute -bottom-15 right-0 cursor-pointer">
          <p className="text-white font-bold">&rsaquo;</p>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
