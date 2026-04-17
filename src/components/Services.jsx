import { ServicesItem } from '/src/data/index.js'
import Poison from '/src/icons/poison.svg'

function Services() {
  return (
    <section
      id="Services"
      className="scroll-mt-19 relative flex flex-col items-center justify-center px-8 py-16"
    >
      <div className="absolute top-0 w-full h-1/2 bg-linear-to-r from-[#330d0d] via-[#1a0a0a] to-[#7d1717] z-0" />
      <h2 className="z-1 max-sm:text-3xl max-md:text-4xl text-6xl font-extrabold mb-12 text-red-600 transition-all duration-300 ease-in-out">
        Services
      </h2>
      <div className="z-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl">
        {ServicesItem.map((service) => (
          <div
            className="bg-white rounded-xl p-6 flex flex-col gap-3 items-center text-center shadow-xl"
            key={service.id}
          >
            <img className="w-8" src={Poison} alt="" />
            <h3 className="font-bold text-gray-900 text-base">
              {service.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
