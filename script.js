const slidesInner = document.getElementById('slidesInner');
const dots = Array.from(document.querySelectorAll('.dot'));
const total = 3;
let index = 0;
let isAnimating = false;

function goTo(i){
  if (isAnimating || i < 0 || i >= total) return;
  isAnimating = true;
  index = i;
  slidesInner.style.transform = `translateY(-${index * 100}vh)`;
  updateDots();
  setTimeout(()=> isAnimating = false, 800);
}

function updateDots(){
  dots.forEach(d=>d.classList.remove('active'));
  const active = dots.find(d => +d.dataset.index === index);
  if(active) active.classList.add('active');
}

document.getElementById('heartTo2').addEventListener('click', ()=> goTo(1));
document.getElementById('nextBtn').addEventListener('click', ()=> goTo(2));
document.getElementById('prevBtn').addEventListener('click', ()=> goTo(0));
dots.forEach(d => d.addEventListener('click', ()=> goTo(+d.dataset.index)));

let wheelTimeout = null;
window.addEventListener('wheel', (e)=>{
  if (isAnimating) return;
  if (wheelTimeout) return;
  if (e.deltaY > 20) goTo(Math.min(total-1, index + 1));
  else if (e.deltaY < -20) goTo(Math.max(0, index - 1));
  wheelTimeout = setTimeout(()=> wheelTimeout=null, 200);
}, {passive:true});

window.addEventListener('keydown', (e)=>{
  if (e.key === 'ArrowDown' || e.key === 'PageDown') goTo(Math.min(total-1, index+1));
  if (e.key === 'ArrowUp' || e.key === 'PageUp') goTo(Math.max(0, index-1));
});

let startY = 0;
window.addEventListener('touchstart', (e)=> { startY = e.touches[0].clientY; }, {passive:true});
window.addEventListener('touchend', (e)=> {
  const endY = e.changedTouches[0].clientY;
  const dy = startY - endY;
  if (Math.abs(dy) < 40) return;
  if (dy > 0) goTo(Math.min(total-1, index+1));
  else goTo(Math.max(0, index-1));
}, {passive:true});
