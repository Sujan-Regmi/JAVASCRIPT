//document.write(Math.PI);
//Round,ceil,floor,trunc
// document.write(Math.ceil(4.6));
// document.write(Math.trunc(4.6));
// document.write(Math.max(100,20,90,70));
// document.write("<br>")
// document.write(Math.trunc(Math.random()*10));
// document.write(Math.sign(-4));

// let num = Number(prompt("Enter a number:"));
// let result=Math.sign(num);
// if(result==0) 
// {
//     alert("you entered 0");
// }
// else if(result==-1)
// {
//     alert("Your number is -ve");
// }
// else{
//     alert("Your number is +ve");
// }

// let n1=Number(prompt("Enter how many random number do you want:"));
// let n2=Number(prompt("Enter your range"));
// let c=Math.trunc(Math.random()*n2);
// for(i=1;i<=n1;i++)
// {
//     document.write(c);
//     document.write("<br>");
// }

// document.write(Math.pow(2,3));
// document.write(Math.cbrt(27));

//Array
// let a=[1,2,'Sujan',true,null,'abcd'];
// for(i=0;i<=5;i++)
// {
//     document.write("<ul>");
//      document.write("<li>",a[i],"</li>");
//       document.write("</ul>");
// }



// let b=new Array(1,2,10,45,90,70);
// document.write("<br>");
// document.write(b);

//ARRAY METHODS
// let c = ['Nepal', 'China', 'Usa', 'Australia', 'India', 'Pakistan'];
// let d=[1,20,222,45,444,890,888,7,77,777,6,6666];
// document.write(c.length);
// document.write("<br>");
// document.write(c.indexOf('China')); 
// document.write("<br>");
// document.write(c.lastIndexOf('Nepal'));
// document.write("<br>");
// document.write(c.includes(10));
// document.write("<br>");

//PUSH
// document.write(c.push("France"));
// document.write("<br>");
// document.write(c);
// document.write("<br>");
// document.write(c.pop());
// document.write("<br>");
// document.write(c);

//SHIFT AND UNSHIFT
// document.write(c.shift());
// document.write("<br>");
// document.write(c.unshift("Canada","Brazil"));
// document.write("<br>");
// document.write(c);

//JOIN
// document.write(c.join("+"));
// document.write("<br>");
// document.write(c.concat(d));
// document.write(typeof(c));
// document.write("<br>");
// let s=c.toString();
//  document.write(typeof(s));

// let c = ['Nepal', 'China', 'Usa', 'Australia', 'India', 'Pakistan'];
// let d=[1,20,222,45,444,890,888,7,77,777,6,6666];
// delete c[1];
// document.write(c);
//SLICE AND SPLICE
// document.write(c.slice(-5,-3));
//SPLICE
// e=c.splice(2,2,'Africa');
// document.write(e);
// document.write("<br>");
// document.write(c);

// e=c.splice(3,0,'Korea');
// document.write(c);

//SORT
// document.write(c.sort());
// document.write("<br>");
// document.write(d.sort());

// function cmp(a,b)
// {
//     return a-b;
// }
// document.write(d.sort(cmp));
// document.write("<br>");
// document.write(d[0]);

// let str = prompt("Enter a string:");
//  let first = str[0];
// let last = str[str.length - 1];
// document.write("First word is"  + first);
//  document.write("<br>");
// document.write("Last word is"   + last);

//TASK-TO-DO
let a = ['Nepal','India','Pakistan','America','Australia','Canada'];

//a
document.write(a);
document.write("<br>");

//b
document.write(a.length);
document.write("<br>");

//c
document.write(a[4]);
document.write("<br>");

//d
document.write(a.toString());
document.write("<br>");

//e
a.push("France");
document.write(a.length);
document.write("<br>");

//f
document.write(a.shift());
document.write("<br>");

//g
document.write(a.pop());
document.write("<br>");

//h
document.write(a.join("*"));
document.write("<br>");


//i
document.write(a.unshift("China"));
document.write("<br>");
















