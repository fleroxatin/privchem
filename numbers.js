// Numerical terms, IUPAC NT-1 (1986) and Blue Book P-14.2.
// https://iupac.qmul.ac.uk/misc/numb.html
// https://iupac.qmul.ac.uk/BlueBook/P1.html
const units=['','hen','do','tri','tetra','penta','hexa','hepta','octa','nona'];
const tens=['','deca','icosa','triaconta','tetraconta','pentaconta','hexaconta','heptaconta','octaconta','nonaconta'];
const hundreds=['','hecta','dicta','tricta','tetracta','pentacta','hexacta','heptacta','octacta','nonacta'];
const thousands=['','kilia','dilia','trilia','tetralia','pentalia','hexalia','heptalia','octalia','nonalia'];
function standard(n){
 if(n<3)return n===1?'':'di';
 const one=n%10,ten=Math.floor(n/10)%10;
 const low=n%100===11?'undeca':units[one]+(ten===2&&one>1?'cosa':tens[ten]);
 return low+hundreds[Math.floor(n/100)%10]+thousands[Math.floor(n/1000)];
}

// Above the NT-1 range, PrivChem joins groups of three digits, highest
// scale first. For example, dimegatrikilo is 2,003,000. These are game
// extensions based on https://www.bipm.org/en/measurement-units/si-prefixes.
const scales=['','kilo','mega','giga','tera','peta','exa','zetta','yotta','ronna','quetta'];
const scalePattern=/kilo|mega|giga|tera|peta|(?<!h)exa|zetta|yotta|ronna|quetta/g;
const limit=1000n**BigInt(scales.length);
export function multiplier(value){
 if(typeof value!=='bigint'&&!Number.isSafeInteger(value))return null;
 let n=BigInt(value);
 if(n<1n||n>=limit)return null;
 if(n<=9999n)return standard(Number(n));
 let word='';
 for(let i=0;n;i++,n/=1000n){
  const part=Number(n%1000n);
  if(part)word=(i===0&&part===1?'mono':standard(part))+scales[i]+word;
 }
 return word;
}

const counts=new Map([['mono',1],['hecto',100],['kilo',1000]]);
for(let n=1;n<=9999;n++)counts.set(standard(n),n);
// Structural templates for individual coordination centres must never
// enumerate all possible prefixes or expand a huge coefficient.
export const smallCount=word=>counts.get(word)??null;
export function readMultiplier(word){
 if(typeof word!=='string')return null;
 const small=counts.get(word);
 if(small)return BigInt(small);
 let total=0n,last=scales.length,pos=0;
 for(const m of word.matchAll(scalePattern)){
  const level=scales.indexOf(m[0]),coeff=counts.get(word.slice(pos,m.index));
  if(level>=last||!coeff||coeff>=1000)return null;
  total+=BigInt(coeff)*1000n**BigInt(level);
  pos=m.index+m[0].length;
  last=level;
 }
 if(!pos)return null;
 if(pos===word.length)return total;
 const rest=counts.get(word.slice(pos));
 return rest&&rest<1000?total+BigInt(rest):null;
}

// An element count describes an inventory only. Never infer a chain,
// oxygen pairs or implicit hydrogen from a multiplying prefix.
export function repeatedElement(input,{elements,isotopes,unknownMass},atomicWeight){
 if(typeof input!=='string')return null;
 const text=input.trim().toLowerCase().replace(/[‐‑–−]/g,'-');
 if(!/^[a-z][a-z ()-]*$/.test(text))return null;
 const name=text.replace(/[\s-]+/g,'');
 for(const entry of [...elements,...isotopes]){
  for(const atomName of [entry.name,...entry.aliases||[]]){
   const suffix=name.endsWith('('+atomName+')')?'('+atomName+')':atomName;
   if(!name.endsWith(suffix)||name===suffix)continue;
   const prefix=name.slice(0,-suffix.length),kis=prefix.endsWith('kis');
   const n=readMultiplier(kis?prefix.slice(0,-3):prefix);
   // Keep ordinary molecule names, including dioxygen, on the graph path.
   if(!n||n<4n||(!kis&&n<100n))continue;
   const {number,mass}=entry;
   const symbol=elements[number-1].symbol,token='['+(mass||'')+symbol+']';
   const amw=unknownMass(number,mass)?null:atomicWeight(token);
   const count=String(n);
   return {
    systematicName:multiplier(n)+(kis?'kis':'')+entry.name,
    systematicNameSource:'PrivChem element count · bonds unspecified',
    formula:symbol+count,
    compact:{element:entry.name,number,isotope:mass||0,atoms:count,heavyAtoms:number===1?'0':count,
     notation:count+' × '+token,weight:Number.isFinite(amw)&&amw>0?amw*Number(n):null}
   };
  }
 }
 return null;
}

