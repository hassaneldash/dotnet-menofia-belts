import axios from 'axios';
import { useEffect, useState } from 'react';

const ProductsPAge = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        // const response = await fetch('https://dummyjson.com/products');

        const { data } = await axios.get('https://dummyjson.com/products');

        // if (!response.ok) {
        //   throw new Error('Failed to fetch');
        // }

        // const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  return (
    <>
      {/* Main Content */}
      <main className='container flex-grow-1 py-5' id='products'>
        {/* Hero Section */}
        <section className='bg-subtle-primary rounded-4 p-5 mb-5'>
          <h1 className='display-5 fw-bold fg-primary'>Explore Our Products</h1>

          <p className='lead mb-0'>
            Discover our latest collection of quality products at affordable prices.
          </p>
        </section>

        {/* Loading State */}
        {loading && (
          <div className='text-center py-5'>
            <div className='spinner-border fg-primary' role='status'>
              <span className='visually-hidden'>Loading...</span>
            </div>

            <p className='mt-3'>Loading products...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className='alert theme-danger' role='alert'>
            {error}
          </div>
        )}

        {/* Success State */}
        {!loading && !error && (
          <>
            <div className='d-flex justify-content-between align-items-center mb-4'>
              <h2 className='h4 mb-0'>All Products</h2>

              <span className='badge theme-primary'>{products.length} Products</span>
            </div>

            {/* Responsive Product Grid */}
            <div className='row row-cols-1 sm:row-cols-2 lg:row-cols-3 xl:row-cols-4 g-4'>
              {products.map((product) => (
                <div className='col' key={product.id}>
                  <article className='card h-100 shadow-sm rounded-4 overflow-hidden'>
                    {/* Product Image */}
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className='card-img-top ratio-4x3 object-fit-contain bg-1 p-3'
                      loading='lazy'
                    />

                    {/* Card Body */}
                    <div className='card-body d-flex flex-column'>
                      <span className='badge theme-secondary align-self-start mb-3'>
                        {product.category}
                      </span>

                      <h3 className='card-title h5 fw-bold'>{product.title}</h3>

                      <p className='card-text fg-3'>{product.description}</p>

                      <p className='fg-warning fw-semibold'>★ {product.rating} / 5</p>

                      {/* Price and Button */}
                      <div className='mt-auto'>
                        <p className='fs-4 fw-bold fg-success'>
                          ${product.price.toFixed(2)}
                        </p>

                        <a
                          target='_blank'
                          rel='noopener noreferrer'
                          className='btn-solid theme-primary w-100'>
                          View Product Data
                        </a>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
};

export default ProductsPAge;


// Prop Drilling