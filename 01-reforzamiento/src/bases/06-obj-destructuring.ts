interface Hero {
  name: string;
  age: number;
  key: string;
  rank?: string;
}

const person: Hero = {
  name: 'Tony',
  age: 45,
  key: 'Ironman',
};

// const name = person.name;
// const age = person.age;
// const key = person.key;

const {name: ironmanName, age:ironmanAge, key} = person;

console.log({ironmanName, ironmanAge, key});

const useContext = ({name, key, age, rank}: Hero) => {
  return {
    keyName: key,
    rank,
    user: {
      name,
      age,
    }
  };
}

const {keyName, rank, user} = useContext(person);
const {name, age} = user;

console.log({rank, keyName, name, age});
