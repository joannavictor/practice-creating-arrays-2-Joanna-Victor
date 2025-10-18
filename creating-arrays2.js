// 1. Create an array with a size of seven and fill it with "Hello"
const helloAll = new Array(7).fill("Hello");

// 2. Log  array. - Task 1
console.log(helloAll);

// 3. check seven elements
console.log("Array Elements:", helloAll.length);

// task 2 - Change elements from index 3 to 5 to "WC"
helloAll.fill("WC", 3, 6);   

console.log(helloAll);

// 3. New array  size of five
const sizeFive = new Array(5);

// 2. Use a for loop  
for (let i = 0; i < sizeFive.length; i++) {
  sizeFive[i] = i * 10;
}

// 3. Log  
console.log(sizeFive);
