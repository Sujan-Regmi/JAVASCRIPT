// for(i=1;i<=10;i++)
// {
//     document.write("Sujan");
//      document.write("<br>");

// }
// i=1;
// while(i<=10)
// {
//     document.write("Sujan");
//      document.write("<br>");
//      i++;
// }
// i=1;
// do
// {
//     document.write("Sujan");
//      document.write("<br>");
//      i++;
// }while(i<=10);

// var a=Number(prompt("Enter a number:"));
// count=0;
// while(a!=0)
// { 
//     a=Math.floor(a/10);
//   count++;
// }
// document.write(count);

// var a=Number(prompt("Enter a number:"));
// sum=0;
// while(a!=0)
// {  
//     rem=a%10;
//     sum=sum+rem;
//     a=Math.floor(a/10);
// }
// document.write(sum);

//MULTIPLICATION FOR A GIVEN NUMBER
// num = prompt("Enter a number:");
// limit = prompt("Enter the limit:");
// for (let i = 1; i <= limit; i++) 
// {
//     document.write(num + " x " + i + " = " + (num * i) + "<br>");
// }
//DATE METHODS
// const time=new Date();
// document.write(time);
// document.write("<br>");
// hr=time.getHours();
// document.write(hr);
// min=time.getMinutes();
// document.write(min);
// sec=time.getSeconds();
// document.write(sec);
// month=time.getMonth();
// document.write(month);
// ms=time.getMilliseconds();
// document.write(ms);
//TIME

function clock()
{
    const time=new Date();
    let hr=time.getHours();
    let min=time.getMinutes();
    let sec=time.getSeconds();
    let meri="AM"; 
    if(hr>=12)
    {
        meri="PM";
        hr=hr-12;
    }
    if(hr==0)
    {
        hr=12;
    }
    if(min<10)
    {
        min="0"+min;
    }
    if(sec<10)
    {
        sec="0"+sec;
    }
    let ghadi=hr+":"+min+":"+sec+" "+meri;
    document.getElementById('clock').innerHTML=ghadi;
}
clock();
setInterval(clock,1000);