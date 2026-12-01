// Calendrier familial — ouverture quotidienne selon le fuseau Europe/Paris.
// GitHub Pages étant statique, les contenus restent visibles dans les fichiers du site.
const year=2026, unlockMonth=11;
const clues=[
['Le pacte des quatre','Quatre voyageurs. Un secret. Et une date à entourer. Pour l’instant, nous n’en dirons pas davantage… sauf que cette aventure se vivra ensemble.','day-01.webp'],
['Le nord n’est pas toujours au nord','Une boussole aime montrer une direction. Mais parfois, le plus beau des voyages commence quand on accepte de se perdre un peu.','day-02.webp'],
['Quatre nombres, quatre lettres','La clé est l’alphabet : A vaut 1, B vaut 2, et ainsi de suite. Déchiffrez cette suite : 1 – 18 – 14 – 15. Le mot obtenu désigne un cours d’eau. Gardez-le précieusement : il vous servira plus tard.','day-03.webp'],
['Un petit rituel','Il y aura des pauses, des conversations qui s’éternisent et des instants où l’on prendra simplement le temps de regarder autour de soi.','day-04.webp'],
['La couleur du souvenir','Certains lieux ressemblent à des tableaux. D’autres donnent envie de sortir un carnet, un crayon ou un appareil photo.','day-05.webp'],
['La clé invisible','Il existe des portes que l’on n’ouvre pas avec une clé, mais avec un regard curieux. Nous en franchirons quelques-unes.','day-06.webp'],
['Le secret de la perle','Une légende raconte qu’un trésor peut naître de l’eau, du temps et d’un peu de lumière. Gardez cette image en tête…','day-07.webp'],
['Les témoins silencieux','Des pierres, des formes et des détails ont résisté au temps. Ils ne parlent pas, mais ils ont beaucoup à nous apprendre.','day-08.webp'],
['Le reflet','Il y aura de l’eau, des lumières qui dansent et peut-être un endroit où l’on aura envie de s’arrêter sans regarder l’heure.','day-09.webp'],
['Tout là-haut','Un jour, nous lèverons les yeux. Très haut. Et nous nous demanderons comment des mains humaines ont pu imaginer pareille beauté.','day-10.webp'],
['Le chemin qui serpente','Notre aventure ne sera pas faite que de grandes découvertes. Il y aura aussi des paysages doux, des détours et des surprises au coin d’un chemin.','day-11.webp'],
['Le grand rendez-vous','Un lieu accueille depuis très longtemps un spectacle singulier. Il faut du courage, de l’adresse… et quatre yeux grands ouverts pour en profiter.','day-12.webp'],
['Une parenthèse sucrée','Une petite pause gourmande s’imposera. La règle sera simple : choisir une saveur, goûter celle des autres et recommencer si nécessaire.','day-13.webp'],
['Les masques et les mystères','Dans notre voyage, l’histoire croisera parfois le spectacle. Certains décors semblent faits pour les légendes et les grandes scènes.','day-14.webp'],
['Un monde dans un monde','Nous approcherons d’un lieu minuscule par sa taille, immense par ce qu’il représente. Un secret à l’intérieur d’un autre secret.','day-15.webp'],
['La lumière de décembre','À cette période de l’année, les nuits sont longues. Mais certaines villes savent les transformer en fête, en reflets et en enchantement.','day-16.webp'],
['Trois étapes, un seul voyage','Il faudra changer de décor plusieurs fois. Trois escales nous attendent, chacune avec son caractère, ses surprises et son propre rythme.','day-17.webp'],
['Le dernier sceau','Demain, le secret sera levé. Ce soir, retenez seulement ceci : quatre voyageurs, trois étapes et une belle histoire à écrire ensemble.','day-18.webp']
];
const $=s=>document.querySelector(s);
function parisDate(){return new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Paris'}));}
function dayAvailable(day){const d=parisDate();return d.getFullYear()>year||(d.getFullYear()===year&&(d.getMonth()>unlockMonth||(d.getMonth()===unlockMonth&&d.getDate()>=day)));}
const calendar=$('#calendar');
clues.forEach((clue,i)=>{const day=i+1,open=dayAvailable(day),b=document.createElement('button');b.className='door'+(open?' opened':'')+(parisDate().getFullYear()===year&&parisDate().getMonth()===unlockMonth&&parisDate().getDate()===day?' today':'');b.disabled=!open;b.setAttribute('aria-label',open?`Ouvrir l'indice du ${day} décembre`:`Case ${day}, encore fermée`);b.innerHTML=`${open?`<img class="door-art" src="assets/${clue[2]}" alt="Illustration du jour ${day}">`:'<span class="sealed-star">✧</span>'}<span class="num">${String(day).padStart(2,'0')}</span><span class="hint">${open?'Redécouvrir':'Scellée'}</span>`;b.addEventListener('click',()=>showLetter(day,clue));calendar.appendChild(b);});
let activeDoorDay=null;
function showLetter(day,clue){activeDoorDay=day;$('#visitorName').value='';$('#letterContent').hidden=true;$('#visitorGate').hidden=false;$('#checkinStatus').textContent='Avec votre accord, la commune sera transmise avec le numéro de la porte.';$('#sendCheckin').disabled=false;$('#letterDay').textContent=`LE ${day} DÉCEMBRE`;$('#letterTitle').textContent=clue[0];$('#letterText').textContent=clue[1];$('#letterArt').src=`assets/${clue[2]}`;$('#letterArt').alt=`Illustration : ${clue[0]}`;$('#modal').classList.add('visible');$('#modal').setAttribute('aria-hidden','false');}
$('#revealCard').addEventListener('click',()=>{if(!$('#visitorName').value){$('#visitorGate').classList.add('needs-name');return;}$('#visitorGate').hidden=true;$('#letterContent').hidden=false;});
function closeLetter(){$('#modal').classList.remove('visible');$('#modal').setAttribute('aria-hidden','true');}
document.querySelectorAll('[data-close]').forEach(x=>x.addEventListener('click',closeLetter));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLetter();});
function updateCountdown(){const now=parisDate(),target=new Date('2026-12-19T00:00:00+01:00'),diff=Math.max(0,Math.ceil((target-now)/86400000));$('#countNumber').textContent=diff;$('#countLabel').textContent=diff===1?'jour avant le départ':'jours avant le départ';if(now>=target){$('#countNumber').textContent='✦';$('#countLabel').textContent='le grand jour est arrivé';}}
updateCountdown();if(parisDate()>=new Date('2026-12-19T00:00:00+01:00')){$('#reveal').hidden=false;}
let audioCtx=null,oscillators=[],gain=null,playing=false;
function startMusic(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;audioCtx=new C();gain=audioCtx.createGain();gain.gain.value=.0001;gain.connect(audioCtx.destination);gain.gain.setTargetAtTime(.035,audioCtx.currentTime,1.2);[110,164.81,220].forEach((freq,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=i===1?'sine':'triangle';o.frequency.value=freq;g.gain.value=i===0?.34:.12;o.connect(g);g.connect(gain);o.start();oscillators.push(o);});playing=true;$('#music').setAttribute('aria-pressed','true');$('#musicLabel').textContent='Désactiver l’ambiance';}
function stopMusic(){if(audioCtx){gain.gain.setTargetAtTime(.0001,audioCtx.currentTime,.25);setTimeout(()=>audioCtx&&audioCtx.close(),1100);audioCtx=null;oscillators=[];}playing=false;$('#music').setAttribute('aria-pressed','false');$('#musicLabel').textContent='Activer l’ambiance';}
$('#music').addEventListener('click',()=>playing?stopMusic():startMusic());

