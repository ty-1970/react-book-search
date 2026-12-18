import { useEffect, useState } from "react"
import mainVisual from "./assets/main-visual.webp"

export default function App() {
  const [query, setQuery] = useState("React")
const [books, setBooks] = useState([])
const [status, setStatus] = useState("idle")
const [selectedBook, setSelectedBook] = useState(null)

  async function searchBooks(keyword) {
    if (keyword.trim() === "") return
    setStatus("loading")
    try {
      const url =
        "https://openlibrary.org/search.json?q=" +
        encodeURIComponent(keyword) +
"&limit=20&fields=key,title,author_name,first_publish_year,cover_i,publisher,number_of_pages_median,isbn"
      const response = await fetch(url)
      if (response.status === 422) {
        setBooks([])
        setStatus("success")
        return
      }
      if (!response.ok) throw new Error("通信に失敗しました")
      const data = await response.json()
      setBooks(data.docs)
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  useEffect(() => {
    searchBooks("React")
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    searchBooks(query)
  }

  return (
    <main>
  <img src={mainVisual} alt="" className="main-visual" />
  <h1>書籍検索</h1>
<p>タイトルや著者名から、本を探せます。</p>
      <form onSubmit={handleSubmit}>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="本のタイトルや著者名"
        />
        <button type="submit">検索</button>
      </form>

      {status === "loading" && <p>検索中です…</p>}
      {status === "error" && <p>通信に失敗しました。時間をおいて試してください。</p>}
      {status === "success" && books.length === 0 && (
        <p>見つかりませんでした。別のキーワードで試してください。</p>
      )}

{selectedBook && (
  <section className="detail">
    <h2>{selectedBook.title}</h2>
    <p>著者：{selectedBook.author_name ? selectedBook.author_name.join(", ") : "不明"}</p>
    <p>出版社：{selectedBook.publisher ? selectedBook.publisher[0] : "不明"}</p>
    <p>ページ数：{selectedBook.number_of_pages_median ?? "不明"}</p>
    <p>ISBN：{selectedBook.isbn ? selectedBook.isbn[0] : "不明"}</p>
    <button onClick={() => setSelectedBook(null)}>閉じる</button>
  </section>
)}

      <div className="grid">
        {books.map((book) => (
          <section key={book.key} className="card">
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
              />
            ) : (
              <div className="no-cover">表紙なし</div>
            )}
            <h2>{book.title}</h2>
            <p>{book.author_name ? book.author_name.join(", ") : "著者不明"}</p>
            <p>{book.first_publish_year ? `${book.first_publish_year}年` : "出版年不明"}</p>
            <button onClick={() => setSelectedBook(book)}>詳細</button>
          </section>
        ))}
      </div>
    </main>
  )
}
