// greatest among three numbers
let a =10;
let b = 20;
let c = 5;
if( a>b && a>c ){
    let msg = `${a} is greatest number`;
    console.log(msg);
}
else if( b>a && b>c ){
    let msg = `${b} is greatest number`;
     console.log(msg);
}
else{
    let msg = `${c} is greatest number`;
     console.log(msg);
}





// odd or even number
let n = 21;
if (n%2==0){
    let msg =`${n} is even number`;
    console.log(msg);
}
else{
let msg =`${n} is odd number`;
    console.log(msg);
}






// grade calculator
let grade= 89;
if (grade < 70){
    console.log("your grade is F");
}
 else if (grade >= 70 && grade < 80){
    console.log("your grade is C");
}
else if (grade >= 80 && grade < 90){
    console.log("your grade is B");
}
 else {
    console.log("your grade is A");
}





// temperature advisior
let temp = 29;
if (temp < 10){
    console.log("wear a heavy jacket");
}
 else if (temp >= 10 && temp < 20){
    console.log("A light sweater will do");
}
else if (temp >= 20 && temp < 30){
    console.log("Enjoy t-shirt weather" );
}
 else {
    console.log("It's hot! stay hydrated");
}
