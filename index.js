const num1 = document.getElementById("myNum1");
const num2 = document.getElementById("myNum2");
const num3 = document.getElementById("myNum3");
const num4 = document.getElementById("myNum4");
const num5 = document.getElementById("myNum5");
const num6 = document.getElementById("myNum6");
const num7 = document.getElementById("myNum7");
const num8 = document.getElementById("myNum8");
const num9 = document.getElementById("myNum9");
const num0 = document.getElementById("myNum0");
const numReset = document.getElementById("myReset");
const mySubmitPass = document.getElementById("mySubmit");
const myPass ="0426";
const myDisplay = document.getElementById("myDisplay");
const myKeys = document.querySelectorAll(".button");

myKeys.forEach(button=>{
  button.addEventListener('click', ()=>{
    myDisplay.value+=button.value;
  });
});

mySubmitPass.addEventListener('click',()=>{
 if(myDisplay.value==myPass){
   window.location.href="home.html";
 }
 else{
   alert("Please try again po bebi:(");
   myDisplay.value="clear()";
   myDisplay.placeholder="hint: when mo ako sinagot";
 };
});
