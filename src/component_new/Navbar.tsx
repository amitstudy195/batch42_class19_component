
import "../styles/Navbar.css";
function Navbar(){
  return (
    <nav className="navbar">
        <h1 className="logo">HCL Guvi</h1>
        <ul className="nav-list">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
        </ul>

    </nav>
  )
}

export default Navbar