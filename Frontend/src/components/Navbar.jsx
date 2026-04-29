import { useState, useEffect } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const navLinks = ["Home", "About", "Services", "Pricing", "Trainers", "Contact"];

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scroll ? "bg-black/95 shadow-lg backdrop-blur-md" : "bg-black/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-20">
        <h1 className="text-2xl font-bold text-white cursor-pointer">
          <span className="text-sky-400">Body</span>Woke
        </h1>

        <ul className="hidden md:flex items-center gap-8 text-white font-medium">
          {navLinks.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="relative inline-block pb-1 transition-colors hover:text-sky-400 after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-sky-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <button className="bg-sky-400 hover:bg-sky-500 text-black px-5 py-2 rounded-full font-semibold transition cursor-pointer">
            Join Now
          </button>
        </div>

        <div className="md:hidden text-white text-2xl cursor-pointer">
          <button onClick={() => setOpen(!open)}>{open ? "X" : "☰"}</button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-md text-white flex flex-col items-center gap-6 py-6 px-4">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative inline-block pb-1 transition-colors hover:text-sky-400 after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-sky-400 after:transition-all after:duration-300 hover:after:w-full"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}

          <button className="bg-sky-400 text-black px-5 py-2 rounded-full">
            Join Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
