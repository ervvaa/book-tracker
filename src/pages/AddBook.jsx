import { useState } from "react"
import { useNavigate } from "react-router"
import { useReading } from "../context/ReadingContext"

export default function AddBook() {

    const [form, setForm] = useState({
        title: "",
        author: "",
        cover: "",
        notes: ""
    })

    const { addBook } = useReading()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!form.title || !form.author) return

        addBook({
            id: Date.now(),
            title: form.title,
            author: form.author,
            cover: form.cover,
            notes: form.notes
        })

        navigate("/my-list")
    }

    return (
        <div className="max-w-xl mx-auto bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg">

            <h1 className="text-3xl font-bold text-pink-600 mb-6 text-center">
                Add a New Book
            </h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
            >

                <input
                    className="border border-pink-200 p-3 rounded-xl outline-none focus:border-pink-500"
                    placeholder="Book title"
                    value={form.title}
                    onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                    }
                />

                <input
                    className="border border-pink-200 p-3 rounded-xl outline-none focus:border-pink-500"
                    placeholder="Author"
                    value={form.author}
                    onChange={(e) =>
                        setForm({ ...form, author: e.target.value })
                    }
                />

                <input
                    className="border border-pink-200 p-3 rounded-xl outline-none focus:border-pink-500"
                    placeholder="Cover image URL"
                    value={form.cover}
                    onChange={(e) =>
                        setForm({ ...form, cover: e.target.value })
                    }
                />

                <p className="text-sm text-gray-500">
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
                    className="border border-pink-200 p-3 rounded-xl outline-none focus:border-pink-500"
                    placeholder="Notes"
                    rows="4"
                    value={form.notes}
                    onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                    }
                />

                <button
                    className="bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl transition"
                >
                    Save Book
                </button>

            </form>
        </div>
    )
}