interface User {
  uuid: string;
  username: string;
}

function greet(name: string): string {
  return `Hola ${name}`;
}

const greet2 = (name: string) => `Hola ${name}`;


const message = greet('Goku');
const message2 = greet('Vegeta');

console.log({message, message2});

function getUser(): User {
  return {
    uuid: 'ABC-123',
    username: 'El_papi23'
  };
}

const getUser2 = (): User => ({
    uuid: 'CBA-321',
    username: 'El_peque22'
});

const user = getUser();
const user2 = getUser2();
console.log(user);
console.log(user2);

const myNumbers: number[] = [1,2,3,4,5,6];

// myNumbers.forEach(function(value: number)){
//   console.log({value});
// }

myNumbers.forEach(console.log);
