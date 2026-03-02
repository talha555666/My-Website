import { NavLink } from "react-router";

function Navbar () {
    return (
      <div>
          <nav className="p-6 flex justify-between items-center bg-white shadow-sm sticky top-0 z-50  ">
                <h2 className="text-2xl font-bold text-blue-600">Abu Talha</h2>
               <div className="space-x-5 text-blue-600 ">
                <NavLink
  to="/"
  className={({ isActive }) =>
    isActive
      ? "text-blue-700 font-bold border-b-2 border-blue-600"
      : "hover:text-blue-500"
  }
>
  Home
</NavLink>
           
                            <NavLink
  to="/about"
  className={({ isActive }) =>
    isActive
      ? "text-blue-700 font-bold border-b-2 border-blue-600"
      : "hover:text-blue-500"
  }
>
  About
</NavLink>

 
               </div>
                <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">Contact</button>
            </nav>
      </div>
    )
}
export default Navbar;