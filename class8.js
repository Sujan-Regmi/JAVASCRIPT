// let str="suj is my name.SUJ suj Suj sUj.Suj is suj none your suj.";
// let pat=/suj/gi;
// //test-if match gives true else false.
// console.log(pat.test(str));
//exec - gives the index of every match
// console.log(pat.exec(str));

//search - if found gives the index of 1st match else gives -1.
// console.log(str.search(pat))
//replace 
// console.log(str.replace(pat,"nepal"))

//match - gives the string if match else give null 
// console.log(str.match(pat))

//split - it converts string into array.

let num="+977-9864402690";
let pat=/^\+977\-9[7-8]\d{8}$/;
if(!pat.test(num))
{
    alert("mismatch");
}
else {
    alert("welcome");
}