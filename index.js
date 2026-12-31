q1
let multiArray=[[],[],[]];

q2
let multiArrayDimension=[
    [0,1,2,3],
    [1,0,1,2],
    [2,1,0,1]
];

q3
for(let i=1; i<=10; i++){
    console.log(i);
}

q4
let multiplicationTable=Number(prompt("write a number for multiplication"));
let multiplicationTableLength=Number(prompt("write a length for multiplication"));

document.write("Multiplication table of 2 Length 15");

for(let i=1; i<=multiplicationTableLength; i++){
    let answer=multiplicationTable*i;
    document.write(multiplicationTable+"x"+i+"="+answer+"</br>");
}

q5
let fruits=["apple","banana","mango","orange","strawberry"];

for(let i=0; i<fruits.length; i++){
    document.write(fruits[i]+"<br>");
}

for(let i=0; i<=4; i++){
    document.write("Element at index "+i+" is "+fruits[i]+"<br>");
}

q6
document.write("Counting"+"<br>");
for(let i=1; i<=15; i++){
    document.write(i+",");
}

document.write("Reverse Counting"+"<br>");
for(let i=10; i>=1; i--){
    document.write(i+",");
}

document.write("Even"+"<br>");
for(let i=0; i<=20; i++){
    if(i%2===0){
        document.write(i+",");
    }
}

document.write("Odd"+"<br>");
for(let i=0; i<=20; i++){
    if(i%2!==0){
        document.write(i+",");
    }
}

document.write("Series: "+"<br>");
for(let i=2; i<=20; i+=2){
    document.write(answer+"K");
}

q7
let A=["cake","apple pie","cookie","chips","patties"];
let userSearch=prompt("search bakery item");
let found=false;

for(let i=0; i<=4; i++){
    if(A[i]===userSearch){
        document.write( A[i]+"is available at index"+i+"in our bakery");
        found=true;
        break;
    }
}
if(found===false){
    document.write("We are sorry.pastry is not available in our bakery");
}

q8
let A=[24,53,78,91,12];
let largest=A[0];

for(let i=1; i<=4; i++){
    if(A[i] > largest){
        largest=A[i];
    }
}
console.log("Largest Number: ",largest);

q9
let A=[24,53,78,91,12];
let smallest=A[0];

for(let i=1; i<=4; i++){
    if(A[i] < smallest){
        smallest=A[i];
    }
}
console.log("The smallest Number: ",smallest);

q10
for(let i=5; i<=100; i+=5){
    document.write(i+",");
}
