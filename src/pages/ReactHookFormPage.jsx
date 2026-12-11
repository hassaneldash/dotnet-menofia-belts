import axios from 'axios';
import { useForm } from 'react-hook-form';

export default function ReactHookFormPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onBlur' });

  const submitLogic = (data) => {
    console.log(data);
    (async () => {
      try {
        const res = await axios.post('url', data);
        console.log(res.data);
      } catch (error) {
        console.error(error);
      }
    })();
  };

  return (
    <div className='d-flex justify-content-center align-items-center min-vh-100'>
      <form
        data-bs-validate=''
        className='card p-4 shadow-sm'
        onSubmit={handleSubmit(submitLogic)}>
        <h2 className='h4 mb-3'>Sign In</h2>
        <div className='mb-3'>
          <label htmlFor='mailField' className='form-label'>
            Email
          </label>
          <input
            id='mailField'
            type='email'
            className='form-control'
            {...register('email', {
              required: 'email is required',
              minLength: { value: 8, message: 'Min length is 8' },
              maxLength: { value: 16, message: 'Max length is 16' },
              pattern:
                /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
            })}
          />
          <p>{errors.email?.message ?? 'No error in Email'}</p>
        </div>
        <div className='mb-3'>
          <label htmlFor='passField' className='form-label'>
            Password
          </label>
          <input
            id='passField'
            type='password'
            className='form-control'
            {...register('password')}
          />
        </div>
        <div className='mb-3 d-flex align-items-center gap-2'>
          <input id='keepSigned' type='checkbox' className='check' />
          <label htmlFor='keepSigned' className='form-label mb-0'>
            Stay signed in
          </label>
        </div>
        <button type='submit' className='btn btn-solid theme-primary w-100'>
          Continue
        </button>
      </form>
    </div>
  );
}
