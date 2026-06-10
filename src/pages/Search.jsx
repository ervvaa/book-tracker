import { useEffect, useState, useMemo, useCallback, useRef } from "react"
import { useNavigate } from "react-router"
import { useReading } from "../context/ReadingContext"

export default function Search() {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const titleRef = useRef(null)
    const { addBook } = useReading()
    const navigate = useNavigate()

    useEffect(() => {
        fetch("https://openlibrary.org/search.json?q=classic%20literature&limit=12")
            .then((response) => response.json())
            .then((data) => {
                setBooks(data.docs || [])
                setLoading(false)
            })
            .catch((error) => {
                setError(error.message)
                setLoading(false)
            })
    }, [])

    useEffect(() => {
        titleRef.current?.scrollIntoView()
    }, [])

    const booksWithCovers = useMemo(() => {
        return books.filter((book) => book.cover_i)
    }, [books])

    const handleAddBook = useCallback((book) => {
        const newBook = {
            id: Date.now(),
            title: book.title,
            author: book.author_name?.[0] || "Unknown author",
            cover: `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`,
            notes: "Added from Open Library API"
        }

        addBook(newBook)

        alert(`${book.title} was added to your library!`)

        navigate("/my-list")
    }, [addBook, navigate])

    if (loading) return <div>Loading books...</div>
    if (error) return <div>An error occurred: {error}</div>

    return (
        <div>
            <h1
                ref={titleRef}
                className="text-3xl font-bold text-pink-600 mb-6"
            >
                Search Books
            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {booksWithCovers.map((book) => (
                    <div
                        key={book.key}
                        className="bg-white rounded-3xl shadow-lg overflow-hidden"
                    >
                        <img
                            src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                            alt={book.title}
                            className="w-full h-64 object-cover"
                        />

                        <div className="p-4">
                            <h2 className="font-bold text-pink-600">
                                {book.title}
                            </h2>

                            <p className="text-gray-500 text-sm mb-3">
                                {book.author_name?.[0] || "Unknown author"}
                            </p>

                            <button
                                onClick={() => handleAddBook(book)}
                                className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl transition"
                            >
                                Add to Library
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}