// Calendrier familial — fuseau Europe/Paris. Les textes sont volontairement dans le code : GitHub Pages est un site statique.
const year=2026, unlockMonth=11; // décembre, index JavaScript
const clues=[
['Une surprise se prépare','Quatre voyageurs, un seul voyage. En décembre, nous allons quitter nos habitudes pour découvrir des lieux où chaque pierre semble avoir une histoire.'],
['Le départ','Il faudra préparer quelques affaires, prendre la route et peut-être regarder défiler de magnifiques paysages. Notre quotidien va changer de décor.'],
['Un parfum','Là-bas, le café est presque un art de vivre. Il se déguste parfois debout, en quelques instants, mais toujours avec caractère.'],
['Les plaisirs de la table','Préparez vos papilles : il y aura des pâtes, des spécialités locales, des douceurs et probablement quelques repas dont on parlera longtemps.'],
['Les artistes','Nous allons marcher dans les pas de personnes qui ont changé notre façon de voir le monde. Peintres, sculpteurs et architectes y ont laissé leur empreinte.'],
['Les pierres racontent','Certaines rues ont vu passer des chevaliers, des marchands, des artistes et des voyageurs depuis des siècles.'],
['La beauté','Une femme née de la mer, une coquille, des cheveux au vent… Une œuvre célèbre du monde entier nous attend peut-être sur notre chemin.'],
['Les géants','Il existe des endroits où l’on se sent tout petit face aux constructions des hommes. Des colonnes, des arcs et des pierres qui ont traversé les millénaires.'],
['Le passage','Nous découvrirons un pont qui ne ressemble pas aux autres. On peut y flâner, admirer les vitrines et contempler l’eau qui coule en dessous.'],
['Vers le ciel','Nous verrons une immense coupole qui domine les toits. Il a fallu beaucoup d’audace et de génie pour construire un tel monument.'],
['Les paysages','Imaginez des collines douces, des cyprès alignés, des villages perchés et des routes qui serpentent entre les champs.'],
['La place','Une place extraordinaire, en forme de coquillage, accueille depuis des siècles une course de chevaux spectaculaire.'],
['La gourmandise','Même en hiver, il serait dommage de passer à côté d’une spécialité glacée que les Italiens ont élevée au rang d’art.'],
['Les spectacles','Imaginez des milliers de spectateurs réunis dans une immense arène. Les gladiateurs, les combats et les jeux ont marqué l’histoire de ce lieu.'],
['Un tout petit État','Nous passerons peut-être par le plus petit État du monde, un lieu de foi, d’art et d’histoire, au cœur d’une grande capitale.'],
['La magie de décembre','Nous découvrirons des crèches, des illuminations et des places habillées pour les fêtes. L’hiver donne à ces vieilles villes un charme particulier.'],
['Le secret est presque dévoilé','Vert, blanc, rouge… Trois couleurs qui vont nous accompagner. Une langue chantante, des gestes expressifs, des paysages magnifiques et une histoire immense.'],
['La veille du grand départ','Demain, quatre voyageurs ouvriront une nouvelle page de leur histoire. Trois destinations, des milliers de souvenirs à créer, des monuments extraordinaires et beaucoup de moments ensemble. Il ne reste plus qu’à préparer les valises…']
];
const $=s=>document.querySelector(s);
function parisDate(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Paris'}));}
function dayAvailable(day){const d=parisDate();return d.getFullYear()>year||(d.getFullYear()===year&&(d.getMonth()>unlockMonth||(d.getMonth()===unlockMonth&&d.getDate()>=day)));}
const calendar=$('#calendar');
clues.forEach((clue,i)=>{const day=i+1,open=dayAvailable(day),b=document.createElement('button');b.className='door'+(open?' opened':'')+(parisDate().getFullYear()===year&&parisDate().getMonth()===unlockMonth&&parisDate().getDate()===day?' today':'');b.disabled=!open;b.setAttribute('aria-label',open?`Ouvrir l'indice du ${day} décembre`:`Case ${day}, encore fermée`);b.innerHTML=`<span class="num">${String(day).padStart(2,'0')}</span><span class="hint">${open?'Découvrir':'Scellée'}</span>`;b.addEventListener('click',()=>showLetter(day,clue));calendar.appendChild(b);});
function showLetter(day,clue){$('#letterDay').textContent=`LE ${day} DÉCEMBRE`;$('#letterTitle').textContent=clue[0];$('#letterText').textContent=clue[1];$('#modal').classList.add('visible');$('#modal').setAttribute('aria-hidden','false');}
function closeLetter(){$('#modal').classList.remove('visible');$('#modal').setAttribute('aria-hidden','true');}
document.querySelectorAll('[data-close]').forEach(x=>x.addEventListener('click',closeLetter));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLetter();});
function updateCountdown(){const now=parisDate(),target=new Date('2026-12-19T00:00:00+01:00'),diff=Math.max(0,Math.ceil((target-now)/86400000));$('#countNumber').textContent=diff;$('#countLabel').textContent=diff===1?'jour avant le départ':'jours avant le départ';if(now>=target){$('#countNumber').textContent='✦';$('#countLabel').textContent='le grand jour est arrivé';}}
updateCountdown();
if(parisDate()>=new Date('2026-12-19T00:00:00+01:00')){$('#reveal').hidden=false;}
// Ambiance sonore synthétique et discrète, générée dans le navigateur (aucun fichier musical externe).
let audioCtx=null,oscillators=[],gain=null,playing=false;
function startMusic(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;audioCtx=new C();gain=audioCtx.createGain();gain.gain.value=.0001;gain.connect(audioCtx.destination);gain.gain.setTargetAtTime(.035,audioCtx.currentTime,1.2);[110,164.81,220].forEach((freq,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=i===1?'sine':'triangle';o.frequency.value=freq;g.gain.value=i===0?.34:.12;o.connect(g);g.connect(gain);o.start();oscillators.push(o);});playing=true;$('#music').setAttribute('aria-pressed','true');$('#musicLabel').textContent='Désactiver l’ambiance';}
function stopMusic(){if(audioCtx){gain.gain.setTargetAtTime(.0001,audioCtx.currentTime,.25);setTimeout(()=>audioCtx&&audioCtx.close(),1100);audioCtx=null;oscillators=[];}playing=false;$('#music').setAttribute('aria-pressed','false');$('#musicLabel').textContent='Activer l’ambiance';}
$('#music').addEventListener('click',()=>playing?stopMusic():startMusic());
