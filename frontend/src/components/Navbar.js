import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-purple px-3">
      <span className="navbar-brand"><b>Decentralized Web Based Identity Management System Using BlockChain </b></span>
      <div>
        <Link className="btn btn-outline-light mx-2" to="/">Register</Link>
        <Link className="btn btn-outline-light mx-2" to="/login">Login</Link>
        <Link className="btn btn-outline-light mx-2" to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}
