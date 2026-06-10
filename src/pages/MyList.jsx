import { useState } from "react"
import { useReading } from "../context/ReadingContext"

export default function MyList() {
    const { readingList, removeBook, updateBook } = useReading()
    console.log("Reading list:", readingList)

    const [selectedBook, setSelectedBook] = useState(null)
    const [editForm, setEditForm] = useState({
        title: "",
        author: "",
        cover: "",
        notes: ""
    })

    const openEditor = (book) => {
        setSelectedBook(book)
        setEditForm({
            title: book.title,
            author: book.author,
            cover: book.cover,
            notes: book.notes
        })
    }

    const saveBook = () => {
        updateBook(selectedBook.id, editForm)
        setSelectedBook(null)
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-pink-600">
                    My Reading List
                </h1>

                <div className="bg-white text-gray-700 px-4 py-2 rounded-xl shadow">
                    Total Books: {readingList.length}
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {readingList.map(book => (
                    <div
                        key={book.id}
                        className="bg-white rounded-3xl shadow-lg overflow-hidden hover:-translate-y-1 transition"
                    >
                        <img
                            src={book.cover}
                            alt={book.title}
                            onClick={() => openEditor(book)}
                            className="w-full h-72 object-cover bg-gray-200 cursor-pointer"
                        />

                        <div className="p-5">
                            <h2 className="text-xl font-bold text-pink-600">
                                {book.title}
                            </h2>

                            <p className="text-gray-600 mb-4">
                                {book.author}
                            </p>

                            <p className="text-gray-500 text-sm mb-4">
                                {book.notes}
                            </p>

                            <button
                                onClick={() => openEditor(book)}
                                className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-xl transition mr-2"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => removeBook(book.id)}
                                className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-xl transition"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedBook && (
                <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
                    <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
                        <img
                            src={editForm.cover}
                            alt={editForm.title}
                            className="w-full h-72 object-cover bg-gray-200"
                        />

                        <div className="p-6">
                            <h2 className="text-2xl font-bold text-pink-600 mb-4">
                                Edit Book
                            </h2>

                            <input
                                value={editForm.title}
                                onChange={(e) =>
                                    setEditForm({ ...editForm, title: e.target.value })
                                }
                                className="w-full border border-pink-200 rounded-xl p-3 mb-3 outline-none focus:border-pink-500"
                                placeholder="Book title"
                            />

                            <input
                                value={editForm.author}
                                onChange={(e) =>
                                    setEditForm({ ...editForm, author: e.target.value })
                                }
                                className="w-full border border-pink-200 rounded-xl p-3 mb-3 outline-none focus:border-pink-500"
                                placeholder="Author"
                            />

                            <input
                                value={editForm.cover}
                                onChange={(e) =>
                                    setEditForm({ ...editForm, cover: e.target.value })
                                }
                                className="w-full border border-pink-200 rounded-xl p-3 outline-none focus:border-pink-500"
                                placeholder="Cover image URL"
                            />

                            <p className="text-sm text-gray-500 mt-2 mb-3">
                                Tip: Get book cover URLs from{" "}
                                <a
                                    href="https://openlibrary.org"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-pink-600 hover:underline font-medium"
                                >
                                    OpenLibrary
                                </a>
                            </p>

                            <textarea
                                value={editForm.notes}
                                onChange={(e) =>
                                    setEditForm({ ...editForm, notes: e.target.value })
                                }
                                className="w-full border border-pink-200 rounded-xl p-3 outline-none focus:border-pink-500"
                                rows="4"
                                placeholder="Notes"
                            />

                            <div className="flex gap-3 mt-5">
                                <button
                                    onClick={saveBook}
                                    className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-xl transition"
                                >
                                    Save
                                </button>

                                <button
                                    onClick={() => setSelectedBook(null)}
                                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-xl transition"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}