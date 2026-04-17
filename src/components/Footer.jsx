import Logo from '/public/Logo.png'
import Phone from '/src/icons/footer-phone.svg'
import Mail from '/src/icons/footer-mail.svg'
import Loc from '/src/icons/footer-loc.svg'

function Footer() {
  return (
    <footer className="bg-black text-white relative">
      <div className="bg-linear-to-br from-olive-700 via-olive-800 to-zinc-900 absolute -top-20 px-20 py-4 skew-x-[-15deg] origin-top-left">
        <a href="#Home">
          <img className="skew-x-15" src={Logo} alt="" />
        </a>
      </div>
      <div className="max-lg:flex-col max-lg:items-center container mx-auto px-10 pt-30 flex justify-between transition-all duration-300 ease-in-out">
        <div className="max-lg:items-center max-lg:gap-2  flex flex-col justify-between text-lg mb-10 max-w-100">
          <div className="flex gap-2 items-center">
            <img src={Phone} alt="Phone" />
            <p>+92 300 1234567</p>
          </div>
          <div className="flex gap-2 items-center">
            <img src={Mail} alt="Mail" />
            <p>info@nixxsol.com</p>
          </div>
          <div className="flex gap-2 items-center">
            <img src={Loc} alt="Location" />
            <p>Lorem ipsum dolor sit amet</p>
          </div>
        </div>
        <div className="max-lg:w-full flex w-1/2 flex-col justify-between h-40 mb-10 transition-all duration-300 ease-in-out">
          <div className="max-sm:text-sm flex justify-between text-xl font-medium transition-all duration-300 ease-in-out">
            <a href="#About">About</a>
            <a href="#Services">Services</a>
            <a href="#Portfolio">Portfolio</a>
            <a href="#Contact">Contact us</a>
          </div>
          <p className="max-lg:text-center text-2xl font-bold">
            Stay in Conection
          </p>
          <div className="flex">
            <input
              className="bg-zinc-900 py-4 px-4 rounded-l-lg w-full"
              type="text"
              placeholder="Email Address"
            />
            <div className="bg-zinc-900 flex items-center rounded-r-lg w-50 justify-center">
              <button className="bg-red-600 font-bold rounded-lg py-2 px-4 cursor-pointer">
                Contact us
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
