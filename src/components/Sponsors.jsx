import Sponsor from '/public/Sponsor.png'
import Sponsor2 from '/public/Sponsor-2.png'
import Sponsor3 from '/public/Sponsor-3.png'
import Sponsor4 from '/public/Sponsor-4.png'

function Sponsors() {
  return (
    <section className="max-lg:pt-10 max-lg:pb-30 pt-30 justify-items-center pb-60 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 transition-all duration-300 ease-in-out">
      <img
        className="rounded-2xl shadow-xl p-4 w-40 h-40 object-cover"
        src={Sponsor}
        alt=""
      />
      <img
        className="rounded-2xl shadow-xl p-4 w-40 h-40 object-cover"
        src={Sponsor}
        alt=""
      />
      <img
        className="rounded-2xl shadow-xl p-4 w-40 h-40 object-cover"
        src={Sponsor2}
        alt=""
      />
      <img
        className="rounded-2xl shadow-xl p-4 w-40 h-40 object-cover"
        src={Sponsor3}
        alt=""
      />
      <img
        className="rounded-2xl shadow-xl p-4 w-40 h-40 object-cover"
        src={Sponsor4}
        alt=""
      />
    </section>
  )
}

export default Sponsors
