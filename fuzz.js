// my function to implement the problem
function fizzOrBuzzCollector(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 2) break;

    if (arr[i] % 3 === 0) {
      result.push("fizz");
    } else if (arr[i] % 5 === 0) {
      result.push("buzz");
    } else {
      result.push("oops");
    }
  }

  return result;
}

console.log(fizzOrBuzzCollector([3, 5, 7, 9]));   
console.log(fizzOrBuzzCollector([5, 15, 4]));     
console.log(fizzOrBuzzCollector([6, 10, 2, 15])); 
console.log(fizzOrBuzzCollector([2, 3, 5]));  