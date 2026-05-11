import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const Pizza = () => {
  const { id } = useParams();

  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fallbackImage =
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80';

  const getPizza = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`http://localhost:5000/api/pizzas/${id}`);

      if (!response.ok) {
        throw new Error('No se pudo obtener la información de la pizza');
      }

      const data = await response.json();
      setPizza(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPizza();
  }, [id]);

  if (loading) {
    return (
      <main className="container my-5 text-center">
        <p>Cargando pizza...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container my-5">
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>

        <div className="text-center">
          <Link className="btn btn-dark" to="/">
            Volver al inicio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-9">
          <div className="card pizza-detail-card">
            <div className="row g-0">
              <div className="col-12 col-md-5">
                <img
                  src={pizza.img}
                  alt={`Pizza ${pizza.name}`}
                  className="img-fluid rounded-start pizza-detail-img"
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage;
                  }}
                />
              </div>

              <div className="col-12 col-md-7">
                <div className="card-body">
                  <h2 className="card-title text-capitalize">
                    Pizza {pizza.name}
                  </h2>

                  <p className="card-text mt-3">{pizza.desc}</p>

                  <h5 className="mt-4">Ingredientes:</h5>

                  <ul>
                    {pizza.ingredients.map((ingredient, index) => (
                      <li key={index}>🍕 {ingredient}</li>
                    ))}
                  </ul>

                  <h4 className="mt-4">
                    Precio: ${pizza.price.toLocaleString('es-CL')}
                  </h4>

                  <button className="btn btn-dark mt-3">
                    Añadir 🛒
                  </button>

                  <Link className="btn btn-outline-secondary mt-3 ms-2" to="/">
                    Volver
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Pizza;