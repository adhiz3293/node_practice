// TODO: return "Even" or "Odd"
function checkEvenOdd(num) {
  if(num % 2 ===0){
    return "Even"
  }
  else {
    return "Odd"
  }
}

console.log(checkEvenOdd(4)); // Even
console.log(checkEvenOdd(7)); // Odd

// reverse without array

function reverse(str){
let reversestr=""
for(i=str.length-1;i>=0;i--){
reversestr +=str[i]
}
return reversestr
}
console.log(reverse("aadhi"));

// TODO: count vowels in the string
function countVowels(str) {
  let count=0
  const vowels="aeiou"

  for(let i=0;i<str.length;i++){
  if(vowels.includes(str[i].toLowerCase())){
    count ++;
  }
  }
  return count
}

console.log(countVowels("javascript")); // 3

// TODO: return largest number
function findLargest(arr) {
    let max=arr[0]
  for(let i=0;i<arr.length-1;i++){
    if(arr[i]>max){
        max=arr[i]
    }
  }
  return max;
}

console.log(findLargest([2, 9, 14, 4, 16 ])); 

function secfindLargest(arr) {
let newarr=[...new Set(arr)]
newarr.sort((a,b)=>b-a)
return newarr[1]
}

console.log(findLargest([2, 9, 1, 4, 16 ])); 

// TODO: remove duplicate values
function removeDuplicates(arr) {
 return [...new Set(arr)];
}

console.log(removeDuplicates([1,2,2,3,4,4])); // [1,2,3,4]

function removeDuplicates(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result;
}
