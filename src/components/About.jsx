function About() {
  return (
    <section
      id="About"
      className="scroll-mt-10 py-10 max-xl:flex-col max-xl:justify-center max-xl:gap-10 flex align-center justify-between items-center transition-all duration-400 ease-in-out"
    >
      <div className="max-xl:text-center">
        <h1 className="max-sm:text-3xl max-md:text-4xl max-lg:text-6xl transition-all duration-400 ease-in-out text-7xl font-bold max-w-80 text-gray-900">
          About Company
        </h1>
      </div>
      <div className="max-xl:text-center max-w-200 flex flex-col gap-5">
        <p className="max-md:text-xl max-sm:text-lg text-3xl transition-all duration-400 ease-in-out ">
          Lorem ipsum dolor sit amet consectetur. Vestibulum nascetur vitae
          sapien
        </p>
        <p>
          Mattis ornare tincidunt tempus mattis mi vel auctor ipsum venenatis.
          Tellus nunc scelerisque dictum sagittis euismod urna egestas quam. In
          ornare nisl leo odio magna.
        </p>
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-4xl font-bold">
              100
              <span className="text-red-600">+</span>
            </h2>
            <p>Happy Clients</p>
          </div>
          <div>
            <h2 className="text-4xl font-bold">
              05
              <span className="text-red-600">+</span>
            </h2>
            <p>Years in business</p>
          </div>
          <div>
            <h2 className="text-4xl font-bold">
              50
              <span className="text-red-600">+</span>
            </h2>
            <p>Total Memebers</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
