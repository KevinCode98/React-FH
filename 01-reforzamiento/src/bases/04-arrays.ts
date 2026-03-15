const myArray: number[] = [1,2,3,4,5];

// const myArray2 = [...myArray];
const myArray2 = structuredClone(myArray);

myArray.push(6);
myArray2.push(12);

myArray.map(obj => console.log(obj + 10));
console.log("----------------------");

myArray2.map(obj => console.log(obj + 10));
