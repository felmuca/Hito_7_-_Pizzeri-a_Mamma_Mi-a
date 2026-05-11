import { useEffect, useState } from 'react';
import Header from '../components/Header';
import CardPizza from '../components/CardPizza';

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const getPizzas = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/pizzas');

      if (!response.ok) {
        throw new Error('No se pudo obtener la información de las pizzas');
      }

      const data = await response.json();
      setPizzas(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPizzas();
  }, []);

  return (
    <main>
      <Header />

      <section className="container my-5">
        {loading && (
          <div className="text-center">
            <p>Cargando pizzas...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-danger text-center" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="row g-4">
            {pizzas.map((pizza) => (
              <div className="col-12 col-md-4" key={pizza.id}>
                <CardPizza pizza={pizza} />
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;