const stem=n=>multiplier(n).replace(/[ao]$/,'');
function readStem(part){
 // Accept full prefixes (megaane, kiloane) and elided stems (megane, kilane).
 for(const ending of ['a','o','']){
  const n=readMultiplier(part+ending);
  if(n>=31n)return n;
 }
 return null;
}
const groups={bromo:'Br',chloro:'Cl',fluoro:'F',iodo:'I',methyl:'C'};
const mass={C:12.011,H:1.008,F:18.998403,Cl:35.45,Br:79.904,I:126.90447};
const sign=order=>order===3?'#':order===2?'=':'';
const positions=text=>text.split(',').map(x=>BigInt(x));
const ascending=(a,b)=>a<b?-1:a>b?1:0;

// Parse a sparse description before allocating any per-atom arrays. An
// alternating chain and a fully substituted ring each use a single rule.
export function largeStructure(input){
 if(typeof input!=='string')return null;
 let text=input.trim().toLowerCase().replace(/[‐‑–−]/g,'-').replace(/\s+/g,'');
 if(!/(?:ane|ene|yne)$/.test(text))return null;
 const subs=[];
 while(text){
  const m=text.match(/^(?:(\d+(?:,\d+)*)-)?([a-z]*?)(bromo|chloro|fluoro|iodo|methyl)-?/);
  if(!m)break;
  const count=readMultiplier(m[2]);
  if(!count)return null;
  subs.push({at:m[1]?positions(m[1]):null,count,symbol:groups[m[3]],label:m[3]});
  text=text.slice(m[0].length);
 }
 const mixed=text.match(/en-(\d+(?:,\d+)*)-([a-z]{0,384})yne$/);
 if(mixed)text=text.slice(0,mixed.index)+'ene';
 const m=text.match(/^(?:(\d+(?:,\d+)*)-)?(cyclo)?([a-z]{1,384}?)(ane|(?:-(\d+(?:,\d+)*)-)?([a-z]{0,384}?)(ene|yne))$/);
 if(!m)return null;
 const ring=!!m[2],notes=[],unsaturated=[];
 let n;
 if(m[4]==='ane'){
  if(m[1])return null;
  n=readStem(m[3]);
 }else{
  if(m[1]&&m[5])return null;
  const body=m[3]+(m[5]?'':m[6]);
  for(let k=body.length;k>=1;k--){
   // In "megadiene" the di describes two bonds. A 1,000,002-carbon
   // monoene instead has an explicit locant, e.g. megadi-1-ene.
   if(!m[5]&&k===body.length&&/(?:mega|giga|tera|peta|exa|zetta|yotta|ronna|quetta|kilo)(?:di|tri|tetra|penta|hexa|hepta|octa|nona)$/.test(body))continue;
   const count=readMultiplier(m[5]?m[6]:body.slice(k));
   if(!count)continue;
   n=readStem(body.slice(0,k));
   if(n){
    const loc=m[1]||m[5];
    unsaturated.push({order:m[7]==='ene'?2:3,count,at:loc?positions(loc):null});
    break;
   }
   if(m[5])break;
  }
 }
 if(!n)return null;
 if(mixed)unsaturated.push({order:3,count:readMultiplier(mixed[2]),at:positions(mixed[1])});
 const edges=ring?n:n-1n,orders=new Map(),extra=new Map();
 let alternating=0,heavy=n;
 function add(i,amount){extra.set(i,(extra.get(i)||0)+amount);}
 for(const bond of unsaturated){
  const {count,order}=bond;
  if(!count||count>edges)return null;
  if(!bond.at){
   if(count===1n){
    bond.at=[1n];
    if(!ring)notes.push('The multiple bond starts at carbon 1 because no position was given.');
   }else if(count*2n===n&&unsaturated.length===1){
    alternating=order;
    notes.push('Assumed alternating single and multiple bonds.');
    continue;
   }else return null;
  }
  if(BigInt(bond.at.length)!==count)return null;
  for(const i of bond.at){
   if(i<1n||i>edges||orders.has(i))return null;
   orders.set(i,order);
   add(i,order-1);add(i===n?1n:i+1n,order-1);
  }
 }
 const uniform=[];
 for(const group of subs){
  const {count,symbol,label}=group;
  heavy+=count;
  if(!group.at){
   if(ring&&count===n){
    uniform.push(symbol);
    notes.push('Placed one '+label+' group on each ring carbon.');
    continue;
   }
   if(ring&&count===1n&&subs.length===1&&!unsaturated.length)group.at=[1n];
   else return null;
  }
  if(BigInt(group.at.length)!==count)return null;
  for(const i of group.at){
   if(i<1n||i>n)return null;
   add(i,1);
  }
 }
 const base=2+uniform.length+(alternating?alternating-1:0);
 if(base>4)return null;
 for(const [i,used] of extra)if(base+used-(!ring&&(i===1n||i===n)?1:0)>4)return null;

 // Larger imports stay in repeat notation. Actual sketches/SMILES are
 // still named from their connectivity regardless of this preview budget.
 if(heavy>30000n)return compactStructure(n,ring,subs,unsaturated,notes);
 const bonds=Array.from({length:Number(edges)},(_,i)=>alternating&&i%2===0?alternating:1);
 for(const [i,order] of orders)bonds[Number(i)-1]=order;
 const branches=Array.from({length:Number(n)},()=>uniform.slice());
 for(const {at,symbol} of subs)if(at)for(const i of at)branches[Number(i)-1].push(symbol);
 const smiles=writeGraph({branches,bonds},ring);
 if(!smiles)return null;
 return notes.length?{smiles,note:notes.join(' ')}:{smiles};
}

