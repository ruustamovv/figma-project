import Logo from '/src/icons/logo.svg'
function Header() {
  return (
    <header className="sticky top-0 z-100 bg-white shadow-2xl py-2 rounded-2xl container mx-auto transition-all duration-300 ease-in-out flex justify-between items-center px-10">
      <a href="#Home" className="cursor-pointer">
        <img src={Logo} alt="Logo" />
      </a>
      <div className="flex justify-between items-center gap-10 text-lg font-medium max-lg:hidden">
        <a href="#About">About</a>
        <a href="#Services">IT Services</a>
        <a href="#Portfolio">Portfolio</a>
        <a href="#Contact">
          <button className="bg-red-600 text-white w-40 h-15 rounded-2xl cursor-pointer">
            Contact Us
          </button>
        </a>
      </div>
      <svg
        width="40px"
        height="40px"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="group cursor-pointer hidden max-lg:block"
      >
        <path
          d="M4 18L20 18"
          stroke="#000000"
          strokeWidth="2"
          strokeLinecap="round"
          className="group-hover:stroke-red-600 transition-all duration-300 ease-in-out"
        />
        <path
          d="M4 12L20 12"
          stroke="#000000"
          strokeWidth="2"
          strokeLinecap="round"
          className="group-hover:stroke-red-600 transition-all duration-300 ease-in-out"
        />
        <path
          d="M4 6L20 6"
          stroke="#000000"
          strokeWidth="2"
          strokeLinecap="round"
          className="group-hover:stroke-red-600 transition-all duration-300 ease-in-out"
        />
      </svg>
    </header>
  )
}

export default Header
