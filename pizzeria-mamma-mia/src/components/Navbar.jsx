import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';

const Navbar = () => {
  const { total } = useContext(CartContext);
  const { token, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <Link className="navbar-brand mb-0 h1 text-decoration-none" to="/">
          Pizzería Mamma Mia!
        </Link>

        <div className="d-flex gap-2">
          <Link className="btn btn-outline-light btn-sm" to="/">
            🍕 Home
          </Link>

          {token ? (
            <>
              <Link className="btn btn-outline-light btn-sm" to="/profile">
                🔓 Profile
              </Link>

              <button
                className="btn btn-outline-light btn-sm"
                onClick={handleLogout}
              >
                🔒 Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light btn-sm" to="/login">
                🔐 Login
              </Link>

              <Link className="btn btn-outline-light btn-sm" to="/register">
                🔐 Register
              </Link>
            </>
          )}

          <Link className="btn btn-outline-info btn-sm" to="/cart">
            🛒 Total: ${total.toLocaleString('es-CL')}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;