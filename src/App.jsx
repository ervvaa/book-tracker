import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import MyList from './pages/MyList'
import AddBook from './pages/AddBook'
import Search from './pages/Search'
import NotFound from './pages/NotFound'

function App() {
  return (
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/my-list" element={<MyList />} />
          <Route path="/add" element={<AddBook />} />
          <Route path="/search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  )
}

export default App