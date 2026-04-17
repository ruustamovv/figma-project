import Supporter from '/public/Supporter.png'
import Supporter2 from '/public/Supporter-2.png'
import Supporter3 from '/public/Supporter-3.png'
import Supporter4 from '/public/Supporter-4.png'
import Supporter5 from '/public/Supporter-5.png'

function Supporters() {
  return (
    <section>
      <div className="bg-black">
        <div className="container mx-auto px-5 py-10 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-items-center">
          <img src={Supporter} alt="Supporter" />
          <img src={Supporter2} alt="Supporter" />
          <img src={Supporter3} alt="Supporter" />
          <img src={Supporter4} alt="Supporter" />
          <img src={Supporter5} alt="Supporter" />
        </div>
      </div>
    </section>
  )
}

export default Supporters
