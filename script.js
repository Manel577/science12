
const sevenclick=document.getElementById("seven");
const second=document.getElementById("smallborder");
const eight=document.getElementById("eight");
const nine=document.getElementById("nine");
const one=document.getElementById("one");
const two=document.getElementById("two");
const three=document.getElementById("three");
const four=document.getElementById("four");
const five=document.getElementById("five");
const six=document.getElementById("six");
const point2=document.getElementById("point2");
const addition=document.getElementById("addition");
const soustraction=document.getElementById("soustraction");
const multiplication=document.getElementById("multi");
const c=document.getElementById("c");
const equal2=document.getElementById("equal2");
const ZERO=document.getElementById("ZERO");
const division=document.getElementById("divi")
const mod=document.getElementById("mod");
let table=[];
 



sevenclick.addEventListener("click",function() {
    second.textContent+="7";
    table.push(7);
});

eight.addEventListener("click",function() {
    second.textContent +="8";
    table.push(8);
});

one.addEventListener("click",function() {
    second.textContent+="1";
    table.push(1);
    
});
two.addEventListener("click",function() {
    second.textContent+="2";
    table.push(2);
    
});
three.addEventListener("click",function() {
    second.textContent+="3";
    table.push(3);
    
});
four.addEventListener("click",function() {
    second.textContent+="4";
    table.push(4);
    
});
five.addEventListener("click",function() {
    second.textContent+="5";
    table.push(5);
    
});
six.addEventListener("click",function() {
    second.textContent+="6";
    table.push(6);
    
});
nine.addEventListener("click",function() {
    second.textContent+="9";
    table.push(9);
    
    
});

addition.addEventListener("click",function() {
    second.textContent+="+";
    table.push("+");
});
 

multiplication.addEventListener("click",function() {
    second.textContent+="×";
    table.push("×");
    
});
soustraction.addEventListener("click",function() {
    second.textContent+="-";
    table.push("-");
    
});
division.addEventListener("click",function() {
    second.textContent+="÷";
    table.push("÷");
    
    
});
point2.addEventListener("click",function() {
    second.textContent+=".";
    table.push(".");
    
});

ZERO.addEventListener("click",function() {
    second.textContent="0";
    table.push(0);
    
});
mod.addEventListener("click",function() {
    second.textContent+="%";
    table.push("%");
    
});

equal2.addEventListener("click",function() {
    second.textContent+="=";
    if(table.includes("+")){
       sum=0;
       len=table.length;
       for(let i = 0; i <  len; i++){
          if(typeof table[i]=="number"){
              sum=sum+table[i];
           }
        }
    
        second.textContent += sum;
    }
    if(table.includes("-")) {
        let len = table.length;
        let sous = table[0];
        for(let i = 1; i < len; i++){
          if(typeof table[i]=="number"){
             sous = sous - table[i];
            }
        }
        second.textContent += sous;
    }
    if(table.includes("×")) {
        let len = table.length;
        let muLtip = 1;
        for(let i = 0; i < len; i++){
          if(typeof table[i]=="number"){
             muLtip=muLtip*table[i];
            }
        }
        second.textContent += muLtip;
    }
    if(table.includes("÷")) {
        let len = table.length;
        let divi = 1;
        for(let i = 0; i < len; i++){
          if(typeof table[i]=="number"){
            if(table[i]!=0 ){
             divi=divi/table[i];}
            else {
                second.textContent("ERROR");
            }
        }
        }
        second.textContent += divi;
    }
    if(table.includes("%")) {
        let len = table.length;
        let mo = table[0];
        for (let i = 1; i <= len; i++) {
          if(typeof table[i]=="number"){
            if(table[i]!= 0) {
               mo=mo%table[i]; }
            else  {
                second.textContent("ERROR");
            }
            }
        }
        second.textContent += mo;
    
    }
    c.addEventListener("click" , function() {
        second.textContent="";
    });
    
});



    
    




    
    










     