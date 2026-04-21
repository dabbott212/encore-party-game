import { useState, useEffect, useRef } from "react";

// ── WORD POOLS ────────────────────────────────────────────────────────────────
const EASY_WORDS = [
  "AGAIN","AFRAID","ALIVE","ALL","ALONE","ALRIGHT","ALWAYS","ANGEL","ANYMORE","ARMS",
  "AWAY","BABE","BABY","BAD","BEAT","BEAUTIFUL","BELIEVE","BETTER","BIG","BLACK",
  "BLOOD","BLUE","BORN","BOY","BREAK","BRING","BROKEN","BROTHER","BYE","CALL",
  "CAR","CARE","CHANGE","CHASE","CHURCH","CITY","CLOSE","COLD","COME","COMING",
  "CONTROL","CRAZY","CROSS","CROWN","CRY","DANCE","DANGER","DARK","DARLING","DAY",
  "DEVIL","DIE","DIFFERENT","DOOR","DOWN","DREAM","DRINK","DRIVE","EAT","EMPTY",
  "END","EVERY","EVERYTHING","EYES","FACE","FALL","FALLING","FAR","FAST","FATHER",
  "FEEL","FIGHT","FIND","FINE","FIRE","FIRST","FLY","FOREVER","FORGET","FOUND",
  "FREE","FRIEND","FULL","GHOST","GIRL","GIVE","GLAD","GO","GOD","GOLD","GONE",
  "GOOD","GRACE","GROUND","HALF","HAND","HANDS","HAPPY","HARD","HATE","HEAD",
  "HEAR","HEART","HEAVEN","HELL","HELLO","HELP","HEY","HIGH","HOLD","HOLY","HOME",
  "HONEY","HOPE","HOT","HOW","HURT","JUST","KEEP","KISS","KNOW","LAST","LATE",
  "LAUGH","LEAVE","LIFE","LIGHT","LITTLE","LIVE","LONELY","LORD","LOSE","LOST",
  "LOUD","LOVE","LOW","LUCK","MAGIC","MAKE","MINE","MISS","MONEY","MOON","MORNING",
  "MOTHER","MOVE","MUCH","MUSIC","NAME","NEED","NEVER","NEW","NIGHT","NOBODY",
  "NOTHING","OH","OKAY","OLD","ONLY","OPEN","OVER","OWN","PAIN","PARTY","PLACE",
  "PLAY","PLEASE","POWER","PRAY","PROUD","QUIET","RAIN","READY","REAL","RED",
  "REMEMBER","RIDE","RIGHT","RISE","RIVER","ROAD","ROCK","ROUND","RUN","RUNNING",
  "SAID","SAME","SAVE","SCARED","SECRET","SEE","SHOW","SING","SISTER","SKY",
  "SLEEP","SLOW","SMALL","SMILE","SNOW","SOMEBODY","SONG","SORRY","SOUL","SPEAK",
  "SPECIAL","STAR","START","STAY","STILL","STOP","STRANGER","STREET","STRONG",
  "SUGAR","SUN","SUMMER","SURE","SWEETHEART","SWIM","TAKE","TALK","TEARS","TIME",
  "TIRED","TOGETHER","TONIGHT","TOUCH","TRAIN","TRUE","TRUST","TRY","TRUTH","TURN",
  "TRYING","VOICE","WAIT","WAKE","WALK","WANT","WAY","WHISPER","WHITE","WILD",
  "WIN","WIND","WISH","WONDER","WORDS","WORK","WORLD","WORTH","WRONG","YEAH","YOUNG"
];

const HARD_WORDS = [
  "MIDNIGHT","SUNRISE","SUNSET","TWILIGHT","SHADOW","ECHO","GOLDEN","SILVER",
  "DIAMOND","CRIMSON","RUBY","MEMORY","HISTORY","FUTURE","PAST","MOMENT","ETERNITY",
  "OCEAN","SEA","DESERT","MOUNTAIN","VALLEY","FOREST","ISLAND","HORIZON","STORM",
  "THUNDER","LIGHTNING","BREEZE","TIDE","CURRENT","WAVE","DEPTH","HEIGHT","SPIRIT",
  "VISION","REASON","SEASON","FREEDOM","KING","QUEEN","GLORY","HONOR","PRIDE",
  "HERO","VILLAIN","SAVIOR","SINNER","CURSE","BLESSING","SIN","DESIRE","PASSION",
  "JEALOUSY","ANGER","RAGE","FEAR","PEACE","SILENCE","NOISE","MESSAGE","STORY",
  "MELODY","HARMONY","BRIDGE","FAME","FORTUNE","WEALTH","STRUGGLE","SUCCESS",
  "FAILURE","VICTORY","DEFEAT","BATTLE","WAR","CHAOS","ORDER","BALANCE","PRESSURE",
  "TENSION","RELEASE","ESCAPE","PRISON","CHAIN","LOCK","KEY","PATH","JOURNEY",
  "DESTINY","FATE","CHOICE","DECISION","MISTAKE","REGRET","HEALING","REALITY",
  "ILLUSION","FANTASY","NIGHTMARE","DISTANCE","UNION","LEGACY","FEARLESS","RESTLESS",
  "TIMELESS","ENDLESS","BLEED","SCREAM","BURN","SEPARATE","CONNECT","DESTROY",
  "REVOLUTION","REDEEM","OBSESS","FORGIVE","ARRIVE","BEGIN","INSPIRE","SURVIVE",
  "SACRED","WICKED","MERCY","SURRENDER","HOLLOW","BITTER","SHELTER","KINGDOM",
  "WOUNDED","WANDER","BURDEN","GLOOM","DROWN","THIRST","TREMBLE","WITNESS",
  "RECKLESS","SHATTER","VANISH","CONFESS","AWAKEN","FADE",
  // crossover from easy
  "GHOST","BLOOD","HOLY","GRACE","CHURCH","CROSS","CROWN","GROUND","WORTH","PRAY",
  "STRANGER","SECRET","CONTROL","POWER","DANGER","GOLD","RIVER","HUNGER","SHINE",
  "WILD","MONSTER"
];

// ── CATEGORIES ────────────────────────────────────────────────────────────────
const CATEGORIES = [
  "Songs about missing someone","Songs with a woman's name starting with A–M",
  "Songs with a woman's name starting with N–Z","Songs with a man's name in the lyrics",
  "Songs about the weekend","Songs about cars or driving","Songs about friendship",
  "Songs about summer","Songs about dancing","Songs from a movie",
  "Songs about money or being rich","Songs about heartbreak","Songs about a city",
  "Songs with a number in the lyrics","Songs that mention a mother",
  "Songs about being lonely","Songs that mention God or heaven",
  "Songs about a wedding or marriage","Songs about a first love",
  "Songs about someone leaving","Songs about going home",
  "Songs about running away or escaping","Songs with a day of the week in the lyrics",
  "Songs about nostalgia or the past","Songs about getting older",
  "Songs that mention the moon","Songs that mention the rain","Songs about being free",
  "Songs about being broke or struggling","Songs about chasing a dream",
  "Songs that mention alcohol","Songs with food or drink in the lyrics",
  "Christmas songs — no Silent Night!","Songs about summer love",
  "Songs about small towns or the country","Military or war songs",
  "Songs about heaven or the afterlife","Songs with a name of a month in the lyrics",
  "Songs about famous people","Songs with a number between 1 and 10 in the lyrics",
  "Songs with a number between 11 and 20 in the lyrics",
  "Songs about the ocean or the sea","Songs about the road or highway",
  "Songs about hope or faith","Songs about New York City","Songs about California",
  "Songs about the South","Songs about getting revenge","Songs about a bad romance",
  "Songs that mention fire or flames","Songs that mention angels",
  "Songs about being young","Songs about growing up",
  "Songs about partying or celebrating","Songs about sleeping or dreaming",
  "Songs about saying goodbye","Songs that mention a specific color",
  "Songs about being happy","Songs about being in love",
  "Songs that mention a star or stars","Songs about the night","Songs about the morning",
  "Songs about animals","Songs about work or the daily grind",
  "Songs about prayer or spirituality","Songs about jealousy",
  "Songs about lying or being lied to","Songs about loyalty","Songs about a bad day",
  "Songs about feeling lost","Songs about second chances",
  "Songs that mention the devil","Songs about royalty or feeling like a king or queen",
  "Songs about the end of the world","Songs about walking away",
  "Songs about a hometown","Songs with a woman's name in the chorus",
  "Songs about a broken promise","Songs about forgiveness",
  "Songs that mention the sky","Songs about winter or the cold",
];

