/* ============================= */
/* GLOBAL VARIABLES */
/* ============================= */

const music = document.getElementById("bgMusic");
let musicTimeout;

let score = 0;
let current = 0;
let familyIndex = 0;
let funnyIndex = 0;
let noHoverCount = 0;

/* ============================= */
/* COMMON PAGE SWITCH */
/* ============================= */

function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

/* ============================= */
/* MUSIC CONTROL */
/* ============================= */

function playMusic(file, volumeLevel = 0.7){

music.pause();
music.currentTime = 0;
music.src = "music/" + file;

music.volume = volumeLevel;   // control loudness

music.play();

clearTimeout(musicTimeout);
musicTimeout = setTimeout(()=>{
music.pause();
},65000);   // 1 minute 5 seconds
}


/* ============================= */
/* PASSWORD */
/* ============================= */

password.addEventListener("keydown", function(e){
if(e.key === "Enter"){
unlock();
}
});

function unlock(){
if(password.value === "2519"){
showPage("page2");
}else{
error.innerText = "Think again 💭";
}
}

/* ============================= */
/* NO BUTTON FLY 5 TIMES */
/* ============================= */

const noBtn = document.getElementById("noBtn");

if(noBtn){
noBtn.addEventListener("mouseenter", ()=>{
if(noHoverCount < 5){
noBtn.style.position = "absolute";
noBtn.style.top = Math.random()*80 + "%";
noBtn.style.left = Math.random()*80 + "%";
noHoverCount++;
}else{
noBtn.style.display = "none";
}
});
}

/* ============================= */
/* READY PAGE */
/* ============================= */

function goToReady(){
showPage("pageReady");
}

/* ============================= */
/* QUIZ */
/* ============================= */

const questions = [
{q:"First meet?",o:["Aug 17","Aug 18","Aug 16","Aug 19"],a:0},
{q:"Fav colour?",o:["Red","Blue","Pink","Maroon"],a:0},
{q:"Fav dish?",o:["Bisibelebath","Chicken Biriyani","Kabab","Leg Roast"],a:3},
{q:"Fav attire?",o:["Saree","Jeans","Kurti","Chudidhar"],a:0},
{q:"Bestfriend?",o:["Bindhu","Roza","Varshini","Vikram"],a:3}
];

function startQuiz(){
score = 0;
current = 0;
showPage("pageQuiz");
loadQuestion();
}

function loadQuestion(){
if(current >= questions.length){
showResult();
return;
}

let q = questions[current];
document.getElementById("question").innerText = q.q;

let optionsDiv = document.getElementById("options");
optionsDiv.innerHTML = "";

q.o.forEach((opt,i)=>{
let btn = document.createElement("button");
btn.innerText = opt;
btn.onclick = function(){
checkAns(i);
};
optionsDiv.appendChild(btn);
optionsDiv.appendChild(document.createElement("br"));
});
}

function checkAns(i){
if(i === questions[current].a){
score++;
}
current++;
loadQuestion();
}

function showResult(){
showPage("pageResult");

let resultText = document.getElementById("resultText");
let punishmentBox = document.getElementById("punishmentBox");
punishmentBox.innerHTML = "";

if(score === 5){
resultText.innerText = "5/5 ❤️ You know me so well! Proud of you!";
confetti({particleCount:200,spread:100});
}
else if(score === 4){
resultText.innerText = "4/5 😢 Why did you miss it?";
}
else{
resultText.innerText = score + "/5 😈 You need punishment!";

let punishments = [
"Plan a surprise date 💐",
"Cook my favourite dish 🍽️",
"Buy me chocolates 🍫"
];

let count = score === 3 ? 1 : score === 2 ? 2 : 3;

for(let i=0;i<count;i++){
punishmentBox.innerHTML += "<p>" + punishments[i] + "</p>";
}
}
}

/* ============================= */
/* MEMORIES */
/* ============================= */

