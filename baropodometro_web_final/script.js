const rects=[...document.querySelectorAll(".sensors rect")];
const boxes=[];
const grid=document.getElementById("sensorGrid");
for(let i=0;i<32;i++){const b=document.createElement("span");grid.appendChild(b);boxes.push(b)}
let timer=null;
const startBtn=document.getElementById("startBtn");
const stopBtn=document.getElementById("stopBtn");

function level(v){
  if(v < 30) return "level-low";
  if(v < 55) return "level-med";
  if(v < 78) return "level-high";
  return "level-critical";
}
function update(){
  const values=rects.map((_,i)=>{
    const pos=i%16;
    const row=Math.floor(pos/3);
    const base=[38,48,63,57,48,36][Math.min(row,5)];
    const variation=(Math.random()-0.5)*42;
    return Math.max(5,Math.min(100,base+variation));
  });
  rects.forEach((r,i)=>{
    r.classList.remove("level-low","level-med","level-high","level-critical","hot");
    r.classList.add(level(values[i]));
    if(values[i]>=78) r.classList.add("hot");
  });
  boxes.forEach((b,i)=>{
    b.className="";
    if(values[i]>10)b.classList.add("on");
    if(values[i]>=65)b.classList.add("hot");
    if(values[i]>=85)b.classList.add("critical");
  });

  const active=values.filter(v=>v>10).length;
  const max=Math.max(...values);
  const avg=values.reduce((a,b)=>a+b,0)/values.length;
  const left=values.slice(0,16).reduce((a,b)=>a+b,0);
  const right=values.slice(16).reduce((a,b)=>a+b,0);
  const total=left+right;
  const lp=Math.round(left/total*100),rp=100-lp;

  document.getElementById("maxPressure").innerHTML=max.toFixed(1)+" <small>kPa</small>";
  document.getElementById("avgPressure").innerHTML=avg.toFixed(1)+" <small>kPa</small>";
  document.getElementById("leftPercent").innerHTML=lp+" <small>%</small>";
  document.getElementById("rightPercent").innerHTML=rp+" <small>%</small>";
  document.getElementById("activeText").textContent=active+" / 32 activos";
  document.getElementById("progress").style.width=(active/32*100)+"%";
  document.getElementById("leftBar").style.width=lp+"%";
  document.getElementById("rightBar").style.width=rp+"%";
  document.getElementById("leftBalance").textContent=lp+"%";
  document.getElementById("rightBalance").textContent=rp+"%";
}
startBtn.addEventListener("click",()=>{
  startBtn.disabled=true;stopBtn.disabled=false;update();timer=setInterval(update,700);
});
stopBtn.addEventListener("click",()=>{
  clearInterval(timer);timer=null;startBtn.disabled=false;stopBtn.disabled=true;
  rects.forEach(r=>r.classList.remove("level-low","level-med","level-high","level-critical","hot"));
  boxes.forEach(b=>b.className="");
  document.getElementById("maxPressure").innerHTML='0.0 <small>kPa</small>';
  document.getElementById("avgPressure").innerHTML='0.0 <small>kPa</small>';
  document.getElementById("activeText").textContent="0 / 32 activos";
  document.getElementById("progress").style.width="0%";
});
