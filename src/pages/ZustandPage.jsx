import FirstComponent from '../components/FirstComponent';
import SecondComponent from '../components/SecondComponent';

const ZustandPage = () => {
  return (
    <div className='container py-5' style={{ maxWidth: '540px' }}>
      <FirstComponent />

      <hr className='my-4' />

      <SecondComponent />
    </div>
  );
};

export default ZustandPage;