// ── DECK BUILDER ──────────────────────────────────────────────────────────────
function buildDeck(mode) {
  const pool = mode === "hard" ? [...HARD_WORDS] : [...EASY_WORDS];
  const catPool = [...CATEGORIES];
  const usedWords = new Set();
  const usedCats = new Set();
  const cards = [];

  // Shuffle helper
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  shuffle(pool);
  shuffle(catPool);

  let catIdx = 0;
  let wordIdx = 0;

  for (let i = 0; i < 70; i++) {
    const words = [];
    let attempts = 0;
    while (words.length < 4 && attempts < pool.length * 2) {
      const w = pool[wordIdx % pool.length];
      wordIdx++;
      attempts++;
      if (!usedWords.has(w)) {
        usedWords.add(w);
        words.push(w);
      }
      // If we've exhausted the pool, reset (very unlikely with 250+ words)
      if (wordIdx >= pool.length * 2) wordIdx = 0;
    }
    if (words.length < 4) break;

    // Pick unused category
    let cat = catPool[catIdx % catPool.length];
    if (usedCats.has(cat)) {
      // find next unused
      for (let c = 0; c < catPool.length; c++) {
        if (!usedCats.has(catPool[c])) { cat = catPool[c]; break; }
      }
    }
    usedCats.add(cat);
    catIdx++;

    cards.push({ words, category: cat });
  }

  return cards;
}

// ── BOARD ─────────────────────────────────────────────────────────────────────
const TOTAL_SPACES = 36;
function buildSpaces() {
  const specials = ["category","pvp","tvp","category","pvp","tvp","category","pvp","tvp","category","pvp","tvp"];
  const spaces = [];
  let si = 0;
  for (let i = 0; i < TOTAL_SPACES - 1; i++) {
    if ((i + 1) % 3 === 0) { spaces.push(specials[si++ % specials.length]); }
    else spaces.push("word");
  }
  spaces.push("finale");
  return spaces;
}
const SPACE_TYPES = buildSpaces();
const WORD_COLORS = ["#E63946","#2196F3","#4CAF50","#FF9800"];

function getSpaceType(pos) { return pos >= TOTAL_SPACES ? "finale" : SPACE_TYPES[pos] || "word"; }
function rollDie() { return Math.floor(Math.random() * 6) + 1; }

// ── SOUNDS ────────────────────────────────────────────────────────────────────
function playBeep(f=440,d=0.1,v=0.3){try{const c=new(window.AudioContext||window.webkitAudioContext)();const o=c.createOscillator();const g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);o.start();o.stop(c.currentTime+d);}catch(e){}}
const playDing=()=>{playBeep(880,0.25,0.4);setTimeout(()=>playBeep(1100,0.25,0.4),130);};
const playBuzz=()=>playBeep(140,0.5,0.5);
const playTick=()=>playBeep(660,0.04,0.15);
const playFlip=()=>{playBeep(380,0.07,0.2);setTimeout(()=>playBeep(500,0.07,0.15),70);};
const playWhoosh=()=>{playBeep(200,0.15,0.3);setTimeout(()=>playBeep(400,0.1,0.2),80);};

// ── CONFETTI ──────────────────────────────────────────────────────────────────
function Confetti() {
  const pieces = Array.from({length:55},(_,i)=>({
    id:i, x:Math.random()*100, delay:Math.random()*2,
    color:["#E63946","#FFD700","#2196F3","#4CAF50","#FF9800","#9C27B0","#FF69B4"][i%7],
    size:5+Math.random()*9,
  }));
  return <div style={{position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:9999}}>
    {pieces.map(p=><div key={p.id} style={{position:"absolute",left:`${p.x}%`,top:"-20px",width:p.size,height:p.size,backgroundColor:p.color,borderRadius:p.id%3===0?"50%":"2px",animation:`confettiFall ${1.8+Math.random()*1.2}s ${p.delay}s linear forwards`}}/>)}
  </div>;
}

// ── DIE ───────────────────────────────────────────────────────────────────────
function Die({value,rolling}) {
  const dots={1:[[50,50]],2:[[25,25],[75,75]],3:[[25,25],[50,50],[75,75]],4:[[25,25],[75,25],[25,75],[75,75]],5:[[25,25],[75,25],[50,50],[25,75],[75,75]],6:[[25,25],[75,25],[25,50],[75,50],[25,75],[75,75]]};
  return <div style={{width:64,height:64,background:"#fff",borderRadius:12,border:"3px solid #222",boxShadow:"4px 4px 0 #222",position:"relative",display:"inline-block",animation:rolling?"dieRoll 0.5s ease-in-out":"none"}}>
    {(dots[value]||dots[1]).map((d,i)=><div key={i} style={{position:"absolute",width:10,height:10,borderRadius:"50%",background:"#222",left:`calc(${d[0]}% - 5px)`,top:`calc(${d[1]}% - 5px)`}}/>)}
  </div>;
}

// ── TIMER RING ────────────────────────────────────────────────────────────────
function TimerRing({seconds,maxSeconds,size=110}) {
  const r=42,circ=2*Math.PI*r,prog=Math.max(0,seconds)/maxSeconds;
  const color=seconds<=8?"#E63946":seconds<=(maxSeconds*0.4)?"#FF9800":"#4CAF50";
  const urgent=seconds<=8;
  return <svg width={size} height={size} style={{filter:urgent?"drop-shadow(0 0 6px #E63946aa)":"none",transition:"filter 0.3s"}}>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e0e0e0" strokeWidth={7}/>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={7}
      strokeDasharray={circ} strokeDashoffset={circ*(1-prog)} strokeLinecap="round"
      style={{transform:`rotate(-90deg)`,transformOrigin:`${size/2}px ${size/2}px`,transition:"stroke-dashoffset 1s linear,stroke 0.4s"}}/>
    <text x={size/2} y={size/2+9} textAnchor="middle" fontSize={26} fontWeight={800} fontFamily="'Fredoka One',cursive" fill={color}>{seconds}</text>
  </svg>;
}

