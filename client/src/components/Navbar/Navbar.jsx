import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar" role="banner">
      <div>
        <h2>Real-Time Chat Support</h2>
        <p>Electronics Repair Shop</p>
      </div>

      <span className="status">
        🟢 Connected
      </span>
    </header>
  );
}

export default Navbar;