// Notification ntfy : la position n'est demandée qu'après le choix du prénom et le clic volontaire.
// Configurer WORKER_URL avec l'URL du Cloudflare Worker déployé.
const WORKER_URL = 'https://quatre-voyageurs.franck-leduff.workers.dev';
$('#sendCheckin').addEventListener('click', async () => {
  const name = $('#visitorName').value;
  const status = $('#checkinStatus');
  const button = $('#sendCheckin');
  if (!name) { status.textContent = 'Choisissez d’abord votre prénom.'; return; }
  if (!navigator.geolocation) { status.textContent = 'La géolocalisation n’est pas disponible sur cet appareil.'; return; }
  if (WORKER_URL.includes('REMPLACER-PAR-VOTRE-WORKER')) { status.textContent = 'Le service de notification doit encore être configuré par le gardien.'; return; }
  button.disabled = true;
  status.textContent = 'Nous cherchons la commune…';
  navigator.geolocation.getCurrentPosition(async position => {
    try {
      const response = await fetch(WORKER_URL, {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({name, day:activeDoorDay, latitude:position.coords.latitude, longitude:position.coords.longitude, accuracy:Math.round(position.coords.accuracy), openedAt:new Date().toISOString()})
      });
      if (!response.ok) throw new Error('Envoi impossible');
      status.textContent = 'Un petit signe vient d’être envoyé au gardien. ✨';
    } catch (e) {
      status.textContent = 'Le message n’a pas pu être envoyé. Vous pouvez réessayer.';
      button.disabled = false;
    }
  }, error => {
    status.textContent = error.code === 1 ? 'Position non autorisée. Aucune localisation n’a été transmise.' : 'Commune introuvable pour le moment. Aucune position n’a été transmise.';
    button.disabled = false;
  }, {enableHighAccuracy:false, timeout:10000, maximumAge:300000});
});