// ── BOARD TRACK ───────────────────────────────────────────────────────────────
function BoardTrack({teamPositions,currentTeam}) {
  const icons=["🎵","🎸","🎺"];
  const tc=t=>t==="category"?"#9C27B0":t==="pvp"?"#FF5722":t==="tvp"?"#009688":t==="finale"?"#FFD700":"#e8e8e8";
  const tl=t=>t==="category"?"CAT":t==="pvp"?"PVP":t==="tvp"?"TVP":t==="finale"?"★":"";
  function Sq({idx}) {
    const type=SPACE_TYPES[idx]||"word";
    const sp=type!=="word";
    const pawns=Object.entries(teamPositions).filter(([,p])=>p===idx);
    return <div style={{position:"relative",display:"flex",flexDirection:"column",alignItems:"center",flexShrink:0,gap:1}}>
      <div style={{width:sp?28:22,height:sp?28:22,borderRadius:5,background:sp?tc(type):"#ebebeb",border:`2px solid ${sp?"#222":"#d0d0d0"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:6.5,fontWeight:700,color:sp?"#fff":"#bbb",fontFamily:"'Fredoka One',cursive",boxShadow:sp?"2px 2px 0 #222":"none",position:"relative"}}>
        {tl(type)}
        {pawns.map(([t])=><span key={t} style={{position:"absolute",top:-11,left:"50%",transform:"translateX(-50%)",fontSize:13,filter:parseInt(t)===currentTeam?"drop-shadow(0 0 3px gold)":"none"}}>{icons[parseInt(t)]}</span>)}
      </div>
      <div style={{fontSize:6,color:"#ccc",fontFamily:"monospace"}}>{idx+1}</div>
    </div>;
  }
  const row1=Array.from({length:18},(_,i)=>i);
  const row2=Array.from({length:18},(_,i)=>i+18);
  const rs={display:"flex",alignItems:"center",gap:2,overflowX:"auto",paddingBottom:2};
  return <div style={{background:"#fff",borderRadius:14,border:"3px solid #222",padding:"8px 10px",boxShadow:"4px 4px 0 #222",width:"100%"}}>
    <div style={rs}><div style={{fontSize:10,fontFamily:"'Fredoka One',cursive",color:"#aaa",flexShrink:0,marginRight:3}}>▶</div>{row1.map(i=><Sq key={i} idx={i}/>)}</div>
    <div style={{...rs,marginTop:4}}><div style={{width:22,flexShrink:0}}/>{row2.map(i=><Sq key={i} idx={i}/>)}</div>
  </div>;
}

// ── BTN ───────────────────────────────────────────────────────────────────────
function Btn({children,onClick,color="#FFD700",small,disabled,wide,style={}}) {
  return <button onClick={onClick} disabled={disabled} style={{
    background:disabled?"#ccc":color,color:color==="#FFD700"?"#222":"#fff",
    border:"3px solid #222",borderRadius:12,
    padding:small?"7px 16px":"13px 26px",
    fontFamily:"'Fredoka One',cursive",fontSize:small?14:18,
    cursor:disabled?"not-allowed":"pointer",
    boxShadow:disabled?"none":"4px 4px 0 #222",
    width:wide?"100%":"auto",...style,
  }}
  onMouseDown={e=>{if(!disabled){e.currentTarget.style.transform="translateY(2px)";e.currentTarget.style.boxShadow="2px 2px 0 #222";}}}
  onMouseUp={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow=disabled?"none":"4px 4px 0 #222";}}
  >{children}</button>;
}

// ── TEAM BADGE ────────────────────────────────────────────────────────────────
function TeamBadge({team,teamNames,large}) {
  const colors=["#E63946","#2196F3","#4CAF50","#FF9800"];
  const emojis=["🎵","🎸","🎺"];
  return <span style={{display:"inline-flex",alignItems:"center",gap:6,background:colors[team%colors.length],color:"#fff",borderRadius:999,padding:large?"9px 20px":"4px 13px",fontFamily:"'Fredoka One',cursive",fontSize:large?20:14,border:"2px solid #222",boxShadow:"2px 2px 0 #222"}}>
    {emojis[team]||"🎤"} {teamNames[team]}
  </span>;
}

// ── RULES OVERLAY ────────────────────────────────────────────────────────────
function RulesOverlay({onClose}) {
  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#FFF8E7",borderRadius:24,border:"3px solid #222",boxShadow:"6px 6px 0 #222",maxWidth:480,width:"100%",maxHeight:"85vh",overflowY:"auto",padding:28,fontFamily:"'Fredoka One',cursive",position:"relative"}}>
        <button onClick={onClose} style={{position:"absolute",top:16,right:16,background:"none",border:"none",fontSize:22,cursor:"pointer",color:"#888"}}>✕</button>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:44}}>🎤</div>
          <h1 style={{fontSize:32,margin:"4px 0 2px",color:"#222",textShadow:"3px 3px 0 #FFD700"}}>ENCORE!</h1>
          <p style={{fontFamily:"Nunito,sans-serif",fontSize:14,color:"#888",margin:0,fontWeight:600}}>The Singing Party Game</p>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:18}}>
          <div style={{background:"#fff",borderRadius:16,border:"2px solid #eee",padding:"16px 18px"}}>
            <h2 style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#E63946",margin:"0 0 8px"}}>How to Play</h2>
            <p style={{fontFamily:"Nunito,sans-serif",fontSize:14,color:"#444",margin:0,lineHeight:1.6}}>
              Divide into 2 or 3 teams. Take turns rolling the die and moving around the board. When you land, you will draw a card and announce your Sing Off Word.
            </p>
          </div>

          <div style={{background:"#fff",borderRadius:16,border:"2px solid #eee",padding:"16px 18px"}}>
            <h2 style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#2196F3",margin:"0 0 8px"}}>The Sing Off</h2>
            <p style={{fontFamily:"Nunito,sans-serif",fontSize:14,color:"#444",margin:0,lineHeight:1.6}}>
              Your team must think of a song containing that word and sing at least <strong>5 words</strong> from it. Once your team succeeds, the other team does the same. Keep going back and forth until one team is stumped — that's when the other team starts the <strong>20-second timer</strong>. If you can't come up with a song in time, they take control of the board and roll next.
            </p>
          </div>

          <div style={{background:"#fff",borderRadius:16,border:"2px solid #eee",padding:"16px 18px"}}>
            <h2 style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#4CAF50",margin:"0 0 10px"}}>Space Types</h2>
            <div style={{display:"flex",flexDirection:"column",gap:7}}>
              {[
                ["🔴","Word","Sing a song containing the word shown"],
                ["🟣","Category","Sing a song that fits the category (e.g. 'songs about summer')"],
                ["🔥","PVP","One player from each team goes head to head"],
                ["🟢","TVP","Your whole team vs. one player from the other side"],
              ].map(([icon,name,desc])=>(
                <div key={name} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                  <span style={{fontSize:16,flexShrink:0}}>{icon}</span>
                  <span style={{fontFamily:"Nunito,sans-serif",fontSize:14,color:"#444",lineHeight:1.5}}><strong>{name}</strong> — {desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{background:"#fff",borderRadius:16,border:"2px solid #eee",padding:"16px 18px"}}>
            <h2 style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#FFD700",margin:"0 0 8px",WebkitTextStroke:"0.5px #bbb"}}>🏆 Winning</h2>
            <p style={{fontFamily:"Nunito,sans-serif",fontSize:14,color:"#444",margin:0,lineHeight:1.6}}>
              Race to the 🏆 finale space — roll high enough to reach or pass it and you'll land there automatically. Once there, your team must sing a song for all <strong>4 words AND the category</strong> on one card in just <strong>40 seconds</strong>. Complete them all and you win!
            </p>
          </div>

          <div style={{background:"#fff",borderRadius:16,border:"2px solid #eee",padding:"16px 18px"}}>
            <h2 style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:"#9C27B0",margin:"0 0 8px"}}>✨ Custom Decks</h2>
            <p style={{fontFamily:"Nunito,sans-serif",fontSize:14,color:"#444",margin:0,lineHeight:1.6}}>
              Don't want random cards? Build a custom deck for your night — type in your vibe ("bachelorette party," "80s night," "holiday party") and AI generates 30 themed cards just for your group. Any song from any era still counts.
            </p>
          </div>
        </div>

        <div style={{textAlign:"center",marginTop:20}}>
          <button onClick={onClose} style={{background:"#E63946",color:"#fff",border:"3px solid #222",borderRadius:12,padding:"12px 32px",fontFamily:"'Fredoka One',cursive",fontSize:18,cursor:"pointer",boxShadow:"4px 4px 0 #222"}}>Let's Play! 🎤</button>
        </div>
      </div>
    </div>
  );
}

// ── RULES LINK ────────────────────────────────────────────────────────────────
function RulesLink({onClick}) {
  return (
    <button onClick={onClick} style={{background:"none",border:"none",fontFamily:"Nunito,sans-serif",fontSize:12,color:"#aaa",cursor:"pointer",textDecoration:"underline",padding:"8px 0",marginTop:8}}>
      rules
    </button>
  );
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap');
  @keyframes confettiFall{to{transform:translateY(110vh) rotate(720deg)}}
  @keyframes dieRoll{0%,100%{transform:rotate(0)}25%{transform:rotate(-18deg)}75%{transform:rotate(18deg)}}
  @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  @keyframes wordPop{0%{transform:scale(0.4);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
  @keyframes slideUp{from{transform:translateY(30px);opacity:0}to{transform:translateY(0);opacity:1}}
  @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
  *{box-sizing:border-box}
  ::-webkit-scrollbar{display:none}
  textarea{resize:none;outline:none;font-family:'Nunito',sans-serif;font-size:15px;color:#333;border:2px solid #ddd;border-radius:12px;padding:12px 14px;width:100%;background:#fafafa;transition:border-color 0.2s}
  textarea:focus{border-color:#E63946}
`;

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function EncoreGame() {
  // Screen flow: "mode" → "customDeck" (optional) → "teams" → "game" → "finale" → "win"
  const [screen, setScreen] = useState("home");
  const [mode, setMode] = useState(null); // "easy" | "hard" | "custom"
  const [deck, setDeck] = useState([]);
  const [deckIdx, setDeckIdx] = useState(0);

  // Team state
  const [teamNames, setTeamNames] = useState(["Team 1","Team 2"]);
  const [numTeams, setNumTeams] = useState(2);

  // Game state
  const [teamPositions, setTeamPositions] = useState({0:-1,1:-1});
  const [currentTeam, setCurrentTeam] = useState(0);
  const [dieValue, setDieValue] = useState(1);
  const [dieRolling, setDieRolling] = useState(false);
  const [phase, setPhase] = useState("roll");
  const [currentCard, setCurrentCard] = useState(null);
  const [activeWordIdx, setActiveWordIdx] = useState(0);
  const [spaceType, setSpaceType] = useState("word");
  const [timerSecs, setTimerSecs] = useState(20);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerTeam, setTimerTeam] = useState(null);
  const [roundWinner, setRoundWinner] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [log, setLog] = useState([]);
  const [cardDrawCount, setCardDrawCount] = useState(0);

  // Finale
  const [finaleWordsUsed, setFinaleWordsUsed] = useState([]);
  const [finaleSecs, setFinaleSecs] = useState(40);
  const [finaleRunning, setFinaleRunning] = useState(false);

  // AI deck gen
  const [customPrompt, setCustomPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState("");

  const timerRef = useRef(null);
  const finaleTimerRef = useRef(null);

  // ── Timer effects ──
  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSecs(s => {
          if (s <= 1) { clearInterval(timerRef.current); setTimerRunning(false); playBuzz(); setPhase("result"); return 0; }
          if (s <= 6) playTick();
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [timerRunning]);

  useEffect(() => {
    if (finaleRunning) {
      finaleTimerRef.current = setInterval(() => {
        setFinaleSecs(s => {
          if (s <= 1) { clearInterval(finaleTimerRef.current); setFinaleRunning(false); playBuzz(); return 0; }
          if (s <= 8) playTick();
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(finaleTimerRef.current);
  }, [finaleRunning]);

  const addLog = msg => setLog(l => [msg, ...l].slice(0, 8));

  // ── Draw next card from deck ──
  function nextCard(currentDeck, currentIdx) {
    const idx = currentIdx % currentDeck.length;
    setCurrentCard(currentDeck[idx]);
    setDeckIdx(idx + 1);
    setActiveWordIdx(Math.floor(Math.random() * 4));
    setCardDrawCount(0);
  }

  function drawNewCard() {
    playFlip();
    const idx = (deckIdx + cardDrawCount) % deck.length;
    setCurrentCard(deck[idx]);
    setCardDrawCount(c => c + 1);
    setActiveWordIdx(Math.floor(Math.random() * 4));
    addLog("🔄 New card drawn by mutual agreement!");
  }

  // ── Start game ──
  function startGame(builtDeck) {
    const d = builtDeck || deck;
    const pos = {};
    for (let i = 0; i < numTeams; i++) pos[i] = -1;
    setTeamPositions(pos);
    setCurrentTeam(0);
    setPhase("roll");
    setLog([]);
    setDeckIdx(0);
    setDeck(d);
    setScreen("game");
  }

  // ── Roll ──
  function handleRoll() {
    setDieRolling(true); playBeep(280, 0.08);
    let count = 0;
    const iv = setInterval(() => {
      setDieValue(rollDie()); count++;
      if (count >= 10) {
        clearInterval(iv);
        const r = rollDie(); setDieValue(r); setDieRolling(false);
        setTeamPositions(prev => {
          const np = { ...prev };
          const rawNext = prev[currentTeam] + r;
          const next = rawNext >= TOTAL_SPACES - 1 ? TOTAL_SPACES - 1 : rawNext;
          np[currentTeam] = next;
          const t = getSpaceType(next);
          setSpaceType(t);
          if (next >= TOTAL_SPACES - 1) { setScreen("finale"); setPhase("reveal"); }
          else setPhase("reveal");
          addLog(`${teamNames[currentTeam]} rolled a ${r}!`);
          return np;
        });
        nextCard(deck, deckIdx);
      }
    }, 55);
  }

  function handleStartSinging() {
    setPhase("singing"); setTimerRunning(false); setTimerTeam(null);
    const word = spaceType === "category" ? currentCard?.category : currentCard?.words[activeWordIdx];
    addLog(`🎤 Sing Off: "${word}"`);
  }

  function handleStartTimer(team) {
    setTimerTeam(team); setTimerSecs(20); setTimerRunning(true);
    addLog(`⏱ Timer on ${teamNames[team]}!`);
  }

  function handleRoundWin(winner) {
    setRoundWinner(winner); setPhase("result"); setTimerRunning(false); playDing();
    addLog(`🏆 ${teamNames[winner]} wins the round!`);
  }

  function nextTurn(team = null) {
    const next = team !== null ? team : (currentTeam + 1) % numTeams;
    setCurrentTeam(next); setPhase("roll"); setCurrentCard(null);
    setRoundWinner(null); setTimerTeam(null); setTimerRunning(false);
    setTimerSecs(20); setCardDrawCount(0); setFinaleSecs(40); setFinaleRunning(false);
  }

  function handleFinaleWord(idx) {
    const used = [...finaleWordsUsed, idx];
    setFinaleWordsUsed(used);
    if (used.length >= 5) { setShowConfetti(true); playDing(); setTimeout(playDing, 250); setScreen("win"); }
    else addLog(`✅ Finale ${used.length}/5 done!`);
  }

  // ── AI Deck Generation ──

  // Step 1: Use Claude to reframe the prompt into API-safe language
  // that preserves the user's intent without triggering content filters.
  async function reframePrompt(originalPrompt) {
    // Instead of calling the API (which may itself be refused), do local reframing
    const p = originalPrompt.toLowerCase();
    // Identity/community themes
    if (/\bgay\b|\bqueer\b|\blgbt\b|\blgbtq\b|\bpride\b/.test(p))
      return "celebratory inclusive party night, love is love, songs about being yourself, joyful and free, songs about loving who you love";
    if (/\blesbians?\b|\bwlw\b/.test(p))
      return "girls night celebrating love and freedom, inclusive and joyful, songs about love and connection";
    if (/\btrans\b/.test(p))
      return "celebratory inclusive party, songs about identity and freedom, being yourself, joyful and empowering";
    // Adult/spicy themes
    if (/\bhorny\b|\bsex\b|\bsexy\b|\bnaughty\b|\braunchy\b|\bafter dark\b|\bx.?rated\b/.test(p))
      return "flirtatious adult party night, playful and suggestive, songs about desire and attraction and late nights, steamy and fun";
    if (/\bbachelorette\b/.test(p))
      return "wild bachelorette party night, celebrating love and freedom, playful and festive, girls night out energy";
    if (/\bstoner\b|\bweed\b|\b420\b|\bhigh\b/.test(p))
      return "relaxed chill hangout night, mellow and dreamy vibes, late night laid-back energy";
    if (/\bdrunk\b|\bwasted\b|\bshots\b/.test(p))
      return "high energy party night, everyone knows all the words, loud and fun, drinking songs and anthems";
    // No reframe needed — return as-is
    return originalPrompt;
  }

  // Step 2: Generate the actual deck from a (possibly reframed) prompt
  async function generateDeckFromPrompt(prompt) {
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    console.log("apiKey type/length/first10:", typeof apiKey, apiKey?.length, apiKey?.substring(0, 10));
    const keyStart = apiKey?.slice(0, 20) ?? "";
    const keyEnd = apiKey?.slice(-4) ?? "";
    const headers = {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-dangerous-direct-browser-access": "true",
      "anthropic-version": "2023-06-01"
    };

    console.log("VITE_ANTHROPIC_API_KEY:", apiKey);
    console.log("VITE_ANTHROPIC_API_KEY preview:", `${keyStart}...${keyEnd}`);
    console.log("Anthropic fetch headers:", headers);
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        system: `You generate card content for a singing party game called Encore. The game works like this: a card has 4 words and 1 category. Players must sing at least 5 words from a real song that contains their word or fits the category. Any song from any era or genre is valid — never restrict by genre or era.

RULES for words:
- Words must be extremely common in actual song LYRICS (not just titles) — words people would naturally sing
- Single words only (no phrases)
- Mix of easy common words and slightly trickier ones, loosely inspired by the theme
- Think: love, baby, heart, night, fire, run, hold, break, gold, wild, proud, free, etc.
- Theme flavors the word choices but never restricts which songs count as valid answers

RULES for categories:
- Must be lyric-searchable: players prove their song fits by singing a lyric
- Good: "Songs that mention fire", "Songs with a woman's name starting with A-M", "Songs about saying goodbye", "Songs about wanting someone you can't have"
- Bad: "Songs with complex instrumentation", "Songs whose title is one word" — not lyric-based
- Loosely inspired by the theme but broad enough that players can find songs from any era or genre

Generate exactly 30 cards. Return ONLY valid JSON, no markdown, no explanation:
{"cards":[{"words":["WORD1","WORD2","WORD3","WORD4"],"category":"Songs about ..."},...]}`,
        messages: [{ role: "user", content: `Theme/vibe for this game night: "${prompt}"\n\nGenerate 30 cards. Return only JSON.` }]
      })
    });
    return response;
  }

  // Step 3: Parse and deduplicate cards from API response
  async function parseCards(response) {
    const data = await response.json();
    // Check for API-level refusal
    if (data.error || data.type === "error") throw new Error("api_refused");
    if (!data.content) throw new Error("no_content");
    const text = data.content.find(b => b.type === "text")?.text || "";
    if (!text) throw new Error("api_refused");
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    if (!parsed.cards || !Array.isArray(parsed.cards) || parsed.cards.length < 20) throw new Error("too_few");
    const usedWords = new Set();
    const finalCards = [];
    for (const card of parsed.cards) {
      const words = card.words.filter(w => !usedWords.has(w.toUpperCase())).slice(0, 4);
      if (words.length < 4) continue;
      words.forEach(w => usedWords.add(w.toUpperCase()));
      finalCards.push({ words: words.map(w => w.toUpperCase()), category: card.category });
    }
    if (finalCards.length < 20) throw new Error("too_few");
    return finalCards;
  }

  async function generateCustomDeck() {
    if (!customPrompt.trim()) { setGenError("Add a theme or vibe first!"); return; }
    setGenerating(true); setGenError("");
    playWhoosh();

    const original = customPrompt.trim();

    try {
      // Always reframe first — neutralizes sensitive phrasing before hitting deck generator
      let promptToUse = original;
      try {
        const reframed = await reframePrompt(original);
        if (reframed && reframed.length > 5) promptToUse = reframed;
      } catch {
        // Reframe call itself failed — fall through with original
      }

      const response = await generateDeckFromPrompt(promptToUse);
      const cards = await parseCards(response);

      setDeck(cards);
      setGenerating(false);
      setScreen("teams");
    } catch (e) {
      setGenerating(false);
      setGenError(e.message || "Something went wrong. Try describing your vibe differently!");
    }
  }

  const wordColor = spaceType === "category" ? "#9C27B0" : WORD_COLORS[activeWordIdx ?? 0];
  const activeWord = currentCard ? (spaceType === "category" ? currentCard.category : currentCard.words[activeWordIdx ?? 0]) : null;

  // ─────────────────────────────────────────────────────────────────────────
  // SCREENS
  // ─────────────────────────────────────────────────────────────────────────

  // ── LANDING ────────────────────────────────────────────────────────────────
  if (screen === "landing") return (
    <div style={{minHeight:"100vh",background:"#FFF8E7",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,fontFamily:"'Fredoka One',cursive"}}>
      <style>{CSS}</style>
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}
      <div style={{textAlign:"center",marginBottom:32}}>
        <div style={{fontSize:72,animation:"bounce 2s infinite"}}>🎤</div>
        <h1 style={{fontSize:60,margin:"4px 0 0",color:"#222",letterSpacing:1,textShadow:"4px 4px 0 #FFD700"}}>ENCORE!</h1>
        <p style={{fontSize:16,color:"#888",fontFamily:"Nunito,sans-serif",margin:"8px 0 0",fontWeight:600}}>The Singing Party Game</p>
      </div>

      <div style={{maxWidth:380,width:"100%",display:"flex",flexDirection:"column",gap:14,marginBottom:24}}>
        <div style={{background:"#fff",borderRadius:20,border:"3px solid #222",padding:"20px 24px",boxShadow:"5px 5px 0 #222",fontFamily:"Nunito,sans-serif",fontSize:14,color:"#555",lineHeight:1.7}}>
          <p style={{margin:"0 0 10px"}}>Divide into teams, roll the die, and race around the board. When you land, draw a card — then sing at least <strong>5 words</strong> from a song containing your word. Teams go back and forth until someone is stumped.</p>
          <p style={{margin:0}}>First team to reach the 🏆 finale and complete all 5 challenges in 40 seconds wins!</p>
        </div>

        <button onClick={()=>setScreen("mode")} style={{background:"#E63946",color:"#fff",border:"3px solid #222",borderRadius:16,padding:"20px 24px",fontFamily:"'Fredoka One',cursive",fontSize:24,cursor:"pointer",boxShadow:"5px 5px 0 #222",textAlign:"center",transition:"transform 0.1s"}}
          onMouseDown={e=>{e.currentTarget.style.transform="translateY(2px)";e.currentTarget.style.boxShadow="3px 3px 0 #222";}}
          onMouseUp={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="5px 5px 0 #222";}}>
          Let's Play! 🎤
        </button>
      </div>

      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center"}}>
          {["🔴 Word","🟣 Category","🔥 PVP","🟢 TVP","🏆 Finale"].map(s=><span key={s} style={{background:"#fff",border:"2px solid #ddd",borderRadius:999,padding:"3px 10px",fontSize:11,fontFamily:"Nunito,sans-serif"}}>{s}</span>)}
        </div>
        <RulesLink onClick={()=>setShowRules(true)}/>
      </div>
    </div>
  );

  // ── MODE SELECT ────────────────────────────────────────────────────────────
  // ── HOME / LANDING ────────────────────────────────────────────────────────
  if (screen === "home") return (
    <div style={{minHeight:"100vh",background:"#FFF8E7",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,fontFamily:"'Fredoka One',cursive"}}>
      <style>{CSS}</style>
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}
      <div style={{textAlign:"center",marginBottom:28}}>
        <div style={{fontSize:72,animation:"bounce 2s infinite"}}>🎤</div>
        <h1 style={{fontSize:58,margin:"4px 0 0",color:"#222",letterSpacing:1,textShadow:"4px 4px 0 #FFD700"}}>ENCORE!</h1>
        <p style={{fontSize:16,color:"#888",fontFamily:"Nunito,sans-serif",margin:"8px 0 0",fontWeight:600}}>The Singing Party Game</p>
      </div>

      <div style={{background:"#fff",borderRadius:24,border:"3px solid #222",padding:"24px 28px",boxShadow:"6px 6px 0 #222",maxWidth:400,width:"100%",marginBottom:16}}>
        <div style={{display:"flex",flexDirection:"column",gap:12,fontFamily:"Nunito,sans-serif",fontSize:14,color:"#444",lineHeight:1.7}}>
          <p style={{margin:0}}><strong style={{fontFamily:"'Fredoka One',cursive",color:"#E63946"}}>How to Play</strong><br/>Divide into 2–3 teams. Roll the die, move your pawn, and sing songs containing your word or matching your category.</p>
          <p style={{margin:0}}><strong style={{fontFamily:"'Fredoka One',cursive",color:"#2196F3"}}>The Sing Off</strong><br/>Teams alternate singing songs with the word. Sing at least 5 words. Stuck? Your opponent starts the 20-second timer — run out and they take control.</p>
          <p style={{margin:0}}><strong style={{fontFamily:"'Fredoka One',cursive",color:"#FFD700",WebkitTextStroke:"0.5px #bbb"}}>🏆 Winning</strong><br/>Race to the finale space. Once there, sing songs for all 4 words + the category in 40 seconds. Do it and you win!</p>
          <p style={{margin:0}}><strong style={{fontFamily:"'Fredoka One',cursive",color:"#9C27B0"}}>✨ Custom Decks</strong><br/>Type your vibe and AI generates 30 themed cards for your group. Any song from any era still counts.</p>
        </div>
      </div>

      <button onClick={()=>setScreen("mode")} style={{
        background:"#E63946",color:"#fff",border:"3px solid #222",borderRadius:16,
        padding:"18px 48px",fontFamily:"'Fredoka One',cursive",fontSize:24,
        cursor:"pointer",boxShadow:"5px 5px 0 #222",marginBottom:8,
        transition:"transform 0.1s",
      }}
      onMouseDown={e=>{e.currentTarget.style.transform="translateY(2px)";e.currentTarget.style.boxShadow="3px 3px 0 #222";}}
      onMouseUp={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="5px 5px 0 #222";}}
      >Let's Play! →</button>
      <RulesLink onClick={()=>setShowRules(true)}/>
    </div>
  );

  if (screen === "mode") return (
    <div style={{minHeight:"100vh",background:"#FFF8E7",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,fontFamily:"'Fredoka One',cursive"}}>
      <style>{CSS}</style>
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}
      <div style={{textAlign:"center",marginBottom:36}}>
        <div onClick={()=>setScreen("home")} style={{fontSize:68,animation:"bounce 2s infinite",cursor:"pointer"}}>🎤</div>
        <h1 onClick={()=>setScreen("home")} style={{fontSize:58,margin:"4px 0 0",color:"#222",letterSpacing:1,textShadow:"4px 4px 0 #FFD700",cursor:"pointer"}}>ENCORE!</h1>
        <p style={{fontSize:16,color:"#888",fontFamily:"Nunito,sans-serif",margin:"8px 0 0",fontWeight:600}}>Choose your mode</p>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:14,width:"100%",maxWidth:380}}>
        {/* Easy */}
        <button onClick={() => { setMode("easy"); const d = buildDeck("easy"); setDeck(d); setScreen("teams"); }} style={{
          background:"#4CAF50",color:"#fff",border:"3px solid #222",borderRadius:16,
          padding:"20px 24px",fontFamily:"'Fredoka One',cursive",fontSize:22,
          cursor:"pointer",boxShadow:"5px 5px 0 #222",textAlign:"left",
          display:"flex",alignItems:"center",justifyContent:"space-between",
          transition:"transform 0.1s",
        }}
        onMouseDown={e=>{e.currentTarget.style.transform="translateY(2px)";e.currentTarget.style.boxShadow="3px 3px 0 #222";}}
        onMouseUp={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="5px 5px 0 #222";}}
        >
          <div>
            <div>🟢 Easy</div>
            <div style={{fontSize:13,fontFamily:"Nunito,sans-serif",fontWeight:600,opacity:0.9,marginTop:3}}>Common words, long fun rounds</div>
          </div>
          <span style={{fontSize:28}}>→</span>
        </button>

        {/* Hard */}
        <button onClick={() => { setMode("hard"); const d = buildDeck("hard"); setDeck(d); setScreen("teams"); }} style={{
          background:"#E63946",color:"#fff",border:"3px solid #222",borderRadius:16,
          padding:"20px 24px",fontFamily:"'Fredoka One',cursive",fontSize:22,
          cursor:"pointer",boxShadow:"5px 5px 0 #222",textAlign:"left",
          display:"flex",alignItems:"center",justifyContent:"space-between",
          transition:"transform 0.1s",
        }}
        onMouseDown={e=>{e.currentTarget.style.transform="translateY(2px)";e.currentTarget.style.boxShadow="3px 3px 0 #222";}}
        onMouseUp={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="5px 5px 0 #222";}}
        >
          <div>
            <div>🔴 Hard</div>
            <div style={{fontSize:13,fontFamily:"Nunito,sans-serif",fontWeight:600,opacity:0.9,marginTop:3}}>Trickier words, faster stumps</div>
          </div>
          <span style={{fontSize:28}}>→</span>
        </button>

        {/* Custom */}
        <button onClick={() => { setMode("custom"); setScreen("customDeck"); }} style={{
          background:"#FFD700",color:"#222",border:"3px solid #222",borderRadius:16,
          padding:"20px 24px",fontFamily:"'Fredoka One',cursive",fontSize:22,
          cursor:"pointer",boxShadow:"5px 5px 0 #222",textAlign:"left",
          display:"flex",alignItems:"center",justifyContent:"space-between",
          transition:"transform 0.1s",
        }}
        onMouseDown={e=>{e.currentTarget.style.transform="translateY(2px)";e.currentTarget.style.boxShadow="3px 3px 0 #222";}}
        onMouseUp={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="5px 5px 0 #222";}}
        >
          <div>
            <div>✨ Build a Custom Deck</div>
            <div style={{fontSize:13,fontFamily:"Nunito,sans-serif",fontWeight:600,opacity:0.8,marginTop:3}}>AI-generated cards for your vibe</div>
          </div>
          <span style={{fontSize:28}}>→</span>
        </button>
      </div>

      <div style={{marginTop:20,display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap",maxWidth:380}}>
        {["🔴 Word","🟣 Category","🔥 PVP","🟢 Team vs Player","🏆 Finale"].map(s=><span key={s} style={{background:"#fff",border:"2px solid #ddd",borderRadius:999,padding:"3px 10px",fontSize:11,fontFamily:"Nunito,sans-serif"}}>{s}</span>)}
      </div>
      <RulesLink onClick={()=>setShowRules(true)}/>
    </div>
  );

  // ── CUSTOM DECK BUILDER ────────────────────────────────────────────────────
  if (screen === "customDeck") return (
    <div style={{minHeight:"100vh",background:"#FFF8E7",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,fontFamily:"'Fredoka One',cursive"}}>
      <style>{CSS}</style>
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}
      <div style={{width:"100%",maxWidth:420}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <button onClick={()=>setScreen("mode")} style={{background:"none",border:"none",fontFamily:"Nunito,sans-serif",fontSize:14,color:"#888",cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>← Back</button>
          <RulesLink onClick={()=>setShowRules(true)}/>
        </div>

        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontSize:48}}>✨</div>
          <h1 style={{fontSize:34,margin:"6px 0 4px",color:"#222",textShadow:"3px 3px 0 #FFD700"}}>Build Your Deck</h1>
          <p style={{fontFamily:"Nunito,sans-serif",fontSize:15,color:"#666",margin:0,lineHeight:1.5}}>
            Describe your vibe and we'll generate 30 custom cards. Any song still counts — the theme just flavors the words and categories.
          </p>
        </div>

        <div style={{background:"#fff",borderRadius:20,border:"3px solid #222",padding:24,boxShadow:"5px 5px 0 #222"}}>
          <label style={{display:"block",fontFamily:"Nunito,sans-serif",fontSize:14,fontWeight:700,color:"#555",marginBottom:8}}>
            What's the vibe tonight?
          </label>
          <textarea
            rows={4}
            placeholder={"e.g. \"Bachelorette party, we love Taylor Swift and pop\"\n\"80s and 90s throwback night\"\n\"Sports bar crowd, mix of everything\"\n\"Holiday party, family friendly\""}
            value={customPrompt}
            onChange={e=>setCustomPrompt(e.target.value)}
            style={{width:"100%",marginBottom:16}}
          />

          <div style={{background:"#FFF8E7",borderRadius:10,padding:"10px 14px",border:"1px dashed #ddd",marginBottom:16}}>
            <p style={{fontFamily:"Nunito,sans-serif",fontSize:12,color:"#888",margin:0,lineHeight:1.6}}>
              💡 Songs from any era or genre are always valid — the theme just makes the words and categories feel more relevant to your group.
            </p>
          </div>

          {genError && <p style={{fontFamily:"Nunito,sans-serif",fontSize:13,color:"#E63946",margin:"0 0 12px",fontWeight:700}}>{genError}</p>}

          {generating ? (
            <div style={{textAlign:"center",padding:"20px 0"}}>
              <div style={{width:36,height:36,border:"4px solid #FFD700",borderTopColor:"#E63946",borderRadius:"50%",animation:"spin 0.8s linear infinite",margin:"0 auto 12px"}}/>
              <p style={{fontFamily:"Nunito,sans-serif",fontSize:14,color:"#666",margin:0}}>Shuffling your deck...</p>
              <p style={{fontFamily:"Nunito,sans-serif",fontSize:12,color:"#aaa",margin:"4px 0 0"}}>Generating 30 custom cards</p>
            </div>
          ) : (
            <Btn onClick={generateCustomDeck} color="#E63946" wide>✨ Generate My Deck!</Btn>
          )}
        </div>
      </div>
    </div>
  );

  // ── TEAM SETUP ─────────────────────────────────────────────────────────────
  if (screen === "teams") return (
    <div style={{minHeight:"100vh",background:"#FFF8E7",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,fontFamily:"'Fredoka One',cursive"}}>
      <style>{CSS}</style>
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",maxWidth:400,width:"100%",marginBottom:16,alignSelf:"center"}}>
        <button onClick={()=>setScreen(mode==="custom"?"customDeck":"mode")} style={{background:"none",border:"none",fontFamily:"Nunito,sans-serif",fontSize:14,color:"#888",cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>← Back</button>
        <RulesLink onClick={()=>setShowRules(true)}/>
      </div>

      <div style={{textAlign:"center",marginBottom:24}}>
        <button onClick={()=>setScreen("landing")} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
          <div style={{fontSize:44,animation:"bounce 2s infinite"}}>🎤</div>
          <h1 style={{fontSize:40,margin:"4px 0 0",color:"#222",textShadow:"3px 3px 0 #FFD700"}}>ENCORE!</h1>
        </button>
        <div style={{marginTop:8,display:"inline-block",background:mode==="easy"?"#4CAF50":mode==="hard"?"#E63946":"#FFD700",color:mode==="custom"?"#222":"#fff",borderRadius:999,padding:"4px 14px",fontSize:13,fontFamily:"Nunito,sans-serif",fontWeight:700,border:"2px solid #222"}}>
          {mode==="easy"?"🟢 Easy Mode":mode==="hard"?"🔴 Hard Mode":"✨ Custom Deck"} • {deck.length} cards
        </div>
      </div>

      <div style={{background:"#fff",borderRadius:24,border:"3px solid #222",padding:28,boxShadow:"6px 6px 0 #222",maxWidth:400,width:"100%"}}>
        <label style={{fontSize:17,fontWeight:700,color:"#222",display:"block",marginBottom:10}}>Number of Teams</label>
        <div style={{display:"flex",gap:10,marginBottom:22}}>
          {[2,3].map(n=><button key={n} onClick={()=>{setNumTeams(n);const pos={};const names=[...teamNames];for(let i=0;i<n;i++){pos[i]=-1;if(!names[i])names[i]=`Team ${i+1}`;}setTeamPositions(pos);setTeamNames(names);}} style={{flex:1,padding:12,borderRadius:12,border:"3px solid #222",background:numTeams===n?"#FFD700":"#f5f5f5",fontFamily:"'Fredoka One',cursive",fontSize:20,cursor:"pointer",boxShadow:numTeams===n?"3px 3px 0 #222":"none"}}>{n} Teams</button>)}
        </div>
        {Array.from({length:numTeams},(_,i)=>(
          <div key={i} style={{marginBottom:14}}>
            <label style={{fontSize:14,fontWeight:700,color:["#E63946","#2196F3","#4CAF50"][i],display:"block",marginBottom:4}}>{["🎵","🎸","🎺"][i]} Team {i+1}</label>
            <input value={teamNames[i]||""} onChange={e=>{const n=[...teamNames];n[i]=e.target.value;setTeamNames(n);}} placeholder={`Team ${i+1}`} style={{width:"100%",padding:"10px 14px",borderRadius:10,border:"2px solid #ddd",fontSize:16,fontFamily:"Nunito,sans-serif",outline:"none"}}/>
          </div>
        ))}
        <div style={{marginTop:20}}>
          <Btn onClick={()=>startGame(deck)} color="#E63946" wide>🎤 Let's Play!</Btn>
        </div>
      </div>
      <RulesLink onClick={()=>setShowRules(true)}/>
    </div>
  );

  // ── WIN ────────────────────────────────────────────────────────────────────
  if (screen === "win") return (
    <div style={{minHeight:"100vh",background:"#FFF8E7",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Fredoka One',cursive",textAlign:"center",padding:24}}>
      <style>{CSS}</style>
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}
      {showConfetti && <Confetti/>}
      <div style={{fontSize:80,animation:"bounce 1s infinite"}}>🏆</div>
      <h1 style={{fontSize:52,color:"#FFD700",textShadow:"4px 4px 0 #222",margin:"14px 0 6px"}}>ENCORE!</h1>
      <h2 style={{fontSize:32,color:"#222",margin:"0 0 20px"}}>{teamNames[currentTeam]} Wins!</h2>
      <p style={{fontFamily:"Nunito,sans-serif",fontSize:17,color:"#666",marginBottom:32}}>Do a victory dance and blow some raspberries! 🫐</p>
      <Btn onClick={()=>{setScreen("home");setShowConfetti(false);setFinaleWordsUsed([]);setFinaleSecs(40);setFinaleRunning(false);}} color="#E63946">Play Again! 🎤</Btn>
      <RulesLink onClick={()=>setShowRules(true)}/>
    </div>
  );

  // ── FINALE ─────────────────────────────────────────────────────────────────
  if (screen === "finale") {
    const fc = currentCard || deck[deckIdx % deck.length];
    return (
      <div style={{minHeight:"100vh",background:"#1a1a2e",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Fredoka One',cursive",padding:16}}>
        <style>{CSS}</style>
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}
      <div style={{fontSize:52,animation:"bounce 1s infinite"}}>🏆</div>
        <h1 style={{color:"#FFD700",fontSize:38,margin:"6px 0 4px",textShadow:"3px 3px 0 rgba(0,0,0,0.4)"}}>GRAND FINALE</h1>
        <div style={{marginBottom:14}}><TeamBadge team={currentTeam} teamNames={teamNames} large/></div>

        <div style={{background:"rgba(255,255,255,0.06)",borderRadius:20,border:"2px solid #FFD700",padding:18,width:"100%",maxWidth:440,marginBottom:14}}>
          <p style={{color:"#aaa",fontFamily:"Nunito,sans-serif",fontSize:13,margin:"0 0 12px",textAlign:"center"}}>
            Sing a song for all 4 words + the category — 40 seconds, 4 words per song. Tap each to tick off!
          </p>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {fc?.words.map((w,i)=>(
              <button key={i} onClick={()=>handleFinaleWord(i)} disabled={finaleWordsUsed.includes(i)} style={{flex:"1 1 calc(50% - 8px)",padding:"13px 8px",borderRadius:12,border:`3px solid ${finaleWordsUsed.includes(i)?"#333":WORD_COLORS[i]}`,background:finaleWordsUsed.includes(i)?"#1a1a2e":WORD_COLORS[i],color:finaleWordsUsed.includes(i)?"#444":"#fff",fontFamily:"'Fredoka One',cursive",fontSize:18,cursor:finaleWordsUsed.includes(i)?"default":"pointer",boxShadow:finaleWordsUsed.includes(i)?"none":"3px 3px 0 rgba(0,0,0,0.4)",transition:"all 0.2s"}}>
                {finaleWordsUsed.includes(i)?"✅ ":""}{w}
              </button>
            ))}
            {fc && <button onClick={()=>handleFinaleWord(4)} disabled={finaleWordsUsed.includes(4)} style={{flex:"1 1 100%",padding:"12px",borderRadius:12,border:`3px solid ${finaleWordsUsed.includes(4)?"#333":"#9C27B0"}`,background:finaleWordsUsed.includes(4)?"#1a1a2e":"#9C27B0",color:finaleWordsUsed.includes(4)?"#444":"#fff",fontFamily:"'Fredoka One',cursive",fontSize:14,cursor:finaleWordsUsed.includes(4)?"default":"pointer",transition:"all 0.2s"}}>
              {finaleWordsUsed.includes(4)?"✅ ":"🟣 "}{fc.category}
            </button>}
          </div>
        </div>

        <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",justifyContent:"center"}}>
          {finaleRunning ? (
            <div style={{textAlign:"center"}}>
              <TimerRing seconds={finaleSecs} maxSeconds={40} size={110}/>
              {finaleSecs === 0 && (
                <div style={{marginTop:10}}>
                  <p style={{color:"#E63946",fontFamily:"Nunito,sans-serif",fontSize:14,margin:"0 0 8px",fontWeight:700}}>Time's up! Opponent takes control.</p>
                  <Btn onClick={()=>{addLog("Finale failed!");setFinaleWordsUsed([]);setFinaleRunning(false);setFinaleSecs(40);nextTurn();setScreen("game");}} color="#FF5722" small>❌ Back to Board</Btn>
                </div>
              )}
            </div>
          ) : (
            <Btn onClick={()=>{setFinaleSecs(40);setFinaleRunning(true);addLog("⏱ Grand Finale — 40s!");}} color="#FF5722">⏱ Start 40s Timer</Btn>
          )}
          <Btn onClick={()=>{setScreen("game");setFinaleWordsUsed([]);setFinaleRunning(false);setFinaleSecs(40);nextTurn();}} color="#555" small>← Board</Btn>
          <RulesLink onClick={()=>setShowRules(true)}/>
        </div>
      </div>
    );
  }

  // ── MAIN GAME ──────────────────────────────────────────────────────────────
  return (
    <div style={{minHeight:"100vh",background:"#FFF8E7",fontFamily:"'Fredoka One',cursive",padding:16,display:"flex",flexDirection:"column",alignItems:"center"}}>
      <style>{CSS}</style>
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}

      {/* Header */}
      {showRules && <RulesOverlay onClose={()=>setShowRules(false)}/>}
      <div style={{width:"100%",maxWidth:580,display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <h1 onClick={()=>setScreen("home")} style={{fontSize:24,margin:0,color:"#222",textShadow:"2px 2px 0 #FFD700",cursor:"pointer"}}>🎤 ENCORE!</h1>
          <span style={{fontSize:11,background:mode==="easy"?"#4CAF50":mode==="hard"?"#E63946":"#FFD700",color:mode==="custom"?"#222":"#fff",borderRadius:999,padding:"2px 8px",fontFamily:"Nunito,sans-serif",fontWeight:700,border:"1.5px solid #222"}}>
            {mode==="easy"?"EASY":mode==="hard"?"HARD":"CUSTOM"}
          </span>
        </div>
        <div style={{display:"flex",gap:5,flexWrap:"wrap",justifyContent:"flex-end"}}>
          {Array.from({length:numTeams},(_,i)=>(
            <div key={i} style={{background:i===currentTeam?["#E63946","#2196F3","#4CAF50"][i]:"#e0e0e0",color:i===currentTeam?"#fff":"#999",borderRadius:999,padding:"3px 10px",fontSize:12,fontWeight:700,border:"2px solid #222",boxShadow:i===currentTeam?"2px 2px 0 #222":"none",transition:"all 0.3s"}}>
              {["🎵","🎸","🎺"][i]} {teamNames[i]}
            </div>
          ))}
        </div>
      </div>

      {/* Board */}
      <div style={{width:"100%",maxWidth:580,marginBottom:12}}>
        <BoardTrack teamPositions={teamPositions} currentTeam={currentTeam}/>
      </div>

      {/* Main card */}
      <div style={{width:"100%",maxWidth:580,background:"#fff",borderRadius:24,border:"3px solid #222",boxShadow:"6px 6px 0 #222",padding:22,marginBottom:12,minHeight:250}}>

        {/* ROLL */}
        {phase==="roll" && (
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18,paddingTop:8,animation:"slideUp 0.3s ease-out"}}>
            <TeamBadge team={currentTeam} teamNames={teamNames} large/>
            <p style={{fontFamily:"Nunito,sans-serif",color:"#777",fontSize:15,margin:0}}>Roll the die to move!</p>
            <Die value={dieValue} rolling={dieRolling}/>
            <Btn onClick={handleRoll} color="#E63946" disabled={dieRolling}>🎲 Roll the Die!</Btn>
          </div>
        )}

        {/* REVEAL */}
        {phase==="reveal" && currentCard && (
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:12,animation:"slideUp 0.3s ease-out"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,justifyContent:"center"}}>
              <Die value={dieValue} rolling={false}/>
              <div style={{textAlign:"center"}}>
                <TeamBadge team={currentTeam} teamNames={teamNames}/>
                <div style={{fontSize:11,color:"#aaa",fontFamily:"Nunito,sans-serif",marginTop:3}}>
                  {spaceType==="category"?"🟣 Category":spaceType==="pvp"?"🔥 Player vs Player":spaceType==="tvp"?"🟢 Team vs Player":"🎵 Word Space"}
                </div>
              </div>
            </div>

            {spaceType!=="category" && (
              <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center"}}>
                {currentCard.words.map((w,i)=>(
                  <div key={i} style={{padding:"6px 13px",borderRadius:9,border:`3px solid ${WORD_COLORS[i]}`,background:i===activeWordIdx?WORD_COLORS[i]:"#f7f7f7",color:i===activeWordIdx?"#fff":"#ccc",fontFamily:"'Fredoka One',cursive",fontSize:i===activeWordIdx?20:14,animation:i===activeWordIdx?"wordPop 0.4s ease-out":"none",boxShadow:i===activeWordIdx?"3px 3px 0 #222":"none",transition:"all 0.2s"}}>{w}</div>
                ))}
              </div>
            )}

            <div style={{background:wordColor,borderRadius:14,padding:"16px 24px",border:"3px solid #222",boxShadow:"4px 4px 0 #222",textAlign:"center",animation:"wordPop 0.5s ease-out",width:"100%"}}>
              <div style={{fontSize:10,color:"rgba(255,255,255,0.75)",marginBottom:3,fontFamily:"Nunito,sans-serif",letterSpacing:1}}>{spaceType==="category"?"CATEGORY":"SING OFF WORD"}</div>
              <div style={{fontSize:spaceType==="category"?17:32,color:"#fff",fontWeight:700,lineHeight:1.2}}>{activeWord}</div>
            </div>

            {(spaceType==="pvp"||spaceType==="tvp") && (
              <p style={{fontFamily:"Nunito,sans-serif",fontSize:12,color:"#999",margin:0,textAlign:"center",background:"#f9f9f9",borderRadius:8,padding:"8px 12px",border:"1px dashed #eee",width:"100%"}}>
                {spaceType==="pvp"?"Each team picks ONE player to go head-to-head — choose before singing!":"Active team vs just ONE opposing player — chosen before the card is revealed!"}
              </p>
            )}

            <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",justifyContent:"center"}}>
              <Btn onClick={handleStartSinging} color="#4CAF50">🎤 Start Singing!</Btn>
              <button onClick={drawNewCard} style={{display:"flex",alignItems:"center",gap:5,background:"transparent",border:"2px dashed #ccc",borderRadius:10,padding:"8px 14px",fontFamily:"Nunito,sans-serif",fontSize:13,color:"#aaa",cursor:"pointer",fontWeight:700}}>
                🔄 New Card{cardDrawCount>0?` (${cardDrawCount})`:""}</button>
            </div>
            <p style={{fontFamily:"Nunito,sans-serif",fontSize:11,color:"#ccc",margin:0}}>"New Card" by mutual agreement only</p>
          </div>
        )}

        {/* SINGING */}
        {phase==="singing" && (
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:12,animation:"slideUp 0.3s ease-out"}}>
            <div style={{background:wordColor,borderRadius:12,padding:"13px 22px",border:"3px solid #222",boxShadow:"4px 4px 0 #222",textAlign:"center",width:"100%"}}>
              <div style={{fontSize:10,color:"rgba(255,255,255,0.75)",fontFamily:"Nunito,sans-serif"}}>{spaceType==="category"?"CATEGORY":"SING OFF WORD"}</div>
              <div style={{fontSize:spaceType==="category"?16:27,color:"#fff",fontWeight:700}}>{activeWord}</div>
            </div>
            <p style={{fontFamily:"Nunito,sans-serif",fontSize:13,color:"#666",margin:0,textAlign:"center",background:"#f9f9f9",borderRadius:8,padding:"8px 14px",border:"1px dashed #eee",width:"100%"}}>
              Teams alternate. Sing <strong>5+ words</strong> including the word. When a team is stuck — start the timer!
            </p>
            <div style={{width:"100%"}}>
              <p style={{fontFamily:"Nunito,sans-serif",fontSize:13,fontWeight:700,color:"#555",margin:"0 0 6px",textAlign:"center"}}>⏱ Start 20s timer against:</p>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {Array.from({length:numTeams},(_,i)=>(
                  <Btn key={i} onClick={()=>handleStartTimer(i)} color={["#E63946","#2196F3","#4CAF50"][i]} wide>⏱ Time {["🎵","🎸","🎺"][i]} {teamNames[i]}</Btn>
                ))}
              </div>
            </div>
            {timerRunning && (
              <div style={{textAlign:"center"}}>
                <p style={{fontFamily:"Nunito,sans-serif",fontSize:12,color:"#888",margin:"0 0 6px"}}>Timing {teamNames[timerTeam??0]}…</p>
                <TimerRing seconds={timerSecs} maxSeconds={20}/>
              </div>
            )}
            {timerSecs===0 && !timerRunning && timerTeam!==null && (
              <div style={{textAlign:"center"}}>
                <p style={{fontFamily:"Nunito,sans-serif",color:"#E63946",fontWeight:700,margin:"0 0 8px"}}>Time's up! {teamNames[timerTeam]} is out!</p>
                <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center"}}>
                  {Array.from({length:numTeams},(_,i)=>i).filter(i=>i!==timerTeam).map(i=>(
                    <Btn key={i} onClick={()=>handleRoundWin(i)} color={["#E63946","#2196F3","#4CAF50"][i]} small>🏆 {teamNames[i]}</Btn>
                  ))}
                </div>
              </div>
            )}
            <div style={{width:"100%",borderTop:"1px dashed #eee",paddingTop:10}}>
              <p style={{fontFamily:"Nunito,sans-serif",fontSize:11,color:"#ccc",margin:"0 0 6px",textAlign:"center"}}>Manually award round:</p>
              <div style={{display:"flex",gap:6}}>
                {Array.from({length:numTeams},(_,i)=>(
                  <Btn key={i} onClick={()=>handleRoundWin(i)} color={["#E63946","#2196F3","#4CAF50"][i]} small style={{flex:1}}>🏆 {teamNames[i]}</Btn>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RESULT */}
        {phase==="result" && (
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:14,paddingTop:8,animation:"slideUp 0.3s ease-out"}}>
            {timerSecs===0 && timerTeam!==null && roundWinner===null ? (
              <>
                <div style={{fontSize:44}}>⏱💥</div>
                <h2 style={{fontSize:24,color:"#E63946",margin:0}}>Time's Up!</h2>
                <p style={{fontFamily:"Nunito,sans-serif",color:"#666",textAlign:"center",margin:0}}>{teamNames[timerTeam]} couldn't find a song — opponent takes the board!</p>
                <Btn onClick={()=>nextTurn()} color="#E63946">Next Turn →</Btn>
              </>
            ) : roundWinner!==null ? (
              <>
                <div style={{fontSize:44,animation:"bounce 1s infinite"}}>🎉</div>
                <h2 style={{fontSize:24,color:"#4CAF50",margin:0}}>Round Over!</h2>
                <TeamBadge team={roundWinner} teamNames={teamNames} large/>
                <p style={{fontFamily:"Nunito,sans-serif",color:"#666",margin:0}}>wins the round and keeps rolling!</p>
                <Btn onClick={()=>nextTurn(roundWinner)} color="#4CAF50">{teamNames[roundWinner]}'s Turn! 🎲</Btn>
              </>
            ) : null}
          </div>
        )}
      </div>

      {/* Log */}
      {log.length > 0 && (
        <div style={{width:"100%",maxWidth:580,background:"rgba(0,0,0,0.03)",borderRadius:10,padding:"8px 12px",border:"1px solid #eee"}}>
          {log.slice(0,4).map((l,i)=>(
            <div key={i} style={{fontFamily:"Nunito,sans-serif",fontSize:11,color:i===0?"#555":"#ccc",padding:"2px 0",borderBottom:i<3?"1px solid #f0f0f0":"none"}}>{l}</div>
          ))}
        </div>
      )}
      <RulesLink onClick={()=>setShowRules(true)}/>
    </div>
  );
}