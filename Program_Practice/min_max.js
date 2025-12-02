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

//2. Find the second/third highest number
let arr1 = [10,25,15,40,30];
let first=-Infinity;
let second=-Infinity;
let third=-Infinity;

for(let num of arr1)
{
    if(num > first)
    {
        second=first;
        third=second;
        first=num;

    }else if(num > second && num < first)
    {
        second=num;
    }
    else if(num > third && num < second)
    {
        third=num;        
    }
}
console.log("first highest", first);
console.log("Second Highest", second);
console.log("Third Highest", third);


//3 .remove the duplicate from array
let arr3 = [1,2,3,2,4,1,5];
let unique=[];
let found=false;

for(let i=0; i<arr3.length; i++)
{
    for(let j=0; j<unique.length; j++)
    {
        if(arr[i]===unique[j])
        {
            found=true;
            break;
        }
    }
    if(!found)
    {
        unique[unique.length]=arr[i];
    }
}
console.log("Original Array:", arr);
console.log("Unique Array:", unique);

//4.check if two arrays are equal

let arr4=[5,6,7];
let arr5=[5,6,7];
let isequal = true;
if(arr4.length!==arr5.length)
{
    isequal=false;
}else{
    for(let i=0; i<arr4.length; i++)
    {
        if(arr4[i]!==arr5[i])
        {
            isequal=false;
            break;
        }
    }
}
console.log("Arrays are equal:", +isequal);

//5. Reverse an Array (Without Built-in Function)

let arr6=[8,9,3,7,12,3,4,2,10];
let reversed=[];

for(let i=arr6.length-1; i>=0; i--)
{
	reversed.push(arr6[i]);
}
console.log("reversed array is : " + reversed)

//6. Find the Sum of Array Elements

let arr7 = [15,98,32,75,59];
let sums = 0;

for(let num of arr7)
{
	sums += num;
}
console.log("Sum of array : ", sums);

//7. Find the Missing Number in an Array
let arr8 = [1,2,3,5,6]
let n = arr8.length+1
let totalF= (n * (n+1))/2;
let sum = 0;

for(let num of arr8)
{
	sum+=num;
}
let missing = totalF - sum;
console.log("missing number is: " +missing);


//Ascending / descending order of array
let arr9 = [3,5,2,8,6,1,4,7];
for(let i=0; i<arr9.length; i++)
{
    for(let j=i+1; j<arr9.length; j++)
    {
        if(arr9[i]>arr9[j])
        {
            let temp = arr9[i];
            arr9[i]=arr9[j];
            arr9[j]=temp;
        }
    }
}
console.log("Asscending array: " + arr9);
for(let i=0; i<arr9.length; i++)
{
    for(let j=i+1; j<arr9.length; j++)
    {
        if(arr9[i]<arr9[j])
        {
            let temp = arr9[i];
            arr9[i]=arr9[j];
            arr9[j]=temp;
        }
    }
}
console.log("Descending array: " + arr9);   

//Ascending / descending order of array
let arr11 = [3,5,2,8,6,1,4,7];
//Ascending / descending order of array
let arr12 = [3,5,2,8,6,1,4,7];