function compactStructure(n,ring,subs,unsaturated,notes){
 const totals={C:n,H:2n*n+(ring?0n:2n),Br:0n,Cl:0n,F:0n,I:0n};
 const prefix=[];
 for(const {at,count,label,symbol} of subs){
  totals[symbol]+=count;
  totals.H+=symbol==='C'?2n*count:-count;
  prefix.push((at?at.sort(ascending).join(',')+'-':'')+multiplier(count)+label);
 }
 let name=prefix.join('-')+(ring?'cyclo':'')+stem(n);
 if(!unsaturated.length)name+='ane';
 if(unsaturated[0]?.count>1n)name+=multiplier(n).slice(-1);
 for(const {order,count,at} of unsaturated){
  totals.H-=2n*count*BigInt(order-1);
  if(at&&!(ring&&!subs.length&&unsaturated.length===1&&count===1n&&n%1000n===0n)){
   if(!ring&&!subs.length&&unsaturated.length===1&&count===1n&&at[0]>n/2n)at[0]=n-at[0];
   name+='-'+at.sort(ascending).join(',')+'-';
  }
  name+=multiplier(count)+(order===3?'yne':unsaturated.length>1?'en':'ene');
 }
 let formula='',weight=0,atoms=0n;
 for(const [s,count] of Object.entries(totals))if(count){
  formula+=s+(count===1n?'':count);
  weight+=Number(count)*mass[s];
  atoms+=count;
 }
 let notation=(ring?'Ring':'Chain')+' of '+n+' carbons';
 if(!unsaturated.length&&subs.every(g=>!g.at)){
  const unit=subs.length?'C'+(subs.length===1?'H':'')+subs.map(g=>'('+(g.symbol==='C'?'CH3':g.symbol)+')').join(''):'CH2';
  notation=ring?'cyclo-['+unit+']'+n:'CH3–(CH2)'+(n-2n)+'–CH3';
 }else{
  for(const g of subs)notation+=' · '+g.count+' '+g.label+(g.count===1n?' group':' groups');
  for(const b of unsaturated)notation+=' · '+b.count+(b.order===2?' double':' triple')+(b.count===1n?' bond':' bonds');
 }
 // Decimal strings preserve counts through structured cloning and JSON.
 return {systematicName:name,systematicNameSource:'PrivChem large-number extension',formula,
  compact:{backbone:String(n),carbons:String(totals.C),hydrogens:String(totals.H),atoms:String(atoms),
   heavyAtoms:String(atoms-totals.H),ring,notation,weight},note:notes.join(' ')};
}

