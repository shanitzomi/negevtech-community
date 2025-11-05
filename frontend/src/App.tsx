import { Outlet, Link } from 'react-router-dom'

export default function App() {
  return (
    <div>
      <header style={{padding:'12px 16px', display:'flex', gap:16, justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #eee'}}>
        <strong>Negev Tech Community</strong>
        <nav style={{display:'flex', gap:12}}>
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </header>
      <main style={{minHeight:'70vh'}}>
        <Outlet />
      </main>
      <footer style={{padding:'24px', borderTop:'1px solid #eee', textAlign:'center'}}>
        © {new Date().getFullYear()} Negev Tech Community · Privacy · Accessibility
      </footer>
    </div>
  )
}
