const n=new Date(),y=n.getFullYear(),m=n.getMonth();
const names=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
document.getElementById("title").textContent=n.toLocaleString("default",{month:"long",year:"numeric"});
const c=document.getElementById("cal");
names.forEach(x=>{let e=document.createElement("div");e.textContent=x;c.appendChild(e)});
let fd=new Date(y,m,1).getDay(),
days=new Date(y,m+1,0).getDate(),
k="gym-"+y+"-"+m,
s=JSON.parse(localStorage.getItem(k)||"[]");

for(let i=0;i<fd;i++){
 let e=document.createElement("div");
 c.appendChild(e);
}

function streak(){
 let a=[...s].sort((a,b)=>a-b),st=0;
 for(let i=a.length-1;i>=0;i--){
   if(i==a.length-1||a[i]==a[i+1]-1) st++;
   else break;
 }
 return st;
}

function upd(){
 document.getElementById("stats").textContent=
 "Gym Days: "+s.length+" / "+days+" | Current Streak: "+streak()+"🔥";
}

for(let d=1;d<=days;d++){
 let e=document.createElement("div");
 e.className="d";
 if(s.includes(d)) e.classList.add("on");
 e.innerHTML=d+(s.includes(d)?" ✔️":"");
 e.onclick=()=>{
   if(s.includes(d)) s=s.filter(x=>x!=d);
   else s.push(d);
   localStorage.setItem(k,JSON.stringify(s));
   location.reload();
 };
 c.appendChild(e);
}
upd();