function writeGraph({branches,bonds:orders},ring){
 const n=branches.length;
 let smiles='';
 for(let i=0;i<n;i++){
  const left=i?orders[i-1]:ring?orders.at(-1):0,right=orders[i]||0;
  if(left+right+branches[i].length>4)return null;
  smiles+='C';
  if(ring&&i===0)smiles+='1';
  if(ring&&i===n-1)smiles+=sign(right)+'1';
  for(const branch of branches[i])smiles+='('+branch+')';
  if(i<n-1)smiles+=sign(right);
 }
 return smiles;
}

// Decode the restricted graph iteratively. Recursing through a multi-thousand
// atom SMILES can exhaust the WebAssembly stack, including on a straight chain.
function readGraph(s){
 const atoms=[],stack=[];
 let current=-1,order=0,open=-1,closed=false,ringDigit,ringOrder;
 function edge(a,b,o){
  if(a<0||a===b||atoms[a].edges.some(e=>e.to===b))return false;
  for(const [id,to] of [[a,b],[b,a]]){
   const v=atoms[id];
   if((v.valence+=o)>(v.symbol==='C'?4:1))return false;
   v.edges.push({to,order:o});
  }
  return true;
 }
 for(let i=0;i<s.length;i++){
  const c=s[i];
  if(c==='('){
   if(current<0||order||s[i-1]==='(')return null;
   stack.push(current);
  }else if(c===')'){
   if(!stack.length||order||current===stack.at(-1))return null;
   current=stack.pop();
  }else if('=#-'.includes(c)){
   if(order||current<0)return null;
   order=c==='='?2:c==='#'?3:1;
  }else if(c>='0'&&c<='9'){
   if(closed||current<0||s[i-1]==='(')return null;
   if(open===-1){open=current;ringDigit=c;ringOrder=order;}
   else{
    if(c!==ringDigit||order&&ringOrder&&order!==ringOrder||!edge(current,open,order||ringOrder||1))return null;
    closed=true;
   }
   order=0;
  }else{
   const symbol=s.startsWith('Br',i)||s.startsWith('Cl',i)?s.slice(i,i+2):c;
   i+=symbol.length-1;
   if(!['C','F','Cl','Br','I'].includes(symbol))return null;
   const id=atoms.length;
   atoms.push({symbol,valence:0,edges:[]});
   if(id&&!edge(current,id,order||1))return null;
   current=id;order=0;
  }
 }
 if(order||stack.length||open>=0&&!closed)return null;
 return {atoms,ring:closed};
}

