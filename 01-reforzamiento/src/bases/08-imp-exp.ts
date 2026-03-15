import { heroes, type Hero, Owner } from './data/heroes.data.ts';

const getHeroById = (id: number): Hero | undefined => {
  const hero = heroes.find((hero) => {
      return hero.id === id;
    });

    // if(!hero){
    //   throw new Error(`No existe un heroe con el ID: ${id}`);
    // }

    return hero;
};

console.log(getHeroById(4));

/**
 * getHeroesByOwner => Hero[]
 * Filtra heroes por su propetario
 * @param Owner - El propetario por el cual filtra (DC o Marvel).
 * @returns Array de heroes pertenecientes al propetario.
 */
export const getHeroesByOwner = (owner: Owner): Hero[] => 
 heroes.filter((hero) => hero.owner === owner);

console.log(getHeroesByOwner(Owner.DC));

