import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import { useParams } from "react-router";

function Article() {
  const [articles, setArticles] = useState([]);

  const { username } = useParams()

  useEffect(() => {
    fetch('/articles.json')
      .then((response) => response.json())
      .then((data) => setArticles(data))
  }, [])

  const article = articles.find((data) => data.username == username)

  if (!article) {
    return (
      <div className="flex flex-col justify-center items-center gap-2">
        <h1>404</h1>
        <p>Halaman artikel tidak ditemukan.</p>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="flex w-full p-4 justify-center text-white bg-black">
          <div className="px-2 py-4">
            {article.author}
          </div>
          <div className="px-2 py-4">
            <h1 className="font-bold text-4xl">{article.title}</h1>
            <p>desc</p>
            <div>follow, read, date</div>
            <div>clap repost</div>
            <div>{article.body}</div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Article