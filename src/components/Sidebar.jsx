import { NavLink } from "react-router"

function Sidebar() {
  return (
    <div className="h-screen p-2 border-r border-gray-200 text-white bg-[#171717] w-1/8">
      <div className="flex flex-col gap-2">
        <NavLink to="/">home</NavLink>
        <NavLink>library</NavLink>
        <NavLink>profile</NavLink>
        <NavLink>stories</NavLink>
        <NavLink>stats</NavLink>
      </div>
      <div className="flex pt-2 mt-2 border-t border-gray-200">
        <NavLink>following</NavLink>
      </div>
    </div>
  )
}

export default Sidebar