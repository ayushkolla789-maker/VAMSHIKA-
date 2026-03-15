```javascript
let count=0;

let interval=setInterval(function(){

count++;

document.getElementById("count").innerText=count+"%";

if(count>=100){

clearInterval(interval);

document.getElementById("loader").style.display="none";

document.getElementById("main").style.display="block";

startTyping();

}

},40);


function startTyping(){

let text1="VAMSHIKA";

let i=0;

let typing1=setInterval(function(){

document.getElementById("vamshika").innerHTML+=text1.charAt(i);

i++;

if(i>=text1.length){

clearInterval(typing1);

setTimeout(typeLast,700);

}

},200);

}


function typeLast(){

let text2="THATIPAMULA";

let j=0;

let typing2=setInterval(function(){

document.getElementById("thatipamula").innerHTML+=text2.charAt(j);

j++;

if(j>=text2.length){

clearInterval(typing2);

}

},200);

}
```
