
(async function(){

const data = await chrome.storage.local.get(["studyMode"]);
if(!data.studyMode) return;

function hideDistractions(){

const comments=document.querySelector("#comments");
if(comments) comments.style.display="none";

const related=document.querySelector("#related");
if(related) related.style.display="none";

document.querySelectorAll("ytd-reel-shelf-renderer")
.forEach(el=>el.style.display="none");

if(location.pathname==="/"){
document.body.innerHTML="<h1 style='text-align:center;margin-top:40vh;color:white'>Study Mode Enabled. Search a video to start learning.</h1>";
document.body.style.background="#111";
}
}

function createNotesButton(){

if(document.getElementById("study-notes-btn")) return;

const btn=document.createElement("button");
btn.id="study-notes-btn";
btn.innerText="Notes";

btn.style.position="fixed";
btn.style.right="20px";
btn.style.top="120px";
btn.style.zIndex="9999";
btn.style.padding="10px 14px";
btn.style.background="#ff5252";
btn.style.color="white";
btn.style.border="none";
btn.style.borderRadius="8px";
btn.style.cursor="pointer";
btn.style.fontWeight="bold";

btn.onclick=togglePanel;

document.body.appendChild(btn);
}

function togglePanel(){

let panel=document.getElementById("study-panel");

if(panel){
panel.remove();
return;
}

panel=document.createElement("div");
panel.id="study-panel";

panel.innerHTML=`
<div id="panel-header">Study Notes ✏️</div>
<textarea id="notes-area" placeholder="Write your notes here..."></textarea>
<button id="saveNotes">Save Notes</button>
`;

document.body.appendChild(panel);

const textarea=document.getElementById("notes-area");

textarea.value=localStorage.getItem("yt_notes")||"";

textarea.addEventListener("input",()=>{
localStorage.setItem("yt_notes",textarea.value);
});

document.getElementById("saveNotes").onclick=()=>{

const blob=new Blob([textarea.value],{type:"text/plain"});
const url=URL.createObjectURL(blob);

const a=document.createElement("a");
a.href=url;
a.download="youtube-study-notes.txt";
a.click();

URL.revokeObjectURL(url);
};

makeDraggable(panel);
snapBesideVideo(panel);
}

function snapBesideVideo(panel){

const player=document.querySelector("#movie_player");

if(!player) return;

const rect=player.getBoundingClientRect();

panel.style.top=rect.top+"px";
panel.style.left=(rect.right+5)+"px";
}

function makeDraggable(el){

const header=el.querySelector("#panel-header");

let pos1=0,pos2=0,pos3=0,pos4=0;

header.onmousedown=dragMouseDown;

function dragMouseDown(e){
e.preventDefault();
pos3=e.clientX;
pos4=e.clientY;
document.onmouseup=closeDrag;
document.onmousemove=elementDrag;
}

function elementDrag(e){
e.preventDefault();
pos1=pos3-e.clientX;
pos2=pos4-e.clientY;
pos3=e.clientX;
pos4=e.clientY;

el.style.top=(el.offsetTop-pos2)+"px";
el.style.left=(el.offsetLeft-pos1)+"px";
}

function closeDrag(){
document.onmouseup=null;
document.onmousemove=null;
}
}

setTimeout(()=>{
hideDistractions();
createNotesButton();
},2000);

})();
