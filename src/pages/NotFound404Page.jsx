const NotFound404Page = () => {
  return (
    <div className='bg-body text-body'>
      <main className='d-flex align-items-center justify-content-center min-vh-100 px-3'>
        <div className='text-center' style={{ maxWidth: '540px' }}>
          <p className='text-primary fw-semibold text-uppercase mb-2'>Error 404</p>
          <h1 className='display-1 fw-bold mb-3'>404</h1>
          <h2 className='h3 fw-semibold mb-3'>Page not found</h2>
          <p className='text-body-secondary mb-4'>
            Sorry, we could not find the page you are looking for. It may have been moved,
            renamed, or deleted.
          </p>
          <div className='d-flex flex-column flex-sm-row justify-content-center gap-2'>
            <a href='/' className='btn btn-primary btn-lg px-4'>
              Go back home
            </a>
            <a href='/contact' className='btn btn-outline-secondary btn-lg px-4'>
              Contact support
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFound404Page;
