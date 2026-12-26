import {multiplier} from './numbers.js';

// Backward-compatible imports for the older, shortened names.
// IUPAC-IUB corrinoid nomenclature, sections 3, 8, 9, 13 and 15.
// https://iupac.qmul.ac.uk/misc/B12.html
// https://pubmed.ncbi.nlm.nih.gov/11666187/
// The connected form of methylcobalamin (ChEBI 28115) has InChIKey
// JEWJRMKHSMTXPP-WZHZPDAFSA-L. Preserve its explicit Co bonds and charges.
// f is the nucleotide tether. The other six amides can be N-substituted.
const scaffold='[C@H]12[C@H](CC(N{g})=O)[C@@]3(C)CCC(=O)NC[C@@H](C)OP(=O)([O-])'+
 'O[C@H]4[C@@H](O)[C@H](O[C@@H]4CO)n4c[n+](c5cc(C)c(C)cc54)[Co-3]456{axial}'+
 'N1C3=C(C)C1=[N+]4C(=CC3=[N+]5C(=C(C)C4=[N+]6[C@]2(C)[C@@](C)(CC(N{a})=O)'+
 '[C@@H]4CCC(N{b})=O)[C@@](C)(CC(N{c})=O)[C@@H]3CCC(N{d})=O)C(C)(C)[C@@H]1CCC(=O)N{e}';
const parent='Coα-[α-(5,6-dimethylbenzimidazolyl)]-Coβ-';
const unspecified=' (stereochemistry unspecified)';
const key=s=>s.trim().toLowerCase().replace(/[‐‑–−]/g,'-').replaceAll('alpha','α').replaceAll('beta','β');
function build(groups,flat=false){
 const s=scaffold.replace(/\{([a-z]+)\}/g,(_,site)=>groups.has(site)?'('+groups.get(site)+')':'');
 return flat?s.replaceAll('@',''):s;
}

// Read each chain outwards from its attachment. The reverse dictionary is
// also used by name import, so every displayed ligand must be reconstructible.
const stems='meth eth prop but pent hex hept oct non dec undec dodec tridec tetradec pentadec hexadec heptadec octadec nonadec icos'.split(' ');
const axial=new Map([['C#N','cyano'],['O','hydroxo'],['F','fluoro'],['Cl','chloro'],['Br','bromo'],['I','iodo']]);
const branches=new Map();
for(const [i,stem] of stems.entries()){
 const n=i+1,chain='C'.repeat(n),alkyl=stem+'yl';
 axial.set(chain,alkyl);
 branches.set(chain,alkyl);
 for(const [end,prefix] of [['O','hydroxy'],['N','amino'],['S','sulfanyl'],['F','fluoro'],['Cl','chloro'],['Br','bromo'],['I','iodo']]){
  branches.set(chain+end,(n===1?'':n+'-')+prefix+alkyl);
 }
 for(const [j,other] of stems.entries()){
  const m=j+1,ether=chain+'O'+'C'.repeat(m);
  const at=n===1?'':n+'-';
  branches.set(ether,at+other+'oxy'+alkyl);
  for(const [end,prefix] of [['O','hydroxy'],['N','amino']]){
   const distal=(m===1?'':m+'-')+prefix+other+'oxy';
   branches.set(ether+end,at+'('+distal+')'+alkyl);
  }
 }
}
const reverse=map=>new Map([...map].map(([code,name])=>[name,code]));
const ligands=reverse(axial),substituents=reverse(branches);
const ligandSuffixes=[...ligands.keys()].sort((a,b)=>b.length-a.length);

export function corrinoidSmiles(input){
 let name=key(input);
 if(name==='mecobalamin')name='methylcobalamin';
 const flat=name.endsWith(unspecified);
 if(flat)name=name.slice(0,-unspecified.length);
 const groups=new Map();
 if(name.endsWith('cobalamin')){
  // Accept the shorter retained name as well as the full cobamide name.
  const base=name.slice(0,-'cobalamin'.length);
  const ligand=ligandSuffixes.find(part=>base.endsWith(part));
  if(!ligand)return null;
  groups.set('axial',ligands.get(ligand));
  name=base.slice(0,-ligand.length);
 }else{
  if(!name.startsWith(key(parent))||!name.endsWith('cobamide')||flat)return null;
  const tail=name.slice(parent.length,-'cobamide'.length);
  if(tail.endsWith('-'))return null;
  const [ligand,...rest]=tail.split('-');
  if(!ligands.has(ligand))return null;
  groups.set('axial',ligands.get(ligand));
  name=rest.join('-');
 }
 if(name){
  for(const part of name.split(/-(?=[abcdeg]-n-)/)){
   const m=part.match(/^([abcdeg])-n-(?:\[([a-z0-9()-]+)\]|([a-z]+))$/);
   if(!m||groups.has(m[1]))return null;
   const chain=substituents.get(m[2]||m[3]);
   if(!chain)return null;
   groups.set(m[1],chain);
  }
 }
 return build(groups,flat);
}

// Number the bonded ring system (including the Co–N bonds) independently
// of SMILES traversal. Atom map numbers are skeletal locants. Zeros are the
// two fixed carbonyl/phosphoryl oxygens and the negatively charged O at 15.
// https://hmdb.ca/metabolites/HMDB0002274
// https://iupac.qmul.ac.uk/vonBaeyer/vb6.html
const ring='[Co-3:1]1234[n+:2]5[c:3]6[c:4][c:5][c:6][c:7][c:8]6[n:9]([c:47]5)'+
 '[C:10]5[O:11][C:12][C:13]([C:46]5)[O:14][P:15](=[O:0])([O-:0])[O:16][C:17][C:18][N:19]'+
 '[C:20](=[O:0])[C:21][C:22][C:23]5[C:24][C:25]6[N:26]4[C:27]5=[C:28][C:29](=[N+:44]27)'+
 '[C:30][C:31][C:32]7=[C:33][C:34](=[N+:45]37)[C:35][C:36][C:37]7=[C:38][C:39](=[N+:43]18)[C:40][C:41][C:42]68';
