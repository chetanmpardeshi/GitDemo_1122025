//1. Find the Maximum and Minimum in an Array

let arr = [5,3,9,10,7,12];
let min = arr[0];
let max = arr[0];

for(let i=0; i<arr.length; i++)
{
    if(arr[i]>max) max = arr[i];
    if(arr[i]<min) min = arr[i];
}
console.log(arr);
console.log("Minimum number is : " +min);
console.log("Maximum number is : " +max);