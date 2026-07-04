//window
//window.document
//console.log(window)
// "//console.dir(document.body)

//Methods (VVVVVVVimp)
//getElementById
// let a=document.getElementById("a");
// document.write(a.textContent);
// console.log(a)
// document.write(a.tagName);
// document.write(a.innerText);
// a.innerText="kaisan baaaaaaaa";
// b.innerHTML="<b> hiiiiiiiiiiiiiiiiiiii</b>";

//getElementsByClassNamea
//getElementsByTagName
//querySelector
//querySelectorAll
// https://img.magnific.com/free-photo/ai-technology-microchip-background-digital-transformation-concept_53876-124669.jpg?semt=ais_hybrid&w=740&q=80
//tagName
//innerText
//innerHTML
//src
//style
//value
//placeholder
//cssContent
//classList
// let img=document.getElementByID("k");
// img.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu0a597F5binXeX47IQHJ_U-LWxIM6I531pNGT-zzDDCDl6fOmueAbxzHU&s=10https://images.wallpapersden.com/image/wxl-the-table-of-death-ai-art_89377.jpg";
// let h=document.getElementByID("c");
// h.style.cssText="text-decoration="none;
// color:black;"
// let inp=document.getElementByID("a");
// inp.value="Aakash";
// let suj=document.getElementById("a");
// suj.style.color="red";

//QUERY SELECTOR
// let i=document.getElementsByID("a");
// document.write(i.setAttribute("href","https://www.facebook.com"));

// let a= document.querySelector("#img");
// document.write(a.getAttribute("alt"));
// document.write(a.setAttribute("src","https://tse1.mm.bing.net/th/id/OIP.WdUjooYsGw5I04qYSIKkswHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"));
// a.removeAttribute("src");
// let b1= document.querySelector("#b");
// document.write(b1.setAttribute("href","https://www.facebook.com"))

// let p=document.createElement("button");
// p.innerText="Click";
// let d=document.getElementById("d");d.prepend(p)
function calculateSum() {
   
    let qtycapp = document.getElementById("a").value;
    let qtyamer = document.getElementById("b").value;
    let qtyLatte = document.getElementById("c").value;
    let qtytea = document.getElementById("c").value;
   
    let pricecapp = 1000;
    let priceamer = 500;
    let priceLatte= 600;
    let pricetea=300;

  
    let total =
      (pricecapp* qtycapp) +
      (priceamer* qtyamer) +
      (priceLatte, qtyLatte)+(pricetea * qtytea);

  
    document.getElementById("total").value = total;
  }

   
    setInterval(calculateSum);
