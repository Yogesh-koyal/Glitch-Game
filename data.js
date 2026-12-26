const CAST=[
 {name:'CarryMinati',role:'The Roast Host',hair:'#38233f',coat:'#ff735f',skin:'#c88361',style:0,tag:'YOU ASKED FOR THIS',line:'Jaldi ka button bhi aaj late hai.'},
 {name:'Techno Gamerz',role:'The Mission Pilot',hair:'#241f32',coat:'#4c9fea',skin:'#d19773',style:1,tag:'TO DOSTO',line:'Mission simple lag raha hai? Map dobara dekho.'},
 {name:'Mythpat',role:'The Chaos Host',hair:'#31213c',coat:'#ac71e9',skin:'#bf805e',style:2,tag:'DIMAAG HILA DIYA',line:'Is room ka logic bhi comedy kar raha hai.'},
 {name:'Flet Gamers',role:'The Arcade Pilot',hair:'#232339',coat:'#45c9ad',skin:'#c78866',style:3,tag:'ARCADE MODE',line:'Score se pehle clue ko combo mein lao.'}
];
const c=(title,clue,options,answer)=>({type:'choice',title,clue,options,answer});
const s=(title,clue,steps)=>({type:'sequence',title,clue,steps});
const t=(title,clue,labels,on)=>({type:'toggle',title,clue,labels,on});
const m=(title,clue,items)=>({type:'memory',title,clue,items});
const p=()=>({type:'plate',title:'Anchor the running gate',clue:'Stand on the striped plate for one second. The gate will stop moving.'});
const chase=()=>({type:'chase',title:'Catch the wandering ticket',clue:'The ticket dodges twice. After that it stays put.'});
function logic(rotation=0){
 let names=['A','B','C'], n=i=>names[(i+rotation)%3];
 return {type:'logic',title:'The three-door paradox',clue:'Exactly one statement is true. Choose the exit.',options:[n(0)+' · Exit is behind '+n(1),n(1)+' · Exit is not behind '+n(1),n(2)+' · Exit is not behind '+n(0)].sort((a,b)=>a.localeCompare(b)),answer:rotation%3};
}
const WORLDS=[
 {name:'Roast Room District',loc:'Neon studio',palette:['#4e347e','#9463c1','#ffb465'],land:0,locks:[p(),chase(),c('Read the studio cue','The cue says only a star is honest.',['● Circle','★ Star','◆ Diamond'],1)]},
 {name:'Mission Metro',loc:'Transit terminal',palette:['#23577b','#4b9eb3','#ffca70'],land:1,locks:[s('Start the mission','The console needs power, map, then launch.',['Power','Map','Launch']),c('Read the route board','Blue line goes to East. Gold line goes to West.',['Gold · East','Blue · East','Blue · West'],1),t('Set the platform lights','Turn on platform 2 and platform 4.',['1','2','3','4'],[1,3])]},
 {name:'Chai Chaos House',loc:'Cartoon apartment',palette:['#79406e','#c2749c','#ffc47a'],land:2,locks:[s('Serve the visitor','Hide the game, pick up the cup, fill it, serve, then resume.',['Hide game','Pick up cup','Fill cup','Serve chai','Resume']),logic(1),m('Remember the tray','Study the tray, then repeat the symbols in order.',['☕','★','●'])]},
 {name:'Coin Circuit',loc:'Arcade factory',palette:['#315f72','#54a9a8','#ffd077'],land:3,locks:[c('Find the honest coin','Only the coin marked ★ is accepted.',['◆ Coin','● Coin','★ Coin'],2),t('Open the coin circuit','Enable the two outer contacts only.',['Left','Middle','Right'],[0,2]),s('Cash out','Insert coin, choose prize, collect ticket.',['Insert coin','Choose prize','Collect ticket'])]},
 {name:'Roast Replay Theatre',loc:'Editing theatre',palette:['#573080','#a268c1','#ff9e71'],land:0,locks:[c('Choose the clean take','Take 2 has the full sentence. Take 1 is cut. Take 3 is silent.',['Take 1','Take 2','Take 3'],1),m('Rebuild the cue','Repeat the studio cue in order.',['◆','●','★','◆']),chase()]},
 {name:'Metro Switchyard',loc:'Elevated railway',palette:['#24577a','#5b9cbe','#fbbf69'],land:1,locks:[t('Set the junction','Enable A and C. Leave B and D off.',['A','B','C','D'],[0,2]),s('Dispatch the train','Check track, set route, signal departure.',['Check track','Set route','Signal departure']),c('Read the timetable','Local arrives 10:10. Express arrives 10:25. Select the later train.',['Local','Express','Neither'],1)]},
 {name:'Kettle Observatory',loc:'Kitchen lab',palette:['#68477f','#ac77bf','#ffbe6b'],land:2,locks:[p(),c('Check the cup','The recipe needs two scoops. The cups show 1, 2 and 3.',['1 scoop','2 scoops','3 scoops'],1),s('Finish the recipe','Heat water, steep tea, pour.',['Heat water','Steep tea','Pour'])]},
 {name:'Pixel Prize Arcade',loc:'Prize gallery',palette:['#285b71','#4c9ea1','#ffd475'],land:3,locks:[logic(2),m('Copy the prize lights','Repeat the lights in the displayed order.',['●','◆','★','●']),t('Power the prize wheel','Turn on contacts 1, 3 and 4.',['1','2','3','4'],[0,2,3])]},
 {name:'Caption Control Tower',loc:'Broadcast tower',palette:['#543681','#8c69c4','#ffac75'],land:0,locks:[c('Match the caption','The host says the door is locked. Pick the matching caption.',['Door is open','Door is locked','Door is painted'],1),s('Publish a clip','Record, trim, preview, publish.',['Record','Trim','Preview','Publish']),logic(0)]},
 {name:'Checkpoint City',loc:'City rooftops',palette:['#31577e','#6898c8','#ffc271'],land:1,locks:[p(),m('Read the checkpoint lights','Repeat the checkpoint signal.',['▲','●','▲','◆']),c('Choose the safe route','Map shows bridge closed, tunnel open, plaza closed.',['Bridge','Tunnel','Plaza'],1)]},
 {name:'The Double Chai',loc:'Tea terrace',palette:['#784877','#ba77a0','#ffcc76'],land:2,locks:[s('Prepare two cups','Pick cups, fill cups, serve tray.',['Pick cups','Fill cups','Serve tray']),t('Set the kettle dial','Enable water and heat only.',['Water','Music','Heat'],[0,2]),logic(1)]},
 {name:'Boss of the Buttons',loc:'Button arena',palette:['#315e75','#4ca8ad','#ffd06e'],land:3,locks:[chase(),c('Find the genuine panel','The genuine panel has a star and a ring.',['★ only','★ + ring','Ring only'],1),m('Echo the panel','Repeat the four panel symbols.',['◆','★','●','◆'])]},
 {name:'Studio After Hours',loc:'Midnight studio',palette:['#433077','#8260b7','#ff9a72'],land:0,locks:[t('Set the studio lamps','Enable key and fill. Leave back off.',['Key','Fill','Back'],[0,1]),s('Prepare the broadcast','Check mic, frame shot, go live.',['Check mic','Frame shot','Go live']),c('Select the take','Take 1 has no sound, take 2 has sound and picture, take 3 has no picture.',['Take 1','Take 2','Take 3'],1)]},
 {name:'The Long Way Home',loc:'Mission express',palette:['#265378','#528fad','#ffca78'],land:1,locks:[logic(2),t('Set the final route','Enable north and east only.',['North','South','East','West'],[0,2]),s('Arrive at the depot','Slow down, stop, open doors.',['Slow down','Stop','Open doors'])]},
 {name:'Family Finale',loc:'Festival kitchen',palette:['#754776','#bc78a7','#ffbc70'],land:2,locks:[m('Copy the tray pattern','Repeat the festival tray symbols.',['☕','◆','★','☕','●']),c('Read the recipe','The recipe says serve after filling. Which action comes first?',['Serve','Fill','Resume'],1),chase()]},
 {name:'The 100% Arena',loc:'Grand finale',palette:['#48518c','#8b65bf','#ffca67'],land:3,locks:[p(),logic(0),s('Claim the real ending','Collect the gold dot, unlock the trophy, then exit.',['Collect gold dot','Unlock trophy','Exit'])]}
];
const PUNCH=[
 ['Jaldi ka button bhi aaj ___ hai.','The clock is running late.',['late','green','silent'],0],
 ['Mission ka map ulta? Ab plan ___ hai.','The plan has been reversed.',['frozen','reverse','hidden'],1],
 ['Chai thandi, puzzle ___!','The puzzle is hot.',['slow','empty','garam'],2],
 ['Coin mila, par bonus nikla ___!','The bonus was zero.',['zero','ten','five'],0],
 ['Take do perfect, take teen ___!','Take three has no sound.',['bright','silent','fast'],1],
 ['Train late nahi, clock hi ___ hai.','The clock is upside down.',['early','loud','ulta'],2],
 ['Kettle ka mission, cup ka ___!','The cup is the target.',['target','ticket','map'],0],
 ['Prize ka secret uske ___ mein hai.','The prize secret is in its pattern.',['price','pattern','box'],1],
 ['Caption kuch aur, screen kuch ___!','The screen shows something different.',['same','blank','alag'],2],
 ['Map pe bridge band, tunnel ___!','The tunnel is open.',['open','closed','lost'],0],
 ['Do cup, double chai, triple ___!','The joke is about a bonus.',['sleep','bonus','rain'],1],
 ['Button pe star, ring bhi ___!','The genuine panel has both marks.',['missing','blue','saath'],2],
 ['Mic ready, frame ready, ab ___!','The broadcast goes live.',['live','sleep','pause'],0],
 ['Route ka compass bola, north ke saath ___!','The route includes north and east.',['west','east','south'],1],
 ['Tray pe chai, screen pe ___!','The game screen shows a star.',['map','cup','star'],2],
 ['99 pe atka? Ab poora ___!','The finale reaches one hundred percent.',['100%','90%','50%'],0]
];
function punchLock(i){let [text,clue,options,answer]=PUNCH[i];return {type:'choice',title:'Finish the host’s punchline',line:text,clue,options,answer}}
const DISTRICT_NAMES=[
 'You Asked for This Studio','To Dosto Mission Metro','Dimaag Hila Diya House','Chocolate Coin Arcade',
 'Jaldi Se Jaldi Replay','GTA Map Ka Maze','The Mystery Chai Lab','Wrapper Wala Prize Vault',
 'Roast the Reset Button','Mission: Chai Marker','Dimaag Ka Button Lab','Chocolate Token Tower',
 'Midnight Roast Broadcast','The Long Mission Home','Double Chai Mystery','The 100% Chocolate Arena'
];
WORLDS.forEach((w,i)=>{w.name=DISTRICT_NAMES[i];w.index=i});
const HOST_BITS=[
 ['Jaldi se jaldi? Button ne slow mode laga diya.','Carry karo trophy ko, agar woh rukne de!','You asked for this studio. Studio ne bhi yes bol diya.','Roast meter full, clue meter bhi check karo.'],
 ['To dosto, mission ka marker kidhar hai?','GTA ka map bada ho ya chhota, marker toh padhna padega.','Mission start hua, chai ka checkpoint kahan gaya?','Map ulta hai toh plan bhi reverse karo.'],
 ['Dimaag hila diya! Ab symbols seedhe karo.','Mystery solve hui ya kettle ne cameo kar diya?','Bakwass button ko bhi ek chance mil gaya.','Is puzzle ka plot twist gold card pe likha hai.'],
 ['Chocolate ka wrapper kholo, token andar hai.','Arcade mein bonus ka bill zero nikla!','Prize sweet hai, pattern thoda crunchy.','Coin carry karo, wrapper yahin chhod do.']
];
HOST_BITS[1][1]='GTA 6 ka map bhi mil jaaye, chai ka marker phir bhi dhoondhna hai.';
// Short public title references. All other dialogue is original fiction.
const ARCHIVE=[
 {label:'Title nod · CarryMinati',text:'You Asked for This',url:'https://www.youtube.com/watch?v=-aT6tp03RWs'},
 {label:'Gameplay nod · Techno Gamerz',text:'GTA 5 Gameplay',url:'https://www.youtube.com/watch?v=3uxDhtiXHMQ'},
 {label:'Title nod · Mythpat',text:'Dimaag Hila Diya',url:'https://www.youtube.com/channel/UCx6F-rETGiz7xf_vkMmX2yQ'},
 {label:'Original arcade joke',text:'Chocolate token',url:''}
];
const MYSTERY_ARCHIVE={label:'Title nod · Mythpat',text:'Can ACP Solve This Mystery?',url:'https://www.youtube.com/channel/UCx6F-rETGiz7xf_vkMmX2yQ'};
function archiveFor(n){return WORLDS[n-1].land===2&&n>=7?MYSTERY_ARCHIVE:ARCHIVE[WORLDS[n-1].land]}
const ARCHIVE_FACTS=[
 'Archive note · A CarryMinati upload description points to CarryisLive.',
 'Archive note · A Techno Gamerz upload links the second channel @ujjwalgamer.',
 'Archive note · A mystery upload is credited to Mythpat and MythPlays.',
 'Arcade fiction · Chocolate wrappers hide the district tokens.'
];
PUNCH[0]=['You Asked for ___ · aur clue bhi maanga?','The studio archive title ends with “This”.',['That','This','Later'],1];
PUNCH[1]=['To dosto, GTA ka map khula, chai ka ___ kahan?','The mission needs a marker.',['ticket','marker','clock'],1];
PUNCH[2]=['Dimaag hila diya, ab kettle ne bhi ___ diya!','The kettle made a whistle.',['map','ticket','seeti'],2];
PUNCH[3]=['Chocolate ka wrapper khula, andar nikla ___!','The prize is an arcade token.',['token','train','map'],0];
PUNCH[6]=['Can ACP Solve This ___? · chai lab remix','The archive title asks about a mystery.',['Mission','Mystery','Ticket'],1];
PUNCH[9]=['To dosto, GTA map ka shortcut ___ hai!','The map marks the tunnel as open.',['closed','open','missing'],1];
PUNCH[10]=['Dimaag hila diya, mystery ka jawab ___ pe hai!','The answer is on the gold card.',['blue','gold','red'],1];
PUNCH[14]=['Can ACP Solve This ___? · festival remix','The archive title asks about a mystery.',['Mystery','Recipe','Map'],0];
PUNCH[4]=['Live desk ka sign ___, door abhi offline!','The archive description points to CarryisLive.',['CarryisLive','ChaiLive','MapLive'],0];
PUNCH[5]=['Mission desk pe handle ___ lagao!','The second channel is linked as @ujjwalgamer.',['@chaiwalgamer','@ujjwalgamer','@mapgamer'],1];
PUNCH[10]=['Mystery desk ka partner ___!','The upload is credited to Mythpat and MythPlays.',['MapPlays','MythPlays','ChaiPlays'],1];
function hostBit(level,slot=0){let host=WORLDS[level-1].land;return HOST_BITS[host][(Math.floor((level-1)/4)+slot)%4]}
