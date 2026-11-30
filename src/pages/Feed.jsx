import { useEffect, useState } from "react"
import { NavLink, ScrollRestoration } from "react-router"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import { useNavigate } from "react-router"

function Feed() {
  const navigate = useNavigate()
  const [art, setArt] = useState([]);

  useEffect(() => {
    fetch('/articles.json')
      .then((response) => response.json())
      .then((data) => setArt(data))
  }, [])

  return (
    <>
      <ScrollRestoration />
      <div className="">
        <Navbar />
      </div>
      <div className="flex">
        <Sidebar />
        <div className="flex flex-col w-full p-4 items-center text-white bg-[#171717]">
          <div className="flex border-b border-gray-200 w-1/2 gap-2 p-2">
            <NavLink
              to="/"
              className={({ isActive }) => isActive ? "active" : ""}
            >
              For you</NavLink>
            <NavLink
              to="/featured"
              className={({ isActive }) => isActive ? "active" : ""}
            >
              Featured</NavLink>
          </div>
          <div className="flex flex-col w-full items-center">
            {art.map((article) => {
              const title = article.title.split(" ")
              return (
                <>
                  <div className="w-1/2 py-6 px-2 border-b gap-1 cursor-pointer" onClick={() => navigate(`/${article.username}/${title.join("-")}`)}>
                    <p className="text-xs">Written by {article.author}</p>
                    <div>
                      <h2 className="text-xl font-bold">{article.title}</h2>
                      <div className="flex justify-between items-center">
                        <div className="flex py-2 gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="16px" width="16px" fill="#FFFFFF"><path d="M7.8,5.22l-1-3L8.2,1.77l1,2.98L7.8,5.22ZM11.25,4V1h1.5V4h-1.5ZM16.2,5.22L14.8,4.75l1-2.98l1.4,0.48l-1,2.97ZM2.15,23l-0.3-1.98l5.28-0.8q0.28-0.05 0.49-0.24t0.31-0.46l0.85-2.65q0.13-0.35 0-0.68T8.33,15.7L7.5,18.3L5.6,17.7l2.2-6.95q0.05-0.15 0.05-0.33T7.8,10.1L4.45,16.4q-0.4,0.73-1.11,1.16T1.8,18H1V16H1.8q0.28,0 0.51-0.14q0.24-0.14 0.36-0.39L7.1,7.13l1.25,0.7Q9.28,8.35 9.66,9.34q0.39,0.99 0.06,2.01L8.95,13.8q1.1,0.43 1.59,1.5t0.14,2.2L9.83,20.15q-0.28,0.8-0.91,1.36Q8.28,22.08 7.43,22.2L2.15,23Zm19.7,0l-5.28-0.8q-0.85-0.13-1.49-0.69t-0.91-1.36L13.33,17.5q-0.35-1.13 0.14-2.2q0.49-1.07 1.59-1.5l-0.78-2.45q-0.32-1.03 0.06-2.01t1.31-1.51l1.25-0.7l4.43,8.35q0.13,0.25 0.36,0.39Q21.93,16 22.2,16H23v2H22.2q-0.83,0-1.54-0.44T19.55,16.4L16.2,10.1q-0.05,0.15-0.05,0.32t0.05,0.33l2.2,6.95l-1.9,0.6l-0.82-2.6q-0.32,0.18-0.45,0.5t0,0.68l0.85,2.65q0.1,0.28 0.31,0.46t0.49,0.24l5.28,0.8L21.85,23ZM5.6,17.7Zm12.8,0Zm-1.9,0.6l-1.45-4.5l1.45,4.5ZM8.95,13.8L7.5,18.3l1.45-4.5Z" /></svg>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="16px" width="16px" fill="#FFFFFF"><path d="M6,14H18V12H6v2Zm0-3H18V9H6v2ZM6,8H18V6H6V8ZM22,22l-4-4H4q-0.82,0-1.41-0.59T2,16V4Q2,3.17 2.59,2.59T4,2H20q0.83,0 1.41,0.59T22,4V22ZM4,16H18.85L20,17.13V4H4V16Zm0,0V4V16Z" /></svg>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="16px" width="16px" fill="#FFFFFF"><path d="M4,20V18H6.75l-0.4-0.35q-1.3-1.15-1.83-2.62T4,12.05Q4,9.27 5.66,7.11T10,4.25v2.1Q8.2,7 7.1,8.56T6,12.05q0,1.13 0.43,2.19T7.75,16.2L8,16.45V14h2v6H4Zm10-0.25v-2.1q1.8-0.65 2.9-2.21T18,11.95q0-1.13-0.43-2.19T16.25,7.8L16,7.55V10H14V4h6V6H17.25l0.4,0.35q1.22,1.23 1.79,2.66T20,11.95q0,2.78-1.66,4.94T14,19.75Z" /></svg>
                        </div>
                        <div className="flex py-2 gap-4">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M6,3H17V16l-7,7L8.75,21.75q-0.17-0.18-0.29-0.48T8.35,20.7V20.35L9.45,16H3q-0.8,0-1.4-0.6T1,14V12q0-0.18 0.05-0.38t0.1-0.38l3-7.05Q4.38,3.7 4.9,3.35T6,3Zm9,2H6L3,12v2h9l-1.35,5.5L15,15.15V5Zm0,10.15V14V12V5V15.15ZM17,16V14h3V5H17V3h5V16H17Z" /></svg>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M5,21V5Q5,4.17 5.59,3.59T7,3h6q0,0.57 0,1q0,0.42 0,1H7V17.95l5-2.15l5,2.15V11q0.57,0 1,0t1,0V21l-7-3L5,21ZM7,5h6H12H7ZM17,9V7H15V5h2V3h2V5h2V7H19V9H17Z" /></svg>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#FFFFFF"><path d="M6,14q-0.82,0-1.41-0.59T4,12t0.59-1.41T6,10q0.83,0 1.41,0.59Q8,11.18 8,12T7.41,13.41T6,14Zm6,0q-0.82,0-1.41-0.59T10,12t0.59-1.41T12,10t1.41,0.59Q14,11.18 14,12t-0.59,1.41T12,14Zm6,0q-0.82,0-1.41-0.59T16,12t0.59-1.41T18,10t1.41,0.59Q20,11.18 20,12t-0.59,1.41T18,14Z" /></svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default Feed