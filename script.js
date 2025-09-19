var a = 5;
let b ="Hello";
const c =10;

console.log(a,b,c);

let age=25;

if (age >=18){
    console.log("Adult");
} else{
    console.log("Minor")
}
//loops
for(let i =0; i<5; i++){
    console.log(i);
}
while(age<30){
    console.log("still young");
    age++;
}
nums=[1, 2,3,4,5];
nums.forEach(num=> console.log(num));

console.log(nums.map(num=>num*2));
console.log(nums.filter(num=>num%2===0));
console.log(nums.reduce((acc,num) => acc + num,0));
//exception handling
try{
    throw new error("An error occured");
}
catch (e) {
    console.error(e.message);
}
finally{
    console.log("Execution completd");
}
//function with template literals
function greet(name){
    console.log('Hello,${name}!');

}
greet("Alice");

let person='hello{name}',welcome;
console.log('${person},welcome to the problem!');

// Arrow function
const add=(x,y) => x+y;
console.log(add(3,4));

//schedulers
setTimeout(function(){
    console.log("This runs every 3 seconds");
},3000);

setInterval(function(){
    console.log("This runs every 2 seconds");
},2000);

//callback function 

function doHomework(subject,callback) {
    console.log(`Starting my ${subject} homework.`);
    callback();
}
doHomework("math",function() {
    console.log("Finished my math homework.");
});





































