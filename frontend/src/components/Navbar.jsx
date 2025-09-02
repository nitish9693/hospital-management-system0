import { Link, NavLink } from "react-router-dom"

const Navbar = () => {
    return (
        <div className="bg-white shadow-2xl py-3">
            <div className="max-w-6xl mx-auto flex justify-between items-center">

                {/* Logo */}
                <div className="flex gap-7 items-center">
                    <Link to={"/"}> <h1 className="text-3xl font-bold">HMS</h1></Link>

                </div>

                <nav className="">

                    <ul className="flex gap-7 items-center font-semibold text-sm">
                        <NavLink to={"/dashboard"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Dashboard</li></NavLink>
                        <NavLink to={"/doctor"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Doctor</li></NavLink>
                        <NavLink to={"/patient"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Patient</li></NavLink>
                        <NavLink to={"/appointment"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Appointment</li></NavLink>
                        <NavLink to={"/lab"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Lab</li></NavLink>
                        <NavLink to={"/pharmacy"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Pharmacy</li></NavLink>
                    </ul>

                </nav>
            </div>
        </div>
    )
}
export default Navbar



// import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
// import { useState } from "react";
// import { BiMapPin } from "react-icons/bi";
// import { CgClose } from "react-icons/cg";
// import { FaCaretDown } from "react-icons/fa";
// import { IoCartOutline } from "react-icons/io5";
// import { Link, NavLink } from "react-router-dom"

// const Navbar = ({ location, getLocation, openDropDown, setOpenDropDown }) => {


//     const toggleDropDown = () => {
//         setOpenDropDown(!openDropDown)
//     }

//     return (
//         <div className="bg-white shadow-2xl py-3">
//             <div className="max-w-6xl mx-auto flex justify-between items-center">

//                 {/* Logo */}
//                 <div className="flex gap-7 items-center">
//                     <Link to={"/"}> <h1 className="text-3xl font-bold"><span className="font-serif text-red-500">S</span>hop</h1></Link>
//                     <div className="flex gap-1 cursor-pointer text-gray-600 items-center">
//                         <BiMapPin className="text-red-500" />
//                         <span className="font-semibold">{location ? <div className="-space-y-2">
//                             <p>{location.county}</p>
//                             <p>{location.state}</p>
//                         </div> : "Add Address"}</span>
//                         <FaCaretDown onClick={toggleDropDown} />
//                     </div>
//                     {
//                         openDropDown ? <div className="w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-120 border-2 p-5 border-gray-100 rounded-md">
//                             <h1 className="font-semibold mb-4 text-xl flex justify-between">
//                                 Change Location <span onClick={toggleDropDown}><CgClose /></span>
//                             </h1>
//                             <button onClick={getLocation} className="bg-red-500 px-1 py-3 text-white rounded-md cursor-pointer hover:bg-red-300">Detect my location</button>
//                         </div> : null
//                     }
//                 </div>

//                 {/* Menu Items */}

//                 <nav className="flex gap-7 items-center">
//                     <ul className="flex gap-7 items-center font-semibold text-xl">
//                         <NavLink to={"/"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Home</li></NavLink>
//                         <NavLink to={"/products"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Product</li></NavLink>
//                         <NavLink to={"/about"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>About</li></NavLink>
//                         <NavLink to={"/contact"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"} cursor-pointer`}><li>Contact</li></NavLink>
//                     </ul>
//                     <Link to={"/cart"} className="relative">
//                         <IoCartOutline className="w-7 h-7" />
//                         <span className="bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white">0</span>
//                     </Link>

//                     <div>
//                         <SignedOut>
//                             <SignInButton className="bg-gray-700 text-white rounded-md px-3 py-1 cursor-pointer" />
//                         </SignedOut>
//                         <SignedIn>
//                             <UserButton />
//                         </SignedIn>
//                     </div>
//                 </nav>
//             </div>
//         </div >
//     )
// }
// export default Navbar;