const memoryFiles = [
"Oct_04.jpeg","Nov_23.jpeg","Nov_24.jpeg","Nov_28.jpeg","Nov_30.jpeg",
"Dec_03.jpeg","Dec_14.jpeg","Dec_26.jpeg","Dec_31.jpeg",
"Jan_01.jpeg","Jan_06.jpeg","Jan_15.jpeg","Jan_26.jpeg","Jan_29.jpeg","Feb_01.jpeg"
];

function goToMemories(){
showPage("pageMemories");
playMusic("2.mp3");

let dateButtons = document.getElementById("dateButtons");
dateButtons.innerHTML = "";

memoryFiles.forEach(file=>{
let btn = document.createElement("button");
btn.innerText = file.replace(".jpeg","");
btn.onclick = function(){
document.getElementById("memoryImage").src = "images/" + file;
};
dateButtons.appendChild(btn);
});
}

/* ============================= */
/* FAMILY SLIDESHOW */
/* ============================= */

const families = [
"family1.jpeg","family2.jpeg","family3.jpeg","family4.jpeg",
"family5.jpeg","family6.jpeg","family7.jpeg","family8.jpeg"
];

function startFamily(){
showPage("pageFamily");
playMusic("3.mp3");
familyIndex = 0;
showFamily();
}

function showFamily(){
if(familyIndex >= families.length){
setTimeout(startFunny,1500);
return;
}

let img = document.getElementById("familyImg");
img.style.opacity = 0;

setTimeout(()=>{
img.src = "images/" + families[familyIndex];
img.style.opacity = 1;
familyIndex++;
},500);

setTimeout(showFamily,1500);
}

/* ============================= */
/* FUNNY SLIDESHOW */
/* ============================= */

const funnies = [
"funny1.jpeg","funny2.jpeg","funny3.jpeg","funny4.jpeg",
"funny5.jpeg","funny6.jpeg","funny7.jpeg","funny8.jpeg"
];

function startFunny(){
showPage("pageFunny");
playMusic("4.mp3");
funnyIndex = 0;
showFunny();
}

function showFunny(){
if(funnyIndex >= funnies.length){
setTimeout(goToFinal,1500);
return;
}

let img = document.getElementById("funnyImg");
img.style.opacity = 0;

setTimeout(()=>{
img.src = "images/" + funnies[funnyIndex];
img.style.opacity = 1;
funnyIndex++;
},500);

setTimeout(showFunny,1500);
}

/* ============================= */
/* FINAL PAGE */
/* ============================= */

function goToFinal(){
showPage("pageFinal");
playMusic("1.mp3", 1.0);  // full volume
typeFinalSequence();
startCountdown();
}

/* ============================= */
/* FINAL TYPING SEQUENCE */
/* ============================= */

const leftLines = [
"You are my today.",
"You are my tomorrow.",
"You are my forever.",
"You are my happiness.",
"You are my peace."
];

const rightLines = [
"Our wedding will be magical.",
"Two souls becoming one.",
"A lifetime of love begins.",
"A new journey together.",
"Forever starts that day ❤️"
];

function typeFinalSequence(){
let left = document.getElementById("finalLeft");
let right = document.getElementById("finalRight");

left.innerHTML = "";
right.innerHTML = "";

let i = 0;

let leftInterval = setInterval(()=>{
if(i < leftLines.length){
left.innerHTML += leftLines[i] + "<br>";
i++;
}
else{
clearInterval(leftInterval);
typeRight();
}
},1200);
}

function typeRight(){
let right = document.getElementById("finalRight");
let i = 0;

let interval = setInterval(()=>{
if(i < rightLines.length){
right.innerHTML += rightLines[i] + "<br>";
i++;
}
else{
clearInterval(interval);
}
},1200);
}

/* ============================= */
/* COUNTDOWN */
/* ============================= */

function startCountdown(){
const wedding = new Date("May 29, 2026").getTime();

setInterval(()=>{
let now = new Date().getTime();
let diff = wedding - now;

let d = Math.floor(diff/(1000*60*60*24));
let h = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
let m = Math.floor((diff%(1000*60*60))/(1000*60));
let s = Math.floor((diff%(1000*60))/1000);

document.getElementById("countdown").innerText =
"Wedding in " + d + "d " + h + "h " + m + "m " + s + "s 💍";

},1000);
}
