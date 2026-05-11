import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <main className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-7">
          <div className="card text-center shadow-sm">
            <div className="card-body py-5">
              <h1 className="display-1 fw-bold">404</h1>

              <h2 className="mb-3">Página no encontrada</h2>

              <p className="text-muted mb-4">
                La ruta que intentas abrir no existe en Pizzería Mamma Mia.
              </p>

              <Link className="btn btn-dark" to="/">
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default NotFound;