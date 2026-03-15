import type { CSSProperties } from "react";

const firstName = 'Kevin';
const lastName = 'Carrillo';

const favoriteGames = ['Elden Ring', 'Smash', 'Metal Gear'];
const isActive = false;
const address = {
  zipCode: 'ABC-123',
  country: 'Canada',
};

const myStyles: CSSProperties = {
  backgroundColor: isActive ? 'green' : 'red',
  borderRadius: 10,
  padding: 10,
  marginTop: 30,
};

export const MyAwesomeApp = () => {
  return (
    <>
      <h1> {firstName} </h1>
      <h3> {lastName} </h3>

      <p>{favoriteGames.join(', ')}</p>
      <h4>{isActive ? 'Activo' : 'No activo'}</h4>
      <p>MOD JSON: {JSON.stringify(address)}</p>
      <p>ZipCode: {address.zipCode}</p>
      <p style={myStyles}>Country: {address.country}</p>
    </>
  );
};
