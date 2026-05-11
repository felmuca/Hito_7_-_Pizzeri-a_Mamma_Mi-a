import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';

const Cart = () => {
  const { cart, total, increasePizza, decreasePizza, removePizza } =
    useContext(CartContext);

  const { token } = useContext(UserContext);

  const fallbackImage =
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80';

  return (
    <section className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-7">
          <h4 className="mb-4">Detalles del pedido:</h4>

          {cart.length === 0 ? (
            <div className="text-center py-5">
              <h5 className="mb-3">Tu carrito está vacío</h5>

              <p className="text-muted">
                Agrega pizzas desde el Home para verlas en esta sección.
              </p>

              <Link className="btn btn-dark mt-3" to="/">
                Ir al Home
              </Link>
            </div>
          ) : (
            <>
              {cart.map((pizza) => (
                <div
                  key={pizza.id}
                  className="d-flex align-items-center justify-content-between border-bottom py-3"
                >
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={pizza.img}
                      alt={pizza.name}
                      className="cart-img"
                      onError={(e) => {
                        e.currentTarget.src = fallbackImage;
                      }}
                    />

                    <strong className="text-capitalize">{pizza.name}</strong>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <strong>${pizza.price.toLocaleString('es-CL')}</strong>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => decreasePizza(pizza.id)}
                    >
                      -
                    </button>

                    <span>{pizza.count}</span>

                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => increasePizza(pizza.id)}
                    >
                      +
                    </button>

                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => removePizza(pizza.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}

              <h3 className="mt-4">
                Total: ${total.toLocaleString('es-CL')}
              </h3>

              {!token && (
                <div className="alert alert-warning mt-3" role="alert">
                  Debes iniciar sesión para poder pagar.
                </div>
              )}

              <button className="btn btn-dark mt-3" disabled={!token}>
                Pagar
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Cart;