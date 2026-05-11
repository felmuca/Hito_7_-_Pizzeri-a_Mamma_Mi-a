import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const Profile = () => {
  const { userEmail, logout } = useContext(UserContext);

  return (
    <main className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h1 className="mb-4">Profile</h1>

              <p className="mb-2">Usuario conectado:</p>

              <h5 className="mb-4">{userEmail}</h5>

              <button className="btn btn-danger mb-3" onClick={logout}>
                Cerrar sesión
              </button>

              <div>
                <Link className="btn btn-outline-secondary" to="/">
                  Volver al inicio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Profile;