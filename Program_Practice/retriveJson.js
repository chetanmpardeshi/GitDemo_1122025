const data = require('./demo.json');
console.log(data);

console.log(data[0].name);
console.log(data[0].address.city);
console.log(data[1].name);
console.log(data[1].address.pincode);
console.log(data[2].skills[1]);
console.log(data[2].skills[2]);

for(const user of data)
{
    if(user.name === "User2")
    console.log(`Name: ${user.name}, Age: ${user.age}`);
}
