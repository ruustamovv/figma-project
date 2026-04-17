import About from './About'
import Booking from './Booking'
import Portfolio from './Portfolio'
import Services from './Services'
import Sponsors from './Sponsors'
import Supporters from './Supporters'
import Testimonials from './Testimonials'
import Illustration from '/public/illustration.png'

function Banner() {
  return (
    <main>
      <main
        id="Home"
        className="scroll-mt-20 container mx-auto transition-all duration-400 ease-in-out py-10 px-10"
      >
        <section className="max-xl:flex-col-reverse max-xl:justify-center max-xl:gap-10  flex align-center justify-between items-center transition-all duration-400 ease-in-out">
          <div className="max-w-200">
            <h1 className="max-sm:text-3xl max-md:text-4xl max-lg:text-6xl max-xl:text-center text-7xl font-bold bg-linear-to-br from-black via-red-700 to-red-600 bg-clip-text text-transparent transition-all duration-400 ease-in-out">
              Bridging the gap between ideas and reality
            </h1>
          </div>
          <div className="transition-all duration-400 ease-in-out">
            <img
              className="transition-all duration-400 ease-in-out"
              src={Illustration}
              alt=""
            />
          </div>
        </section>
        <About />
      </main>
      <Services />
      <main className="container mx-auto transition-all duration-400 ease-in-out py-10 px-10">
        <Portfolio />
      </main>
      <Supporters />
      <main className="container mx-auto transition-all duration-400 ease-in-out py-10 px-10">
        <Testimonials />
      </main>
      <Booking />
      <main className="container mx-auto transition-all duration-400 ease-in-out py-10 px-10">
        <Sponsors />
      </main>
    </main>
  )
}

export default Banner
