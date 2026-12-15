
(function(){
  "use strict";
  var $ = function(id){ return document.getElementById(id); };

  /* ---------------- data ---------------- */
  var STAGES = [
    {name:"種子", desc:"還埋在土裡，靜靜的。等一個開始的理由。"},
    {name:"發芽", desc:"冒出了一點嫩芽，好像開始在意了。"},
    {name:"長葉", desc:"葉子一片一片長出來，越來越有精神。"},
    {name:"含苞", desc:"花苞鼓鼓的，只差最後一點陽光。"},
    {name:"開花", desc:"開花了。是那種不用說出口也懂的關係。"}
  ];
  function stageOf(points){ return points>=11?4 : points>=8?3 : points>=5?2 : points>=2?1 : 0; }

  var CHARACTERS = [
    { id:"li", name:"李翔凱", initial:"翔", color:"#f2994a", pot:"#e07856", points:0, unread:0,
      tagline:"亮晃晃的，像向著太陽的人", preview:"老師！你放學後有空嗎？", time:"17:38",
      plant:"向日葵",
      finish:"謝謝你陪我聊天，老師。明天見！",
      locked:true,
      rounds:[
        { incoming:["老師！你放學後有空嗎？","海邊那家冰店今天有新口味，我想去試試看。"],
          choices:[
            {text:"好啊，一起去吧", delta:2, reply:["太好了！那我在校門口等你","不見不散喔"]},
            {text:"你請客嗎？", delta:1, reply:["哈哈，可以啊","老師請一半，我請一半"]},
            {text:"今天有點累……", delta:0, reply:["喔……那改天好了","你先好好休息"]}
          ]},
        { incoming:["對了，你喜歡什麼口味？","我每次都選海鹽，鹹鹹甜甜的，像海風的味道。"],
          choices:[
            {text:"海鹽聽起來不錯", delta:2, reply:["對吧！那我們點一樣的","我跟你說，第一口最驚艷"]},
            {text:"我喜歡芒果", delta:1, reply:["芒果也不錯，很夏天","那我們交換吃一口"]},
            {text:"隨便都可以", delta:0, reply:["隨便最難選了啦……"]}
          ]},
        { incoming:["其實我有點緊張，明天要上台報告。","老師，你緊張的時候都怎麼辦？"],
          choices:[
            {text:"深呼吸，你準備得很好了", delta:2, reply:["……嗯","聽你這樣說，好像真的沒那麼怕了"]},
            {text:"多練習幾次就好", delta:1, reply:["好，我今晚再練三遍"]},
            {text:"緊張也沒辦法啊", delta:0, reply:["說的也是……我自己想辦法"]}
          ]}
      ]},
    { id:"wei", name:"魏以嚴", initial:"嚴", color:"#3d6e8f", pot:"#4a6b7c", points:0, unread:0,
      tagline:"話不多，但一直站在那裡", preview:"老師，傘還你。", time:"16:52",
      plant:"松樹（暫定）",
      finish:"早點休息。晚安。",
      locked:true,
      rounds:[
        { incoming:["老師，傘還你。","昨天謝謝。"],
          choices:[
            {text:"不客氣，你沒淋濕就好", delta:2, reply:["嗯。","……謝謝你記得"]},
            {text:"傘先放你那吧", delta:1, reply:["好。需要的時候跟我說"]},
            {text:"喔，好", delta:0, reply:["……嗯。"]}
          ]},
        { incoming:["海堤那邊風很大。","放學如果要過去，記得加外套。"],
          choices:[
            {text:"你是在擔心我嗎？", delta:2, reply:["……只是提醒。","風真的很大。"]},
            {text:"好，我會記得", delta:1, reply:["嗯。"]},
            {text:"我不怕冷", delta:0, reply:["隨你。"]}
          ]},
        { incoming:["明天的巡邏，我陪你去。","一個人走夜路不安全。"],
          choices:[
            {text:"有你在就安心多了", delta:2, reply:["……我會一直在。"]},
            {text:"那就麻煩你了", delta:1, reply:["不麻煩。"]},
            {text:"不用啦", delta:0, reply:["……好。"]}
          ]}
      ]},
    { id:"xu", name:"許黎洋", initial:"許", color:"#5b8c5a", pot:"#7a9b6d", points:0, unread:0,
      tagline:"從小一起長大的人", preview:"黎洋，你還記得那家雜貨店嗎？", time:"17:21",
      plant:"勿忘我（暫定）",
      finish:"那就先這樣。……晚安，黎洋。",
      locked:true,
      rounds:[
        { incoming:["黎洋，你還記得小時候那家雜貨店嗎？","今天路過，發現它還開著。"],
          choices:[
            {text:"當然記得，我們常去買彈珠汽水", delta:2, reply:["你還記得啊……","我還以為只有我記得"]},
            {text:"有點印象", delta:1, reply:["那改天一起去看看？"]},
            {text:"哪一家？", delta:0, reply:["……沒事，當我沒說"]}
          ]},
        { incoming:["我買了你以前最喜歡的糖。","放在你桌上了。"],
          choices:[
            {text:"你還記得我喜歡這個？", delta:2, reply:["你的事，我都記得。"]},
            {text:"謝謝你", delta:1, reply:["不客氣，吃完再跟我說"]},
            {text:"我現在不吃糖了", delta:0, reply:["……這樣啊，那我拿回來"]}
          ]},
        { incoming:["這週末……你有空嗎？","沒什麼事，只是想找你去海邊走走。"],
          choices:[
            {text:"好啊，好久沒一起去了", delta:2, reply:["真的？","那說好了，不可以反悔"]},
            {text:"看情況吧", delta:1, reply:["好，我等你消息"]},
            {text:"最近很忙", delta:0, reply:["嗯，我知道了"]}
          ]}
      ]},
    { id:"cao", name:"曹佑鳴", initial:"鳴", color:"#8e6bbf", pot:"#9b7fb8", points:0, unread:0,
      tagline:"像風一樣，想去哪就去哪", preview:"老師，你看過清晨五點的海嗎？", time:"15:47",
      plant:"蒲公英（暫定）",
      finish:"風來了，我去海邊走走。回頭聊。",
      locked:true,
      rounds:[
        { incoming:["老師，你看過清晨五點的海嗎？","那時候的海是粉紅色的。"],
          choices:[
            {text:"沒看過，聽起來好美", delta:2, reply:["那下次我叫你","我們一起去看"]},
            {text:"五點也太早了", delta:1, reply:["哈哈，自由的代價就是早起"]},
            {text:"海不都是藍色的嗎", delta:0, reply:["你這樣說，海會傷心的"]}
          ]},
        { incoming:["我在畫一幅畫，畫到一半卡住了。","總覺得少了點什麼。"],
          choices:[
            {text:"少的是看畫的人吧", delta:2, reply:["……你這句話","我要寫在畫的背面"]},
            {text:"休息一下再畫", delta:1, reply:["說的也是，我去吹吹海風"]},
            {text:"那就別畫了", delta:0, reply:["嗯……也許吧"]}
          ]},
        { incoming:["如果有一天我離開小鎮去旅行","你會想我嗎？"],
          choices:[
            {text:"會，但我更希望你玩得開心", delta:2, reply:["……有你這句話","我去哪都不怕了"]},
            {text:"記得寄明信片", delta:1, reply:["好，第一張就寄給你"]},
            {text:"應該不會吧", delta:0, reply:["哈哈，你真直接"]}
          ]}
      ]},
    { id:"glass", name:"玻璃清潔劑", initial:"玻", color:"#7a9cc4", pot:"#6b8cae", points:0, unread:0,
      tagline:"遊戲裡認識的隊友", preview:"要加好友嗎。", time:"",
      plant:"？？？（未定）",
      finish:"先下了，晚安。明天線上見。",
      locked:true,
      rounds:[
        { incoming:["在？","昨天那場你後面那波操作有點危險啊","不過最後那波團戰打得不錯"],
          choices:[
            {text:"昨天謝謝你 carry 我", delta:2, reply:["小事","你觀念不錯，就是手速要再練"]},
            {text:"我昨天是手滑", delta:1, reply:["我看出來了","下次手滑前先跟我說一聲"]},
            {text:"你昨天話也太多了吧", delta:0, reply:["……","我只是實話實說"]}
          ]},
        { incoming:["對了，你都什麼時候上線？","我晚上比較有空，白天要打工"],
          choices:[
            {text:"我也是晚上，九點後", delta:2, reply:["那就九點，不見不散","遲到的人請喝飲料"]},
            {text:"看情況，不一定", delta:1, reply:["好吧，有上線就密我"]},
            {text:"我很忙，不一定會打", delta:0, reply:["喔","那隨緣"]}
          ]},
        { incoming:["明天要不要再打一場？","我想到一個新套路，想試試看"],
          choices:[
            {text:"好啊，明天見", delta:2, reply:["就這麼說定了","明天別再手滑了"]},
            {text:"試試看吧", delta:1, reply:["好，輸了不准跑"]},
            {text:"明天有事", delta:0, reply:["好吧，下次再說"]}
          ]}
      ]}
  ];

  var state = {
    screen:"home",
    chats:{},           // id -> {messages:[{from,text,time}], round, started, finished, busy}
    settings:{ typing:true, vibrate:true, bgm:30, sfx:50 },
    gameRecord:{ plays:0, lastGame:null, lastScore:null, best:{shooter:null,rhythm:null,basket:null,cafe:null} },
    cafeMeta:{ coins:0, level:1, bestStars:0, upgrades:{machine:0,seats:0,chairs:0} },
    currentChat:null
  };
  var INITIAL_POINTS = {};
  CHARACTERS.forEach(function(c){ INITIAL_POINTS[c.id]=c.points; });

  function charById(id){ for(var i=0;i<CHARACTERS.length;i++) if(CHARACTERS[i].id===id) return CHARACTERS[i]; return null; }
  function totalUnread(){ return CHARACTERS.reduce(function(s,c){return s+(c.unread||0);},0); }

  /* ---------------- sound / vibrate ---------------- */
  var audioCtx=null;
  function pop(freq){
    if(state.settings.sfx<=0) return;
    try{
      if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
      if(audioCtx.state==="suspended") audioCtx.resume();
      var o=audioCtx.createOscillator(), g=audioCtx.createGain();
      o.type="sine"; o.frequency.value=freq||660;
      g.gain.setValueAtTime(.18*(state.settings.sfx/100),audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.18);
      o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+.2);
    }catch(e){}
  }
  function buzz(ms){ if(state.settings.vibrate && navigator.vibrate) navigator.vibrate(ms||18); }

  /* ---------------- clock ---------------- */
  function tickClock(){
    var now=new Date();
    var hh=String(now.getHours()).padStart(2,"0"), mm=String(now.getMinutes()).padStart(2,"0");
    $("statusTime").textContent=hh+":"+mm;
    $("homeTime").textContent=hh+":"+mm;
    var days=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"];
    $("homeDate").textContent=(now.getMonth()+1)+"月"+now.getDate()+"日 "+days[now.getDay()];
  }
  tickClock(); setInterval(tickClock,20000);
  function nowTime(){ var n=new Date(); return String(n.getHours()).padStart(2,"0")+":"+String(n.getMinutes()).padStart(2,"0"); }

  /* ---------------- navigation ---------------- */
  function showScreen(name){
    state.screen=name;
    ["home","messages","chat","garden","game-shooter","game-rhythm","game-basket","game-cafe","calendar","cg","volume","save","log","settings"].forEach(function(s){
      $("screen-"+s).classList.toggle("active", s===name);
    });
    var wrap=$("screenWrap");
    wrap.classList.toggle("on-home", name==="home");
    wrap.classList.toggle("on-app", name!=="home");
    if(name==="garden"){ renderGarden(); maybeShowGardenTip(); }
    if(name==="messages") renderChatList();
    if(name==="home") renderApps();
    if(name==="cg") renderCG();
    if(name==="volume") renderVolume();
    if(name==="save") renderSave();
    if(name==="log") renderLog();
    var gpClose=document.getElementById("gamePhoneClose");
    if(gpClose) gpClose.style.display=(name==="home")?"grid":"none";
    if(name==="game-shooter") initShooter();
    else if(name==="game-rhythm") initRhythm();
    else if(name==="game-basket") initBasket();
    else if(name==="game-cafe") initCafe();
    else stopAllGames();
  }
  document.addEventListener("click", function(e){
    var t=e.target.closest("[data-open]");
    if(t){ buzz(10); showScreen(t.getAttribute("data-open")); }
  });
  $("homeBar").addEventListener("click", function(){ buzz(10); showScreen("home"); });

  /* ---------------- close app: ✕ button + swipe down ----------------
     Every app page has a ✕ in its header. Dragging down from the header
     (games: header + score HUD, so in-game drags never fight it) slides
     the page away over the home screen; on plain pages a pull-down from
     the top of the scroll area works too. The home bar still works. */
  function closeApp(){
    if(state.screen==="home") return;
    buzz(10); pop(520);
    closeSheet();
    showScreen("home");   // also stops any running game
  }
  document.addEventListener("click", function(e){
    if(e.target.closest("[data-close-app]")) closeApp();
  });
  document.addEventListener("keydown", function(e){
    if(e.key!=="Escape") return;
    if($("sheetBackdrop").classList.contains("show")) closeSheet();
    else if(state.screen!=="home") closeApp();
    else closePhoneOverlay();
  });

  var DISMISS_AT=84;               // px of downward drag that closes
  var dismissDrag=null;
  function dismissCleanup(el){
    el.classList.remove("dismiss-dragging","dismiss-animating");
    el.style.transform=""; el.style.opacity="";
    $("screen-home").classList.remove("peek");
    var hint=$("dismissHint");
    hint.classList.remove("show","ready");
    hint.textContent="往下滑關閉";
  }
  function dismissCandidate(e){
    if(state.screen==="home") return false;
    if($("sheetBackdrop").classList.contains("show")) return false;
    if(e.pointerType==="mouse" && e.button!==0) return false;
    var screenEl=$("screen-"+state.screen);
    var head=screenEl.querySelector(".app-head");
    var zoneBottom=head ? head.getBoundingClientRect().bottom : 0;
    var hud=screenEl.querySelector(".hud");
    if(hud) zoneBottom=Math.max(zoneBottom, hud.getBoundingClientRect().bottom);
    if(e.clientY<=zoneBottom+4){
      return !e.target.closest("button,input,a");   // header / HUD drag
    }
    if(state.screen.indexOf("game-")===0) return false;  // games: header only
    if(e.target.closest("button,input,a,textarea,select")) return false;
    var scroller=e.target.closest(".scroll,.msgs");
    if(scroller && scroller.scrollTop>2) return false;   // only pull from the very top
    return true;
  }
  var wrapEl=$("screenWrap");
  wrapEl.addEventListener("pointerdown", function(e){
    if(dismissDrag || !dismissCandidate(e)) return;
    dismissDrag={ id:e.pointerId, el:$("screen-"+state.screen),
      startX:e.clientX, startY:e.clientY, dy:0, dragging:false,
      lastY:e.clientY, lastT:e.timeStamp, vy:0 };
    try{ wrapEl.setPointerCapture(e.pointerId); }catch(err){}
  });
  wrapEl.addEventListener("pointermove", function(e){
    var d=dismissDrag;
    if(!d || e.pointerId!==d.id) return;
    var dy=e.clientY-d.startY, dx=e.clientX-d.startX;
    if(e.timeStamp>d.lastT){
      d.vy=(e.clientY-d.lastY)/(e.timeStamp-d.lastT);
      d.lastY=e.clientY; d.lastT=e.timeStamp;
    }
    if(!d.dragging){
      if(dy<-24 || Math.abs(dx)>44){ dismissDrag=null; return; }  // scrolling / sideways
      if(dy<14 || dy<Math.abs(dx)*1.2) return;
      d.dragging=true;
      renderApps();                                   // fresh home behind
      $("screen-home").classList.add("peek");
      d.el.classList.add("dismiss-dragging");
      $("dismissHint").classList.add("show");
    }
    e.preventDefault();
    d.dy=Math.max(0,dy);
    var shrink=1-Math.min(d.dy,260)/260*0.035;
    d.el.style.transform="translateY("+(d.dy*0.72)+"px) scale("+shrink+")";
    d.el.style.opacity=String(1-Math.min(d.dy,300)/300*0.12);
    var ready=d.dy>=DISMISS_AT;
    var hint=$("dismissHint");
    hint.classList.toggle("ready",ready);
    hint.textContent=ready ? "放開回到主畫面" : "往下滑關閉";
  });
  function dismissRelease(e, cancelled){
    var d=dismissDrag;
    if(!d || e.pointerId!==d.id) return;
    dismissDrag=null;
    if(!d.dragging) return;
    var el=d.el;
    el.classList.add("dismiss-animating");
    var go=!cancelled && (d.dy>=DISMISS_AT || (d.dy>=42 && d.vy>0.55));
    if(go){
      el.style.transform="translateY(105%) scale(.96)";
      el.style.opacity="0.85";
      setTimeout(function(){ dismissCleanup(el); closeApp(); },240);
    } else {
      el.style.transform="translateY(0) scale(1)";
      el.style.opacity="1";
      setTimeout(function(){ dismissCleanup(el); },260);
    }
  }
  wrapEl.addEventListener("pointerup", function(e){ dismissRelease(e,false); });
  wrapEl.addEventListener("pointercancel", function(e){ dismissRelease(e,true); });

  /* ---------------- toast ---------------- */
  var toastTimer=null;
  function toast(msg){
    var el=$("toast"); el.textContent=msg; el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){ el.classList.remove("show"); },2600);
  }

  /* ---------------- plant SVG (placeholder) ---------------- */
  function plantSVG(c, size){
    var stage=stageOf(c.points), pot=c.pot;
    var stemH=[0,26,44,58,66][stage];
    var topY=104-stemH;
    var inner="";
    // soil + seed
    inner+='<ellipse cx="50" cy="104" rx="27" ry="6" fill="#6b4a35"/>';
    if(stage===0){
      inner+='<ellipse cx="50" cy="101" rx="6" ry="4.5" fill="#a9744f"/><path d="M50 97 q2 -3 5 -3" stroke="#7fae6a" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    } else {
      inner+='<path d="M50 104 C 48 '+(104-stemH*0.55)+', 52 '+(104-stemH*0.8)+', 50 '+topY+'" stroke="#3e8e5a" stroke-width="4" fill="none" stroke-linecap="round"/>';
      // leaves
      var leaves = stage===1 ? [[38,topY+8,-1],[62,topY+8,1]]
        : stage===2 ? [[34,topY+16,-1],[66,topY+16,1],[38,topY+34,-1],[62,topY+34,1]]
        : [[34,topY+18,-1],[66,topY+18,1],[37,topY+38,-1],[63,topY+38,1]];
      leaves.forEach(function(L){
        var x=L[0],y=L[1],d=L[2];
        inner+='<path d="M50 '+(y+6)+' Q '+(50+d*14)+' '+(y-4)+' '+x+' '+y+' Q '+(50+d*10)+' '+(y+12)+' 50 '+(y+6)+' Z" fill="#57b06e"/>';
      });
      if(stage===3){
        inner+='<path d="M50 '+(topY-16)+' C 40 '+(topY-4)+', 42 '+(topY+8)+', 50 '+(topY+9)+' C 58 '+(topY+8)+', 60 '+(topY-4)+', 50 '+(topY-16)+' Z" fill="#f2a7bb"/>';
        inner+='<path d="M42 '+(topY+8)+' Q 50 '+(topY+14)+' 58 '+(topY+8)+' L 54 '+(topY+16)+' L 46 '+(topY+16)+' Z" fill="#3e8e5a"/>';
      }
      if(stage===4){
        var petals="";
        for(var i=0;i<6;i++){
          var a=i*Math.PI/3, px=50+Math.cos(a)*13, py=(topY-6)+Math.sin(a)*13;
          petals+='<ellipse cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" rx="10" ry="7" fill="#ffb7c9" transform="rotate('+(i*60)+' '+px.toFixed(1)+' '+py.toFixed(1)+')"/>';
        }
        inner+=petals+'<circle cx="50" cy="'+(topY-6)+'" r="7.5" fill="#f6c177"/>';
      }
      if(stage===1||stage===2){
        inner+='<circle cx="50" cy="'+(topY-2)+'" r="4" fill="#7fc97f"/>';
      }
    }
    var potSvg='<path d="M24 104 L76 104 L70 138 Q69 144 62 144 L38 144 Q31 144 30 138 Z" fill="'+pot+'"/>'
      +'<rect x="20" y="98" width="60" height="11" rx="4" fill="'+pot+'"/>'
      +'<rect x="20" y="98" width="60" height="11" rx="4" fill="rgba(255,255,255,.18)"/>';
    return '<svg width="'+size+'" height="'+(size*1.5)+'" viewBox="0 0 100 150" aria-hidden="true">'
      +'<g class="plant-sway">'+inner+'</g>'+potSvg+'</svg>';
  }

  /* ---------------- home apps ---------------- */
  var ICONS={
    messages:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.7 1.5 5.1 3.8 6.6-.2 1.2-.8 2.7-1.8 3.7 2.2-.2 4.3-1.1 5.6-2 .8.2 1.6.3 2.4.3 5.5 0 10-3.9 10-8.6S17.5 3 12 3Z"/></svg>',
    garden:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"><path d="M12 21v-8"/><path d="M12 13C12 9.5 9.5 7 5.5 7c0 4 2.5 6.5 6.5 6Z" fill="#fff" stroke="none"/><path d="M12 11c0-3.5 2.5-6 6.5-6 0 4-2.5 6.5-6.5 6Z" fill="#d9f5df" stroke="none"/></svg>',
    shooter:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2.5 15 10l6.5 4.5-6.2-.8L14 19l-2-1.6L10 19l-1.3-5.3-6.2.8L9 10Z"/><circle cx="12" cy="9" r="1.8" fill="#f6c177"/></svg>',
    rhythm:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M9 18.5V6l10-2v11.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18.5" r="2.8"/><circle cx="16.5" cy="15.5" r="2.8"/></svg>',
    basket:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.5 5.5c4 3.6 4 9.4 0 13M18.5 5.5c-4 3.6-4 9.4 0 13"/></svg>',
    cafe:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M4 9h13v6a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5Z"/><path d="M17 10h1.6a3.4 3.4 0 0 1 0 6.8H17" fill="none" stroke="#fff" stroke-width="2"/><path d="M7.5 5.5c0-1.2 1-1.4 1-2.6M11.5 5.5c0-1.2 1-1.4 1-2.6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
    calendar:'<svg viewBox="0 0 24 24" fill="#fff"><rect x="3" y="5" width="18" height="16" rx="3"/><rect x="3" y="5" width="18" height="5" rx="2.5" fill="#ff7a59"/><circle cx="8" cy="14.5" r="1.6" fill="#0a4f63"/><circle cx="12" cy="14.5" r="1.6" fill="#0a4f63"/><circle cx="16" cy="14.5" r="1.6" fill="#ff7a59"/></svg>',
    settings:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.2" fill="#fff" stroke="none"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg>',
    cg:'<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="3.5" fill="#fff"/><circle cx="8.2" cy="9.6" r="2.1" fill="#f6c177"/><path d="M3 18.5 9.5 12l4 3.6 3-2.7 4.5 4.1v1.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5Z" fill="#0e7c86"/></svg>',
    log:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M5 3h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H9l-5 4V5a2 2 0 0 1 2-2Z"/><path d="M8.5 8h7M8.5 12h5" stroke="#4a3f8a" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    volume:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M3.5 9.5v5h3.6L12.5 19V5L7.1 9.5Z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    save:'<svg viewBox="0 0 24 24"><path d="M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" fill="#fff"/><rect x="7" y="3" width="9" height="7" rx="1" fill="#0e7c86"/><rect x="12.5" y="4.8" width="2.4" height="3.6" rx=".6" fill="#fff"/><rect x="6.5" y="13" width="11" height="8" rx="1.2" fill="#dce9e7"/><rect x="8.6" y="15.2" width="6.8" height="1.7" rx=".85" fill="#8fb8b4"/><rect x="8.6" y="18" width="4.6" height="1.7" rx=".85" fill="#8fb8b4"/></svg>'
  };
  var DOCK_APPS=[
    {id:"messages", label:"訊息", bg:"linear-gradient(150deg,#2ed573,#12a150)", icon:"messages"},
    {id:"garden", label:"花園", bg:"linear-gradient(150deg,#57b06e,#2c7a4b)", icon:"garden"},
    {id:"calendar", label:"行事曆", bg:"linear-gradient(150deg,#ffffff,#dce9e7)", icon:"calendar"},
    {id:"cg", label:"CG 收藏", bg:"linear-gradient(150deg,#f6c177,#e07856)", icon:"cg"}
  ];
  var APPS=[
    {id:"game-shooter", label:"雷電出擊", bg:"linear-gradient(150deg,#4a90c4,#173a5e)", icon:"shooter"},
    {id:"game-rhythm", label:"校園節奏", bg:"linear-gradient(150deg,#ff7a59,#c94f6d)", icon:"rhythm"},
    {id:"game-basket", label:"海邊投籃", bg:"linear-gradient(150deg,#f2994a,#d96c2c)", icon:"basket"},
    {id:"game-cafe", label:"海邊咖啡廳", bg:"linear-gradient(150deg,#a9744f,#6b4a35)", icon:"cafe"},
    {id:"volume", label:"音量", bg:"linear-gradient(150deg,#4a90c4,#2c5f8a)", icon:"volume"},
    {id:"save", label:"存檔", bg:"linear-gradient(150deg,#12808f,#0a4f63)", icon:"save"},
    {id:"settings", label:"設定", bg:"linear-gradient(150deg,#9db3ba,#647d87)", icon:"settings"},
    {id:"log", label:"回顧", bg:"linear-gradient(150deg,#7a6bbf,#4a3f8a)", icon:"log"}
  ];
  function appButton(app, inDock){
    var badge = (app.id==="messages" && totalUnread()>0) ? '<span class="badge">'+totalUnread()+'</span>' : "";
    return '<button class="app" data-open="'+app.id+'" aria-label="'+app.label+'" title="'+app.label+'">'
      +'<span class="icon" style="background:'+app.bg+'">'+ICONS[app.icon]+badge+'</span>'
      +(inDock ? '' : '<span>'+app.label+'</span>')+'</button>';
  }
  function renderApps(){
    $("appGrid").innerHTML=APPS.map(function(app){ return appButton(app,false); }).join("");
    $("dockGrid").innerHTML=DOCK_APPS.map(function(app){ return appButton(app,true); }).join("");
    var unlockedStages=CHARACTERS.filter(function(c){return !c.locked;}).map(function(c){return stageOf(c.points);});
    var best=unlockedStages.length?Math.max.apply(null,unlockedStages):0;
    $("gardenWidget").textContent=unlockedStages.length?STAGES[best].name+"中":"還沒有植物";
  }

  /* ---------------- messages list ---------------- */
  function renderChatList(){
    $("chatList").innerHTML=CHARACTERS.map(function(c){
      var chat=state.chats[c.id];
      var preview=c.preview, time=c.time;
      if(chat && chat.messages.length){
        var last=chat.messages[chat.messages.length-1];
        preview=(last.from==="me"?"你：":"")+last.text; time=last.time;
      }
      if(c.locked){
        return '<button class="chat-row locked" data-locked="1" aria-label="尚未交換聯絡方式的角色">'
          +'<span class="avatar" style="background:'+c.color+'">？</span>'
          +'<span class="meta"><span class="name-line"><span class="cname">？？？</span></span>'
          +'<span class="preview" style="display:block">尚未交換聯絡方式</span></span></button>';
      }
      return '<button class="chat-row" data-chat="'+c.id+'" aria-label="和'+c.name+'聊天">'
        +'<span class="avatar" style="background:'+c.color+'">'+c.initial+'<span class="online"></span></span>'
        +'<span class="meta"><span class="name-line"><span class="cname">'+c.name+'</span><span class="ctime">'+time+'</span></span>'
        +'<span class="preview" style="display:block">'+preview+'</span></span>'
        +(c.unread?'<span class="unread-dot">'+c.unread+'</span>':'')
        +'</button>';
    }).join("");
  }
  document.addEventListener("click", function(e){
    var locked=e.target.closest("[data-locked]");
    if(locked){ toast("還沒交換聯絡方式，等故事走到那裡再說"); return; }
    var row=e.target.closest("[data-chat]");
    if(row) openChat(row.getAttribute("data-chat"));
  });

  /* ---------------- chat ---------------- */
  function ensureChat(c){
    if(!state.chats[c.id]) state.chats[c.id]={messages:[],round:0,started:false,finished:false,busy:false};
    return state.chats[c.id];
  }
  function openChat(id){
    var c=charById(id); if(!c||c.locked) return;
    state.currentChat=id;
    c.unread=0;
    $("chatName").textContent=c.name;
    $("chatStatus").textContent=c.tagline;
    showScreen("chat");
    var chat=ensureChat(c);
    renderMessages(c);
    if(!chat.started){
      chat.started=true;
      playIncoming(c, c.rounds[0].incoming, function(){ showChoices(c); });
    } else if(chat.finished){
      showDone(c);
    } else if(!chat.busy){
      showChoices(c);
    }
  }

  function renderMessages(c){
    var chat=ensureChat(c);
    var html='<div class="day-chip"><span>今天</span></div>';
    var lastFrom=null;
    chat.messages.forEach(function(m){
      if(m.from==="me"){
        html+='<div class="msg-row me"><div class="msg-col"><div class="bubble">'+m.text+'</div>'
          +'<div class="msg-time"><span>已讀</span><span>'+m.time+'</span></div></div></div>';
      } else {
        var showHead = lastFrom!=="them";
        html+='<div class="msg-row">'
          +(showHead?'<span class="msg-avatar" style="background:'+c.color+'">'+c.initial+'</span>':'<span style="flex:0 0 36px"></span>')
          +'<div class="msg-col">'
          +(showHead?'<div class="msg-name">'+c.name+'</div>':'')
          +'<div class="bubble">'+m.text+'</div>'
          +'<div class="msg-time"><span>'+m.time+'</span></div></div></div>';
      }
      lastFrom=m.from;
    });
    $("msgs").innerHTML=html;
    scrollMsgs();
  }
  function scrollMsgs(){ var el=$("msgs"); el.scrollTop=el.scrollHeight; }

  function typingBubble(c){
    var row=document.createElement("div");
    row.className="msg-row"; row.id="typingRow";
    row.innerHTML='<span class="msg-avatar" style="background:'+c.color+'">'+c.initial+'</span>'
      +'<div class="msg-col"><div class="bubble typing"><i></i><i></i><i></i></div></div>';
    $("msgs").appendChild(row); scrollMsgs();
  }
  function removeTyping(){ var t=$("typingRow"); if(t) t.remove(); }

  function playIncoming(c, texts, done){
    var chat=ensureChat(c); chat.busy=true;
    $("phoneChoices").innerHTML="";
    var i=0;
    function next(){
      if(i>=texts.length){ chat.busy=false; if(done) done(); return; }
      if(state.settings.typing) typingBubble(c);
      var delay=state.settings.typing ? 750+Math.min(texts[i].length*36,900) : 60;
      setTimeout(function(){
        removeTyping();
        chat.messages.push({from:"them",text:texts[i],time:nowTime()});
        pop(520); renderMessages(c);
        i++; setTimeout(next, state.settings.typing?260:40);
      }, delay);
    }
    next();
  }

  function showChoices(c){
    var chat=ensureChat(c);
    if(chat.round>=c.rounds.length){ finishChat(c); return; }
    var round=c.rounds[chat.round];
    $("phoneChoices").innerHTML='<div class="choices-label">選一句回覆</div>'
      + round.choices.map(function(ch,i){
          return '<button class="choice-btn" data-choice="'+i+'">'+ch.text+'</button>';
        }).join("");
    scrollMsgs();
  }
  $("phoneChoices").addEventListener("click", function(e){
    var btn=e.target.closest("[data-choice]");
    if(!btn) return;
    var c=charById(state.currentChat), chat=ensureChat(c);
    if(chat.busy) return;
    var choice=c.rounds[chat.round].choices[Number(btn.getAttribute("data-choice"))];
    chat.messages.push({from:"me",text:choice.text,time:nowTime()});
    pop(760); buzz(14); renderMessages(c);
    $("phoneChoices").innerHTML="";
    var before=stageOf(c.points);
    c.points+=choice.delta;
    var after=stageOf(c.points);
    chat.round++;
    setTimeout(function(){
      playIncoming(c, choice.reply, function(){
        if(choice.delta>0){
          if(after>before) toast("❀ "+c.name+"的植物長到「"+STAGES[after].name+"」了");
          else toast("🌱 "+c.name+"的植物好像長高了一點");
          buzz([16,40,16]);
        }
        if(chat.round>=c.rounds.length){
          setTimeout(function(){
            playIncoming(c,[c.finish],function(){ finishChat(c); });
          },350);
        } else {
          setTimeout(function(){
            playIncoming(c, c.rounds[chat.round].incoming, function(){ showChoices(c); autosave(); });
          },350);
        }
      });
    },420);
  });

  function finishChat(c){
    var chat=ensureChat(c); chat.finished=true;
    showDone(c);
    autosave();
  }
  function showDone(c){
    $("phoneChoices").innerHTML='<div class="choices-label">今天就聊到這裡</div>'
      +'<div class="chat-done single">'
      +'<button class="btn-primary" id="doneAgain">再聊一次</button></div>';
    $("doneAgain").addEventListener("click",function(){
      state.chats[c.id]={messages:[],round:0,started:true,finished:false,busy:false};
      renderMessages(c);
      playIncoming(c,c.rounds[0].incoming,function(){ showChoices(c); });
    });
    scrollMsgs();
  }

  /* ---------------- garden ---------------- */
  function renderGarden(){
    $("gardenGrid").innerHTML=CHARACTERS.map(function(c){
      var stage=stageOf(c.points);
      var dots=STAGES.map(function(_,i){ return '<i class="'+(i<=stage?"on":"")+'"></i>'; }).join("");
      if(c.locked){
        return '<button class="pot-card locked" data-locked="1" aria-label="尚未交換聯絡方式的植物">'
          +'<span class="plant-svg">'+plantSVG(c,78)+'</span>'
          +'<span class="pname" style="display:block">？？？</span>'
          +'<span class="pstage" style="display:block">尚未交換聯絡方式</span>'
          +'<span class="stage-dots">'+dots+'</span></button>';
      }
      return '<button class="pot-card" data-plant="'+c.id+'" aria-label="看'+c.name+'的植物">'
        +'<span class="plant-svg">'+plantSVG(c,78)+'</span>'
        +'<span class="pname" style="display:block">'+c.name+'</span>'
        +'<span class="pstage" style="display:block">'+STAGES[stage].name+'</span>'
        +'<span class="stage-dots">'+dots+'</span></button>';
    }).join("");
  }
  document.addEventListener("click", function(e){
    var card=e.target.closest("[data-plant]");
    if(card) openPlantSheet(charById(card.getAttribute("data-plant")));
  });

  /* ---------------- garden first-time tip ----------------
     第一次打開花園才跳一次的教學，之後不再出現（localStorage 記住）。 */
  var GARDEN_TIP_KEY="li-xiangkai-garden-tip-v1";
  function maybeShowGardenTip(){
    try{ if(localStorage.getItem(GARDEN_TIP_KEY)) return; }catch(e){ return; }
    try{ localStorage.setItem(GARDEN_TIP_KEY,"1"); }catch(e){}
    openSheet(
      '<h3>🌱 花園小提示</h3>'
      +'<p class="sheet-sub">這裡是大家的植物。和角色聊得投緣、玩小遊戲、劇情裡做選擇，對應的植物都會慢慢長大，一共五個階段。</p>'
      +'<div class="chat-done single">'
      +'<button class="btn-primary" id="gardenTipClose">知道了</button></div>'
    );
    $("gardenTipClose").addEventListener("click",function(){ closeSheet(); });
  }

  /* ---------------- sheet ---------------- */
  function openSheet(html){
    $("sheet").innerHTML='<div class="grab"></div>'+html;
    $("sheetBackdrop").classList.add("show");
  }
  function closeSheet(){ $("sheetBackdrop").classList.remove("show"); }
  $("sheetBackdrop").addEventListener("click", function(e){
    if(e.target===$("sheetBackdrop")) closeSheet();
  });

  function openPlantSheet(c){
    if(!c||c.locked) return;
    var stage=stageOf(c.points);
    var dots=STAGES.map(function(s,i){ return '<i class="'+(i<=stage?"on":"")+'"></i>'; }).join("");
    openSheet(
      '<div class="plant-big"><span class="sparkle-pop">'+plantSVG(c,104)+'</span></div>'
      +'<h3>'+c.name+'的'+(c.plant||'植物')+'</h3>'
      +'<p class="sheet-sub"><b style="color:var(--sea)">'+STAGES[stage].name+'</b> · '+STAGES[stage].desc+'<br>'+c.tagline+'</p>'
      +'<div class="stage-dots" style="margin-bottom:20px">'+dots+'</div>'
      +'<div class="chat-done single">'
      +'<button class="btn-primary" id="sheetClose">關閉</button></div>'
    );
    $("sheetClose").addEventListener("click",function(){ closeSheet(); });
  }

  /* ---------------- mini games (4 games) ---------------- */
  var GAME_META={
    shooter:{name:"雷電出擊", unit:"分"},
    rhythm:{name:"校園節奏", unit:"分"},
    basket:{name:"海邊投籃", unit:"分"},
    cafe:{name:"海邊咖啡廳", unit:"元", money:true}
  };
  function fmtTime(s){ return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
  function fmtScore(gameId, score){
    return GAME_META[gameId].money ? "$"+score : score+" 分";
  }
  function bestScore(gameId){
    var b=state.gameRecord.best && state.gameRecord.best[gameId];
    return (b===null||b===undefined) ? null : b;
  }
  function recordScore(gameId, score){
    var rec=state.gameRecord;
    if(!rec.best) rec.best={shooter:null,rhythm:null,basket:null,cafe:null};
    rec.plays=(rec.plays||0)+1;
    rec.lastGame=gameId; rec.lastScore=score;
    if(rec.best[gameId]===null||rec.best[gameId]===undefined||score>rec.best[gameId]) rec.best[gameId]=score;
    autosave();
  }
  function growPickHTML(){
    var playable=CHARACTERS.filter(function(c){return !c.locked;});
    if(!playable.length) return '<div class="pick-label">還沒有認識的人可以送陽光——先去劇情裡認識大家吧</div>';
    return '<div class="pick-label">☀ 選一盆植物，把陽光送給它</div>'
      +'<div class="pick-row">'
      +playable.map(function(c){
          return '<button class="pick-btn" data-grow="'+c.id+'">'
            +'<span class="avatar" style="background:'+c.color+';width:46px;height:46px;border-radius:16px;font-size:19px">'+c.initial+'</span>'
            +c.name+'</button>';
        }).join("")
      +'</div>';
  }
  function bindGrowPick(container){
    container.querySelectorAll("[data-grow]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var c=charById(btn.getAttribute("data-grow"));
        var before=stageOf(c.points);
        c.points+=2;
        var after=stageOf(c.points);
        autosave();
        container.querySelectorAll("[data-grow]").forEach(function(b){ b.disabled=true; b.style.opacity=".45"; });
        btn.disabled=false; btn.style.opacity="1"; btn.style.borderColor="#37b26d";
        var label=container.querySelector(".pick-label");
        if(label) label.textContent=after>before
          ? "❀ "+c.name+"的植物長到「"+STAGES[after].name+"」了"
          : "☀ "+c.name+"的植物曬了太陽，長高了一點";
        toast(after>before
          ? "❀ "+c.name+"的植物長到「"+STAGES[after].name+"」了"
          : "☀ "+c.name+"的植物長高了一點");
        buzz([16,40,16]);
      });
    });
  }
  function showStartPanel(overlayId, title, desc, startFn){
    var overlay=$(overlayId);
    overlay.classList.remove("hidden");
    overlay.innerHTML='<div class="panel"><h3>'+title+'</h3><p>'+desc+'</p>'
      +'<button class="big-btn" data-start>開始遊戲</button></div>';
    overlay.querySelector("[data-start]").addEventListener("click",function(){
      buzz(14); pop(760);
      overlay.classList.add("hidden");
      startFn();
    });
  }
  function showEndPanel(overlayId, gameId, score, extraText, restartFn){
    var overlay=$(overlayId);
    var best=bestScore(gameId);
    overlay.classList.remove("hidden");
    overlay.innerHTML='<div class="panel"><h3>遊戲結束</h3>'
      +(extraText?'<p style="margin-bottom:2px">'+extraText+'</p>':'')
      +'<div class="big-score">'+fmtScore(gameId,score)+'</div>'
      +'<div class="best-line">最佳紀錄 '+fmtScore(gameId,best)+'</div>'
      +growPickHTML()
      +'<button class="big-btn replay-btn" data-replay>再玩一次</button></div>';
    bindGrowPick(overlay);
    overlay.querySelector("[data-replay]").addEventListener("click",function(){
      buzz(14); pop(760);
      overlay.classList.add("hidden");
      restartFn();
    });
    buzz([20,50,20,50,30]);
  }

  /* ===== 1. shooter ===== */
  var shooter={raf:null,running:false,keys:{}};
  function shooterReset(){
    shooter.player={x:180,y:462,hp:3,invulnUntil:0};
    shooter.bullets=[]; shooter.enemies=[]; shooter.enemyBullets=[]; shooter.particles=[];
    shooter.score=0; shooter.kills=0; shooter.lastShot=0; shooter.lastSpawn=0; shooter.startedAt=0;
    updateShooterHud();
    drawShooter(0);
  }
  function updateShooterHud(){
    $("shooterScore").textContent=shooter.score;
    $("shooterHp").textContent="♥".repeat(Math.max(0,shooter.player.hp))||"—";
    $("shooterHp").style.color="#e5484d";
    $("shooterKills").textContent=shooter.kills;
  }
  function initShooter(){
    stopAllGames();
    shooterReset();
    showStartPanel("shooterOverlay","雷電出擊",
      "拖著飛機（或用方向鍵）左右移動，子彈會自動發射。<br>打下敵機得分，被撞到或中彈扣 1 顆心，3 顆心用完結束。",
      startShooter);
  }
  function startShooter(){
    shooterReset();
    shooter.running=true;
    shooter.startedAt=performance.now();
    shooter.lastSpawn=performance.now();
    var last=performance.now();
    function frame(now){
      if(!shooter.running) return;
      var dt=Math.min(.04,(now-last)/1000); last=now;
      stepShooter(now,dt);
      drawShooter(now);
      if(shooter.running) shooter.raf=requestAnimationFrame(frame);
    }
    shooter.raf=requestAnimationFrame(frame);
  }
  function stepShooter(now,dt){
    var p=shooter.player;
    if(shooter.keys.left) p.x-=300*dt;
    if(shooter.keys.right) p.x+=300*dt;
    if(shooter.keys.up) p.y-=220*dt;
    if(shooter.keys.down) p.y+=220*dt;
    p.x=Math.max(24,Math.min(336,p.x));
    p.y=Math.max(300,Math.min(505,p.y));
    // auto fire
    if(now-shooter.lastShot>170){
      shooter.lastShot=now;
      shooter.bullets.push({x:p.x-9,y:p.y-16},{x:p.x+9,y:p.y-16});
    }
    // spawn enemies, faster over time
    var elapsed=(now-shooter.startedAt)/1000;
    var spawnEvery=Math.max(420,950-elapsed*14);
    if(now-shooter.lastSpawn>spawnEvery){
      shooter.lastSpawn=now;
      var tough=Math.random()<Math.min(.34,elapsed/110);
      shooter.enemies.push({
        x:30+Math.random()*300, y:-30,
        hp:tough?3:1, tough:tough,
        speed:78+Math.random()*55+elapsed*1.6,
        sway:Math.random()*Math.PI*2, lastShot:now+600+Math.random()*900
      });
    }
    shooter.bullets.forEach(function(b){ b.y-=520*dt; });
    shooter.bullets=shooter.bullets.filter(function(b){ return b.y>-16; });
    shooter.enemyBullets.forEach(function(b){ b.x+=b.vx*dt; b.y+=b.vy*dt; });
    shooter.enemyBullets=shooter.enemyBullets.filter(function(b){ return b.y<560&&b.x>-16&&b.x<376; });
    shooter.enemies.forEach(function(e){
      e.y+=e.speed*dt;
      e.x+=Math.sin(now/480+e.sway)*34*dt;
      if(elapsed>9 && now>e.lastShot){
        e.lastShot=now+1500+Math.random()*1300;
        var dx=p.x-e.x, dy=p.y-e.y, len=Math.hypot(dx,dy)||1;
        shooter.enemyBullets.push({x:e.x,y:e.y+16,vx:dx/len*150,vy:dy/len*150});
      }
    });
    // bullet vs enemy
    shooter.bullets=shooter.bullets.filter(function(b){
      for(var i=0;i<shooter.enemies.length;i++){
        var e=shooter.enemies[i], r=e.tough?24:18;
        if(Math.hypot(b.x-e.x,b.y-e.y)<r){
          e.hp--;
          spawnParticles(b.x,b.y,"#ffd98f",4);
          if(e.hp<=0){
            shooter.enemies.splice(i,1);
            shooter.kills++;
            shooter.score+=e.tough?250:100;
            spawnParticles(e.x,e.y,e.tough?"#c94f6d":"#ff9a76",14);
            pop(920); updateShooterHud();
          }
          return false;
        }
      }
      return true;
    });
    // enemy / enemy bullet vs player
    function hurtPlayer(){
      if(now<p.invulnUntil) return;
      p.hp--; p.invulnUntil=now+1200;
      spawnParticles(p.x,p.y,"#ff7a59",16);
      buzz([30,50,30]); pop(240);
      updateShooterHud();
      if(p.hp<=0) endShooter();
    }
    shooter.enemies=shooter.enemies.filter(function(e){
      if(e.y>565) return false;
      if(Math.hypot(e.x-p.x,e.y-p.y)<30){ hurtPlayer(); return false; }
      return true;
    });
    shooter.enemyBullets=shooter.enemyBullets.filter(function(b){
      if(Math.hypot(b.x-p.x,b.y-p.y)<15){ hurtPlayer(); return false; }
      return true;
    });
    shooter.particles.forEach(function(pt){ pt.x+=pt.vx*dt; pt.y+=pt.vy*dt; pt.life-=dt; });
    shooter.particles=shooter.particles.filter(function(pt){ return pt.life>0; });
  }
  function spawnParticles(x,y,color,n){
    for(var i=0;i<n;i++){
      var a=Math.random()*Math.PI*2, sp=40+Math.random()*130;
      shooter.particles.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:.35+Math.random()*.3,color:color});
    }
  }
  function drawPlane(ctx,x,y,scale,body,accent,flip){
    ctx.save(); ctx.translate(x,y); ctx.scale(scale,flip?-scale:scale);
    ctx.fillStyle=body;
    ctx.beginPath();
    ctx.moveTo(0,-24); ctx.lineTo(6,-6); ctx.lineTo(24,12); ctx.lineTo(24,18); ctx.lineTo(8,14);
    ctx.lineTo(6,22); ctx.lineTo(-6,22); ctx.lineTo(-8,14); ctx.lineTo(-24,18); ctx.lineTo(-24,12);
    ctx.lineTo(-6,-6); ctx.closePath(); ctx.fill();
    ctx.fillStyle=accent;
    ctx.beginPath(); ctx.ellipse(0,-8,4.6,9,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
  function drawShooter(now){
    var canvas=$("shooterCanvas"); if(!canvas) return;
    var ctx=canvas.getContext("2d");
    var grad=ctx.createLinearGradient(0,0,0,540);
    grad.addColorStop(0,"#123a5e"); grad.addColorStop(.6,"#17617e"); grad.addColorStop(1,"#2e8b9a");
    ctx.fillStyle=grad; ctx.fillRect(0,0,360,540);
    // scrolling sea sparkles
    ctx.fillStyle="rgba(255,255,255,.35)";
    for(var i=0;i<42;i++){
      var sx=(i*83)%360, sy=((i*137)+(now/9))%560-10;
      ctx.fillRect(sx,sy,2.4,7);
    }
    // bullets
    ctx.fillStyle="#ffe9a8";
    shooter.bullets.forEach(function(b){
      ctx.beginPath(); ctx.ellipse(b.x,b.y,3,8,0,0,Math.PI*2); ctx.fill();
    });
    ctx.fillStyle="#ff8fa3";
    shooter.enemyBullets.forEach(function(b){
      ctx.beginPath(); ctx.arc(b.x,b.y,4.4,0,Math.PI*2); ctx.fill();
    });
    shooter.enemies.forEach(function(e){
      drawPlane(ctx,e.x,e.y,e.tough?1.18:.88,e.tough?"#8e3a5e":"#c94f4f","#ffd9d9",true);
      if(e.tough&&e.hp<3){
        ctx.fillStyle="rgba(255,255,255,.35)"; ctx.fillRect(e.x-18,e.y-34,36,5);
        ctx.fillStyle="#37b26d"; ctx.fillRect(e.x-18,e.y-34,36*e.hp/3,5);
      }
    });
    shooter.particles.forEach(function(pt){
      ctx.globalAlpha=Math.max(0,pt.life*2);
      ctx.fillStyle=pt.color;
      ctx.beginPath(); ctx.arc(pt.x,pt.y,3,0,Math.PI*2); ctx.fill();
      ctx.globalAlpha=1;
    });
    var p=shooter.player;
    var blink=now<p.invulnUntil && Math.floor(now/110)%2===0;
    if(!blink){
      // engine flame
      ctx.fillStyle="rgba(255,170,80,.9)";
      ctx.beginPath();
      ctx.moveTo(p.x-5,p.y+21); ctx.lineTo(p.x,p.y+34+Math.random()*8); ctx.lineTo(p.x+5,p.y+21);
      ctx.closePath(); ctx.fill();
      drawPlane(ctx,p.x,p.y,1,"#e8f4f8","#0e7c86",false);
    }
  }
  function endShooter(){
    shooter.running=false;
    if(shooter.raf) cancelAnimationFrame(shooter.raf);
    recordScore("shooter",shooter.score);
    showEndPanel("shooterOverlay","shooter",shooter.score,
      "擊落了 "+shooter.kills+" 架敵機。",startShooter);
  }
  (function bindShooter(){
    var canvas=$("shooterCanvas");
    function moveTo(e){
      var rect=canvas.getBoundingClientRect();
      shooter.player.x=(e.clientX-rect.left)/rect.width*360;
      shooter.player.y=(e.clientY-rect.top)/rect.height*540-46;
    }
    canvas.addEventListener("pointerdown",function(e){
      if(!shooter.running) return;
      canvas.setPointerCapture(e.pointerId); moveTo(e);
    });
    canvas.addEventListener("pointermove",function(e){
      if(!shooter.running||e.buttons===0) return;
      moveTo(e);
    });
  })();

  /* ===== 2. rhythm: classroom, Rhythm Master style ===== */
  var RHYTHM_COLORS=["#e4572e","#e8a13a","#3f9e63","#4a7fc4"];
  var RHYTHM_KEYS=["D","F","J","K"];
  var RHYTHM_ITEMS=[
    {name:"課本", svg:'<svg viewBox="0 0 48 48"><path d="M10 8h24a4 4 0 0 1 4 4v28H14a4 4 0 0 1-4-4Z" fill="#e4572e"/><path d="M10 36a4 4 0 0 1 4-4h24v8H14a4 4 0 0 1-4-4Z" fill="#fdf6e3"/><path d="M17 15h14M17 21h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M31 8v10l-3.5-2.6L24 18V8Z" fill="#ffd98f"/></svg>'},
    {name:"鉛筆", svg:'<svg viewBox="0 0 48 48"><path d="M33 5l10 10L20 38l-12 3 3-12Z" fill="#f6c177"/><path d="M33 5l10 10-5 5L28 10Z" fill="#e58bb1"/><path d="M11 37l-3 4 4-3Z" fill="#33424a"/><path d="M14 27l7 7M28 13l7 7" stroke="#d98a3a" stroke-width="2.4"/></svg>'},
    {name:"直尺", svg:'<svg viewBox="0 0 48 48"><g transform="rotate(-18 24 24)"><rect x="3" y="16" width="42" height="17" rx="3" fill="#7fc8a9" stroke="#3f9e63" stroke-width="2"/><g stroke="#274f44" stroke-width="2.4" stroke-linecap="round"><path d="M10 16v7M17 16v9M24 16v7M31 16v9M38 16v7"/></g></g></svg>'},
    {name:"橡皮擦", svg:'<svg viewBox="0 0 48 48"><path d="M6 32l10-16h26v16H16Z" fill="#f2a7bb"/><path d="M16 16h26v16H16Z" fill="#4a7fc4"/><path d="M6 32h10l-4 7H6Z" fill="#e58bb1"/><path d="M12 39h30l-4-7" fill="#f7c3d3"/><path d="M22 22h14M22 27h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>'}
  ];
  var rhythm={raf:null,running:false};
  function rhythmReset(){
    rhythm.score=0; rhythm.combo=0; rhythm.maxCombo=0;
    rhythm.counts={perfect:0,good:0,miss:0};
    rhythm.notes=[]; rhythm.startedAt=0;
    document.querySelectorAll("#rhythmLanes .note").forEach(function(n){ n.remove(); });
    updateRhythmHud();
  }
  function updateRhythmHud(){
    $("rhythmScore").textContent=rhythm.score;
    $("rhythmCombo").textContent=rhythm.combo;
    var judged=rhythm.counts.perfect+rhythm.counts.good+rhythm.counts.miss;
    $("rhythmProgress").textContent=rhythm.notes.length
      ? Math.round(judged/rhythm.notes.length*100)+"%" : "0%";
  }
  function initRhythm(){
    stopAllGames();
    rhythmReset();
    showStartPanel("rhythmOverlay","校園節奏",
      "音樂課開始！課本、鉛筆、直尺、橡皮擦會從黑板前落下來，落到下方判定圈時點下同一軌（也可以按 D F J K）。<br>Perfect 300 分、Good 100 分，連擊不要斷。",
      startRhythm);
  }
  function startRhythm(){
    rhythmReset();
    rhythm.running=true;
    var pattern=[0,1,2,3,2,1,0,2,1,3,2,0,1,2,3,1,0,1,2,3,3,2,1,0,2,3,1,2,0,1,3,2,1,0,2,1];
    var beat=470, lead=1900;
    rhythm.startedAt=performance.now();
    rhythm.notes=pattern.map(function(lane,i){
      return {lane:lane,time:lead+i*beat,judged:false,el:null};
    });
    function frame(now){
      if(!rhythm.running) return;
      stepRhythm(now-rhythm.startedAt);
      if(rhythm.running) rhythm.raf=requestAnimationFrame(frame);
    }
    rhythm.raf=requestAnimationFrame(frame);
  }
  function stepRhythm(elapsed){
    var stage=$("rhythmStage");
    var judgeY=stage.clientHeight-52;
    var fall=1500;
    var allJudged=true;
    rhythm.notes.forEach(function(note){
      if(note.judged) return;
      var remain=note.time-elapsed;
      if(remain>fall){ allJudged=false; return; }
      if(!note.el){
        var el=document.createElement("div");
        el.className="note";
        el.style.borderColor=RHYTHM_COLORS[note.lane];
        el.innerHTML=RHYTHM_ITEMS[note.lane].svg;
        el.setAttribute("aria-hidden","true");
        document.querySelectorAll("#rhythmLanes .lane")[note.lane].appendChild(el);
        note.el=el;
      }
      var progress=1-remain/fall;
      var y=-58+progress*(judgeY+31);
      note.el.style.transform="translate(-50%,"+y+"px)";
      if(elapsed-note.time>150){
        judgeNote(note,"miss");
      } else allJudged=false;
    });
    if(allJudged && elapsed>rhythm.notes[rhythm.notes.length-1].time+500){
      endRhythm();
    }
  }
  function judgeNote(note,result){
    note.judged=true;
    if(note.el){
      if(result==="miss") note.el.style.opacity=".3";
      else note.el.classList.add("hit");
      var el=note.el;
      setTimeout(function(){ el.remove(); },180);
      note.el=null;
    }
    if(result==="perfect"){ rhythm.score+=300; rhythm.combo++; rhythm.counts.perfect++; }
    else if(result==="good"){ rhythm.score+=100; rhythm.combo++; rhythm.counts.good++; }
    else { rhythm.combo=0; rhythm.counts.miss++; }
    rhythm.maxCombo=Math.max(rhythm.maxCombo,rhythm.combo);
    var popEl=$("judgePop");
    popEl.textContent=result==="perfect"?"Perfect":result==="good"?"Good":"Miss";
    popEl.style.color=result==="perfect"?"#ffcf5c":result==="good"?"#7fe3c0":"#ff8fa3";
    popEl.classList.remove("show"); void popEl.offsetWidth; popEl.classList.add("show");
    updateRhythmHud();
  }
  function tapLane(lane){
    if(!rhythm.running) return;
    var lanes=document.querySelectorAll("#rhythmLanes .lane");
    lanes[lane].classList.add("flash");
    setTimeout(function(){ lanes[lane].classList.remove("flash"); },130);
    pop([523,587,659,784][lane]); buzz(10);
    var elapsed=performance.now()-rhythm.startedAt;
    var best=null,bestDiff=Infinity;
    rhythm.notes.forEach(function(note){
      if(note.judged||note.lane!==lane) return;
      var diff=Math.abs(elapsed-note.time);
      if(diff<bestDiff){ bestDiff=diff; best=note; }
    });
    if(best&&bestDiff<=150){
      judgeNote(best,bestDiff<=70?"perfect":"good");
    }
  }
  function endRhythm(){
    rhythm.running=false;
    if(rhythm.raf) cancelAnimationFrame(rhythm.raf);
    recordScore("rhythm",rhythm.score);
    showEndPanel("rhythmOverlay","rhythm",rhythm.score,
      "Perfect "+rhythm.counts.perfect+" · Good "+rhythm.counts.good+" · Miss "+rhythm.counts.miss
      +"<br>最高連擊 "+rhythm.maxCombo+"，下課！",
      startRhythm);
  }
  (function bindRhythm(){
    $("laneButtons").innerHTML=RHYTHM_COLORS.map(function(color,i){
      return '<button class="lane-btn" data-lane="'+i+'" style="background:'+color+'" aria-label="第 '+(i+1)+' 軌 '+RHYTHM_ITEMS[i].name+'">'
        +'<span class="lane-disc">'+RHYTHM_ITEMS[i].svg+'</span>'
        +'<span class="lane-key">'+RHYTHM_KEYS[i]+'</span></button>';
    }).join("");
    $("laneButtons").addEventListener("pointerdown",function(e){
      var btn=e.target.closest("[data-lane]");
      if(btn) tapLane(Number(btn.getAttribute("data-lane")));
    });
  })();

  /* ===== 3. basketball: front view, moving hoop + wind + distance ===== */
  var basket={raf:null,running:false};
  var BALL_HOME={x:180,y:414,r:33};
  var BASKET_DIST=[
    {name:"近距離",y:204,rx:53,board:1.14,center:50},
    {name:"中距離",y:188,rx:46,board:1.0,center:63},
    {name:"遠距離",y:164,rx:38,board:0.85,center:76}
  ];
  function basketLevel(){ return Math.min(9,(basket.made||0)+Math.floor(((basket.shotIndex)||0)/3)); }
  function hoopXNow(){
    return 180+Math.sin(basket.hoopPhase||0)*(basket.hoopAmp||0);
  }
  function setupShot(){
    var lv=basketLevel();
    basket.dist=BASKET_DIST[Math.floor(Math.random()*3)];
    var windMax=lv<2?2:3;
    basket.wind=Math.round((Math.random()*2-1)*windMax);
    basket.hoopAmp=Math.min(80,26+lv*7);
    basket.hoopSpeed=Math.min(2.35,0.85+lv*0.17);
    basket.sweetHalf=Math.max(5.5,11-lv*0.7);
    basket.powerSpeed=Math.min(155,88+lv*8);
    basket.aim=0; basket.power=0; basket.powerDir=1;
    basket.ball={x:BALL_HOME.x,y:BALL_HOME.y,r:BALL_HOME.r,mode:"ready",t:0,
      power:0,drift:0,targetY:basket.dist.y,scored:false,vx:0,vy:0,bounces:0,shotAt:0};
    updatePowerMeter(); updateBasketHint();
  }
  function basketReset(){
    basket.score=0; basket.shotsLeft=10; basket.shotIndex=0; basket.streak=0; basket.made=0;
    basket.charging=false; basket.netSway=0; basket.timeLeft=50; basket._ended=false;
    basket.hoopPhase=Math.random()*Math.PI*2;
    setupShot();
    updateBasketHud();
    drawBasket();
  }
  function updateBasketHud(){
    $("basketScore").textContent=basket.score;
    $("basketShots").textContent=basket.shotsLeft;
    $("basketStreak").textContent=basket.streak;
  }
  function updatePowerMeter(){
    $("powerFill").style.width=Math.round(basket.power||0)+"%";
    $("powerValue").textContent=Math.round(basket.power||0)+"%";
  }
  function windText(){
    if(!basket.wind) return "無風";
    var arrows=""; for(var i=0;i<Math.abs(basket.wind);i++) arrows+=(basket.wind>0?"→":"←");
    return "海風 "+arrows;
  }
  function updateBasketHint(){
    var el=$("basketHint"); if(!el||!basket.dist) return;
    el.textContent=basket.dist.name+" · "+windText()+" · 剩 "+Math.max(0,Math.ceil(basket.timeLeft||0))+" 秒";
  }
  function initBasket(){
    stopAllGames();
    basketReset();
    showStartPanel("basketOverlay","海邊投籃",
      "籃框會左右移動，每球的距離和海風都不一樣，蓄力條不會告訴你力道對不對，要靠手感。<br>按住蓄力、左右滑動瞄準，放開投籃。50 秒內投 10 球，投進 2 分，遠距離和空心入網再加分，連進也有加分。越投進，籃框移得越快。",
      startBasket);
  }
  function startBasket(){
    basketReset();
    basket.running=true;
    var last=performance.now();
    function frame(now){
      if(!basket.running) return;
      var dt=Math.min(.04,(now-last)/1000); last=now;
      stepBasket(now,dt);
      drawBasket();
      if(basket.running) basket.raf=requestAnimationFrame(frame);
    }
    basket.raf=requestAnimationFrame(frame);
  }
  function stepBasket(now,dt){
    if(basket.netSway>0) basket.netSway=Math.max(0,basket.netSway-dt*1.6);
    basket.hoopPhase=(basket.hoopPhase||0)+dt*(basket.hoopSpeed||1);
    basket.timeLeft-=dt;
    if(Math.floor(basket.timeLeft*4)!==basket._hintTick){
      basket._hintTick=Math.floor(basket.timeLeft*4); updateBasketHint();
    }
    if(basket.timeLeft<=0&&basket.ball.mode==="ready"){ endBasket(); return; }
    if(basket.charging&&basket.ball.mode==="ready"){
      basket.power+=basket.powerDir*(basket.powerSpeed||90)*dt;
      if(basket.power>=100){ basket.power=100; basket.powerDir=-1; }
      if(basket.power<=0){ basket.power=0; basket.powerDir=1; }
      updatePowerMeter();
    }
    var b=basket.ball;
    if(b.mode==="flying"){
      b.t+=dt/0.82;
      var p=Math.min(1,b.t);
      b.x=BALL_HOME.x+b.drift*p;
      b.y=BALL_HOME.y+(b.targetY-BALL_HOME.y)*p-Math.sin(p*Math.PI)*72;
      b.r=BALL_HOME.r+(13.5-BALL_HOME.r)*p;
      if(p>=1) arriveAtHoop();
    } else if(b.mode==="falling"){
      b.vy+=900*dt;
      b.x+=b.vx*dt; b.y+=b.vy*dt;
      if(b.y>basket.dist.y+62&&b.r<29) b.r=Math.min(29,b.r+30*dt);
      if(b.y>=438&&b.vy>0){
        b.y=438;
        if(b.vy>300&&b.bounces<1){ b.vy*=-.45; b.vx*=.6; b.bounces++; pop(300); }
        else resolveShot();
      }
      if(now-b.shotAt>4200) resolveShot();
    }
  }
  function arriveAtHoop(){
    var b=basket.ball, d=basket.dist, hx=hoopXNow();
    b.mode="falling"; b.bounces=0;
    var dx=b.x-hx;
    var powerErr=b.power-d.center;
    var powerOk=Math.abs(powerErr)<=basket.sweetHalf;
    var xOk=Math.abs(dx)<=d.rx*0.58;
    if(powerOk&&xOk){
      var perfect=Math.abs(powerErr)<=basket.sweetHalf*0.45&&Math.abs(dx)<=d.rx*0.26;
      b.scored=true; basket.made++; basket.streak++;
      var gained=2+(basket.streak>1?basket.streak-1:0)+(d.name==="遠距離"?1:0)+(perfect?1:0);
      basket.score+=gained;
      basket.netSway=1;
      b.x=hx+dx*.35; b.y=d.y+4; b.vx=0; b.vy=70;
      pop(perfect?1040:880); buzz([16,40,16]);
      toast((perfect?"空心入網！":"投進了！")+"+"+gained+" 分"+(basket.streak>1?"（連進 "+basket.streak+"）":""));
    } else {
      pop(320); buzz(18);
      if(!powerOk&&Math.abs(powerErr)>basket.sweetHalf*2.2){
        toast(powerErr<0?"太輕了，打到前框":"太重了，撞到籃板");
        b.vx=(dx>=0?1:-1)*46; b.vy=powerErr<0?30:14;
      } else if(!xOk){
        toast(dx<0?"偏左了"+(basket.wind<0?"，海風往左吹":""):"偏右了"+(basket.wind>0?"，海風往右吹":""));
        b.vx=(dx<0?-1:1)*62; b.vy=24;
      } else {
        toast(powerErr<0?"力道差一點，太輕":"力道差一點，太重");
        b.vx=(dx>=0?1:-1)*40; b.vy=26;
      }
    }
    updateBasketHud();
  }
  function resolveShot(){
    if(basket.ball.mode==="ready") return;
    if(!basket.ball.scored) basket.streak=0;
    updateBasketHud();
    if(basket.shotsLeft<=0||basket.timeLeft<=0){ basket.ball.mode="ready"; endBasket(); return; }
    setupShot();
  }
  function shootBasket(){
    if(!basket.running||basket.ball.mode!=="ready"||basket.shotsLeft<=0) return;
    var b=basket.ball, d=basket.dist;
    b.power=basket.power;
    b.drift=Math.max(-130,Math.min(130,basket.aim+basket.wind*13));
    var err=b.power-d.center;
    if(err<0) b.targetY=Math.min(286,d.y+(-err)*2.2);
    else b.targetY=Math.max(104,d.y-err*3.0);
    b.mode="flying"; b.t=0; b.scored=false; b.shotAt=performance.now();
    basket.shotsLeft--; basket.shotIndex++;
    pop(560); buzz(14);
    updateBasketHud();
  }
  function drawBall(ctx,x,y,r){
    var g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.15,x,y,r);
    g.addColorStop(0,"#ffb066"); g.addColorStop(.65,"#f2994a"); g.addColorStop(1,"#d9762b");
    ctx.fillStyle=g;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#9c5a24"; ctx.lineWidth=Math.max(1.4,r*.07);
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x-r,y); ctx.lineTo(x+r,y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x,y-r); ctx.lineTo(x,y+r); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x,y,r*.48,r,0,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x,y,r,r*.42,0,0,Math.PI*2); ctx.stroke();
  }
  function drawBasket(){
    var canvas=$("basketCanvas"); if(!canvas||!basket.dist) return;
    var ctx=canvas.getContext("2d");
    var d=basket.dist, hx=hoopXNow(), hy=d.y, rx=d.rx;
    var sky=ctx.createLinearGradient(0,0,0,340);
    sky.addColorStop(0,"#7fc8d8"); sky.addColorStop(.72,"#cfe9dd"); sky.addColorStop(1,"#f6d9a8");
    ctx.fillStyle=sky; ctx.fillRect(0,0,360,340);
    ctx.fillStyle="rgba(255,243,214,.95)";
    ctx.beginPath(); ctx.arc(46,56,24,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.85)";
    [[286,52,30],[316,58,22],[66,116,24],[92,122,17]].forEach(function(c){
      ctx.beginPath(); ctx.ellipse(c[0],c[1],c[2],c[2]*.42,0,0,Math.PI*2); ctx.fill();
    });
    // wind streaks drifting with the sea breeze
    if(basket.wind){
      ctx.strokeStyle="rgba(255,255,255,.75)"; ctx.lineWidth=2.6; ctx.lineCap="round";
      var off=(performance.now()/14*Math.abs(basket.wind))%420;
      for(var wi=0;wi<5;wi++){
        var wy=88+wi*42, wx=basket.wind>0?((off+wi*97)%420)-40:400-((off+wi*97)%420);
        ctx.beginPath(); ctx.moveTo(wx,wy);
        ctx.quadraticCurveTo(wx+basket.wind*11,wy-5,wx+basket.wind*22,wy); ctx.stroke();
      }
    }
    ctx.fillStyle="#2e7d8c"; ctx.fillRect(0,302,360,38);
    ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=2.5;
    [314,328].forEach(function(y){
      ctx.beginPath();
      for(var x=0;x<=360;x+=18) ctx.lineTo(x,y+Math.sin(x/26+y)*2.4);
      ctx.stroke();
    });
    ctx.fillStyle="rgba(255,255,255,.92)"; ctx.fillRect(22,238,15,64);
    ctx.fillStyle="#e07856"; ctx.fillRect(22,254,15,11); ctx.fillRect(22,276,15,11);
    ctx.fillStyle="#33424a"; ctx.fillRect(20,228,19,11);
    var court=ctx.createLinearGradient(0,340,0,540);
    court.addColorStop(0,"#3d9db0"); court.addColorStop(1,"#1f6f83");
    ctx.fillStyle=court; ctx.fillRect(0,340,360,200);
    ctx.strokeStyle="rgba(255,255,255,.7)"; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(0,340); ctx.lineTo(360,340); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(138,340); ctx.lineTo(222,340); ctx.lineTo(292,540); ctx.lineTo(68,540); ctx.closePath();
    ctx.fillStyle="rgba(255,122,89,.30)"; ctx.fill();
    ctx.stroke();
    ctx.beginPath(); ctx.ellipse(180,452,118,33,0,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(180,356,86,20,0,0,Math.PI); ctx.stroke();
    // moving backboard + hoop (size/height change with distance)
    var bw=176*d.board, bh=122*d.board, bx=hx-bw/2, by=hy-12-bh;
    ctx.strokeStyle="#4a6b7c"; ctx.lineWidth=13; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(hx,-6); ctx.lineTo(hx,by+8); ctx.stroke();
    // little flag on top showing wind direction
    if(basket.wind){
      ctx.fillStyle="#e5484d";
      ctx.beginPath();
      ctx.moveTo(hx,6);
      ctx.lineTo(hx+basket.wind*13,13);
      ctx.lineTo(hx,20);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle="rgba(255,255,255,.95)";
    ctx.beginPath(); ctx.roundRect(bx,by,bw,bh,10); ctx.fill();
    ctx.strokeStyle="#e07856"; ctx.lineWidth=5;
    ctx.beginPath(); ctx.roundRect(bx,by,bw,bh,10); ctx.stroke();
    ctx.lineWidth=4;
    ctx.strokeRect(hx-34*d.board,hy-12-54*d.board,68*d.board,54*d.board);
    var sway=Math.sin(performance.now()/90)*7*(basket.netSway||0);
    ctx.strokeStyle="rgba(255,255,255,.92)"; ctx.lineWidth=2.2;
    for(var i=0;i<6;i++){
      var nx=hx-rx+5+i*(rx*2-10)/5;
      ctx.beginPath(); ctx.moveTo(nx,hy+3);
      ctx.quadraticCurveTo(hx+(nx-hx)*.72+sway*.5,hy+30,
        hx+(nx-hx)*.46+sway,hy+54);
      ctx.stroke();
      var mx=hx-rx+5+((i+1)%6)*(rx*2-10)/5;
      ctx.beginPath(); ctx.moveTo(nx,hy+3);
      ctx.lineTo(hx+(mx-hx)*.46+sway,hy+54);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(hx+sway,hy+54,rx*.46,6,0,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle="#e5484d"; ctx.lineWidth=6;
    ctx.beginPath(); ctx.ellipse(hx,hy,rx,10,0,Math.PI,Math.PI*2); ctx.stroke();

    var b=basket.ball;
    var shScale=b.mode==="ready"?1:Math.max(.35,1-(BALL_HOME.y-b.y)/520);
    ctx.fillStyle="rgba(6,45,60,.30)";
    ctx.beginPath(); ctx.ellipse(b.x,458,b.r*1.15*shScale,b.r*.30*shScale,0,0,Math.PI*2); ctx.fill();
    // short aim-direction guide (direction only, no power hint)
    if(b.mode==="ready"&&basket.running){
      ctx.fillStyle="rgba(23,50,63,.5)";
      for(var p=.10;p<=.34;p+=.08){
        var gy=BALL_HOME.y+(hy-BALL_HOME.y)*p-Math.sin(p*Math.PI)*72;
        ctx.beginPath(); ctx.arc(BALL_HOME.x+(basket.aim||0)*p,gy,3.6-p*3,0,Math.PI*2); ctx.fill();
      }
    }
    if(b.mode==="ready"){
      ctx.strokeStyle="#0e7c86"; ctx.lineWidth=21; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(96,540); ctx.quadraticCurveTo(118,478,140,446); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(264,540); ctx.quadraticCurveTo(242,478,220,446); ctx.stroke();
    }
    drawBall(ctx,b.x,b.y,b.r);
    if(b.mode==="ready"){
      ctx.fillStyle="#f2c49b";
      ctx.beginPath(); ctx.ellipse(141,443,13,17,-.5,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(219,443,13,17,.5,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle="rgba(160,105,60,.65)"; ctx.lineWidth=2;
      [-8,0,8].forEach(function(off){
        ctx.beginPath(); ctx.moveTo(141+off,430); ctx.lineTo(141+off*1.15,446); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(219-off,430); ctx.lineTo(219-off*1.15,446); ctx.stroke();
      });
    }
    ctx.strokeStyle="#e5484d"; ctx.lineWidth=6;
    ctx.beginPath(); ctx.ellipse(hx,hy,rx,10,0,0,Math.PI); ctx.stroke();
  }
  function endBasket(){
    if(!basket.running&&basket._ended) return;
    basket.running=false; basket.charging=false; basket._ended=true;
    if(basket.raf) cancelAnimationFrame(basket.raf);
    drawBasket();
    recordScore("basket",basket.score);
    showEndPanel("basketOverlay","basket",basket.score,
      "投進了 "+basket.made+" 球"+(basket.timeLeft<=0&&basket.shotsLeft>0?"，時間到了":"")+"。",startBasket);
  }
  (function bindBasket(){
    var stage=$("basketStage");
    function aimFromEvent(e){
      var rect=stage.getBoundingClientRect();
      var x=(e.clientX-rect.left)/rect.width*360;
      basket.aim=Math.max(-95,Math.min(95,(x-180)*1.15));
    }
    stage.addEventListener("pointerdown",function(e){
      if(!basket.running||basket.ball.mode!=="ready") return;
      if(e.target.closest(".overlay")) return;
      aimFromEvent(e);
      basket.charging=true; basket.power=0; basket.powerDir=1;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove",function(e){
      if(!basket.running||basket.ball.mode!=="ready") return;
      if(e.pointerType==="mouse"||basket.charging) aimFromEvent(e);
    });
    function release(){
      if(!basket.charging) return;
      basket.charging=false;
      shootBasket();
    }
    stage.addEventListener("pointerup",release);
    stage.addEventListener("pointercancel",function(){ basket.charging=false; });
  })();

  /* ===== 4. cafe: seaside cafe interior ===== */
  var CAFE_MENU=[
    {id:"coffee",name:"咖啡",price:80,svg:'<svg viewBox="0 0 48 48"><path d="M10 18h24v9a9 9 0 0 1-9 9h-6a9 9 0 0 1-9-9Z" fill="#fffdf4" stroke="#b97f45" stroke-width="2.4"/><path d="M34 20h2.5a5.5 5.5 0 0 1 0 11H34" fill="none" stroke="#b97f45" stroke-width="2.6"/><ellipse cx="22" cy="19.5" rx="10.5" ry="2.6" fill="#6b4a35"/><path d="M17 13c0-2.4 2-2.8 2-5M25 13c0-2.4 2-2.8 2-5" fill="none" stroke="#c9a876" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="22" cy="41" rx="14" ry="3" fill="#e3c491"/></svg>'},
    {id:"tea",name:"紅茶",price:60,svg:'<svg viewBox="0 0 48 48"><path d="M11 20h23l-2.6 15a4 4 0 0 1-4 3.4H17.6a4 4 0 0 1-4-3.4Z" fill="#f7c873" stroke="#b97f45" stroke-width="2.4"/><path d="M12.4 27h20.2" stroke="#c97b3a" stroke-width="5"/><path d="M30 20l4.5-9" stroke="#8a6a4d" stroke-width="2.2"/><rect x="31.5" y="5" width="8" height="9" rx="2" fill="#e58bb1"/><circle cx="20" cy="33" r="2.4" fill="#fff3df"/></svg>'},
    {id:"ice",name:"冰淇淋",price:90,svg:'<svg viewBox="0 0 48 48"><path d="M15 24h18l-9 20Z" fill="#e0a458"/><path d="M18.5 29l11-4M29.5 29l-9-3.4" stroke="#b97f45" stroke-width="2"/><circle cx="17" cy="19" r="8" fill="#f2a7bb"/><circle cx="30" cy="17" r="9" fill="#fff3df"/><circle cx="24" cy="10" r="3.4" fill="#e5484d"/><path d="M24 7c1-2.4 3-3.4 5-3.6" fill="none" stroke="#57b06e" stroke-width="2.2" stroke-linecap="round"/></svg>'},
    {id:"cake",name:"蛋糕",price:100,svg:'<svg viewBox="0 0 48 48"><path d="M8 38V20l26-8v26Z" fill="#fff3df"/><path d="M8 20l26-8 6 6-26 8Z" fill="#f2a7bb"/><path d="M34 12l6 6v20h-6Z" fill="#e58bb1"/><path d="M8 29l26-8" stroke="#f2a7bb" stroke-width="4.4"/><circle cx="22" cy="13" r="4.4" fill="#e5484d"/><path d="M22 9c.8-2.6 2.8-4 5-4.4" fill="none" stroke="#57b06e" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="24" cy="42" rx="17" ry="3" fill="#e3c491"/></svg>'},
    {id:"sandwich",name:"三明治",price:110,svg:'<svg viewBox="0 0 48 48"><path d="M7 36L24 12l17 24Z" fill="#f7dcab" stroke="#d9a85c" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 31h24" stroke="#57b06e" stroke-width="4.6" stroke-linecap="round"/><path d="M16.5 25h15" stroke="#f2a7bb" stroke-width="4.2" stroke-linecap="round"/><ellipse cx="24" cy="42" rx="17" ry="3" fill="#e3c491"/></svg>'},
    {id:"juice",name:"果汁",price:70,svg:'<svg viewBox="0 0 48 48"><path d="M14 14h20l-2.4 25a3.4 3.4 0 0 1-3.4 3h-8.4a3.4 3.4 0 0 1-3.4-3Z" fill="#ffd9a0" stroke="#d98a3a" stroke-width="2.4"/><path d="M15.4 23h17.2l-1.2 13H16.6Z" fill="#f2994a"/><path d="M29 14l6-9" stroke="#e5484d" stroke-width="3.4" stroke-linecap="round"/><circle cx="21" cy="30" r="2.6" fill="#fff3df" opacity=".8"/><circle cx="27" cy="35" r="2" fill="#fff3df" opacity=".8"/></svg>'}
  ];
  var CAFE_CUSTOMERS=[
    {name:"小葵",color:"#f2994a",hair:"#5b3a24"},{name:"阿海",color:"#3d6e8f",hair:"#22303a"},
    {name:"小滿",color:"#57b06e",hair:"#3c2d20"},{name:"阿哲",color:"#8e6bbf",hair:"#2c2438"},
    {name:"小浪",color:"#0e7c86",hair:"#17323f"},{name:"阿燈",color:"#d99a2b",hair:"#6b4a35"}
  ];
  /* bar ingredients: tap one on the counter, or drag it onto the cup/plate */
  var CAFE_INGREDIENTS={
    coffeePot:{name:"咖啡壺",hint:"倒咖啡",kind:"pour",color:"#5b3a24",
      svg:'<svg viewBox="0 0 64 64"><path d="M22 12h20l4 34a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6Z" fill="#e8f0ee" stroke="#8aa5ad" stroke-width="2.6"/><path d="M20.5 28h23l2.2 18a5 5 0 0 1-5 5.6H23.3a5 5 0 0 1-5-5.6Z" fill="#5b3a24"/><path d="M22 14L10 22l9 5" fill="none" stroke="#8aa5ad" stroke-width="3.4" stroke-linejoin="round"/><path d="M43 20q10 3 7 13q-2 8-9 9" fill="none" stroke="#5a6b74" stroke-width="3.6"/><rect x="25" y="6" width="14" height="7" rx="3" fill="#33424a"/><path d="M25 34v12" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".45"/></svg>'},
    milk:{name:"牛奶壺",hint:"倒牛奶拉花",kind:"pour",color:"#f3e2c2",
      svg:'<svg viewBox="0 0 64 64"><path d="M20 16h22l4 32a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6Z" fill="#d9e6e2" stroke="#7fa3ad" stroke-width="2.6"/><path d="M20 16L8 24l10 5" fill="none" stroke="#7fa3ad" stroke-width="3.4" stroke-linejoin="round"/><path d="M43 22q10 3 7 13q-2 8-9 9" fill="none" stroke="#7fa3ad" stroke-width="3.6"/><ellipse cx="31" cy="17" rx="10" ry="3.4" fill="#fffdf4"/><path d="M24 30v16" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/></svg>'},
    teaPot:{name:"茶壺",hint:"倒紅茶",kind:"pour",color:"#c97b3a",
      svg:'<svg viewBox="0 0 64 64"><path d="M18 30q-11-3-13-13 10 0 15 7Z" fill="#b3543f"/><path d="M46 28q11 1 10 11q-1 9-11 9" fill="none" stroke="#8a3b2c" stroke-width="4"/><path d="M16 28a16 15 0 0 1 32 0l3 18a8 8 0 0 1-8 9H21a8 8 0 0 1-8-9Z" fill="#e07856"/><path d="M14 40h36" stroke="#f7c873" stroke-width="5"/><rect x="24" y="9" width="16" height="7" rx="3.5" fill="#8a3b2c"/><circle cx="32" cy="7" r="3.4" fill="#f7c873"/><circle cx="32" cy="48" r="4" fill="#fff3df" opacity=".85"/></svg>'},
    juicePitcher:{name:"果汁壺",hint:"倒果汁",kind:"pour",color:"#f2994a",
      svg:'<svg viewBox="0 0 64 64"><path d="M20 14h22l4 34a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6Z" fill="#fff3df" stroke="#d98a3a" stroke-width="2.6"/><path d="M19.5 27h23l2.4 21a5 5 0 0 1-5 5.6H24a5 5 0 0 1-5-5.6Z" fill="#f2994a"/><path d="M20 16L9 23l9 5" fill="none" stroke="#d98a3a" stroke-width="3.4" stroke-linejoin="round"/><path d="M43 21q10 3 7 13q-2 8-9 9" fill="none" stroke="#d98a3a" stroke-width="3.6"/><circle cx="40" cy="12" r="8" fill="#f6a83c" stroke="#fff3df" stroke-width="2.6"/><path d="M40 6v12M34.5 9l11 6M45.5 9l-11 6" stroke="#fff3df" stroke-width="1.8"/></svg>'},
    cakeSlice:{name:"展示櫃蛋糕",hint:"拿蛋糕",kind:"take",
      svg:'<svg viewBox="0 0 64 64"><path d="M10 50V26l34-11v35Z" fill="#fff3df"/><path d="M10 26l34-11 8 8-34 11Z" fill="#f2a7bb"/><path d="M44 15l8 8v27h-8Z" fill="#e58bb1"/><path d="M10 38l34-11" stroke="#f2a7bb" stroke-width="5.6"/><circle cx="28" cy="17" r="5.6" fill="#e5484d"/><path d="M28 12c1-3.4 3.6-5.2 6.4-5.6" fill="none" stroke="#57b06e" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="32" cy="56" rx="23" ry="4" fill="#e3c491"/></svg>'},
    iceScoop:{name:"冰淇淋桶",hint:"挖冰淇淋",kind:"take",
      svg:'<svg viewBox="0 0 64 64"><path d="M12 34h40l-4 22a5 5 0 0 1-5 4H21a5 5 0 0 1-5-4Z" fill="#cfe9dd" stroke="#7fb3a4" stroke-width="2.6"/><path d="M14 44h36" stroke="#7fb3a4" stroke-width="3"/><circle cx="22" cy="28" r="10" fill="#f2a7bb"/><circle cx="40" cy="26" r="11" fill="#fff3df"/><circle cx="31" cy="17" r="9" fill="#a8dcd2"/><path d="M44 14l10-9" stroke="#8a5a3b" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="16" r="5" fill="#d9e6e2" stroke="#8aa5ad" stroke-width="2"/></svg>'},
    cherry:{name:"櫻桃碗",hint:"放櫻桃",kind:"top",
      svg:'<svg viewBox="0 0 64 64"><path d="M10 36h44a22 16 0 0 1-44 0Z" fill="#7fb3a4"/><ellipse cx="32" cy="36" rx="22" ry="5" fill="#5a8a7a"/><circle cx="22" cy="29" r="8" fill="#e5484d"/><circle cx="40" cy="28" r="8.6" fill="#d63a44"/><circle cx="31" cy="20" r="7.6" fill="#e5484d"/><path d="M31 14q2-7 9-9M40 21q3-8 9-11" fill="none" stroke="#57b06e" stroke-width="2.6" stroke-linecap="round"/><circle cx="19" cy="26" r="2.4" fill="#fff" opacity=".75"/><circle cx="28" cy="17" r="2.2" fill="#fff" opacity=".75"/></svg>',
      overlay:'<svg viewBox="0 0 48 48"><circle cx="24" cy="30" r="13" fill="#e5484d"/><path d="M24 19q2-10 12-13" fill="none" stroke="#57b06e" stroke-width="3.4" stroke-linecap="round"/><circle cx="19" cy="25" r="3.6" fill="#fff" opacity=".8"/></svg>'},
    lemonHoney:{name:"檸檬蜂蜜",hint:"加檸檬蜂蜜",kind:"top",
      svg:'<svg viewBox="0 0 64 64"><rect x="20" y="18" width="26" height="36" rx="7" fill="#f2b33d" stroke="#d98a3a" stroke-width="2.6"/><rect x="24" y="10" width="18" height="9" rx="3.5" fill="#8a5a3b"/><path d="M26 30h14M26 39h14" stroke="#fff3df" stroke-width="4" stroke-linecap="round" opacity=".8"/><circle cx="16" cy="48" r="11" fill="#f7dc6b" stroke="#fff3df" stroke-width="3"/><path d="M16 39v18M8.5 43.5l15 9M23.5 43.5l-15 9" stroke="#fff3df" stroke-width="2.2"/></svg>',
      overlay:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="#f7dc6b" stroke="#fff3df" stroke-width="4"/><path d="M24 9v30M11.5 16.5l25 15M36.5 16.5l-25 15" stroke="#fff3df" stroke-width="3"/></svg>'},
    straw:{name:"吸管",hint:"插吸管",kind:"top",
      svg:'<svg viewBox="0 0 64 64"><path d="M18 34h28l-3.4 22a5 5 0 0 1-5 4.2H26.4a5 5 0 0 1-5-4.2Z" fill="#cfe9dd" stroke="#7fb3a4" stroke-width="2.6"/><path d="M26 34L18 8" stroke="#e5484d" stroke-width="5.4" stroke-linecap="round"/><path d="M33 34V6" stroke="#f2994a" stroke-width="5.4" stroke-linecap="round"/><path d="M40 34l8-24" stroke="#0e7c86" stroke-width="5.4" stroke-linecap="round"/><path d="M21.5 20l4 1.6M33 16h.1M44 20l-4 1.6" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
      overlay:'<svg viewBox="0 0 40 72"><path d="M14 70L26 14l12-8" fill="none" stroke="#e5484d" stroke-width="8" stroke-linecap="round"/><path d="M19 48l7 3M23 30l7 3" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>'},
    bread:{name:"麵包籃",hint:"拿麵包",kind:"take",
      svg:'<svg viewBox="0 0 64 64"><path d="M8 38h48l-6 18a5 5 0 0 1-5 3.6H19A5 5 0 0 1 14 56Z" fill="#c99a63"/><path d="M11 47h42M15 38l4 18M32 38v19M49 38l-4 18" stroke="#a97e50" stroke-width="2.6"/><path d="M16 38V20a8 8 0 0 1 16 0v18Z" fill="#f7dcab" stroke="#d9a85c" stroke-width="2.6"/><path d="M34 38V16a8 8 0 0 1 16 0v22Z" fill="#f2cf92" stroke="#d9a85c" stroke-width="2.6"/></svg>'},
    filling:{name:"生菜火腿",hint:"疊生菜火腿",kind:"take",
      svg:'<svg viewBox="0 0 64 64"><ellipse cx="32" cy="52" rx="25" ry="6" fill="#e3c491"/><path d="M12 44q6-8 12 0t12 0 12 0 6-2l-2 8H14Z" fill="#57b06e"/><path d="M14 38q9-7 18 0t18 0l-2 7H16Z" fill="#f2a7bb"/><circle cx="24" cy="30" r="8" fill="#e5484d"/><circle cx="42" cy="29" r="8.6" fill="#e8604c"/><circle cx="24" cy="30" r="4.6" fill="#f2994a"/><circle cx="42" cy="29" r="5" fill="#f7a56b"/></svg>'}
  };
  /* each item: just two things to take/pour at the bar, in any order */
  var CAFE_BAR={
    coffee:{need:["coffeePot","milk"],vessel:"mug",vesselName:"杯子"},
    tea:{need:["teaPot","lemonHoney"],vessel:"mug",vesselName:"杯子"},
    ice:{need:["iceScoop","cherry"],vessel:"cone",vesselName:"餅乾筒"},
    cake:{need:["cakeSlice","cherry"],vessel:"plate",vesselName:"盤子"},
    sandwich:{need:["bread","filling"],vessel:"plate",vesselName:"盤子"},
    juice:{need:["juicePitcher","straw"],vessel:"glass",vesselName:"杯子"}
  };
  /* ===== 4b. cafe time-management: queue, seats, register, upgrades ===== */
  function cafeMenuItem(id){
    for(var i=0;i<CAFE_MENU.length;i++) if(CAFE_MENU[i].id===id) return CAFE_MENU[i];
    return null;
  }
  function qualityGrade(q){
    if(q>=90) return {name:"完美",stars:"★★★",factor:1.3};
    if(q>=75) return {name:"不錯",stars:"★★",factor:1.1};
    if(q>=55) return {name:"普通",stars:"★",factor:0.9};
    return {name:"粗糙",stars:"☆",factor:0.65};
  }
  var CAFE_QUEUE_POS=[{x:11,y:48},{x:11,y:72},{x:11,y:96}];
  var CAFE_SEAT_POS=[{x:30,y:57},{x:52,y:57},{x:74,y:57},{x:41,y:86},{x:63,y:86}];
  var CAFE_PAY_POS=[{x:81,y:98},{x:69,y:98},{x:57,y:98}];
  var CAFE_UPGRADES=[
    {key:"machine",name:"高速咖啡機",desc:"倒飲料、拿餐點更快",costs:[60,120,220],
     icon:'<svg viewBox="0 0 48 48"><rect x="10" y="8" width="28" height="12" rx="4" fill="#5a6b74"/><path d="M18 20h12l-2 8h-8Z" fill="#33424a"/><path d="M24 28v5" stroke="#6b4a35" stroke-width="3"/><path d="M14 35h20v3a7 7 0 0 1-7 7h-6a7 7 0 0 1-7-7Z" fill="#fffdf4" stroke="#b97f45" stroke-width="2.2"/></svg>'},
    {key:"seats",name:"加一張桌子",desc:"座位 +1（最多 5 位）",costs:[150,300],
     icon:'<svg viewBox="0 0 48 48"><ellipse cx="24" cy="20" rx="17" ry="6" fill="#fffaf0" stroke="#caa06a" stroke-width="2.4"/><rect x="21.5" y="24" width="5" height="15" fill="#7d5836"/><ellipse cx="24" cy="42" rx="11" ry="3" fill="#5f4128"/><path d="M24 14v-4M18 15l-2-4M30 15l2-4" stroke="#d99a2b" stroke-width="2.4" stroke-linecap="round"/></svg>'},
    {key:"chairs",name:"舒適座椅",desc:"客人耐心 +18%",costs:[80,160,280],
     icon:'<svg viewBox="0 0 48 48"><rect x="14" y="6" width="20" height="20" rx="6" fill="#96693f"/><rect x="11" y="26" width="26" height="7" rx="3.5" fill="#b97f45"/><path d="M15 33v9M33 33v9" stroke="#7d5836" stroke-width="4" stroke-linecap="round"/></svg>'}
  ];
  var cafe={timer:null,running:false,customers:[],making:null,level:1,
    money:0,served:0,left:0,satSum:0,satCount:0,timeLeft:100,spawnIn:0,nextId:1,
    msg:"",msgUntil:0,popup:null,lastPos:{},banked:false};
  function clearMakingTimer(){
    if(cafe.making&&cafe.making.timer){ clearTimeout(cafe.making.timer); cafe.making.timer=null; }
  }
  function ensureCafeMeta(){
    if(!state.cafeMeta) state.cafeMeta={coins:0,level:1,bestStars:0,upgrades:{machine:0,seats:0,chairs:0}};
    if(!state.cafeMeta.upgrades) state.cafeMeta.upgrades={machine:0,seats:0,chairs:0};
    return state.cafeMeta;
  }
  function cafeSeatCount(){ return 3+ensureCafeMeta().upgrades.seats; }
  function cafeTargets(level){ return {two:520+(level-1)*90, three:820+(level-1)*130}; }
  function cafeSatisfaction(){ return cafe.satCount?Math.round(cafe.satSum/cafe.satCount):null; }
  function cafeStarsNow(){
    var t=cafeTargets(cafe.level), sat=cafeSatisfaction()||0;
    if(cafe.money>=t.three&&sat>=70) return 3;
    if(cafe.money>=t.two&&sat>=50) return 2;
    return 1;
  }
  function setCafeMsg(text,hold){
    cafe.msg=text; cafe.msgUntil=Date.now()+(hold||2800);
    var el=$("cafeMsg"); if(el) el.textContent=text;
  }
  function cafeReset(level){
    clearMakingTimer();
    cafe.level=level||1; cafe.money=0; cafe.served=0; cafe.left=0;
    cafe.satSum=0; cafe.satCount=0; cafe.timeLeft=100; cafe.spawnIn=0;
    cafe.customers=[]; cafe.making=null; cafe.popup=null; cafe.lastPos={};
    cafe.banked=false; cafe.msg=""; cafe.msgUntil=0;
    updateCafeHud(); renderCafe();
  }
  function updateCafeHud(){
    $("cafeMoney").textContent="$"+cafe.money;
    var t=$("cafeTime");
    t.textContent=Math.max(0,Math.ceil(cafe.timeLeft));
    t.style.color=cafe.timeLeft<=10&&cafe.running?"#e5484d":"";
    var sat=cafeSatisfaction();
    $("cafeSat").textContent=sat===null?"--%":sat+"%";
  }
  function initCafe(){
    stopAllGames();
    cafeReset(ensureCafeMeta().level);
    showCafeStartPanel();
  }
  /* ----- upgrade shop (start / end panel) ----- */
  function cafeShopHTML(){
    var meta=ensureCafeMeta();
    return '<div class="shop"><div class="shop-head"><span>升級設備</span>'
      +'<span class="wallet">金幣 <b>'+meta.coins+'</b></span></div>'
      +CAFE_UPGRADES.map(function(up){
        var lv=meta.upgrades[up.key]||0, max=up.costs.length;
        var pips="";
        for(var i=0;i<max;i++) pips+='<i class="'+(i<lv?"on":"")+'"></i>';
        var btn;
        if(lv>=max) btn='<button class="shop-buy" disabled>已滿級</button>';
        else if(meta.coins<up.costs[lv]) btn='<button class="shop-buy" disabled>'+up.costs[lv]+' 金幣</button>';
        else btn='<button class="shop-buy" data-buy="'+up.key+'">'+up.costs[lv]+' 金幣</button>';
        return '<div class="shop-row"><span class="shop-icon">'+up.icon+'</span>'
          +'<span class="shop-text"><b>'+up.name+'</b><small>'+up.desc+'</small>'
          +'<span class="shop-pips">'+pips+'</span></span>'+btn+'</div>';
      }).join("")
      +'</div>';
  }
  function bindCafeShop(overlay,rerender){
    overlay.querySelectorAll("[data-buy]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var key=btn.getAttribute("data-buy"), meta=ensureCafeMeta(), up=null;
        CAFE_UPGRADES.forEach(function(u){ if(u.key===key) up=u; });
        var lv=meta.upgrades[key]||0;
        if(!up||lv>=up.costs.length||meta.coins<up.costs[lv]) return;
        meta.coins-=up.costs[lv]; meta.upgrades[key]=lv+1;
        autosave(); pop(1180); buzz([14,36,14]);
        toast(up.name+" 升級到 Lv."+(lv+1));
        renderCafe(); rerender();
      });
    });
  }
  function showCafeStartPanel(){
    var meta=ensureCafeMeta(), t=cafeTargets(cafe.level);
    var overlay=$("cafeOverlay");
    overlay.classList.remove("hidden");
    overlay.innerHTML='<div class="panel"><h3>海邊咖啡廳 · 第 '+cafe.level+' 關</h3>'
      +'<div class="howto">'
      +'<p><b>1. 安排座位</b>　客人進門在等候區排隊，點他入座</p>'
      +'<p><b>2. 親手做餐</b>　點入座的客人，在吧台直接拿材料、倒進杯子裡，做好再點他上餐</p>'
      +'<p><b>3. 櫃檯結帳</b>　吃完的客人會到櫃檯，點櫃檯收錢才算賺到</p>'
      +'<p>每位客人頭上有耐心條，耗完會生氣離開。100 秒內顧好所有人！</p>'
      +'</div>'
      +'<div class="target-line">★★ 目標 $'+t.two+' · 滿意度 50%<br>★★★ 目標 $'+t.three+' · 滿意度 70%</div>'
      +cafeShopHTML()
      +'<button class="big-btn" data-start>開始營業</button></div>';
    bindCafeShop(overlay,showCafeStartPanel);
    overlay.querySelector("[data-start]").addEventListener("click",function(){
      buzz(14); pop(760);
      overlay.classList.add("hidden");
      startCafe(cafe.level);
    });
  }
  function startCafe(level){
    cafeReset(level);
    cafe.running=true;
    spawnCustomer();
    cafe.spawnIn=5;
    setCafeMsg("客人進來了，點等候區的客人安排座位",4200);
    renderCafe(); updateCafeHud();
    var last=performance.now();
    if(cafe.timer) clearInterval(cafe.timer);
    cafe.timer=setInterval(function(){
      if(!cafe.running) return;
      var now=performance.now(), dt=(now-last)/1000; last=now;
      tickCafe(dt);
    },100);
  }
  function cafePatienceFor(kind){
    var base=kind==="waiting"?34:(kind==="seated"?46:16);
    var scale=Math.max(.72,1-(cafe.level-1)*.04)*Math.pow(1.18,ensureCafeMeta().upgrades.chairs);
    return base*scale;
  }
  function spawnCustomer(){
    var waiting=cafe.customers.filter(function(c){return c.state==="waiting";}).length;
    if(waiting>=3||cafe.customers.length>=cafeSeatCount()+3) return false;
    var r=Math.random(), size;
    if(cafe.level>=3) size=r<.2?1:(r<.8?2:3);
    else if(cafe.level===2) size=r<.3?1:2;
    else size=r<.45?1:2;
    var pool=CAFE_MENU.map(function(m){return m.id;});
    for(var i=pool.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var tmp=pool[i]; pool[i]=pool[j]; pool[j]=tmp; }
    var used=cafe.customers.map(function(c){return c.name;});
    var candidates=CAFE_CUSTOMERS.filter(function(c){return used.indexOf(c.name)<0;});
    var who=(candidates.length?candidates:CAFE_CUSTOMERS)[Math.floor(Math.random()*(candidates.length||CAFE_CUSTOMERS.length))];
    var p=cafePatienceFor("waiting");
    cafe.customers.push({id:cafe.nextId++,name:who.name,color:who.color,hair:who.hair,
      order:pool.slice(0,size),state:"waiting",seat:-1,patience:p,patienceMax:p,
      made:{},delivered:{},eatLeft:0,eatTotal:0,bill:0,tip:0,serveRatio:0});
    pop(540);
    return true;
  }
  function customerById(id){
    for(var i=0;i<cafe.customers.length;i++) if(cafe.customers[i].id===id) return cafe.customers[i];
    return null;
  }
  function removeCustomer(c){
    var i=cafe.customers.indexOf(c);
    if(i>=0) cafe.customers.splice(i,1);
    delete cafe.lastPos[c.id];
  }
  function freeSeatIdx(){
    for(var s=0;s<cafeSeatCount();s++){
      var taken=cafe.customers.some(function(c){return (c.state==="seated"||c.state==="eating")&&c.seat===s;});
      if(!taken) return s;
    }
    return -1;
  }
  function readyIndices(c){
    return c.order.map(function(_,idx){return idx;}).filter(function(idx){
      return c.made[idx]!==undefined&&c.delivered[idx]===undefined;
    });
  }
  function nextUnmadeIdx(c){
    for(var idx=0;idx<c.order.length;idx++){
      if(c.made[idx]===undefined&&c.delivered[idx]===undefined) return idx;
    }
    return -1;
  }
  function tickCafe(dt){
    cafe.timeLeft-=dt;
    var needRender=false;
    cafe.spawnIn-=dt;
    if(cafe.spawnIn<=0&&cafe.timeLeft>6){
      if(spawnCustomer()){
        needRender=true;
        cafe.spawnIn=Math.max(5.5,9.5-(cafe.level-1)*.6)*(.85+Math.random()*.4);
      } else cafe.spawnIn=2;
    }
    cafe.customers.slice().forEach(function(c){
      if(c.state==="eating"){
        c.eatLeft-=dt;
        if(c.eatLeft<=0){
          c.state="paying"; c.seat=-1;
          c.patienceMax=cafePatienceFor("paying"); c.patience=c.patienceMax;
          setCafeMsg(c.name+"吃完了，到櫃檯結帳，別讓他等太久",3600);
          pop(840); needRender=true;
        }
      } else {
        c.patience-=dt;
        if(c.patience<=0){
          cafe.left++; cafe.satCount++;
          if(cafe.making&&cafe.making.custId===c.id){
            cafe.making=null;
            clearMakingTimer();
          }
          removeCustomer(c);
          setCafeMsg(c.name+"等太久，生氣離開了……",3600);
          buzz([24,40,24]); pop(220);
          needRender=true;
        }
      }
    });
    /* live bars without a full re-render */
    cafe.customers.forEach(function(c){
      var bar=document.querySelector('[data-pat="'+c.id+'"]');
      if(bar){
        var ratio=Math.max(0,c.patience/c.patienceMax);
        bar.style.width=(ratio*100)+"%";
        bar.style.background=ratio<.3?"#e5484d":ratio<.6?"#f6c177":"#37b26d";
        var el=document.querySelector('[data-cust="'+c.id+'"]');
        if(el) el.classList.toggle("low",ratio<.3&&c.state!=="eating");
      }
      var eat=document.querySelector('[data-eat="'+c.id+'"]');
      if(eat&&c.eatTotal) eat.style.width=Math.max(0,c.eatLeft/c.eatTotal*100)+"%";
    });
    var reg=$("cafeRegister");
    if(reg) reg.classList.toggle("ready",cafe.customers.some(function(c){return c.state==="paying";}));
    if(Date.now()>=cafe.msgUntil){
      var msgEl=$("cafeMsg");
      if(msgEl) msgEl.textContent=cafeHintText();
    }
    updateCafeHud();
    if(needRender&&!cafe.making) renderCafe();
    if(cafe.timeLeft<=0) endCafe();
  }
  function cafeHintText(){
    if(cafe.customers.some(function(c){return c.state==="paying";}))
      return "有人在櫃檯等結帳，點右下角櫃檯收錢";
    var ready=cafe.customers.filter(function(c){return c.state==="seated"&&readyIndices(c).length;})[0];
    if(ready) return "餐點做好了，點"+ready.name+"上餐";
    var waiting=cafe.customers.some(function(c){return c.state==="waiting";});
    if(waiting&&freeSeatIdx()>=0) return "點等候區的客人，安排他入座";
    var seated=cafe.customers.filter(function(c){return c.state==="seated"&&nextUnmadeIdx(c)>=0;})[0];
    if(seated) return "點"+seated.name+"，去吧台拿材料做餐";
    if(waiting) return "座位滿了，先把手邊的餐點做完";
    if(cafe.customers.some(function(c){return c.state==="eating";}))
      return "客人享用中，準備招呼下一位";
    return "等客人進門……";
  }
  /* ----- player actions ----- */
  function tapCustomer(id){
    if(!cafe.running) return;
    var c=customerById(id);
    if(!c) return;
    if(c.state==="waiting"){ seatCustomer(c); return; }
    if(c.state==="paying"){ setCafeMsg(c.name+"在櫃檯等結帳，點右下角櫃檯收錢"); return; }
    if(c.state==="eating"){ setCafeMsg(c.name+"正在享用，稍等一下"); return; }
    if(cafe.making){
      cafe.making.feedback=cafe.making.custId===c.id
        ? "正在做"+c.name+"的餐點，照圖示拿就好"
        : "先把這份做完，或點「先放下」再招呼其他人";
      renderCafe(); return;
    }
    var ready=readyIndices(c);
    if(ready.length){ deliverReady(c,ready); return; }
    var next=nextUnmadeIdx(c);
    if(next>=0) startMaking(c,next);
  }
  function seatCustomer(c){
    var seat=freeSeatIdx();
    if(seat<0){
      setCafeMsg("沒有空位了，先招呼座位上的客人");
      var el=document.querySelector('[data-cust="'+c.id+'"]');
      if(el){ el.classList.add("shake"); setTimeout(function(){ el.classList.remove("shake"); },450); }
      buzz(16); return;
    }
    var ratio=c.patience/c.patienceMax;
    c.state="seated"; c.seat=seat;
    c.patienceMax=cafePatienceFor("seated");
    c.patience=c.patienceMax*Math.max(.72,ratio);
    setCafeMsg(c.name+"入座了，點他去吧台做餐");
    pop(700); buzz(10);
    renderCafe();
  }
  function deliverReady(c,ready){
    ready.forEach(function(idx){ c.delivered[idx]=c.made[idx]; });
    var allDone=c.order.every(function(_,idx){return c.delivered[idx]!==undefined;});
    if(allDone){
      var sum=0,perfects=0;
      c.order.forEach(function(id,idx){
        var q=c.delivered[idx];
        sum+=Math.round(cafeMenuItem(id).price*qualityGrade(q).factor);
        if(q>=90) perfects++;
      });
      c.serveRatio=Math.max(0,c.patience/c.patienceMax);
      c.bill=sum;
      c.tip=Math.round(c.serveRatio*30)+perfects*10;
      c.state="eating";
      c.eatTotal=c.eatLeft=5+c.order.length*2;
      setCafeMsg(c.name+"開動了！吃完會到櫃檯結帳",3600);
      pop(920); buzz([14,36,14]);
    } else {
      setCafeMsg("先上了一道，點"+c.name+"繼續做下一道");
      pop(820); buzz(10);
    }
    renderCafe();
  }
  function collectPayment(){
    if(!cafe.running) return;
    var c=cafe.customers.filter(function(x){return x.state==="paying";})[0];
    if(!c){
      setCafeMsg("還沒有客人要結帳");
      var reg=$("cafeRegister");
      if(reg){ reg.classList.add("shake"); setTimeout(function(){ reg.classList.remove("shake"); },450); }
      buzz(12); return;
    }
    var total=c.bill+c.tip;
    var avgQ=c.order.reduce(function(s,_,idx){return s+(c.delivered[idx]||0);},0)/c.order.length;
    var sat=Math.round(40*avgQ/100+40*c.serveRatio+20*Math.max(0,c.patience/c.patienceMax));
    cafe.satSum+=sat; cafe.satCount++;
    cafe.money+=total; cafe.served++;
    cafe.popup={text:"+$"+total,x:82,y:74,at:Date.now()};
    setCafeMsg(c.name+"結帳 $"+total+(c.tip?"（含小費 $"+c.tip+"）":""),3600);
    removeCustomer(c);
    pop(1180); buzz([14,36,14]);
    updateCafeHud(); renderCafe();
  }
  /* ----- scene rendering ----- */
  function cafePersonSVG(c){
    var ratio=c.state==="eating"?1:Math.max(0,c.patience/c.patienceMax);
    var mouth=ratio>.5
      ? '<path d="M20.5 17.5q3.5 3 7 0" fill="none" stroke="#b97f45" stroke-width="1.8" stroke-linecap="round"/>'
      : ratio>.28
      ? '<path d="M21 18.4h6" stroke="#b97f45" stroke-width="1.8" stroke-linecap="round"/>'
      : '<path d="M20.5 19.4q3.5-3 7 0" fill="none" stroke="#c0453e" stroke-width="1.8" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 48 56" aria-hidden="true">'
      +'<rect x="16.5" y="40" width="6" height="12" rx="2.5" fill="#4a5a6b"/>'
      +'<rect x="25.5" y="40" width="6" height="12" rx="2.5" fill="#4a5a6b"/>'
      +'<ellipse cx="18" cy="53.5" rx="5.4" ry="2.6" fill="#33424a"/>'
      +'<ellipse cx="30" cy="53.5" rx="5.4" ry="2.6" fill="#33424a"/>'
      +'<path d="M14.5 27q-5.5 7-4 14" fill="none" stroke="'+c.color+'" stroke-width="6" stroke-linecap="round"/>'
      +'<path d="M33.5 27q5.5 7 4 14" fill="none" stroke="'+c.color+'" stroke-width="6" stroke-linecap="round"/>'
      +'<path d="M14 24q10-6.5 20 0l3 18.5q-13 5-26 0Z" fill="'+c.color+'"/>'
      +'<text x="24" y="37" text-anchor="middle" fill="rgba(255,255,255,.92)" font-size="11" font-weight="900">'+c.name.charAt(0)+'</text>'
      +'<circle cx="24" cy="13" r="10.5" fill="#f2c49b"/>'
      +'<path d="M13.5 12.5q0-11.5 10.5-11.5t10.5 11.5q-5-6.5-10.5-6.5t-10.5 6.5Z" fill="'+c.hair+'"/>'
      +'<circle cx="20.3" cy="13.4" r="1.35" fill="#33424a"/><circle cx="27.7" cy="13.4" r="1.35" fill="#33424a"/>'
      +mouth
      +'<circle cx="17.6" cy="16.6" r="2.3" fill="#f2a7bb" opacity=".65"/>'
      +'<circle cx="30.4" cy="16.6" r="2.3" fill="#f2a7bb" opacity=".65"/>'
      +'</svg>';
  }
  function cafeSeatHTML(locked,pos){
    var style=' style="left:'+pos.x+'%;top:'+pos.y+'%"';
    return '<span class="seat-wrap back"'+style+' aria-hidden="true"><span class="seat-slot">'
      +'<svg viewBox="0 0 84 54"><rect x="29" y="1" width="26" height="26" rx="7" fill="'
      +(locked?"#d8c9ae":"#96693f")+'"/></svg></span></span>'
      +'<span class="seat-wrap front"'+style+' aria-hidden="true"><span class="seat-slot'
      +(locked?" locked":"")+'"><svg viewBox="0 0 84 54">'
      +'<ellipse cx="42" cy="33" rx="35" ry="10.5" fill="'+(locked?"#f3e8d2":"#fffaf0")
      +'" stroke="#caa06a" stroke-width="2.6"'+(locked?' stroke-dasharray="5 4"':'')+'/>'
      +'<rect x="39" y="40" width="6" height="11" fill="#7d5836"/>'
      +'<ellipse cx="42" cy="52.5" rx="15" ry="3.4" fill="#5f4128"/>'
      +(locked?'<rect x="36" y="24" width="12" height="10" rx="2.4" fill="#8a6a4d"/><path d="M38.5 24v-2.6a3.5 3.5 0 0 1 7 0V24" fill="none" stroke="#8a6a4d" stroke-width="2.4"/>':'')
      +'</svg></span></span>';
  }
  function cafeFloorSVG(){
    return '<svg viewBox="0 0 360 392" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
      +'<rect width="360" height="232" fill="#f7e3c3"/>'
      +'<rect y="198" width="360" height="34" fill="#e8cf9f"/>'
      +'<rect y="232" width="360" height="160" fill="#b98a5a"/>'
      +'<g stroke="#9a6f42" stroke-width="2.4"><path d="M0 268h360M0 308h360M0 350h360M70 232L36 392M170 232l-8 160M268 232l10 160M336 232l22 160"/></g>'
      +'<ellipse cx="188" cy="322" rx="128" ry="40" fill="#a9714b" opacity=".45"/>'
      /* arched window with the sea */
      +'<path d="M146 170V68a42 42 0 0 1 84 0v102Z" fill="#a8dcd2"/>'
      +'<circle cx="208" cy="70" r="14" fill="#ffd98f"/>'
      +'<path d="M146 118q21-10 42 0t42 0v52h-84Z" fill="#2e7d8c"/>'
      +'<path d="M154 132q13-6 26 0t26 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>'
      +'<path d="M146 170V68a42 42 0 0 1 84 0v102Z" fill="none" stroke="#8a5a3b" stroke-width="7"/>'
      +'<path d="M188 28v142M146 104h84" stroke="#8a5a3b" stroke-width="5"/>'
      /* hanging lamps */
      +'<g><path d="M62 0v32M188 0v24M314 0v32" stroke="#5b3a24" stroke-width="3"/>'
      +'<path d="M44 50l18-20 18 20Z" fill="#0e7c86"/><path d="M172 40l16-18 16 18Z" fill="#e07856"/><path d="M296 50l18-20 18 20Z" fill="#0e7c86"/>'
      +'<circle cx="62" cy="54" r="6" fill="#ffe9a8"/><circle cx="188" cy="44" r="5.4" fill="#ffe9a8"/><circle cx="314" cy="54" r="6" fill="#ffe9a8"/>'
      +'<circle cx="62" cy="60" r="26" fill="#ffd98f" opacity=".20"/><circle cx="314" cy="60" r="26" fill="#ffd98f" opacity=".20"/></g>'
      /* shop sign + shelf, top left */
      +'<text x="64" y="36" text-anchor="middle" font-family="Noto Serif TC,serif" font-size="16" font-weight="900" letter-spacing="3" fill="#7a4a21">海邊咖啡廳</text>'
      +'<rect x="14" y="92" width="104" height="8" rx="3" fill="#8a5a3b"/>'
      +'<g><rect x="24" y="70" width="17" height="22" rx="3" fill="#fffdf4" stroke="#caa06a" stroke-width="2"/><rect x="24" y="70" width="17" height="7" fill="#e07856"/>'
      +'<rect x="49" y="64" width="19" height="28" rx="4" fill="#cfe9dd" stroke="#7fb3a4" stroke-width="2"/><rect x="53" y="58" width="11" height="7" rx="2" fill="#8a5a3b"/>'
      +'<path d="M78 76h20v8a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8Z" fill="#fffdf4" stroke="#caa06a" stroke-width="2"/><path d="M98 78h3a5 5 0 0 1 0 10h-3" fill="none" stroke="#caa06a" stroke-width="2.4"/></g>'
      /* menu blackboard, right wall */
      +'<rect x="264" y="34" width="82" height="76" rx="7" fill="#2f5d50" stroke="#8a5a3b" stroke-width="5"/>'
      +'<text x="305" y="56" text-anchor="middle" font-size="12" font-weight="900" letter-spacing="3" fill="#eef6ef">MENU</text>'
      +'<g stroke="#eef6ef" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M278 70h54M278 83h40M278 96h48"/></g>'
      /* door, left wall */
      +'<path d="M10 268V166a26 26 0 0 1 52 0v102Z" fill="#bfe3da" stroke="#8a5a3b" stroke-width="6"/>'
      +'<path d="M10 214q13-7 26 0t26 0v54H10Z" fill="#2e7d8c" opacity=".75"/>'
      +'<rect x="22" y="176" width="28" height="15" rx="4" fill="#5b3a24"/>'
      +'<text x="36" y="187.5" text-anchor="middle" font-size="9.5" font-weight="900" letter-spacing="1.5" fill="#ffe9c4">OPEN</text>'
      +'<circle cx="54" cy="226" r="3.4" fill="#caa06a"/>'
      /* bar counter with cake display case + espresso machine, bottom left */
      +'<rect x="0" y="320" width="132" height="16" fill="#6f4527"/>'
      +'<rect x="0" y="336" width="132" height="56" fill="#8a5a3b"/>'
      +'<g stroke="#6f4527" stroke-width="3"><path d="M33 336v56M66 336v56M99 336v56"/></g>'
      +'<rect x="8" y="274" width="84" height="46" rx="8" fill="rgba(207,233,221,.55)" stroke="#caa06a" stroke-width="3"/>'
      +'<g><path d="M18 312v-13l19-6v19Z" fill="#fff3df"/><path d="M18 299l19-6 4 4-19 6Z" fill="#f2a7bb"/><circle cx="27" cy="291" r="3.8" fill="#e5484d"/>'
      +'<path d="M50 312v-11l17-5v16Z" fill="#f7dcab"/><path d="M50 301l17-5 4 4-17 5Z" fill="#e58bb1"/><circle cx="58" cy="294" r="3.4" fill="#e5484d"/>'
      +'<circle cx="82" cy="301" r="7.5" fill="#f2a7bb"/><path d="M75.5 307h13l-6.5 8.5Z" fill="#e0a458"/></g>'
      +'<rect x="98" y="282" width="34" height="38" rx="6" fill="#5a6b74"/>'
      +'<rect x="103" y="288" width="24" height="10" rx="3" fill="#33424a"/>'
      +'<path d="M109 306h12M115 306v7" stroke="#d9e6e2" stroke-width="3.4" stroke-linecap="round"/>'
      +'<text x="66" y="368" text-anchor="middle" font-size="13" font-weight="900" letter-spacing="6" fill="#ffe9c4">吧台</text>'
      /* register counter, bottom right */
      +'<rect x="258" y="324" width="102" height="15" fill="#6f4527"/>'
      +'<rect x="258" y="339" width="102" height="53" fill="#8a5a3b"/>'
      +'<g stroke="#6f4527" stroke-width="3"><path d="M292 339v53M326 339v53"/></g>'
      +'<rect x="292" y="284" width="52" height="40" rx="7" fill="#5a6b74"/>'
      +'<rect x="300" y="272" width="36" height="18" rx="4" fill="#33424a"/>'
      +'<text x="318" y="285.5" text-anchor="middle" font-size="11" font-weight="900" fill="#9fe8c0">$</text>'
      +'<g fill="#d9e6e2"><circle cx="304" cy="300" r="3"/><circle cx="316" cy="300" r="3"/><circle cx="328" cy="300" r="3"/><circle cx="304" cy="311" r="3"/><circle cx="316" cy="311" r="3"/><circle cx="328" cy="311" r="3"/></g>'
      /* plant by the register */
      +'<path d="M240 392l3-24h18l3 24Z" fill="#c96f4a"/>'
      +'<g stroke="#3f9e63" stroke-width="4.4" stroke-linecap="round" fill="none"><path d="M252 370q-13-15-22-17M252 370q0-20 7-28M252 370q11-12 20-14"/></g>'
      +'</svg>';
  }
  function cafeBubbleHTML(c){
    var ratio=Math.max(0,c.patience/c.patienceMax);
    var patColor=ratio<.3?"#e5484d":ratio<.6?"#f6c177":"#37b26d";
    var pat='<span class="pat-track"><span class="pat-fill" data-pat="'+c.id+'" style="width:'
      +(ratio*100)+'%;background:'+patColor+'"></span></span>';
    if(c.state==="eating"){
      var eatPct=c.eatTotal?Math.max(0,c.eatLeft/c.eatTotal*100):0;
      return '<span class="cust-bubble eating"><span class="bubble-text">享用中</span>'
        +'<span class="pat-track"><span class="pat-fill eat" data-eat="'+c.id+'" style="width:'+eatPct+'%"></span></span></span>';
    }
    if(c.state==="paying"){
      return '<span class="cust-bubble paying"><span class="bubble-text">$'+(c.bill+c.tip)+'</span>'+pat+'</span>';
    }
    var icons=c.order.map(function(id,idx){
      var cls=c.delivered[idx]!==undefined?" done":(c.made[idx]!==undefined?" ready":"");
      var check=cls?'<i class="mini-check">✓</i>':'';
      return '<span class="mini-item'+cls+'">'+cafeMenuItem(id).svg+check+'</span>';
    }).join("");
    return '<span class="cust-bubble"><span class="bubble-icons">'+icons+'</span>'+pat+'</span>';
  }
  function cafeFloorHTML(compact){
    var waiting=cafe.customers.filter(function(c){return c.state==="waiting";});
    var paying=cafe.customers.filter(function(c){return c.state==="paying";});
    var seats=CAFE_SEAT_POS.map(function(pos,i){
      return cafeSeatHTML(i>=cafeSeatCount(),pos);
    }).join("");
    var custs=cafe.customers.map(function(c){
      var pos;
      if(c.state==="waiting") pos=CAFE_QUEUE_POS[Math.min(waiting.indexOf(c),2)];
      else if(c.state==="paying") pos=CAFE_PAY_POS[Math.min(paying.indexOf(c),2)];
      else pos=CAFE_SEAT_POS[c.seat];
      var actionable=(c.state==="waiting"&&freeSeatIdx()>=0)
        ||(c.state==="seated"&&(readyIndices(c).length||nextUnmadeIdx(c)>=0));
      var low=c.state!=="eating"&&c.patience/c.patienceMax<.3;
      var label=c.name+(c.state==="waiting"?"，在等候區，點他安排座位"
        :c.state==="seated"?"，已入座，點他做餐或上餐"
        :c.state==="eating"?"，正在享用":"，在櫃檯等結帳");
      return '<button class="cust'+(actionable?" actionable":"")+(low?" low":"")+'" data-cust="'+c.id
        +'" data-x="'+pos.x+'" data-y="'+pos.y+'" style="left:'+pos.x+'%;top:'+pos.y+'%" aria-label="'+label+'">'
        +cafeBubbleHTML(c)
        +'<span class="cust-fig">'+cafePersonSVG(c)+'</span>'
        +'<span class="cust-ring"></span></button>';
    }).join("");
    var popup=(cafe.popup&&Date.now()-cafe.popup.at<1300)
      ? '<span class="coin-pop" style="left:'+cafe.popup.x+'%;top:'+cafe.popup.y+'%">'+cafe.popup.text+'</span>' : "";
    return '<div class="cafe-scene'+(compact?" compact":"")+'">'+cafeFloorSVG()
      +'<span class="zone-label" style="left:11%;top:31%">等候區</span>'
      +seats+custs+popup
      +'<button id="cafeRegister" class="register-btn'+(paying.length?" ready":"")+'" aria-label="櫃檯結帳">'
      +'<span>櫃檯結帳</span>'+(paying.length?'<b>'+paying.length+'</b>':'')+'</button>'
      +'</div>';
  }
  function cafeGoalHTML(){
    var t=cafeTargets(cafe.level), meta=ensureCafeMeta();
    var pct=Math.min(100,cafe.money/t.three*100);
    var mark=t.two/t.three*100, stars=cafeStarsNow();
    var starText="★★★".slice(0,stars)+"☆☆☆".slice(0,3-stars);
    return '<div class="goal-bar"><div class="goal-row">'
      +'<span class="goal-level">第 '+cafe.level+' 關</span>'
      +'<span class="goal-stars">'+starText+'</span>'
      +'<span class="goal-coins">金幣 '+meta.coins+'</span></div>'
      +'<div class="goal-track"><div class="goal-fill" style="width:'+pct+'%"></div>'
      +'<i class="goal-mark" style="left:'+mark+'%"></i></div>'
      +'<div class="goal-labels"><span>$0</span><span style="left:'+mark+'%">★★ $'+t.two+'</span>'
      +'<span class="goal-end">★★★ $'+t.three+'</span></div></div>';
  }
  function cafeTrayHTML(){
    var items=[];
    cafe.customers.forEach(function(c){
      readyIndices(c).forEach(function(idx){
        var it=cafeMenuItem(c.order[idx]), g=qualityGrade(c.made[idx]);
        items.push('<span class="tray-item">'+it.svg+it.name+' <b class="q-stars">'+g.stars+'</b><small>給'+c.name+'</small></span>');
      });
    });
    return '<div class="tray"><span class="tray-label">吧台托盤</span>'
      +(items.length?items.join(""):"還是空的，做好餐點會放在這裡")+'</div>';
  }
  function bindCafeScene(inner){
    inner.querySelectorAll("[data-cust]").forEach(function(btn){
      btn.addEventListener("click",function(){ tapCustomer(Number(btn.getAttribute("data-cust"))); });
    });
    var reg=inner.querySelector("#cafeRegister");
    if(reg) reg.addEventListener("click",collectPayment);
    /* animate customers gliding to their new spot */
    inner.querySelectorAll(".cust").forEach(function(el){
      var id=el.getAttribute("data-cust");
      var tx=Number(el.getAttribute("data-x")), ty=Number(el.getAttribute("data-y"));
      var prev=cafe.lastPos[id];
      if(prev&&(prev.x!==tx||prev.y!==ty)){
        el.style.left=prev.x+"%"; el.style.top=prev.y+"%";
        void el.offsetWidth;
        el.style.left=tx+"%"; el.style.top=ty+"%";
      }
      cafe.lastPos[id]={x:tx,y:ty};
    });
  }
  function renderCafe(){
    var inner=$("cafeInner");
    if(!inner) return;
    if(cafe.making){ renderMaking(inner); return; }
    var msgText=Date.now()<cafe.msgUntil?cafe.msg:cafeHintText();
    inner.innerHTML=cafeFloorHTML(false)
      +'<div class="cafe-msg" id="cafeMsg">'+msgText+'</div>'
      +cafeGoalHTML()+cafeTrayHTML();
    bindCafeScene(inner);
  }
  /* ----- making an item at the bar: take it / pour it, that's all ----- */
  function barSeedRand(seed){
    return function(){
      seed=(seed*1103515245+12345)%2147483648;
      return seed/2147483648;
    };
  }
  function startMaking(c,orderIdx){
    var id=c.order[orderIdx], bar=CAFE_BAR[id];
    var rand=barSeedRand(c.id*97+orderIdx*131+id.length*17+cafe.served*7+3);
    var pool=Object.keys(CAFE_INGREDIENTS).filter(function(k){ return bar.need.indexOf(k)<0; });
    for(var i=pool.length-1;i>0;i--){ var j=Math.floor(rand()*(i+1)), t=pool[i]; pool[i]=pool[j]; pool[j]=t; }
    var sources=bar.need.concat(pool.slice(0,2));
    for(var a=sources.length-1;a>0;a--){ var b=Math.floor(rand()*(a+1)), u=sources[a]; sources[a]=sources[b]; sources[b]=u; }
    cafe.making={custId:c.id,orderIdx:orderIdx,itemId:id,need:bar.need.slice(),
      contents:[],sources:sources,quality:100,dumps:0,busy:false,fresh:null,timer:null,
      feedback:"點東西直接拿，或拖到"+bar.vesselName+"上"};
    pop(640); buzz(10);
    renderCafe();
  }
  function barNextNeed(m){
    for(var i=0;i<m.need.length;i++) if(m.contents.indexOf(m.need[i])<0) return m.need[i];
    return null;
  }
  function barHasWrong(m){
    return m.contents.some(function(id){ return m.need.indexOf(id)<0; });
  }
  function barVesselHTML(m){
    var bar=CAFE_BAR[m.itemId], contents=m.contents;
    var represented={}, mainHTML="", baseSVG="";
    function overlayHTML(list){
      return list.map(function(id,idx){
        var ing=CAFE_INGREDIENTS[id], wrong=m.need.indexOf(id)<0;
        var cls=wrong?"ov ov-wrong":"ov ov-"+id;
        if(m.fresh===id) cls+=" fresh";
        var off=Math.round((idx-(list.length-1)/2)*38);
        return '<span class="'+cls+'" style="--off:'+off+'px">'+(ing.overlay||ing.svg)+'</span>';
      }).join("");
    }
    if(bar.vessel==="mug"||bar.vessel==="glass"){
      var pours=contents.filter(function(id){ return CAFE_INGREDIENTS[id].kind==="pour"; });
      pours.forEach(function(id){ represented[id]=true; });
      var isMug=bar.vessel==="mug";
      var bottom=106;
      var needPours=m.need.filter(function(id){ return CAFE_INGREDIENTS[id].kind==="pour"; }).length;
      var layerH=needPours>1?(isMug?31:37):(isMug?54:62);
      var layers=pours.map(function(id,i){
        var h=layerH, y=bottom-h*(i+1);
        return '<rect class="'+(m.fresh===id?"liquid-fresh":"")+'" x="'+(isMug?40:50)
          +'" y="'+y+'" width="'+(isMug?76:60)+'" height="'+(h+1)+'" fill="'
          +CAFE_INGREDIENTS[id].color+'"/>';
      }).join("");
      var topY=bottom-layerH*pours.length;
      var foam="";
      if(pours.length){
        var topId=pours[pours.length-1];
        foam='<ellipse cx="80" cy="'+topY+'" rx="'+(isMug?37:29)+'" ry="6" fill="'
          +CAFE_INGREDIENTS[topId].color+'"/>';
        if(contents.indexOf("coffeePot")>=0&&contents.indexOf("milk")>=0)
          foam+='<ellipse cx="80" cy="'+topY+'" rx="30" ry="5" fill="#fff6e8"/>'
            +'<path d="M80 '+(topY+3.4)+'c-7-5.4-11-8-11-11a5.6 5.6 0 0 1 11-1.6 5.6 5.6 0 0 1 11 1.6c0 3-4 5.6-11 11Z" fill="#b97f45" transform="translate(0,-1) scale(1,.62) translate(0,'+(topY*.62)+')"/>';
      }
      var steam=(pours.length&&(m.itemId==="coffee"||m.itemId==="tea"))
        ? '<g class="steam" fill="none" stroke="#c9a876" stroke-width="3.4" stroke-linecap="round">'
          +'<path d="M64 24c0-6 5-7 5-13"/><path d="M92 24c0-6 5-7 5-13"/></g>' : "";
      if(isMug){
        baseSVG='<svg viewBox="0 0 160 132" aria-hidden="true">'
          +'<ellipse cx="78" cy="119" rx="59" ry="9" fill="#e3c491"/>'
          +'<ellipse cx="78" cy="117" rx="44" ry="6.4" fill="#f7e3c3"/>'
          +'<path d="M116 48h7a17 17 0 0 1 0 34h-8" fill="none" stroke="#b97f45" stroke-width="7"/>'
          +'<path d="M34 34h88v42a36 36 0 0 1-36 36H70a36 36 0 0 1-36-36Z" fill="#fffdf4" stroke="#b97f45" stroke-width="3"/>'
          +'<clipPath id="barClip"><path d="M40 40h76v36a30 30 0 0 1-30 30H70a30 30 0 0 1-30-30Z"/></clipPath>'
          +'<g clip-path="url(#barClip)">'+layers+foam+'</g>'
          +'<ellipse cx="78" cy="34" rx="44" ry="8" fill="none" stroke="#b97f45" stroke-width="3"/>'
          +steam+'</svg>';
      } else {
        baseSVG='<svg viewBox="0 0 160 132" aria-hidden="true">'
          +'<ellipse cx="80" cy="119" rx="52" ry="8.4" fill="#e3c491"/>'
          +'<path d="M48 16h64l-6.4 94a11 11 0 0 1-11 10H65.4a11 11 0 0 1-11-10Z" fill="rgba(255,253,248,.5)" stroke="#d98a3a" stroke-width="3"/>'
          +'<clipPath id="barClip"><path d="M53 22h54l-5.4 86a8 8 0 0 1-8 7.4H66.4a8 8 0 0 1-8-7.4Z"/></clipPath>'
          +'<g clip-path="url(#barClip)">'+layers+foam+'</g>'
          +'<ellipse cx="80" cy="16" rx="32" ry="6" fill="none" stroke="#d98a3a" stroke-width="3"/>'
          +'</svg>';
      }
    } else if(bar.vessel==="cone"){
      var scoops="";
      if(contents.indexOf("iceScoop")>=0){
        represented.iceScoop=true;
        scoops='<g class="'+(m.fresh==="iceScoop"?"liquid-fresh":"")+'">'
          +'<circle cx="56" cy="52" r="21" fill="#f2a7bb"/><circle cx="102" cy="50" r="22" fill="#fff3df"/>'
          +'<circle cx="79" cy="33" r="20" fill="#a8dcd2"/>'
          +'<circle cx="49" cy="45" r="4" fill="#fff" opacity=".7"/><circle cx="72" cy="26" r="4" fill="#fff" opacity=".7"/></g>';
      }
      baseSVG='<svg viewBox="0 0 160 132" aria-hidden="true">'
        +'<ellipse cx="80" cy="124" rx="46" ry="7" fill="rgba(90,58,30,.22)"/>'
        +'<path d="M50 62h60L80 124Z" fill="#e0a458"/>'
        +'<path d="M58 78l30 30M102 78L72 108M64 66l24 44M96 66L72 110" stroke="#b97f45" stroke-width="2.6"/>'
        +'<ellipse cx="80" cy="62" rx="31" ry="7" fill="#c98a4b"/>'+scoops+'</svg>';
    } else {
      baseSVG='<svg viewBox="0 0 160 132" aria-hidden="true">'
        +'<ellipse cx="80" cy="112" rx="68" ry="17" fill="#fffdf4" stroke="#caa06a" stroke-width="3"/>'
        +'<ellipse cx="80" cy="110" rx="50" ry="11" fill="#fdf0dc"/></svg>';
      var mainId=null;
      if(m.itemId==="cake"&&contents.indexOf("cakeSlice")>=0) mainId="cakeSlice";
      if(m.itemId==="sandwich"&&contents.indexOf("bread")>=0&&contents.indexOf("filling")>=0){
        represented.bread=true; represented.filling=true;
        mainHTML='<span class="vessel-main'+(m.fresh?" fresh":"")+'">'+cafeMenuItem("sandwich").svg+'</span>';
      } else if(m.itemId==="sandwich"&&(contents.indexOf("bread")>=0||contents.indexOf("filling")>=0)){
        mainId=contents.indexOf("bread")>=0?"bread":"filling";
      }
      if(mainId){
        represented[mainId]=true;
        var art=m.itemId==="cake"?cafeMenuItem("cake").svg:CAFE_INGREDIENTS[mainId].svg;
        mainHTML='<span class="vessel-main'+(m.fresh===mainId?" fresh":"")+'">'+art+'</span>';
      }
    }
    var overlays=overlayHTML(contents.filter(function(id){ return !represented[id]; }));
    return '<div class="vessel-wrap vessel-'+bar.vessel+'" id="barVessel" aria-hidden="true">'
      +'<span class="vessel-ring"></span>'+baseSVG+mainHTML+overlays+'</div>';
  }
  function barSceneBG(){
    return '<svg viewBox="0 0 360 318" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
      +'<rect width="360" height="318" fill="#f7e3c3"/>'
      +'<path d="M148 150V58a32 32 0 0 1 64 0v92Z" fill="#a8dcd2"/>'
      +'<circle cx="196" cy="62" r="11" fill="#ffd98f"/>'
      +'<path d="M148 104q16-8 32 0t32 0v46h-64Z" fill="#2e7d8c"/>'
      +'<path d="M148 150V58a32 32 0 0 1 64 0v92Z" fill="none" stroke="#8a5a3b" stroke-width="6"/>'
      +'<path d="M180 27v123M148 92h64" stroke="#8a5a3b" stroke-width="4"/>'
      +'<g><path d="M52 0v24M308 0v24" stroke="#5b3a24" stroke-width="3"/>'
      +'<path d="M36 40l16-17 16 17Z" fill="#0e7c86"/><path d="M292 40l16-17 16 17Z" fill="#e07856"/>'
      +'<circle cx="52" cy="44" r="5.4" fill="#ffe9a8"/><circle cx="308" cy="44" r="5.4" fill="#ffe9a8"/></g>'
      +'<rect x="6" y="140" width="116" height="9" rx="4" fill="#8a5a3b"/>'
      +'<rect x="238" y="140" width="116" height="9" rx="4" fill="#8a5a3b"/>'
      +'<rect x="0" y="232" width="360" height="86" fill="#a9744f"/>'
      +'<rect x="0" y="232" width="360" height="13" fill="#6f4527"/>'
      +'<g stroke="#8a5a3b" stroke-width="3"><path d="M0 272h360M90 245v73M180 245v73M270 245v73"/></g>'
      +'<ellipse cx="180" cy="262" rx="86" ry="17" fill="#8a5a3b" opacity=".55"/>'
      +'</svg>';
  }
  function renderMaking(inner){
    var m=cafe.making, c=customerById(m.custId);
    if(!c){ clearMakingTimer(); cafe.making=null; renderCafe(); return; }
    var item=cafeMenuItem(m.itemId), bar=CAFE_BAR[m.itemId];
    var next=barNextNeed(m), wrong=barHasWrong(m);
    var chips=m.need.map(function(id){
      var done=m.contents.indexOf(id)>=0;
      var cls=done?"done":(id===next&&!wrong?"next":"");
      return '<span class="recipe-chip '+cls+'">'+CAFE_INGREDIENTS[id].svg
        +(done?"✓ ":"")+CAFE_INGREDIENTS[id].hint+'</span>';
    }).join('<span class="recipe-plus">＋</span>');
    var slots=[{x:15,y:29},{x:85,y:29},{x:15,y:67},{x:85,y:67}];
    var sources=m.sources.map(function(id,i){
      var ing=CAFE_INGREDIENTS[id], added=m.contents.indexOf(id)>=0;
      var isWrong=added&&m.need.indexOf(id)<0;
      var cls="source-btn"+(added?(isWrong?" wrong-added":" added"):(id===next&&!wrong?" next":""));
      var badge=added?'<span class="src-badge">'+(isWrong?"✕":"✓")+'</span>':"";
      var verb=ing.kind==="pour"?"倒進"+bar.vesselName:"放到"+bar.vesselName+"上";
      return '<button class="'+cls+'" data-ing="'+id+'" style="left:'+slots[i].x+'%;top:'+slots[i].y
        +'%" aria-label="'+ing.name+"，點一下"+verb+'，也可以拖過去">'
        +'<span class="src-art">'+ing.svg+badge+'</span>'
        +'<span class="src-label">'+ing.name+'</span></button>';
    }).join("");
    var dumpLabel=(bar.vessel==="mug"||bar.vessel==="glass")?"倒掉重做":"清掉重做";
    var freshDelay=Math.round(320*Math.pow(.78,ensureCafeMeta().upgrades.machine));
    inner.innerHTML=
      cafeFloorHTML(true)
      +'<div class="bar" id="cafeBar" style="--fresh-delay:'+freshDelay+'ms">'
      +'<div class="bar-head"><span class="bar-title">做給'+c.name+' · '+item.name+'</span>'
      +'<span class="recipe-chips">'+chips+'</span></div>'
      +'<div class="bar-scene" id="barScene">'+barSceneBG()
      +'<div class="bar-feedback">'+m.feedback+'</div>'
      +sources+barVesselHTML(m)
      +'</div>'
      +'<div class="bar-actions">'
      +'<button class="dump-btn'+(wrong?" urge":"")+'" id="makeDump"'
      +((!m.contents.length||m.busy)?" disabled":"")+'>'+dumpLabel+'</button>'
      +'<button class="bar-cancel" id="makeCancel">先放下，去招呼客人</button>'
      +'</div></div>';
    bindCafeScene(inner);
    bindBarSources(inner);
    $("makeDump").addEventListener("click",dumpMaking);
    $("makeCancel").addEventListener("click",function(){
      clearMakingTimer();
      cafe.making=null;
      setCafeMsg("先放下手邊的，去招呼其他客人");
      buzz(10); renderCafe();
    });
  }
  function bindBarSources(inner){
    var scene=inner.querySelector("#barScene");
    inner.querySelectorAll("[data-ing]").forEach(function(btn){
      var id=btn.getAttribute("data-ing");
      var startX=0,startY=0,dragging=false,ghost=null,handledAt=0;
      function overVessel(x,y){
        var v=$("barVessel"); if(!v) return false;
        var r=v.getBoundingClientRect();
        return x>=r.left-26&&x<=r.right+26&&y>=r.top-30&&y<=r.bottom+18;
      }
      function cleanup(){
        if(ghost){ ghost.remove(); ghost=null; }
        var v=$("barVessel"); if(v) v.classList.remove("drop-hover");
        dragging=false;
      }
      btn.addEventListener("pointerdown",function(e){
        if(!cafe.making||cafe.making.busy) return;
        startX=e.clientX; startY=e.clientY; dragging=false;
        try{ btn.setPointerCapture(e.pointerId); }catch(err){}
      });
      btn.addEventListener("pointermove",function(e){
        if(!cafe.making||cafe.making.busy) return;
        if(!dragging&&Math.hypot(e.clientX-startX,e.clientY-startY)>12){
          dragging=true;
          ghost=document.createElement("div");
          ghost.className="drag-ghost";
          ghost.innerHTML=CAFE_INGREDIENTS[id].svg;
          scene.appendChild(ghost);
        }
        if(dragging&&ghost){
          var r=scene.getBoundingClientRect();
          ghost.style.left=(e.clientX-r.left)+"px";
          ghost.style.top=(e.clientY-r.top)+"px";
          var v=$("barVessel");
          if(v) v.classList.toggle("drop-hover",overVessel(e.clientX,e.clientY));
        }
      });
      btn.addEventListener("pointerup",function(e){
        handledAt=Date.now();
        if(!cafe.making||cafe.making.busy){ cleanup(); return; }
        var wasDragging=dragging, dropped=overVessel(e.clientX,e.clientY);
        cleanup();
        if(!wasDragging){ addIngredient(id); return; }
        if(dropped){ addIngredient(id); return; }
        cafe.making.feedback="拖到"+CAFE_BAR[cafe.making.itemId].vesselName+"上放開，就放進去了";
        renderCafe();
      });
      btn.addEventListener("pointercancel",cleanup);
      btn.addEventListener("click",function(){
        if(Date.now()-handledAt<600) return;
        addIngredient(id);
      });
    });
  }
  function addIngredient(id){
    if(!cafe.running||!cafe.making||cafe.making.busy) return;
    var m=cafe.making, ing=CAFE_INGREDIENTS[id], bar=CAFE_BAR[m.itemId];
    if(m.contents.indexOf(id)>=0){
      m.feedback=ing.name+"已經放了，換下一個吧";
      pop(420); buzz(10);
      renderCafe();
      var dup=document.querySelector('[data-ing="'+id+'"]');
      if(dup) dup.classList.add("shake");
      return;
    }
    m.contents.push(id);
    m.fresh=id;
    m.busy=true;
    var wrong=m.need.indexOf(id)<0, next=barNextNeed(m);
    if(wrong) m.feedback="咦，"+ing.name+"不是這份要的，"
      +((bar.vessel==="mug"||bar.vessel==="glass")?"倒掉":"清掉")+"重做就好";
    else if(next) m.feedback="好，再"+CAFE_INGREDIENTS[next].hint+"就好";
    else m.feedback=cafeMenuItem(m.itemId).name+"完成了！";
    pop(ing.kind==="pour"?560:720); buzz(10);
    renderCafe();
    var machine=ensureCafeMeta().upgrades.machine;
    var duration=Math.round(880*Math.pow(.78,machine));
    animateToVessel(id,Math.max(360,duration-60));
    m.timer=setTimeout(function(){
      if(cafe.making!==m) return;
      m.timer=null; m.busy=false; m.fresh=null;
      var complete=m.contents.length===m.need.length
        &&m.need.every(function(n){ return m.contents.indexOf(n)>=0; });
      if(complete) completeMaking();
      else renderCafe();
    },duration);
  }
  function animateToVessel(id,duration){
    var scene=$("barScene"), vessel=$("barVessel");
    var src=document.querySelector('[data-ing="'+id+'"] .src-art');
    if(!scene||!vessel||!src||!document.body.animate) return;
    var ing=CAFE_INGREDIENTS[id];
    var sr=scene.getBoundingClientRect(), ar=src.getBoundingClientRect(), vr=vessel.getBoundingClientRect();
    var actor=document.createElement("div");
    actor.className="bar-actor";
    actor.innerHTML=ing.svg;
    actor.style.left=(ar.left-sr.left)+"px";
    actor.style.top=(ar.top-sr.top)+"px";
    scene.appendChild(actor);
    var pour=ing.kind==="pour";
    var tx=(vr.left+vr.width/2-sr.left)-(ar.left-sr.left)-33+(pour?-30:0);
    var ty=(vr.top-sr.top)-(ar.top-sr.top)+(pour?-34:6);
    var anim=actor.animate([
      {transform:"translate(0,0) rotate(0deg) scale(1)",opacity:1,offset:0},
      {transform:"translate("+(tx*.55)+"px,"+(ty-26)+"px) rotate("+(pour?-16:-4)+"deg) scale(1.04)",opacity:1,offset:.42},
      {transform:"translate("+tx+"px,"+ty+"px) rotate("+(pour?-44:0)+"deg) scale("+(pour?.94:.58)+")",opacity:1,offset:.78},
      {transform:"translate("+tx+"px,"+ty+"px) rotate("+(pour?-44:0)+"deg) scale("+(pour?.94:.5)+")",opacity:0,offset:1}
    ],{duration:duration,easing:"cubic-bezier(.3,.7,.3,1)",fill:"forwards"});
    if(pour){
      var stream=document.createElement("div");
      stream.className="pour-stream";
      stream.style.background=ing.color;
      stream.style.left=(vr.left+vr.width/2-sr.left-3)+"px";
      stream.style.top=(vr.top-sr.top+2)+"px";
      stream.style.height="52px";
      scene.appendChild(stream);
      stream.animate([
        {opacity:0,transform:"scaleY(.2)",offset:0},
        {opacity:0,transform:"scaleY(.2)",offset:.34},
        {opacity:.95,transform:"scaleY(1)",offset:.5},
        {opacity:.95,transform:"scaleY(1)",offset:.8},
        {opacity:0,transform:"scaleY(.6)",offset:1}
      ],{duration:duration,easing:"ease",fill:"forwards"});
      setTimeout(function(){ stream.remove(); },duration+80);
    }
    if(anim&&anim.finished) anim.finished.then(function(){ actor.remove(); }).catch(function(){ actor.remove(); });
    else setTimeout(function(){ actor.remove(); },duration+80);
  }
  function dumpMaking(){
    var m=cafe.making;
    if(!m||m.busy||!m.contents.length) return;
    m.contents=[];
    m.fresh=null;
    m.dumps++;
    m.quality=Math.max(70,100-m.dumps*6);
    var vessel=CAFE_BAR[m.itemId].vessel;
    m.feedback=((vessel==="mug"||vessel==="glass")?"倒掉了":"清掉了")+"，重新來一次，沒關係";
    pop(300); buzz(12);
    renderCafe();
    var v=$("barVessel"); if(v) v.classList.add("shake");
  }
  function completeMaking(){
    var m=cafe.making;
    var item=cafeMenuItem(m.itemId), g=qualityGrade(m.quality), c=customerById(m.custId);
    if(c) c.made[m.orderIdx]=m.quality;
    cafe.making=null;
    setCafeMsg(item.name+"做好了（"+g.name+" "+g.stars+"），點"+(c?c.name:"客人")+"上餐",3600);
    pop(920); buzz([14,36,14]);
    renderCafe();
  }
  /* ----- end of level: stars, coins, shop, next level ----- */
  function endCafe(){
    if(cafe.banked) return;
    cafe.running=false;
    if(cafe.timer) clearInterval(cafe.timer);
    clearMakingTimer();
    cafe.making=null;
    cafe.timeLeft=0; updateCafeHud();
    var meta=ensureCafeMeta();
    var stars=cafeStarsNow();
    var coins=Math.round(cafe.money/5);
    meta.coins+=coins;
    if(stars>meta.bestStars) meta.bestStars=stars;
    if(cafe.level+1>meta.level) meta.level=cafe.level+1;
    cafe.banked=true;
    recordScore("cafe",cafe.money);
    showCafeEndPanel(stars,coins);
  }
  function showCafeEndPanel(stars,coins){
    var overlay=$("cafeOverlay"), sat=cafeSatisfaction();
    var starText="★★★".slice(0,stars)+"☆☆☆".slice(0,3-stars);
    overlay.classList.remove("hidden");
    overlay.innerHTML='<div class="panel"><h3>第 '+cafe.level+' 關結束</h3>'
      +'<div class="stars-big">'+starText+'</div>'
      +'<p style="margin-bottom:2px">服務了 '+cafe.served+' 位客人'
      +(cafe.left?"，有 "+cafe.left+" 位生氣離開":"，沒有客人等太久")
      +'，滿意度 '+(sat===null?"--":sat)+'%。</p>'
      +'<div class="big-score">$'+cafe.money+'</div>'
      +'<div class="best-line">換成 '+coins+' 金幣 · 最佳紀錄 '+fmtScore("cafe",bestScore("cafe"))+'</div>'
      +cafeShopHTML()
      +growPickHTML()
      +'<div class="chat-done"><button class="btn-ghost" data-retry>再玩本關</button>'
      +'<button class="btn-primary" data-next>下一關 ›</button></div></div>';
    bindCafeShop(overlay,function(){ showCafeEndPanel(stars,coins); });
    bindGrowPick(overlay);
    overlay.querySelector("[data-retry]").addEventListener("click",function(){
      buzz(14); pop(760); overlay.classList.add("hidden"); startCafe(cafe.level);
    });
    overlay.querySelector("[data-next]").addEventListener("click",function(){
      buzz(14); pop(760); overlay.classList.add("hidden"); startCafe(cafe.level+1);
    });
    buzz([20,50,20,50,30]);
  }

  /* ===== game lifecycle / keyboard ===== */
  function stopAllGames(){
    shooter.running=false;
    if(shooter.raf) cancelAnimationFrame(shooter.raf);
    rhythm.running=false;
    if(rhythm.raf) cancelAnimationFrame(rhythm.raf);
    basket.running=false; basket.charging=false;
    if(basket.raf) cancelAnimationFrame(basket.raf);
    cafe.running=false;
    if(cafe.timer) clearInterval(cafe.timer);
    clearMakingTimer();
  }
  document.addEventListener("keydown",function(e){
    if(state.screen==="game-shooter"){
      if(e.key==="ArrowLeft") shooter.keys.left=true;
      if(e.key==="ArrowRight") shooter.keys.right=true;
      if(e.key==="ArrowUp") shooter.keys.up=true;
      if(e.key==="ArrowDown") shooter.keys.down=true;
      if(e.key.indexOf("Arrow")===0) e.preventDefault();
    }
    if(state.screen==="game-rhythm"&&!e.repeat){
      var lane=RHYTHM_KEYS.indexOf(e.key.toUpperCase());
      if(lane>=0) tapLane(lane);
    }
    if(state.screen==="game-basket"&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){
      e.preventDefault();
      basket.aim=Math.max(-95,Math.min(95,(basket.aim||0)+(e.key==="ArrowLeft"?-9:9)));
    }
    if(state.screen==="game-basket"&&e.key===" "&&!e.repeat){
      e.preventDefault();
      if(basket.running&&basket.ball.mode==="ready"){
        basket.charging=true; basket.power=0; basket.powerDir=1;
      }
    }
  });
  document.addEventListener("keyup",function(e){
    if(e.key==="ArrowLeft") shooter.keys.left=false;
    if(e.key==="ArrowRight") shooter.keys.right=false;
    if(e.key==="ArrowUp") shooter.keys.up=false;
    if(e.key==="ArrowDown") shooter.keys.down=false;
    if(state.screen==="game-basket"&&e.key===" "&&basket.charging){
      basket.charging=false;
      shootBasket();
    }
  });

  /* ---------------- 回顧（遊戲對話紀錄） ---------------- */
  function renderLog(){
    var log=(typeof dialogueLog!=="undefined") ? dialogueLog : [];
    $("logContent").innerHTML = log.length
      ? log.map(function(l){
          return '<div class="log-line"><span class="log-name">'+l.name+'</span><br>'+l.text+'</div>';
        }).join("")
      : '<div class="empty-day">還沒有對話紀錄。<br>先去走一點劇情吧。</div>';
    var el=$("logContent"); el.scrollTop=el.scrollHeight;
  }

  /* ---------------- calendar ---------------- */
  var WEEK=[
    {dow:"一",num:7,events:[{t:"08:10",title:"晨間班會",place:"教室"},{t:"16:30",title:"批改作業",place:"辦公室"}]},
    {dow:"二",num:8,events:[{t:"10:00",title:"國文課",place:"二年甲班"},{t:"17:00",title:"海堤散步",place:"燈塔方向"}]},
    {dow:"三",num:9,events:[]},
    {dow:"四",num:10,events:[{t:"13:30",title:"社團指導",place:"視聽教室"},{t:"18:00",title:"夜市",place:"老街"}]},
    {dow:"五",num:11,events:[{t:"09:00",title:"校外教學",place:"漁港"},{t:"19:30",title:"看星星",place:"海邊涼亭"}]},
    {dow:"六",num:12,events:[{t:"05:00",title:"清晨的海",place:"海堤"},{t:"15:00",title:"冰店新口味",place:"海邊冰店"}]},
    {dow:"日",num:13,events:[{t:"10:30",title:"雜貨店",place:"老街"},{t:"17:42",title:"夕陽",place:"燈塔下"}]}
  ];
  var selDay=6;
  function renderCalendar(){
    $("weekStrip").innerHTML=WEEK.map(function(d,i){
      return '<button class="day-btn'+(i===selDay?" sel":"")+'" data-day="'+i+'" aria-label="9月'+d.num+'日 星期'+d.dow+'">'
        +'<span class="dow" style="display:block">'+d.dow+'</span>'
        +'<span class="dnum" style="display:block">'+d.num+'</span>'
        +(d.events.length?'<span class="has" style="display:block"></span>':'<span style="display:block;height:7px"></span>')
        +'</button>';
    }).join("");
    var d=WEEK[selDay];
    $("eventList").innerHTML = d.events.length
      ? d.events.map(function(ev){
          return '<div class="event"><span class="etime">'+ev.t+'</span>'
            +'<span><span class="etitle" style="display:block">'+ev.title+'</span>'
            +'<span class="eplace" style="display:block">'+ev.place+'</span></span></div>';
        }).join("")
      : '<div class="empty-day">這天沒有安排。<br>去海邊走走吧。</div>';
  }
  $("weekStrip").addEventListener("click",function(e){
    var btn=e.target.closest("[data-day]");
    if(!btn) return;
    selDay=Number(btn.getAttribute("data-day")); buzz(8); renderCalendar();
  });

  /* ---------------- settings ---------------- */
  var SETTINGS=[
    {key:"typing",title:"打字動畫",desc:"對方回訊息前，先顯示「輸入中」。"},
    {key:"vibrate",title:"震動",desc:"點按和植物成長時輕輕震一下（手機支援時）。"}
  ];
  function renderSettings(){
    $("settingGroup").innerHTML=SETTINGS.map(function(s){
      var on=state.settings[s.key];
      return '<button class="setting-row" data-setting="'+s.key+'" aria-pressed="'+on+'">'
        +'<span class="s-text"><span class="s-title" style="display:block">'+s.title+'</span>'
        +'<span class="s-desc" style="display:block">'+s.desc+'</span></span>'
        +'<span class="switch'+(on?" on":"")+'"></span></button>';
    }).join("");
  }
  $("settingGroup").addEventListener("click",function(e){
    var row=e.target.closest("[data-setting]");
    if(!row) return;
    var key=row.getAttribute("data-setting");
    state.settings[key]=!state.settings[key];
    buzz(12); pop(700); renderSettings();
  });
  $("resetBtn").addEventListener("click",function(){
    CHARACTERS.forEach(function(c){
      c.points=0;
      c.unread=0;
    });
    state.chats={}; state.currentChat=null;
    state.settings.bgm=30; state.settings.sfx=50;
    state.gameRecord={ plays:0, lastGame:null, lastScore:null, best:{shooter:null,rhythm:null,basket:null,cafe:null} };
    state.cafeMeta={ coins:0, level:1, bestStars:0, upgrades:{machine:0,seats:0,chairs:0} };
    syncCGs();
    renderCG();
    stopBgm();
    stopAllGames(); renderApps(); renderVolume();
    toast("手機已重置，聯絡人與 CG 依劇情保留");
    buzz([16,40,16]);
    setTimeout(function(){ showScreen("home"); },500);
  });

  /* ---------------- CG collection ---------------- */
  /* ---- CG 收藏：讀遊戲真正的解鎖狀態 ----
     CG 來源是遊戲劇本的 cgList；解鎖狀態讀遊戲的 unlockedCGs
     （劇本裡 cg 欄位出現過的才解鎖）。 */
  var CGS=[];
  function syncCGs(){
    if(typeof cgList==="undefined" || typeof unlockedCGs==="undefined") return;
    CGS=cgList.map(function(cg){
      return { id:cg.id, title:cg.name, sub:"", unlocked:unlockedCGs.has(cg.id) };
    });
  }

  function renderCG(){
    syncCGs();
    var unlocked=CGS.filter(function(c){return c.unlocked;}).length;
    $("cgCount").textContent=unlocked+" / "+CGS.length+" 已解鎖";
    $("cgGrid").innerHTML=CGS.map(function(c,i){
      return '<button class="cg-card'+(c.unlocked?"":" locked")+'" data-cg="'+i+'" aria-label="'
        +(c.unlocked?c.title:"尚未解鎖的 CG")+'">'
        +'<span class="cg-art" style="display:block">'
        +(c.unlocked
          ? '<img src="'+c.id+'" alt="'+c.title+'">'
          : '<span class="cg-locked">???</span>')
        +'</span>'
        +'<span class="cg-title" style="display:block">'+(c.unlocked?c.title:"？？？")+'</span>'
        +'<span class="cg-sub" style="display:block">'+(c.unlocked?"已解鎖":"尚未解鎖")+'</span></button>';
    }).join("");
  }
  $("cgGrid").addEventListener("click",function(e){
    var card=e.target.closest("[data-cg]");
    if(!card) return;
    var c=CGS[Number(card.getAttribute("data-cg"))];
    if(!c.unlocked){ buzz(10); toast("這張還沒解鎖，繼續走劇情吧"); return; }
    buzz(10);
    openSheet(
      '<div class="cg-big"><img src="'+c.id+'" alt="'+c.title+'" style="width:100%;border-radius:16px;display:block"></div>'
      +'<h3>'+c.title+'</h3>'
      +'<p class="sheet-sub">劇情裡遇見的風景。</p>'
      +'<div class="chat-done single"><button class="btn-primary" id="cgClose">關閉</button></div>'
    );
    $("cgClose").addEventListener("click",function(){ closeSheet(); });
  });

  /* ---------------- volume ---------------- */
  var bgm={playing:false,timer:null,gain:null,step:0};
  var BGM_NOTES=[261.63,329.63,392.00,493.88,392.00,329.63,293.66,392.00];
  function bgmLevel(){ return .13*(state.settings.bgm/100); }
  function syncGameVolumes(){
    var g=document.getElementById("bgm"); if(g) g.volume=state.settings.bgm/100;
    var s=document.getElementById("click-sfx"); if(s) s.volume=state.settings.sfx/100;
  }
  function renderVolume(){
    $("bgmRange").value=state.settings.bgm;
    $("bgmValue").textContent=state.settings.bgm;
    $("sfxRange").value=state.settings.sfx;
    $("sfxValue").textContent=state.settings.sfx;
    var btn=$("bgmToggle");
    btn.textContent=bgm.playing?"■ 停止試聽":"▶ 試聽 BGM";
    btn.classList.toggle("playing",bgm.playing);
  }
  function bgmNote(){
    if(!bgm.playing||!audioCtx) return;
    var t=audioCtx.currentTime;
    var freq=BGM_NOTES[bgm.step%BGM_NOTES.length];
    var o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type="sine"; o.frequency.value=freq;
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(.55,t+.08);
    g.gain.exponentialRampToValueAtTime(.001,t+1.7);
    o.connect(g); g.connect(bgm.gain); o.start(t); o.stop(t+1.8);
    if(bgm.step%4===0){
      var b=audioCtx.createOscillator(), bg=audioCtx.createGain();
      b.type="triangle"; b.frequency.value=130.81;
      bg.gain.setValueAtTime(0,t);
      bg.gain.linearRampToValueAtTime(.30,t+.1);
      bg.gain.exponentialRampToValueAtTime(.001,t+3.4);
      b.connect(bg); bg.connect(bgm.gain); b.start(t); b.stop(t+3.5);
    }
    bgm.step++;
  }
  function startBgm(){
    try{
      if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
      if(audioCtx.state==="suspended") audioCtx.resume();
      bgm.gain=audioCtx.createGain();
      bgm.gain.gain.value=bgmLevel();
      bgm.gain.connect(audioCtx.destination);
      bgm.playing=true; bgm.step=0;
      bgmNote();
      bgm.timer=setInterval(bgmNote,950);
    }catch(e){ toast("這個瀏覽器播不出聲音"); }
    renderVolume();
  }
  function stopBgm(){
    if(bgm.timer) clearInterval(bgm.timer);
    bgm.timer=null; bgm.playing=false;
    if(bgm.gain){ try{ bgm.gain.disconnect(); }catch(e){} bgm.gain=null; }
    if($("bgmToggle")) renderVolume();
  }
  $("bgmToggle").addEventListener("click",function(){
    buzz(12);
    if(bgm.playing) stopBgm(); else startBgm();
  });
  $("bgmRange").addEventListener("input",function(e){
    state.settings.bgm=Number(e.target.value);
    $("bgmValue").textContent=state.settings.bgm;
    if(bgm.gain&&audioCtx) bgm.gain.gain.setTargetAtTime(bgmLevel(),audioCtx.currentTime,.05);
    var g=document.getElementById("bgm"); if(g) g.volume=state.settings.bgm/100;
  });
  $("sfxRange").addEventListener("input",function(e){
    state.settings.sfx=Number(e.target.value);
    $("sfxValue").textContent=state.settings.sfx;
    var s=document.getElementById("click-sfx"); if(s) s.volume=state.settings.sfx/100;
  });
  $("sfxRange").addEventListener("change",function(){ pop(760); });

  /* ---------------- save slots (localStorage) ---------------- */
  var SAVE_KEY="li-xiangkai-phone-saves-v1";
  var saveData={ auto:null, slots:[null,null,null] };
  (function loadSaveData(){
    try{
      var raw=localStorage.getItem(SAVE_KEY);
      if(!raw) return;
      var parsed=JSON.parse(raw);
      if(parsed && typeof parsed==="object"){
        saveData.auto=parsed.auto||null;
        if(Array.isArray(parsed.slots)){
          for(var i=0;i<3;i++) saveData.slots[i]=parsed.slots[i]||null;
        }
      }
    }catch(e){}
  })();
  function persistSaves(){
    try{ localStorage.setItem(SAVE_KEY, JSON.stringify(saveData)); return true; }
    catch(e){ return false; }
  }
  function makeGameSnapshot(){
    var contacts=CHARACTERS.filter(function(c){return !c.locked;}).map(function(c){return c.id;});
    var cgs=[];
    try{ if(typeof unlockedCGs!=="undefined") cgs=Array.from(unlockedCGs); }catch(e){}
    var idx=null, aff=null;
    try{ if(typeof index!=="undefined") idx=index; }catch(e){}
    try{ if(typeof affection!=="undefined") aff=affection; }catch(e){}
    return { index:idx, affection:aff, contacts:contacts, cg:cgs };
  }
  function makeSnapshot(){
    var chars={};
    CHARACTERS.forEach(function(c){ chars[c.id]={ points:c.points, unread:c.unread||0 }; });
    var chats=JSON.parse(JSON.stringify(state.chats));
    Object.keys(chats).forEach(function(id){ chats[id].busy=false; });
    return {
      v:1,
      savedAt:Date.now(),
      characters:chars,
      chats:chats,
      settings:JSON.parse(JSON.stringify(state.settings)),
      cg:CGS.map(function(c){ return !!c.unlocked; }),
      gameRecord:JSON.parse(JSON.stringify(state.gameRecord)),
      cafeMeta:JSON.parse(JSON.stringify(state.cafeMeta)),
      game:makeGameSnapshot()
    };
  }
  function autosave(){
    saveData.auto=makeSnapshot();
    persistSaves();
    if(state.screen==="save") renderSave();
  }
  function applySnapshot(snap){
    if(!snap) return;
    CHARACTERS.forEach(function(c){
      var saved=snap.characters && snap.characters[c.id];
      if(saved){ c.points=saved.points; c.unread=saved.unread||0; }
    });
    state.chats=JSON.parse(JSON.stringify(snap.chats||{}));
    Object.keys(state.chats).forEach(function(id){
      var chat=state.chats[id], c=charById(id);
      chat.busy=false;
      if(chat.started && !chat.messages.length) chat.started=false;
      if(c && !chat.finished && chat.round>=c.rounds.length) chat.finished=true;
    });
    if(snap.settings) state.settings=Object.assign({}, state.settings, snap.settings);
    if(Array.isArray(snap.cg)) CGS.forEach(function(cg,i){ cg.unlocked=!!snap.cg[i]; });
    if(snap.gameRecord){
      state.gameRecord=Object.assign(
        { plays:0, lastGame:null, lastScore:null, best:{shooter:null,rhythm:null,basket:null,cafe:null} },
        snap.gameRecord);
      state.gameRecord.best=Object.assign(
        {shooter:null,rhythm:null,basket:null,cafe:null}, snap.gameRecord.best||{});
    }
    if(snap.cafeMeta){
      state.cafeMeta=Object.assign(
        { coins:0, level:1, bestStars:0, upgrades:{machine:0,seats:0,chairs:0} }, snap.cafeMeta);
      state.cafeMeta.upgrades=Object.assign(
        {machine:0,seats:0,chairs:0}, snap.cafeMeta.upgrades||{});
    }
    state.currentChat=null;
    if(snap.game){
      if(Array.isArray(snap.game.contacts)){
        CHARACTERS.forEach(function(c){ c.locked=snap.game.contacts.indexOf(c.id)<0; });
      }
      try{
        if(typeof unlockedCGs!=="undefined" && Array.isArray(snap.game.cg)){
          unlockedCGs.clear();
          snap.game.cg.forEach(function(id){ unlockedCGs.add(id); });
        }
      }catch(e){}
      try{ if(typeof snap.game.affection==="number") affection=snap.game.affection; }catch(e){}
      syncCGs();
    }
    closeSheet();
    stopAllGames(); renderApps(); renderChatList(); renderGarden(); renderCG(); renderVolume(); renderSettings();
    if(bgm.gain&&audioCtx) bgm.gain.gain.setTargetAtTime(bgmLevel(),audioCtx.currentTime,.05);
    showScreen("home");
    toast("已讀取存檔，繼續玩吧");
    buzz([16,40,16]);
    if(snap.game && typeof snap.game.index==="number" && typeof showScene==="function"){
      closePhoneOverlay();
      showScene(snap.game.index);
    }
  }
  function fmtSavedAt(ts){
    var d=new Date(ts);
    return (d.getMonth()+1)+"月"+d.getDate()+"日 "
      +String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
  }
  function snapshotSummary(snap){
    var plants=CHARACTERS.filter(function(c){ return !c.locked; }).map(function(c){
      var pts=snap.characters && snap.characters[c.id] ? snap.characters[c.id].points : c.points;
      return c.name+"·"+STAGES[stageOf(pts)].name;
    }).join("　");
    var chats=snap.chats||{};
    var finished=0, started=0;
    CHARACTERS.forEach(function(c){
      if(c.locked) return;
      var chat=chats[c.id];
      if(chat && chat.finished) finished++;
      else if(chat && chat.started) started++;
    });
    var cgCount=Array.isArray(snap.cg) ? snap.cg.filter(Boolean).length : 0;
    var rec=snap.gameRecord||{};
    var bests=rec.best||{};
    var played=Object.keys(GAME_META).filter(function(id){
      return bests[id]!==null&&bests[id]!==undefined;
    });
    var gameText=played.length
      ? played.map(function(id){
          return GAME_META[id].name+" "+fmtScore(id,bests[id]);
        }).join(" · ")
      : "尚未玩過";
    var storyText=(snap.game && typeof snap.game.index==="number")
      ? "第 "+(snap.game.index+1)+" 句" : "—";
    return '<b>劇情</b>　'+storyText+'<br>'
      +'<b>植物</b>　'+(plants||"還沒有認識的人")+'<br>' 
      +'<b>聊天</b>　聊完 '+finished+' 人'+(started?' · 進行中 '+started+' 人':'')
      +'　<b>CG</b>　'+cgCount+' / '+CGS.length+'<br>'
      +'<b>小遊戲</b>　'+gameText;
  }
  function saveCardHTML(kind, index, snap){
    var isAuto=kind==="auto";
    var title=isAuto ? '自動存檔<span class="auto-tag">AUTO</span>' : "存檔 "+(index+1);
    var key=isAuto ? "auto" : String(index);
    if(!snap){
      return '<div class="save-card empty'+(isAuto?" auto":"")+'">'
        +'<div class="save-head"><span class="save-title">'+title+'</span></div>'
        +'<div class="save-empty-text">'
        +(isAuto ? "還沒有自動存檔。聊完一輪或植物長大時，會自動存在這裡。" : "這個格子是空的。")
        +'</div>'
        +(isAuto ? "" : '<div class="save-actions one"><button class="btn-primary" data-save-to="'+key+'">存到這裡</button></div>')
        +'</div>';
    }
    return '<div class="save-card'+(isAuto?" auto":"")+'">'
      +'<div class="save-head"><span class="save-title">'+title+'</span>'
      +'<span class="save-time">'+fmtSavedAt(snap.savedAt)+'</span></div>'
      +'<div class="save-summary">'+snapshotSummary(snap)+'</div>'
      +'<div class="save-actions'+(isAuto?" two":"")+'">'
      +'<button class="btn-primary" data-load-from="'+key+'">讀檔</button>'
      +(isAuto ? "" : '<button class="btn-ghost" data-save-to="'+key+'">覆蓋</button>')
      +'<button class="btn-danger-ghost" data-delete-save="'+key+'">刪除</button>'
      +'</div></div>';
  }
  function renderSave(){
    $("saveSlots").innerHTML=
      saveCardHTML("auto",-1,saveData.auto)
      + saveData.slots.map(function(snap,i){ return saveCardHTML("slot",i,snap); }).join("");
  }
  function slotLabel(key){ return key==="auto" ? "自動存檔" : "存檔 "+(Number(key)+1); }
  function getSlot(key){ return key==="auto" ? saveData.auto : saveData.slots[Number(key)]; }
  function setSlot(key,snap){
    if(key==="auto") saveData.auto=snap; else saveData.slots[Number(key)]=snap;
  }
  function confirmSheet(title, desc, confirmLabel, danger, onConfirm){
    openSheet(
      '<h3>'+title+'</h3>'
      +'<p class="sheet-sub">'+desc+'</p>'
      +'<div class="chat-done">'
      +'<button class="btn-ghost" id="confirmCancel">取消</button>'
      +'<button class="'+(danger?"btn-danger-ghost":"btn-primary")+'" id="confirmOk">'+confirmLabel+'</button>'
      +'</div>'
    );
    $("confirmCancel").addEventListener("click",function(){ closeSheet(); });
    $("confirmOk").addEventListener("click",function(){ closeSheet(); onConfirm(); });
  }
  $("saveSlots").addEventListener("click",function(e){
    var saveBtn=e.target.closest("[data-save-to]");
    var loadBtn=e.target.closest("[data-load-from]");
    var delBtn=e.target.closest("[data-delete-save]");
    if(saveBtn){
      var key=saveBtn.getAttribute("data-save-to");
      var doSave=function(){
        setSlot(key, makeSnapshot());
        if(persistSaves()) toast("已存到"+slotLabel(key));
        else toast("存檔失敗，這個瀏覽器不讓存");
        buzz([14,36,14]); renderSave();
      };
      if(getSlot(key)){
        confirmSheet("覆蓋"+slotLabel(key)+"？","原本的進度會被現在的進度取代，沒辦法還原。","覆蓋存檔",false,doSave);
      } else doSave();
      return;
    }
    if(loadBtn){
      var lkey=loadBtn.getAttribute("data-load-from");
      confirmSheet("讀取"+slotLabel(lkey)+"？","目前還沒存檔的進度會消失，回到存檔那一刻。","讀檔",false,function(){
        applySnapshot(getSlot(lkey));
      });
      return;
    }
    if(delBtn){
      var dkey=delBtn.getAttribute("data-delete-save");
      confirmSheet("刪除"+slotLabel(dkey)+"？","刪掉之後就找不回來了。","刪除",true,function(){
        setSlot(dkey,null); persistSaves(); renderSave();
        toast(slotLabel(dkey)+"已刪除"); buzz(14);
      });
    }
  });

  /* ---------------- 遊戲整合橋接 ---------------- */
  function openPhoneOverlay(){
    var ov=document.getElementById("game-phone");
    if(!ov) return;
    syncGameVolumes();
    ov.classList.add("open");
    renderApps();
    showScreen("home");
  }
  function closePhoneOverlay(){
    stopAllGames();
    showScreen("home");
    var ov=document.getElementById("game-phone");
    if(ov) ov.classList.remove("open");
  }
  function unlockContact(id){
    var c=charById(id);
    if(!c||!c.locked) return false;
    c.locked=false;
    c.unread=1;
    toast("📱 新增聯絡人："+c.name);
    buzz([20,50,20]);
    if(navigator.vibrate) navigator.vibrate([30,60,30]);
    if(typeof showUnlockToast==="function") showUnlockToast(c.name);
    renderChatList(); renderGarden(); renderApps();
    autosave();
    return true;
  }
  function storyAffection(id, amount){
    var c=charById(id);
    if(!c) return;
    var before=stageOf(c.points);
    c.points+= amount===0 ? 0 : Math.max(1, Math.round((amount||10)/5));
    var after=stageOf(c.points);
    if(after>before) toast("❀ "+c.name+"的植物長到「"+STAGES[after].name+"」了");
    renderGarden();
    autosave();
  }
  document.addEventListener("click", function(e){
    if(e.target && e.target.id==="gamePhoneClose") closePhoneOverlay();
  });
  window.PhoneUI={
    open:openPhoneOverlay,
    close:closePhoneOverlay,
    unlockContact:unlockContact,
    storyAffection:storyAffection,
    syncCGs:syncCGs
  };

  /* ---------------- init ---------------- */
  renderApps();
  renderChatList();
  renderGarden();
  renderCalendar();
  renderCG();
  renderVolume();
  renderSettings();
  renderSave();
})();
