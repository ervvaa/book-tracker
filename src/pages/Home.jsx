import { Link } from "react-router"

export default function Home() {
    return (
        <div className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-lg text-center">
            <h1 className="text-5xl font-bold text-pink-600 mb-4">
                My Reading Library
            </h1>

            <p className="text-gray-600 text-lg mb-8">
                Organize books, write notes, and keep track of your reading list.
            </p>

            <div className="flex justify-center gap-4">
                <Link
                    to="/add"
                    className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl shadow-md transition"
                >
                    Add Book
                </Link>

                <Link
                    to="/my-list"
                    className="bg-white border border-pink-300 text-gray-800 px-6 py-3 rounded-xl hover:bg-pink-50 transition"
                >
                    View Library
                </Link>
            </div>
        </div>
    )
}