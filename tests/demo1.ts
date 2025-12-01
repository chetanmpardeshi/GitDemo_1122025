let message1 : string = "Hello TypeScript";
message1 = "bye";
console.log(message1);
let age1:number = 20;
console.log(age1);
let isActive : boolean = false;
let numbers1 : number[] = [1,2,3];

let data : any = "this could by anything";
data:42;

function add1(a:number,b:number): number
{
    return a+b;
}
add1(3,4);

let user1: {name:string, age3:number, location:string}={name:"Bob", age3:34, location:"aaa"}

user1.location = "pune"