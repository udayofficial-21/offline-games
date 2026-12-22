const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/web/index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={},pads=[{style:{}},{style:{}}],localStorage={}
let scheduled
function stub(){return {style:{},
 set innerHTML(v){this.html=v;this.children=Array.from(v.matchAll(/class="cell/g),()=>({}))},
 querySelectorAll:()=>pads,querySelector:()=>({}),insertAdjacentHTML(){},
 getContext:()=>({fillRect(){},beginPath(){},arc(){},fill(){}})
}}
const window={matchMedia:()=>({matches:false,addListener(){}}),scrollTo(){}},document={documentElement:{dataset:{}},querySelector:()=>({}),querySelectorAll:()=>[],getElementById:k=>elements[k]??=stub(),addEventListener(){}}
const setTimeout=f=>scheduled=f,clearTimeout=()=>scheduled=null
eval(src+`
assert.equal((app.html.match(/class="tile"/g)||[]).length,21)
assert.doesNotMatch(app.html,/favorite|class="heart"/i)
assert.equal((app.html.match(/onclick="home[(]/g)||[]).length,3)
home(1);assert.equal((app.html.match(/class="tile"/g)||[]).length,5)
home(2);assert.equal((app.html.match(/class="tile"/g)||[]).length,3)
for(let n of [10,11,12]){
 start(n)
 for(let k=0;k<4;k++){assert.match($('status').textContent,new RegExp('Player '+(k+1)));press(n===12?0:k)}
 assert.match($('status').textContent,/Player 1/)
}
home()
assert.doesNotMatch(app.html,/id="count"|list.length|>Levels</)
start(0,true,1);assert.equal(level,0)
for(let i=0;i<5;i++){resetGame();askHint();assert.equal(data.hints[0],4-i)}
assert.equal(JSON.parse(localStorage.playvora).hints[0],0)
assert.equal(data.hints[1],5)
home()
start(0);$('run').onclick();for(let k=0;k<4;k++)scheduled()
assert.equal(data.best[0],1);suspendGame();assert.equal(scheduled,null)
start(1,false);for(const i of [0,3,1,4,2])$('board').children[i].onclick()
assert.equal($('status').textContent,'X wins!')
start(1,true);$('board').children[0].onclick();scheduled();assert.match($('board').html,/>O</)
start(2);$('board').children[0].onclick();$('board').children[1].onclick();assert.match($('status').textContent,/Turns 1/)
start(3);assert.equal(data.tiles.filter(Boolean).length,2)
let row=[2,2,2,2,...Array(12).fill(0)]
assert.deepEqual(slide(row,0).b.slice(0,4),[4,4,0,0])
assert.deepEqual(slide(row,3).b.slice(0,4),[0,0,4,4])
assert.deepEqual(slide(row,2).b.slice(-4),[2,2,2,2])
move(1);assert.deepEqual(JSON.parse(localStorage.playvora).tiles,data.tiles)
start(4);$('ready').onclick();pads[0].onpointerdown();assert.match($('status').textContent,/Player 2 wins/)
$('ready').onclick();scheduled();pads[0].onpointerdown();assert.match($('status').textContent,/Player 1 wins/)
goBack();home(2);for(let t of ['light','dark','system']){
 theme(t);assert.equal(document.documentElement.dataset.theme,t==='dark'?'dark':'light')
 assert.equal(JSON.parse(localStorage.playvora).theme,t)
}
home(0);levels(5);start(5,true,2);assert.equal(id,-1)
const unique=new Set()
for(let l=1;l<=60;l++){
 start(5,true,l)
 const {size,links,stars,end}=makeMaze(l)
 unique.add(JSON.stringify(links))
 let current=0
 for(let dest of [...stars,end]){
  let q=[current],prev=new Map([[current,-1]])
  for(let v of q)for(let w of links[v])if(!prev.has(w)){prev.set(w,v);q.push(w)}
  assert.equal(q.length,size*size)
  let steps=[]
  for(let w=dest;w!==current;w=prev.get(w))steps.unshift([-1,-size,size,1].indexOf(w-prev.get(w)))
  for(let d of steps){if(!move)break;move(d)}
  current=dest
 }
 assert.equal(data.cleared[5],l)
}
assert.equal(unique.size,60)
for(let l=1;l<=20;l++){
 start(2,true,l)
 let len=$('board').children.length
 assert.equal(len,8+4*Math.floor((l-1)/5))
 let known={}
 for(let i=0;i<len;i+=2){
  $('board').children[i].onclick();$('board').children[i+1].onclick()
  let symbols=[...$('board').html.matchAll(/>([^<]+)<[/]button>/g)].map(x=>x[1])
  for(let j of [i,i+1])(known[symbols[j]]??=[]).push(j)
  if(scheduled){let fn=scheduled;scheduled=null;fn()}
 }
 for(let pair of Object.values(known)){
  if(data.cleared[2]===l)break
  for(let j of pair)$('board').children[j].onclick()
  if(scheduled){let fn=scheduled;scheduled=null;fn()}
 }
 assert.equal(data.cleared[2],l)
}
home()
assert.equal(games.length,21)
assert.equal(new Set(games).size,21)
filterGames(0,'sudoku');assert.deepEqual(filtered(),[19])
filterGames(4,'');assert.deepEqual(filtered(),[1,4,10,11,12])
filterGames(0,'')
function press(i){$('board').children[i].onclick()}
function values(){return Array.from($('board').html.matchAll(/>([^<>]*)<[/]button>/g),m=>m[1])}
function buttons(){return Array.from(app.html.matchAll(/onclick="([^"]+)"/g),m=>m[1])}
function dispatch(handler){new Function('resetGame','advanceGame','showLevels','with(this){'+handler+'}').call({id:''},resetGame,advanceGame,showLevels)}
start(2,true,1)
dispatch(buttons().find(x=>x.includes('resetGame')))
assert.equal(id,2);assert.equal(level,1)
complete()
dispatch($('stage').html.match(/onclick="([^"]+)">Next level/)[1])
assert.equal(level,2)
complete()
dispatch($('stage').html.match(/onclick="([^"]+)">All levels/)[1]);assert.equal(picker,2)
home()
for(let i=6;i<21;i++){
 start(i);assert.ok($('board').children.length>0);resetGame();assert.equal(id,i);goBack();assert.equal(scheduled,null)
}
start(6);let gap=values().indexOf('');press(near(gap,3)[0]);assert.match($('status').textContent,/1 moves/)
start(7);let before=values();press(0);assert.equal(values().filter((x,i)=>x!==before[i]).length,3)
start(8);press(0);assert.equal(values()[0],'·')
$('flag').onclick();assert.equal($('flag').textContent,'Mode · Flag')
start(9);let initial=values();let other=initial.findIndex(v=>v!==initial[0]);if(other>=0){press(other);assert.match($('status').textContent,/13 moves/)}
start(10);for(let i of [0,1,0,1,0,1,0])press(i)
assert.equal($('status').textContent,'Player 1 wins!')
start(11);for(let i of [0,8,1,9,2,10,3,11,4])press(i)
assert.equal($('status').textContent,'Player 1 wins!')
start(12);for(let i of [2,2,2,2,2,1])press(i);assert.ok(finished)
start(13);for(let k=0;k<10;k++){
 let [a,op,b]=$('question').textContent.split(' ');a=Number(a);b=Number(b)
 press(values().indexOf(String(op==='+'?a+b:op==='−'?a-b:a*b)))
}
assert.match($('status').textContent,/10.10/)
start(14);scheduled();assert.match($('board').html,/flash/);suspendGame();assert.equal(scheduled,null);$('replay').onclick();assert.ok(scheduled)
start(15);$('begin').onclick();suspendGame();assert.equal(scheduled,null);$('begin').onclick()
for(let i=0;i<15;i++)press(values().indexOf('★'))
assert.ok(finished)
start(16);for(let i=1;i<=16;i++)press(values().indexOf(String(i)))
assert.ok(finished)
start(17);press(0);press(1);$('erase').onclick();press(2);press(3)
assert.match($('status').textContent,/Try 2/)
start(18);press(0);$('undo').onclick();assert.equal($('answer').textContent,'_ _ _ _ _')
start(19);let grid=values()
let solution='1234341221434321',key={1:grid[0],4:grid[3],2:'',3:''}
;[key[2],key[3]]=['1','2','3','4'].filter(v=>!grid.includes(v))
for(let i=0;i<16;i++)if(!grid[i])for(let n=0;n<Number(key[solution[i]]);n++)press(i)
assert.ok(finished)
start(20);let setup=values()
for(let i=0;i<25;i++){
 if(setup[i]!=='●')continue
 press(i)
 let k=Array.from($('board').html.matchAll(/class="cell ([^"]*)"/g)).findIndex(m=>m[1]==='pair')
 if(k>=0){press(k);break}
}
assert.notDeepEqual(values(),setup);$('rewind').onclick();assert.deepEqual(values(),setup)
home()
for(let n of range(21)){
 start(n)
 if(n===4||n===15){assert.equal(hintFor,null);continue}
 if(n===14){scheduled();scheduled();scheduled()}
 let msg=hintFor()
 assert.ok(msg&&!msg.includes('undefined'),n+' '+msg)
}
console.log('21 game checks passed, including filtered lists, resets, next level, timers and local multiplayer')

`)

