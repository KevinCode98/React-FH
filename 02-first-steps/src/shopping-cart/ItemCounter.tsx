import { useState } from 'react';
import styles from './ItemCounter.module.css';

interface ItemCounterProps {
  itemName: string;
  itemQuantity?: number | undefined;
}

export const ItemCounter = ({
  itemName,
  itemQuantity = 1,
}: ItemCounterProps) => {
  const [count, setCount] = useState(itemQuantity);

  const handleAdd = () => {
    setCount(count + 1);
  };
  const handleSubtract = () => {
    if (count === 1) return;
    setCount(count - 1);
  };

  return (
    <section className={styles.itemRow}>
      <span
        className={styles['item-itemName-span']}
        style={{
          color: count === 1 ? 'red' : 'black'
        }}
      >
        {itemName}
      </span>
      <button onClick={handleAdd}>+1</button>
      <span>{count}</span>
      <button onClick={handleSubtract}>-1</button>
    </section>
  );
};
