const characterNames = ['Goku', 'Vegeta', 'Trunks'];

const [, , trunks] = characterNames;

console.log({trunks});

const returnsArraysFn = () => {
  return ['ABC', 123] as const;
}

const [letras, numeros] = returnsArraysFn();

console.log(numeros + 100);

const useState : [string, (newValue:string) => void ] = (value: string) => {
  const setName = (newValue: string) => {
    console.log(newValue);
  }
  return [value, setName] as const;
}

const [name, setName] = useState('Goku');
console.log(name);
setName('Vegeta');


