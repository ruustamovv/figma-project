function Booking() {
  return (
    <section
      id="Contact"
      className="scroll-mt-19 mt-20 w-full h-full bg-linear-to-r from-[#070303] via-[#000000] to-[#7d1717] text-white"
    >
      <div className="max-lg:flex-col max-lg:text-center max-lg:gap-10 container mx-auto px-10 flex py-10 items-center justify-between gap-10 transition-all duration-300 ease-in-out">
        <div className="max-w-120 flex flex-col gap-6">
          <p className="max-lg:hidden text-gray-300 font-medium">
            Testimonials ________
          </p>
          <h1 className="max-lg:text-5xl max-md:text-4xl max-sm:text-2xl text-6xl font-bold transition-all duration-300 ease-in-out">
            Book a meeting with us
          </h1>
          <p className="max-md:text-sm max-sm:text-xs text-gray-300 font-medium transition-all duration-300 ease-in-out">
            Mattis ornare tincidunt tempus mattis mi vel auctor ipsum venenatis.
            Tellus nunc scelerisque dictum sagittis euismod urna egestas quam.
            In ornare nisl leo odio magna.
          </p>
        </div>
        <div className="flex flex-col gap-4 w-1/2 max-lg:w-2/2">
          <input
            className="border-white border-solid border rounded-md px-2 py-2"
            type="text"
            placeholder="Name"
          />
          <input
            className="border-white border-solid border rounded-md px-2 py-2"
            type="text"
            placeholder="Email"
          />
          <input
            className="border-white border-solid border rounded-md px-2 py-2"
            type="text"
            placeholder="Phone (Optional)"
          />
          <input
            className="border-white border-solid border rounded-md px-2 pb-20 pt-2"
            type="text"
            placeholder="Tell us about the project you are working on (Optional)"
          />
          <div className="flex justify-center">
            <button className="bg-red-600 px-10 py-4 rounded-md font-medium text-xl cursor-pointer">
              Submit
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Booking
