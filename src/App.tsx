import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/HomePage'
import UsersPage from './pages/UsersPage'
import PostsPage from './pages/PostsPage'
import './App.css'

function App() {
  return (
    <Router>
      <div>
        <nav style={{ 
          padding: '16px', 
          borderBottom: '1px solid #ccc',
          marginBottom: '20px',
          backgroundColor: '#f5f5f5'
        }}>
          <Link 
            to="/" 
            style={{ 
              marginRight: '20px', 
              textDecoration: 'none', 
              color: '#333',
              fontWeight: 'bold'
            }}
          >
            Homepage
          </Link>
          <Link 
            to="/users" 
            style={{ 
              marginRight: '20px', 
              textDecoration: 'none', 
              color: '#333',
              fontWeight: 'bold'
            }}
          >
            Users
          </Link>
          <Link 
            to="/posts" 
            style={{ 
              textDecoration: 'none', 
              color: '#333',
              fontWeight: 'bold'
            }}
          >
            Posts
          </Link>
        </nav>
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/posts" element={<PostsPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
