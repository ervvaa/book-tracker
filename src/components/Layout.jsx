import { Link, Outlet } from "react-router"

export default function Layout() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-100">
            <nav className="bg-white/80 backdrop-blur-md shadow-md p-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-pink-600">
                    BookTracker
                </h1>

                <div className="flex gap-6 font-medium text-gray-700">
                    <Link to="/" className="hover:text-pink-600 transition">
                        Home
                    </Link>

                    <Link to="/search" className="hover:text-pink-600 transition">
                        Search
                    </Link>

                    <Link to="/add" className="hover:text-pink-600 transition">
                        Add Book
                    </Link>

                    <Link to="/my-list" className="hover:text-pink-600 transition">
                        My List
                    </Link>
                </div>
            </nav>

            <main className="max-w-6xl mx-auto p-6">
                <Outlet />
            </main>
        </div>
    )
}