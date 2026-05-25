const myPlay = document.getElementById("playMusic");
const myAudio = document.getElementById("myAudio");
myPlay.addEventListener('click', ()=>{
  myAudio.play();
});