// On a monocycle, prune pendant vertices. For a chain, two breadth-first
// traversals find a longest carbon path, even if a branch comes first.
function backbone(atoms,ring){
 const path=[];
 if(ring){
  const degree=atoms.map(a=>a.edges.length),leaves=[];
  degree.forEach((d,i)=>{if(d===1)leaves.push(i);});
  for(const id of leaves)for(const {to} of atoms[id].edges)if(--degree[to]===1)leaves.push(to);
  let id=degree.findIndex(d=>d===2),prev=-1;
  if(id<0)return null;
  do{
   path.push(id);
   const next=atoms[id].edges.find(e=>e.to!==prev&&degree[e.to]===2);
   if(!next)return null;
   prev=id;id=next.to;
  }while(id!==path[0]);
 }else{
  const parent=new Int32Array(atoms.length);
  function end(start){
   const q=[start];parent[start]=-1;
   for(const id of q)for(const {to} of atoms[id].edges){
    if(to!==parent[id]&&atoms[to].symbol==='C'){parent[to]=id;q.push(to);}
   }
   return q.at(-1);
  }
  const start=atoms.findIndex(a=>a.symbol==='C');
  if(start<0)return null;
  for(let i=end(end(start));i!==-1;i=parent[i])path.push(i);
 }
 if(path.length<31)return null;
 const main=new Set(path),branches=[],bonds=[];
 for(let i=0;i<path.length;i++){
  const id=path[i],atom=atoms[id],side=[];
  for(const {to,order} of atom.edges){
   if(!main.has(to)){
    if(order!==1||atoms[to].edges.length!==1)return null;
    side.push(atoms[to].symbol);
   }else if(to===path[(i+1)%path.length])bonds.push(order);
  }
  branches.push(side);
 }
 return {branches,bonds};
}

