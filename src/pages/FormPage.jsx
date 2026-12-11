import { useRef, useState } from 'react';

const FormPage = () => {
  // Controlled Input
  const [inputValue, setInputValue] = useState('');

  // Uncontrolled Input
  const uncontrolledInputValue = useRef();
  const [value, setValue] = useState(null);
  return (
    <div className='container py-5' style={{ maxWidth: '540px' }}>
      <h2>Controlled Input Field</h2>
      <div class='form-field'>
        <label htmlFor='username' class='form-label'>
          Username
        </label>
        <input
          type='text'
          class='form-control'
          id='username'
          placeholder='please, enter your username'
          onChange={(e) => {
            // console.log(e);
            // console.log(e.target);
            console.log(e.target.value);
            setInputValue(e.target.value);
          }}
          value={inputValue}
        />

        <div class='form-text'>Controlled Input Field value: {inputValue}</div>

        <hr className='my-5' />
        <h2>Uncontrolled Input Field</h2>
        <div class='form-field'>
          <label for='fieldText' class='form-label'>
            Email address
          </label>
          <input
            type='email'
            class='form-control'
            id='fieldText'
            placeholder='name@example.com'
            ref={uncontrolledInputValue}
          />
          <button
            type='button'
            class='btn-outline theme-accent'
            onClick={() => {
              setValue(uncontrolledInputValue.current.value);
            }}>
            Submit Value
          </button>

          <div class='form-text'>Uncontrolled Input Field value: {value}</div>
        </div>
      </div>
    </div>
  );
};

export default FormPage;
