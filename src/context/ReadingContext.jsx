import { createContext, useState, useContext, useCallback } from 'react'

export const ReadingContext = createContext(null)

const starterBooks = [
    {
        id: 1,
        title: "Crime and Punishment",
        author: "Fyodor Dostoyevsky",
        notes: "A psychological novel about guilt, morality, and redemption.",
        cover: "/images/crime-and-punishment.jpg"
    },
    {
        id: 2,
        title: "Anna Karenina",
        author: "Leo Tolstoy",
        notes: "A classic novel about love, society, and family.",
        cover: "/images/ana.jpg"
    },
    {
        id: 3,
        title: "The Forty Rules of Love",
        author: "Elif Shafak",
        notes: "A novel about love, spirituality, and Rumi.",
        cover: "/images/forty-rules.jpg"
    },
    {
        id: 4,
        title: "My Name Is Red",
        author: "Orhan Pamuk",
        notes: "A literary mystery set in the Ottoman Empire.",
        cover: "/images/red.jpg"
    }
]

export function ReadingProvider({ children }) {
    const [readingList, setReadingList] = useState(starterBooks)

    const addBook = useCallback((book) => {
        setReadingList(prev => [...prev, book])
    }, [])

    const removeBook = useCallback((id) => {
        setReadingList(prev => prev.filter(b => b.id !== id))
    }, [])

    const updateNotes = useCallback((id, notes) => {
        setReadingList(prev =>
            prev.map(b => b.id === id ? { ...b, notes } : b)
        )
    }, [])

    const updateBook = useCallback((id, updatedBook) => {
        setReadingList(prev =>
            prev.map(book =>
                book.id === id ? { ...book, ...updatedBook } : book
            )
        )
    }, [])

    return (
        <ReadingContext.Provider value={{ readingList, addBook, removeBook, updateNotes, updateBook}}>
            {children}
        </ReadingContext.Provider>
    )
}

export function useReading() {
    return useContext(ReadingContext)
}