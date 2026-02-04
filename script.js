const loader=document.getElementById("loader");
const music=document.getElementById("music");

function revealButtons(id){
  setTimeout(()=>{
    const b=document.querySelector(`#s${id} .buttons`);
    if(b) b.classList.add("show");
  },2500);
}
revealButtons(1);

function nextScene(n){
  loader.style.display="flex";
  setTimeout(()=>{
    document.getElementById(`s${n}`).classList.remove("active");
    document.getElementById(`s${n+1}`).classList.add("active");
    loader.style.display="none";
    revealButtons(n+1);
  },1800);
}

function startMusic(){
  music.play();
  nextScene(3);
}

function yes(){
  document.getElementById("s6").classList.remove("active");
  document.getElementById("s7").classList.add("active");
}

function no(){
  document.getElementById("s6").classList.remove("active");
  document.getElementById("s8").classList.add("active");
}

function openImg(img){
  modalImg.src=img.src;
  imgModal.style.display="flex";
}
function closeImg(){
  imgModal.style.display="none";
}

setInterval(()=>{
  const h=document.createElement("div");
  h.className="heart";
  h.innerText="💗";
  h.style.left=Math.random()*100+"vw";
  h.style.animationDuration=(15+Math.random()*10)+"s";
  document.body.appendChild(h);
  setTimeout(()=>h.remove(),25000);
},1800);





