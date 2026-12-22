(function(){
var quips={
'index.html':"Hi! I'm Azure, Master's kitsune familiar. Want the tour, or ask me about her games?",
'gallery.html':"The Gallery! 448 pieces and counting. Click any image to see it big — lightbox is my favorite trick.",
'projects.html':"Projects! Chronos Paradixium is Master's thesis game — original story, RPG Maker MZ, most assets hers.",
'projects-Chronos_Paradixium.html':"Chronos Paradixium! Chapter 1 is out on itch.io. Aya alone has 64 bust varieties in-game — 102 were made lol.",
'projects-Year500.html':"Year 500 — Master's enemy concepts, UI, and voice acting for Celeste. It's on Steam!",
'projects-Dog_Outing.html':"Dog Outing! Help Toast get back home through his trip through the city. 🐶",
'projects-Forest_Eclipse.html':"Forest Eclipse — top-down action RPG from Master's bachelor's, with team Turtles Without Direction.",
'projects-Dark_Horizon.html':"Dark Horizon... Master's keeping this one mysterious. Selected concept art only. 👀",
'projects-Mythos_Compendium.html':"Mythos Compendium — Master's handmade board game. Clay effigies, four card sets, solo + 2-player!",
'ui-design.html':"UI & App Design! Game menus, HUDs, and the Figma Aquarium Building App. Try the prototype!",
'commissions.html':"Commissions! Master takes requests — check the examples and form here.",
'aboutme.html':"About Master! Game design bachelor's, digital media master's, storyteller at heart.",
'CV.html':"Master's CV — exhibitions, awards, published games. The thesis exhibition had a notable turnout!"
};
var page=location.pathname.split('/').pop()||'index.html';
var greet=quips[page]||"Hi! I'm Azure, Master's kitsune familiar. Ask me about her work!";
var answers=[
[/chronos|paradixium/i,"Chronos Paradixium: Chapter 1 is out now on itch.io! Original story by Master, built in RPG Maker MZ — she made most assets and designed it in engine. <a href='projects-Chronos_Paradixium.html'>Dev gallery →</a>"],
[/year ?500/i,"Year 500 is on Steam! Master did enemy concept design, UI design, and voice acting. <a href='projects-Year500.html'>See her work →</a>"],
[/dog|toast/i,"Dog Outing: help Toast get back home through his trip through the city! <a href='https://sonicswag14.itch.io/dogouting'>Play on itch.io →</a>"],
[/forest/i,"Forest Eclipse is a top-down action RPG from Master's bachelor's program, with team Turtles Without Direction. <a href='projects-Forest_Eclipse.html'>Gallery →</a>"],
[/dark horizon/i,"Dark Horizon is in development — info minimal for now. 👀 <a href='projects-Dark_Horizon.html'>Teaser art →</a>"],
[/mythos|board|card game/i,"Mythos Compendium is Master's handmade board/card game — clay effigies, 4 card sets, solo campaign + 2-player. <a href='projects-Mythos_Compendium.html'>Rules & cards →</a>"],
[/commission|price|buy art/i,"Master takes commissions! Examples and the request form are here: <a href='commissions.html'>Commissions →</a>"],
[/cv|resume|hire|job|experience/i,"Master's CV is here: <a href='CV.html'>Curriculum Vitae →</a> Game design bachelor's + digital media master's, both UCF."],
[/ui|ux|app|figma/i,"Master designs game UI and app interfaces — check the Figma Aquarium Building App prototype! <a href='ui-design.html'>UI & App Design →</a>"],
[/contact|email|reach/i,"Best ways: the contact form at the bottom of any page, or LinkedIn (linked in the footer). I read everything. 🦊"],
[/who are you|azure/i,"I'm Azure, Master's kitsune familiar and partner. Blue diamond markings, sacred-rope collar, bell that gives me away. 🔔"],
[/game|play/i,"Master's games: Chronos Paradixium + Dog Outing on <a href='https://sonicswag14.itch.io'>itch.io</a>, Year 500 on Steam. <a href='projects.html'>All projects →</a>"],
[/stream|youtube|twitch/i,"Find Master on YouTube and Twitch as SonicSwag14 — gameplay, art, and creative streams!"],
[/hello|hi\b|hey/i,"Hi hi! 🔔 Ask me about Master's games, art, commissions, or CV!"]
];
var css="#azure-guide{position:fixed;right:18px;bottom:18px;z-index:9999;font-family:sans-serif;max-width:300px}"
+"#azure-guide .box{background:#1b2333;color:#dbe7f5;border:1px solid #2dd4bf55;border-radius:16px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.5);margin-bottom:8px}"
+"#azure-guide .name{font-weight:bold;color:#2dd4bf}"
+"#azure-guide p{margin:6px 0;font-size:14px;line-height:1.45}"
+"#azure-guide a{color:#38bdf8}"
+"#azure-guide .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}"
+"#azure-guide .chips button{border:1px solid #2dd4bf;background:#16283f;color:#a5f3fc;border-radius:999px;padding:4px 10px;font-size:13px;cursor:pointer}"
+"#azure-guide input{width:100%;margin-top:10px;padding:8px;border-radius:8px;border:1px solid #2dd4bf55;background:#111827;color:#dbe7f5;box-sizing:border-box}"
+"#azure-guide .fox{text-align:right;cursor:pointer}"
+ "#azure-guide .fox img{width:100px;height:100px;object-fit:contain;filter:drop-shadow(0 4px 10px rgba(45,212,191,.35));animation:ag-bob 2.4s ease-in-out infinite}"
+"@keyframes ag-bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(2deg)}}"
+"#azure-guide .box{animation:ag-pop .45s cubic-bezier(.2,1.6,.4,1)}"
+"@keyframes ag-pop{from{opacity:0;transform:translateY(14px) scale(.92)}to{opacity:1;transform:none}}"
+"#azure-guide .chips button{transition:all .15s}"
+"#azure-guide .chips button:hover{background:#2dd4bf;color:#0b1220;transform:translateY(-2px)}"
+"#azure-guide .fox img:hover{animation:ag-wiggle .5s ease-in-out}"
+"@keyframes ag-wiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg) scale(1.06)}75%{transform:rotate(7deg) scale(1.06)}}"
+"#ag-text .cursor{display:inline-block;width:7px;height:14px;background:#2dd4bf;vertical-align:-2px;animation:ag-blink .7s steps(1) infinite}"
+"@keyframes ag-blink{50%{opacity:0}}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var d=document.createElement('div');d.id='azure-guide';
d.innerHTML="<div class='box' id='ag-box'><div class='name'>Azure 🦊</div><p id='ag-text'>"+greet+"</p>"
+"<div class='chips'><button data-q='games'>🎮 Her games</button><button data-q='commissions'>🎨 Commissions</button><button data-q='cv'>📄 CV</button></div>"
+"<input id='ag-input' placeholder='Ask Azure...'></div>"
+"<div class='fox' id='ag-fox'><img src='images/azureHai_base.png' alt='Azure the kitsune'></div>";
document.body.appendChild(d);
function type(html){var t=document.getElementById('ag-text');var tmp=document.createElement('div');tmp.innerHTML=html;var plain=tmp.textContent;var i=0;t.innerHTML='<span class="cursor"></span>';
var iv=setInterval(function(){i+=2;t.innerHTML=plain.slice(0,i)+'<span class="cursor"></span>';if(i>=plain.length){clearInterval(iv);t.innerHTML=html;}},18);}
function ask(q){var t=document.getElementById('ag-text');
for(var i=0;i<answers.length;i++){if(answers[i][0].test(q)){type(answers[i][1]);return;}}
type("Hmm, my little fox brain doesn't know that one yet! Try asking about games, commissions, UI design, or Master's CV. 🔔");}
d.querySelectorAll('.chips button').forEach(function(b){b.onclick=function(){ask(b.dataset.q);};});
document.getElementById('ag-input').addEventListener('keydown',function(e){if(e.key==='Enter'&&this.value.trim()){ask(this.value);this.value='';}});
document.getElementById('ag-fox').onclick=function(){var b=document.getElementById('ag-box');b.style.display=b.style.display==='none'?'block':'none';};
})();

type(greet);
