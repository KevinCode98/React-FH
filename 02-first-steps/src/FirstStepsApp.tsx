import { ItemCounter } from './shopping-cart/ItemCounter';

interface ItemInCart {
  productName: string;
  productQuantity?: number | undefined;
}

const itemsInCart: ItemInCart[] = [
  { productName: 'Nintendo Switch 2', productQuantity: 1 },
  { productName: 'Pro Controller', productQuantity: 2 },
  { productName: 'Super Smash' },
  { productName: 'Super Mario Bros', productQuantity: 8 },
];

export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de Compras</h1>

      {itemsInCart.map(({ productName, productQuantity }) => (
        <ItemCounter
          key={productName}
          itemName={productName}
          itemQuantity={productQuantity ? productQuantity : 1}
        />
      ))}

      {/* <ItemCounter itemName='Nintendo Switch 2' />
      <ItemCounter itemName='Pro Controller' itemQuantity={2} />
      <ItemCounter itemName='Super Smash' />
      <ItemCounter itemName='Super mario bros' itemQuantity={3} /> */}
    </>
  );
}
