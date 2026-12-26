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
const order=Array.from(scaffold.matchAll(/N\{([a-g])\}/g),m=>m[1]);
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
const bracket=s=>/^[a-z]+$/.test(s)?s:'['+s+']';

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

function substitutions(mol,query){
 const match=JSON.parse(mol.get_substruct_match(query)).atoms;
 if(!match)return null;
 // Use the reference atom order, never that of the submitted SMILES.
 const ref=JSON.parse(query.get_json()).molecules[0].atoms;
 const sites=new Map();
 let count=0;
 for(const [i,a] of ref.entries()){
  if(a.z===27)sites.set(match[i],'axial');
  if(a.z===7&&a.impHs===2)sites.set(match[i],order[count++]);
 }
 if(count!==order.length||sites.size!==count+1)return null;
 const {defaults,molecules:[g]}=JSON.parse(mol.get_json());
 const links=g.atoms.map(()=>[]);
 for(const {atoms:[a,b],bo=defaults.bond.bo} of g.bonds){
  links[a].push([b,bo]);links[b].push([a,bo]);
 }
 const core=new Set(match),seen=new Set(match),groups=new Map();
 const symbols={6:'C',7:'N',8:'O',9:'F',16:'S',17:'Cl',35:'Br',53:'I'};
 for(const [start,site] of sites){
  let prev=start,code='';
  let next=links[prev].filter(([v])=>!core.has(v));
  while(next.length){
   if(next.length!==1)return null;
   const [[v,bo]]=next;
   const symbol=symbols[g.atoms[v].z??defaults.atom.z];
   if(!symbol||seen.has(v)||!(bo===1||bo===3))return null;
   seen.add(v);
   code+=(bo===3?'#':'')+symbol;
   next=links[v].filter(([j])=>j!==prev);
   prev=v;
  }
  if(!code&&site!=='axial')continue;
  const term=(site==='axial'?axial:branches).get(code);
  if(!term)return null;
  groups.set(site,term);
 }
 return seen.size===g.atoms.length?groups:null;
}

export function corrinoidName(rd,smiles){
 let mol,query,check;
 try{
  mol=rd.get_mol(smiles);
  if(!mol?.is_valid())return null;
  query=rd.get_mol(build(new Map()));
  const groups=substitutions(mol,query);
  if(!groups)return null;
  const ligand=groups.get('axial');
  const parts=[...'abcdeg'].filter(site=>groups.has(site))
   .map(site=>site+'-N-'+bracket(groups.get(site)));
  const expected=mol.get_smiles(),flat=!expected.includes('@');
  const name=flat?parts.join('-')+ligand+'cobalamin'+unspecified:
   parent+[ligand,...parts].join('-')+'cobamide';
  // A substructure match alone cannot establish stereo, isotope labels,
  // hydrogen counts or metal valence. Require exact isomeric graph equality.
  const rebuilt=corrinoidSmiles(name);
  if(!rebuilt)return null;
  check=rd.get_mol(rebuilt);
  if(!check?.is_valid()||check.get_smiles()!==expected)return null;
  return {name,flat};
 }finally{check?.delete();query?.delete();mol?.delete();}
}