// A smaller locant at the first difference wins. Compare counts at each
// position, choosing a maximal cyclic rotation. Tied rotations are precisely
// the periods of the sequence; only those remain eligible for the next rule.
function rotate(values,offset){return values.slice(offset).concat(values.slice(0,offset));}
function preferred(rows,ring){
 let offset=0,stride=1;
 const n=rows[0].length;
 if(ring)for(const row of rows){
  if(stride===n)break;
  const words=[];
  for(let i=0;i<n;i+=stride){
   let word='';
   for(let j=0;j<stride;j++)word+=row[(offset+i+j)%n];
   words.push(word);
  }
  const size=words.length;
  let a=0,b=1,k=0;
  while(a<size&&b<size&&k<size){
   const x=words[(a+k)%size],y=words[(b+k)%size];
   if(x===y){k++;continue;}
   if(x<y){a+=k+1;if(a===b)a++;}
   else{b+=k+1;if(a===b)b++;}
   k=0;
  }
  offset=(offset+Math.min(a,b)*stride)%n;
  const pi=new Int32Array(size);
  for(let i=1;i<size;i++){
   let j=pi[i-1];
   while(j&&words[j]!==words[i])j=pi[j-1];
   pi[i]=j+(words[i]===words[j]?1:0);
  }
  const period=size-pi[size-1];
  stride*=size%period?size:period;
 }
 return {offset,score:rows.map(r=>rotate(r,offset).join('')).join('')};
}
function orient({bonds,branches},ring){
 const n=branches.length;
 function trial(bs,gs){
  const rows=[[...bs.map(o=>+(o>1)),...ring?[]:[0]],[...bs.map(o=>+(o===2)),...ring?[]:[0]],gs.map(g=>g.length)];
  for(const sym of Object.values(groups))rows.push(gs.map(g=>g.filter(a=>a===sym).length));
  const {offset,score}=preferred(rows,ring);
  return {score,bonds:rotate(bs,offset),branches:rotate(gs,offset)};
 }
 const a=trial(bonds,branches);
 const b=trial(ring?rotate(bonds.slice().reverse(),1):bonds.slice().reverse(),branches.slice().reverse());
 return a.score>=b.score?a:b;
}
function nameOf({bonds,branches},ring){
 const n=branches.length,prefix=[];
 const ene=[],yne=[];
 bonds.forEach((o,i)=>{if(o===2)ene.push(i+1);if(o===3)yne.push(i+1);});
 for(const [label,symbol] of Object.entries(groups)){
  const loc=[];
  branches.forEach((g,i)=>{for(const s of g)if(s===symbol)loc.push(i+1);});
  if(!loc.length)continue;
  const multi=multiplier(loc.length);
  if(multi===null)return null;
  prefix.push(loc.join(',')+'-'+multi+label);
 }
 let parent=(ring?'cyclo':'')+stem(n);
 if(!ene.length&&!yne.length)parent+='ane';
 else{
  if((ene.length||yne.length)>1)parent+=multiplier(n).slice(-1);
  const simple=ring&&!prefix.length&&ene.length+yne.length===1;
  if(ene.length)parent+=(simple?'':'-'+ene.join(',')+'-')+multiplier(ene.length)+(yne.length?'en':'ene');
  if(yne.length)parent+=(simple?'':'-'+yne.join(',')+'-')+multiplier(yne.length)+'yne';
 }
 return prefix.join('-')+parent;
}
export function largeInfo(smiles){
 if(typeof smiles!=='string'||smiles.length<31||/[^CFlBrI=\-#()0-9]/.test(smiles))return null;
 const graph=readGraph(smiles);
 if(!graph)return null;
 const {atoms,ring}=graph,chain=backbone(atoms,ring);
 if(!chain)return null;
 const {bonds,branches}=orient(chain,ring);
 const name=nameOf({bonds,branches},ring);
 if(!name)return null;
 const counts={C:0,H:0,Br:0,Cl:0,F:0,I:0};
 for(const a of atoms){
  counts[a.symbol]++;
  if(a.symbol==='C')counts.H+=4-a.valence;
 }
 let formula='',weight=0;
 for(const [s,count] of Object.entries(counts))if(count){
  formula+=s+(count===1?'':count);
  weight+=count*mass[s];
 }
 return {smiles,name,formula,weight,atoms:atoms.length+counts.H,heavyAtoms:atoms.length,
  charge:0,isotopes:[],rings:+ring,carbons:counts.C,hydrogens:counts.H,ring,bonds,branches};
}
export function largeName(rd,smiles){
 return largeInfo(smiles)?.name??null;
}

// Use the shorthand for a display title only when every position occurs
// exactly once. Keep the full calculated name available for copying.
export function shortRingTitle(name){
 const match=name?.match(/^(\d+(?:,\d+)+)-([a-z]*?)(bromo|chloro|fluoro|iodo|methyl)cyclo([a-z]+)ane$/);
 if(!match)return name;
 const n=readStem(match[4]),at=positions(match[1]);
 if(!n||readMultiplier(match[2])!==n||BigInt(at.length)!==n||!at.every((x,i)=>x===BigInt(i+1)))return name;
 return name.slice(match[1].length+1);
}

// Never discard annotations or a disconnected part when converting an edit.
// Connectedness and edge count also ensure backbone sees a tree or a unicycle.
export function largeSketchSmiles({atoms,bonds}){
 const n=atoms.length;
 if(n<31||bonds.length<n-1||bonds.length>n)return null;
 const graph=[];
 for(const atom of atoms){
  if(atom.charge||atom.kind||atom.mass||atom.rad||atom.radical||atom.isotope||atom.isotopeName||
   !['C','F','Cl','Br','I'].includes(atom.symbol))return null;
  graph.push({symbol:atom.symbol,valence:0,edges:[]});
 }
 for(const {a,b,order,style} of bonds){
  if(a===b||!Number.isInteger(a)||!Number.isInteger(b)||!graph[a]||!graph[b]||style||
    ![1,2,3].includes(order)||graph[a].edges.some(e=>e.to===b))return null;
  for(const [id,to] of [[a,b],[b,a]]){
   const v=graph[id];
   if((v.valence+=order)>(v.symbol==='C'?4:1))return null;
   v.edges.push({to,order});
  }
 }
 const seen=new Set([0]);
 for(const id of seen)for(const edge of graph[id].edges)seen.add(edge.to);
 if(seen.size!==n)return null;
 const ring=bonds.length===n,chain=backbone(graph,ring);
 if(!chain)return null;
 const sorted=orient(chain,ring);
 return nameOf(sorted,ring)?writeGraph(sorted,ring):null;
}
