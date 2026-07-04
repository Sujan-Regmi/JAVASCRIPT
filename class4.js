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
// let c= ["Nepal", "India", "Pakistan", "America", "Australia", "Canada"];

// document.write("Original Array:", countries +"<br>");

// document.write("Length:", countries.length +"<br>");

// document.write("5th Country:", countries[4] +"<br>");

// document.write("String:", countries.toString() +"<br>");

// countries.push("China");
// document.write("After Push:", countries +"<br>");
// document.write("New Length:", countries.length +"<br>");

// let first = countries.shift();
// document.write("Removed First:", first +"<br>");
// document.write(countries +"<br>");

// let last = countries.pop();
// document.write("Removed Last:", last +"<br>");
// document.write(countries +"<br>");

// document.write(countries.join("*"));

// countries.unshift("China");
// document.write(countries +"<br>");

// countries[2] = "Bhutan";
// document.write(countries +"<br>");

// countries.splice(2, 0, "Japan", "Korea", "Bangladesh");
// document.write(countries +"<br>");

// let removed = countries.splice(2, 2);
// document.write("Removed:", removed +"<br>");
// document.write(countries +"<br>");

// countries.splice(2, 1);
// document.write(countries +"<br>");

// let original = ["Nepal", "India", "Pakistan", "America", "Australia", "Canada"];
// let newArray = original.slice(2, 5);
// document.write("New Array:", newArray +"<br>");

// document.write("Reverse:", [...original].reverse() +"<br>");

// let numbers = [3, 0, 9, -5, -4, 1, 6, 20, 21, 19, 18, 4, 2];
// document.write(numbers +"<br>");

// let asc = [...numbers].sort((a, b) => a - b);
// let desc = [...numbers].sort((a, b) => b - a);

// document.write("Ascending:", asc +"<br>");
// document.write("Descending:", desc +"<br>");

// document.write("Reverse Numbers:", [...numbers].reverse() +"<br>");

// document.write("Max:", Math.max(...numbers) +"<br>");
// document.write("Min:", Math.min(...numbers) +"<br>");

// document.write("Nepal Exists?", original.includes("Nepal") +"<br>");
// let c= ["Nepal", "India", "Pakistan", "America", "Australia", "Canada"];
// function AB(a,b)
// {
//     return a.localeCompare(b)
// }
// document.write(c.sort(AB));

let a=[1,2,3,4,5,6,7,8,9,10];
sum=0;
// for(i of a)
// {
//     sum+=i;
// }
// document.write(sum);
for(i in a)
{
    sum+=a[i];
}
document.write(sum);















