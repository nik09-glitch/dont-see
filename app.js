const TOTAL_DAYS=60;
const DAILY_MISSIONS=[
["Study","Study one Java concept for 45 minutes and write a tiny example.","45–60 minutes"],
["Study","Solve one new DSA problem. Try it yourself before checking hints.","45–90 minutes"],
["Study","Revise a topic you already learned and explain it aloud.","30–45 minutes"],
["Study","Read 5–10 pages of a useful book or technical guide.","20–40 minutes"],
["Play","Play a sport or a physical game you enjoy.","30–60 minutes"],
["Play","Go outside and play badminton, football, cricket or another game.","30–60 minutes"],
["Explore","Visit a nearby park, library, museum or interesting local place.","Plan a safe, affordable outing"],
["Explore","Take a different walking route and explore somewhere new nearby.","30–60 minutes"],
["Connect","Have a proper conversation with a friend or family member, without scrolling.","15–30 minutes"],
["Create","Make something small: a sketch, a webpage, a useful note or a mini project.","30–60 minutes"],
["Move","Go for a brisk walk or cycle at a comfortable pace.","20–40 minutes"],
["Reset","Clean and organise one part of your room or workspace.","20–30 minutes"],
["Skill","Practise a practical skill you want to improve.","30–45 minutes"],
["Nature","Spend some time outdoors and notice your surroundings.","20–30 minutes"],
["Plan","Plan one enjoyable, realistic outing or activity for an upcoming free day.","15–20 minutes"]
];
const SIDE_MISSIONS=[
"Complete a focused two-hour DSA session: attempt problems, debug and review.",
"Build a useful feature for your personal project over two focused hours.",
"Study Java deeply for two hours and write practice programs.",
"Spend two hours learning a web-development topic and build a small page.",
"Revise five previously solved DSA problems, then solve one related problem.",
"Study computer networks for two hours and make a one-page summary.",
"Learn SQL basics for two hours and practise queries.",
"Read and understand a small part of an open-source project's code.",
"Create a small project from scratch in a two-hour focused session.",
"Study one difficult topic for two hours, with breaks, and explain it in your own words.",
"Spend two hours on a practical non-screen skill or hobby you want to develop.",
"Plan and complete a safe, low-cost half-day local exploration (travel time included if feasible)."
];
const FOOD=[
"Include a bowl of dal or another pulse in a meal.",
"Have a fruit today, such as a banana, guava or seasonal fruit.",
"Include curd or milk if it suits you.",
"Add a handful of peanuts or roasted chana as a snack.",
"Include a serving of vegetables with a meal.",
"Have a balanced meal with a staple, a protein source and vegetables.",
"Drink water regularly through the day.",
"Include chana, rajma, beans or another pulse in a meal.",
"Eat your meals at reasonably regular times; avoid skipping just because you are busy.",
"Add a seasonal fruit or vegetable to what you already eat."
];
const KEY="sixtyDayProgress_v2",today=new Date();today.setHours(0,0,0,0);
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const label=d=>d.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{startDate:key(today),days:{}}}catch{return{startDate:key(today),days:{}}}}
let data=load(),selected=key(today);
function save(){localStorage.setItem(KEY,JSON.stringify(data))}
function date(s){let[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)}
function number(k){return Math.floor((date(k)-date(data.startDate))/86400000)+1}
function record(k){if(!data.days[k]){let seed=[...k].reduce((a,c)=>a+c.charCodeAt(0),0),n=number(k);data.days[k]={mission:(seed+n*7)%DAILY_MISSIONS.length,side:(seed+n*11)%SIDE_MISSIONS.length,food:(seed+n*13)%FOOD.length,main:false,push:false,foodDone:false,sideDone:false};save()}return data.days[k]}
function complete(r){return r.main&&r.push&&r.foodDone}
function render(){let r=record(selected),n=number(selected),m=DAILY_MISSIONS[r.mission],done=complete(r);
document.getElementById('dayTitle').textContent=`Day ${n} of ${TOTAL_DAYS}`;document.getElementById('dateText').textContent=label(date(selected));
document.getElementById('mainCategory').textContent=m[0];document.getElementById('mainTask').textContent=m[1];document.getElementById('mainHint').textContent=`Suggested time: ${m[2]}. Adjust it to your day.`;
document.getElementById('foodTask').textContent=FOOD[r.food];document.getElementById('sideTask').textContent=SIDE_MISSIONS[r.side];
[['mainCheck','main'],['pushCheck','push'],['foodCheck','foodDone'],['sideCheck','sideDone']].forEach(([id,f])=>document.getElementById(id).checked=!!r[f]);
let c=document.getElementById('completion');c.textContent=done?(r.sideDone?"Day complete + side mission conquered.":"Daily goals complete. Side mission is a bonus."):"Complete the daily mission, activity and food focus to mark today complete. Side mission is a bonus.";c.classList.toggle('done',done);
let count=Object.entries(data.days).filter(([k,v])=>number(k)>=1&&number(k)<=60&&complete(v)).length,p=Math.round(count/60*100);
document.getElementById('progressText').textContent=`${count} / 60 days`;document.getElementById('percent').textContent=p+'%';document.getElementById('progressBar').style.width=p+'%';document.getElementById('streakText').textContent=`${count} fully completed ${count===1?'day':'days'} so far.`;
grid();}
function grid(){let g=document.getElementById('daysGrid');g.innerHTML='';for(let i=0;i<60;i++){let d=date(data.startDate);d.setDate(d.getDate()+i);let k=key(d),r=data.days[k],b=document.createElement('button');b.className='day';b.textContent=i+1;if(k===selected)b.classList.add('current');if(r&&complete(r))b.classList.add('done');else if(r&&(r.main||r.push||r.foodDone||r.sideDone))b.classList.add('partial');if(d>today)b.disabled=true;b.title=label(d);b.onclick=()=>{selected=k;render()};g.appendChild(b)}}
function update(field,value){record(selected)[field]=value;save();render()}
[['mainCheck','main'],['pushCheck','push'],['foodCheck','foodDone'],['sideCheck','sideDone']].forEach(([id,f])=>document.getElementById(id).addEventListener('change',e=>update(f,e.target.checked)));
render();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
