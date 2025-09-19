import { useState } from "react";
import { useGetHeaderQuery } from "../../app/ApiSlice";
import { useLogoutUserMutation } from "../../app/ApiSlice";
// import { NavLink } from "react-router-dom";
import { Link } from "react-scroll";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";
import { useRef } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data, isLoading, isSuccess, error } = useGetHeaderQuery();
  const [LogoutUser] = useLogoutUserMutation();

  const cartIconRef = useRef(null);

  const handleLogout = async () => {
    try {
      await LogoutUser().unwrap(); // call API
      toast.success('Logged Out Successfully.')
      localStorage.removeItem("userToken"); // clear token
      
      window.location.href = "/api/login"; // redirect
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navigate = useNavigate();
  const handleCartClick = () => {
    const token = localStorage.getItem("userToken");

    if (token) {
      try {
        // decode token
        const decoded = jwtDecode(token);
        const userId = decoded.id || decoded.userId || decoded._id;
        const userName = decoded.name;
        // depends on how you created token in backend

        navigate(`/api/cart/${userId}`);
      } catch (error) {
        console.error("Invalid token:", error);
        localStorage.removeItem("userToken");
        toast.error("Session expired. Please login again.")
        // alert("Session expired. Please login again.");
        navigate("/api/login");
      }
    } else {
      toast.error("Please login to view your cart")
      // alert("Please login to view your cart");
      navigate("/api/login");
    }
  };

  if (isLoading) {
    return <p className="text-center py-4">Loading header...</p>;
  }

  if (error) {
    return (
      <p className="text-center py-4 text-red-500">Failed to load header</p>
    );
  }

  // src={
  //                 service.image?.startsWith("/uploads")
  //                   ? `http://localhost:3000${service.image}` // backend uploaded image
  //                   : service.image // React frontend local image
  //               }
  const logo = data?.headerData[0]?.logo?.startsWith("/uploads") ? `http://localhost:3000${data?.headerData[0]?.logo}` : data?.headerData[0]?.logo 
  // const logo = data?.headerData[0]?.logo;
  const navLinks = data?.headerData[0]?.navLinks;
  const contact = data?.headerData[0]?.contact;
  const socialIcons = data?.headerData[0]?.socialIcons;

  // console.log("data", contact);

  return (
    <>
  {/* Fixed wrapper */}
  <div className="fixed top-0 left-0 w-full z-50">
    {/* Pink Header */}
    <header className="bg-[#f195b2] text-white w-full">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-6 py-2 text-sm">
        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row sm:gap-6 gap-1 items-center">
          <p className="flex items-center gap-2">
            <img src="/images/newicons/phone.png" alt="phone" className="w-4 h-4" />
            {contact?.phone}
          </p>
          <p className="flex items-center gap-2">
            <img src="/images/newicons/email.png" alt="email" className="w-4 h-4" />
            {contact?.email}
          </p>
        </div>

        {/* Social Icons + Logout */}
        <div className="flex items-center gap-3 mt-2 sm:mt-0">
          {socialIcons?.map((icon, i) => (
            <a key={i} href={icon.link} target="_blank" rel="noreferrer">
              <img src={icon.image} alt={icon.platform} className="w-5 h-5" />
            </a>
          ))}
          <div className="border-l border-white h-5 mx-2 hidden sm:block"></div>
          <a onClick={handleCartClick} id="cart-icon">
            <img src="/images/newicons/cart.png" alt="cart" />
          </a>
          <form action="/api/logout" onSubmit={handleLogout} method="POST">
            <button type="submit" className="p-0 m-0 cursor-pointer">
              <img src="/images/newicons/logout.png" alt="Logout" className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-white text-gray-900 font-bold h-16 relative z-10">
        <div className="flex justify-between items-center px-4 sm:px-6 py-3">
          {/* Logo */}
          <div className="logo">

            <img src={logo} alt="Cakecious" className="h-10" />
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-6 font-medium">
            {navLinks?.map((link, i) => (
              <Link
                key={i}
                to={link.link}
                smooth={true}
                duration={500}
                spy={true}
                className="hover:text-pink-600"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-900 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <span className="text-2xl">✕</span> : <span className="text-2xl">☰</span>}
          </button>
        </div>

        {/* Mobile Links */}
        {isMenuOpen && (
          <div className="flex flex-col items-center md:hidden pb-4">
            {navLinks?.map((link, i) => (
              <Link
                key={i}
                to={link.link}
                smooth={true}
                duration={500}
                spy={true}
                className="py-2 text-gray-700 hover:text-pink-600"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>

    {/* Curve image on top of header bottom */}
    <img
      src="/images/new/navcurve.png"
      alt="curveBorder"
      className="relative z-20 w-full hidden sm:block -mt-1"
    />
  </div>

  {/* Spacer */}
  {/* <div className="h-[200px]"></div> */}
</>

  );
}
