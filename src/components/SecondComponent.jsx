import { useCount } from '../store/useCount';

const SecondComponent = () => {
  // Consume Data from Zustand Store
  const count = useCount((state) => state.count);

  // Consume Actions from Zustand Store
  // const increment = useCount((state) => state.increment);
  // const decrement = useCount((state) => state.decrement);
  // const incrementByTen = useCount((state) => state.incrementByTen);
  // const incrementByValue = useCount((state) => state.incrementByValue);
  const reset = useCount((state) => state.reset);

  return (
    <>
      <p>Counter: {count}</p>
      <button type='button' class='btn-outline theme-accent' onClick={reset}>
        reset
      </button>
    </>
  );
};

export default SecondComponent;
