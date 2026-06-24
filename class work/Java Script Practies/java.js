// array methods

// length
// const no = ["10", "20", "30", "40"];
// let size = no.length;
// console.log(size)

// array at()
// const me = ["10", "20", "30", "40"];
// let no = me.at(3);
// console.log(no)

// Array join()
// const a = ["10", "20", "30", "40"];
// let b = a.join("*");
// console.log(b)

// Array shift()
// const a = ["10", "20", "30", "40"];
// let b = a.shift(20);
// console.log(b)

// Array unshift()

// const a = ["10", "20", "30", "40"];
// let b = a.unshift(60);
// console.log(b)

// Array delete()
// const Employees = {
//     first : "audumbar",
//     second : "rohit",
// };
// console.log(Employees.first);

// delete Employees.first;

// console.log(Employees.first);

// concat
// const myno=["1","2"];
// const newno=["3","4","5"];
// const child=myno.concat(newno);
// console.log(child)

// Array copyWithin()
// const my = ["1","2","3","4","5"];
// console.log(my.copyWithin(0, 3, 4));
// console.log(my.copyWithin(1,2));

// // Array flat()
// const arr1 = [[1,2],[3,4],[5,6]];
// const arr2 = arr1.flat();
// console.log(arr2);

// Array splice()
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.splice(2, 0, "Lemon", "Kiwi");
// console.log(fruits)

// splice() to Remove
// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// fruits.splice(0, 4);
// console.log(fruits)

// toString()
// const o = ["1","2","3","4","5"];
// console.log(o.toString());

// entries 
const array = ['a', 'b', 'c'];
const iterator = array.entries();
for (let entry of iterator) {
    console.log(entry);
}

// every
const array2 = [1, 30, 39, 29, 10, 13];
const isBelowThreshold = (currentValue) => currentValue < 40;
console.log(array2.every(isBelowThreshold)); 

// fill
const array3 = [1, 2, 3, 4, 5];
array3.fill(0, 2, 4);

// filter
const numbersr = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);

// find
const numbers2 = [10, 20, 30, 40, 50];
const found = numbers.find(num => num > 25);

// findLast
const numbers = [10, 20, 30, 40, 50];
const last = numbers.findLast(num => num > 25);

// findLastIndex
const numberse = [10, 20, 30, 40, 50];
const index = numberse.findIndex(num => num > 25);

// flat
const array4 = [1, 2, [3, 4], 5, [6, [7, 8]]];
const flattened = array4.flat(2);

// flatMap
const array5 = [1, 2, 3];
const double = array5.flatMap(num => [num * 2]);

// forEach
const array6 = ['a', 'b', 'c'];
array6.forEach(element => console.log(element));


// includes
const array7 = [1, 2, 3, 4, 5];
console.log(array7.includes(3)); 
console.log(array7.includes(6)); 

// indexOf
const array8 = [10, 20, 30, 40, 50];
console.log(array.indexOf(30)); 
console.log(array.indexOf(60)); 

// join
const array9 = ['apple', 'banana', 'orange'];
const joinedString = array9.join(', ');
console.log(joinedString); 

// keys
const a = ['a', 'b', 'c'];
const iterato = a.keys();
for (let key of iterato) {
    console.log(key);
}

// lastIndexOf 
const ar = [10, 20, 30, 40, 30, 50];
console.log(ar.lastIndexOf(30)); 
console.log(ar.lastIndexOf(60)); 

// length
const arr = [1, 2, 3, 4, 5];
console.log(arr.length); 

// map
const arra = [1, 2, 3];
const doubled = arra.map(num => num * 2);
console.log(doubled); 

// reduce
const aa = [1, 2, 3, 4, 5];
const cal = aa.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(cal); 

// reduceRight
const aay = [1, 2, 3, 4, 5];
const sum = aay.reduceRight((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); 

// reverse
const aray = ['apple', 'banana', 'orange'];
aray.reverse();
console.log(aray); 

// shift
const arry = [1, 2, 3];
const shifted = arry.shift();
console.log(shifted); 
console.log(arry);   

// some
const ary = [1, 2, 3, 4, 5];
const hasEven = ary.some(num => num % 2 === 0);
console.log(hasEven); 

// sort
const audu = [3, 1, 2, 4, 5];
audu.sort();
console.log(audu); 

// splice
const au = [1, 2, 3, 4, 5];
au.splice(2, 1, 'a', 'b');
console.log(array); 

// toLocaleString
const aud = [1000, 2000, 3000];
const formattedString = aud.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
console.log(formattedString); 


// // map
// filter
// Fild


// let studentData = {
//     name: "Audumbar",
//     age: 21,
//     skill: ["Angular", "html", "css", "javascript"],
//     Address: [{ Nagar: [{ parner: ["nighoj", "nimgaon vagha", "hivarebajar"] }, "karjat", "rahata"] }, { Pune: ["haveli", "baramati"] }, "Mumbai"],
//     working: true,
//   }
  













// A function in JavaScript is similar to a procedure—a set of statements that performs a task or calculates a value, but for a procedure to qualify as a function, it should take some input and return an output where there is some obvious relationship between the input and the output.