const locants=Array.from(ring.matchAll(/:(\d+)\]/g),m=>Number(m[1]));
const ringName='11,14,16-trioxa-2λ⁵,9,19,26,43λ⁵,44λ⁵,45λ⁵-heptaaza-15λ⁵-phospha-1-cobaltadodecacyclo'+
 '[27.14.1.1^1,34.1^2,9.1^10,13.0^1,26.0^3,8.0^23,27.0^25,42.0^32,44.0^39,43.0^37,45]'+
 'heptatetraconta-2(47),3,5,7,27,29(44),32,34(45),37,39(43)-decaene-2,43,44,45-tetrakis(ylium)-1,1,1-triuid-15-olate';

function prefix(code){
 if(!code)return null;
 if(code==='O')return 'hydroxy';
 const amide=code.match(/^(C{2,3})\(=O\)N(.*)$/);
 if(!amide)return branches.get(code)||axial.get(code);
 const n=amide[1].length;
 if(!amide[2])return n===2?'carbamoylmethyl':'2-carbamoylethyl';
 const tail=branches.get(amide[2]);
 if(!tail)return null;
 const amino=tail.includes('(')?'['+tail+'amino]':'('+tail+'amino)';
 return n+'-'+amino+'-'+n+'-oxo'+(n===2?'ethyl':'propyl');
}

const simplePrefixes=new Set([...axial.values(),'hydroxy','oxo']);
function formatGroup([word,positions]){
 const n=positions.length,at=positions.sort((a,b)=>a-b).join(',')+'-';
 if(simplePrefixes.has(word))return at+multiplier(n)+word;
 const mult=['','','bis','tris','tetrakis','pentakis','hexakis'][n];
 if(mult===undefined)return null;
 const wrapped=word.includes('[')&&n>1?'{'+word+'}':word.includes('(')?'['+word+']':'('+word+')';
 return at+mult+wrapped;
}

function systematicName(mol,match){
 const {defaults,molecules:[g]}=JSON.parse(mol.get_json());
 const links=g.atoms.map(()=>[]);
 for(const {atoms:[a,b],bo=defaults.bond.bo} of g.bonds){
  links[a].push([b,bo]);links[b].push([a,bo]);
 }
 const core=new Set(match),seen=new Set(match);
 const symbols={6:'C',7:'N',8:'O',9:'F',16:'S',17:'Cl',35:'Br',53:'I'};
 const symbol=v=>symbols[g.atoms[v].z??defaults.atom.z];
 // Read substituents outwards, including the carbonyl on each amide arm.
 function side(prev,v,bo){
  let code='';
  for(;;){
   const el=symbol(v);
   if(!el||seen.has(v)||(bo!==1&&bo!==3))return null;
   seen.add(v);
   code+=(bo===3?'#':'')+el;
   let next=links[v].filter(([j])=>j!==prev);
   if(next.length===2&&el==='C'){
    const ox=next.find(([j,b])=>b===2&&symbol(j)==='O'&&links[j].length===1);
    if(!ox||seen.has(ox[0]))return null;
    seen.add(ox[0]);
    code+='(=O)';
    next=next.filter(e=>e!==ox);
   }
   if(!next.length)return code;
   if(next.length!==1)return null;
   prev=v;
   [v,bo]=next[0];
  }
 }
 const cip=new Map(JSON.parse(mol.get_stereo_tags()).CIP_atoms);
 const stereo=[],groups=new Map([['oxo',[15,20]]]);
 for(const [i,v] of match.entries()){
  const loc=locants[i];
  if(!loc)continue;
  const descriptor=cip.get(v);
  if(/^\([RS]\)$/.test(descriptor))stereo.push([loc,descriptor[1]]);
  for(const [j,bo] of links[v]){
   if(core.has(j))continue;
   const word=prefix(side(v,j,bo));
   if(!word)return null;
   if(!groups.has(word))groups.set(word,[]);
   groups.get(word).push(loc);
  }
 }
 if(seen.size!==g.atoms.length)return null;
 const alpha=word=>word.replace(/[^a-z]/g,'');
 const parts=[...groups].sort(([a],[b])=>alpha(a).localeCompare(alpha(b),'en')).map(formatGroup);
 if(parts.includes(null))return null;
 const descriptors=stereo.sort(([a],[b])=>a-b).map(([at,rs])=>at+rs);
 return (descriptors.length?'('+descriptors.join(',')+')-':'')+parts.join('-')+'-'+ringName;
}

export function corrinoidName(rd,smiles,parse){
 let mol,query,check;
 try{
  mol=rd.get_mol(smiles);
  if(!mol?.is_valid())return null;
  query=rd.get_qmol(ring);
  const match=JSON.parse(mol.get_substruct_match(query)).atoms;
  if(!match)return null;
  const name=systematicName(mol,match);
  // An independent OPSIN parse must reproduce the entire isomeric graph,
  // including the bonds at cobalt, charges, isotopes and specified stereo.
  const rebuilt=name&&parse(name);
  if(!rebuilt)return null;
  check=rd.get_mol(rebuilt);
  return check?.is_valid()&&check.get_smiles()===mol.get_smiles()?name:null;
 }finally{check?.delete();query?.delete();mol?.delete();}
}
