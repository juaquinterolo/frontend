import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 flex gap-6">
      <Link to="/genres" className="hover:text-yellow-400">Géneros</Link>
      <Link to="/directors" className="hover:text-yellow-400">Directores</Link>
      <Link to="/productions" className="hover:text-yellow-400">Productoras</Link>
      <Link to="/types" className="hover:text-yellow-400">Tipos</Link>
      <Link to="/media" className="hover:text-yellow-400">Media</Link>
    </nav>
  );
}
