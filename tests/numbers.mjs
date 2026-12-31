import {strict as assert} from 'node:assert';
import {largeName,largeStructure,largeInfo,largeSketchSmiles,multiplier,readMultiplier,shortRingTitle} from '../numbers.js';
import {repeatedElement} from '../numbers.js';
import * as catalog from '../data/elements.js';
import {largeSketch,drawLarge} from '../large-layout.js';
const prefixes=new Set();
for(let n=1;n<=9999;n++)prefixes.add(multiplier(n));
assert.equal(prefixes.size,9999);
for(const [n,word] of [[100,'hecta'],[200,'dicta'],[300,'tricta'],[400,'tetracta'],[1000,'kilia'],[2000,'dilia'],[3000,'trilia']])assert.equal(multiplier(n),word);
for(const [name,formula] of [
 ['hectamethylcyclohectane','C200H400'],['hectane','C100H202'],['dictane','C200H402'],['trictane','C300H602'],['tetractane','C400H802'],
 ['kiliane','C1000H2002'],['dili-2-yne','C2000H3998'],['triliane','C3000H6002'],['cyclohectene','C100H198'],
 ['2,7-difluorohecta-1,4-diene','C100H196F2'],['1-bromo-2-chloro-5-methylcyclohectane','C101H200BrCl'],
 ['hect-1-en-4-yne','C100H196'],['hecta-1,5-dien-7,10-diyne','C100H190'],
 ['2-hectene','C100H200'],['cyclononaliane','C9000H18000'],[multiplier(9999)+'ne','C9999H20000']]){
 const result=largeStructure(name);
 assert(result,name);
 if(name==='hectamethylcyclohectane')assert.match(result.note,/one methyl/);
 const info=largeInfo(result.smiles);
 if(name==='hectamethylcyclohectane')assert.equal(shortRingTitle(info.name),name);
 assert.equal(info.formula,formula);
 const sketch=largeSketch(info);
 assert.equal(sketch.atoms.length,info.heavyAtoms);
 assert.equal(sketch.bonds.length,info.heavyAtoms-1+info.rings);
 for(const {a,b} of sketch.bonds){
  const p=sketch.atoms[a],q=sketch.atoms[b];
  assert(Math.abs(Math.hypot(p.x-q.x,p.y-q.y)-48)<.0001);
 }
 assert.equal(largeName(null,largeSketchSmiles(sketch)),info.name);
 assert.equal(largeName(null,largeStructure(info.name).smiles),info.name);
 const canvas={getContext:()=>new Proxy({},{get:()=>()=>{}}),setAttribute(){}};
 assert.equal(drawLarge(canvas,info),info);
 sketch.atoms[0].mass=13;
 assert.equal(largeSketchSmiles(sketch),null);
 console.log(name,formula,'ok');
}
for(const bad of ['100-hectene','hecta-1,2-diyne','1,1,1-trimethylcyclohectane','0-hectyne','hectamethylcyclodictane','hecta-1,2-triene'])assert.equal(largeStructure(bad),null,bad);

for(let n=1;n<=9999;n++)assert.equal(readMultiplier(multiplier(n)),BigInt(n));
for(const alias of ['kilane','kiloane','kiliane'])assert.equal(largeStructure(alias).smiles,'C'.repeat(1000));
assert.equal(largeStructure('kilomethylcyclokilane').smiles,largeStructure('kiliamethylcyclokiliane').smiles);
assert.equal(largeInfo('C'.repeat(10000)).name,'decakilane');
assert.equal(largeStructure('decakilane').smiles,'C'.repeat(10000));
assert.equal(largeInfo(largeStructure('decakil-3-yne').smiles).formula,'C10000H19998');
assert.equal(readMultiplier('hecto'),100n);
assert.equal(readMultiplier('dimegatrikilo'),2003000n);
assert.equal(readMultiplier('megagiga'),null);
assert.equal(multiplier(Number.MAX_SAFE_INTEGER+1),null);
for(const [i,scale] of ['mega','giga','tera','peta','exa','zetta','yotta','ronna','quetta'].entries()){
 const n=10n**BigInt(6+i*3);
 assert.equal(multiplier(n),scale);
 const name=scale+'ne',record=largeStructure(name);
 assert.equal(record.systematicName,name);
 assert.equal(record.formula,'C'+n+'H'+(2n*n+2n));
 assert.equal(record.smiles,undefined);
 assert.equal(JSON.parse(JSON.stringify(record)).compact.atoms,String(3n*n+2n));
 assert.equal(largeStructure('cyclo'+name).formula,'C'+n+'H'+(2n*n));
 assert.equal(largeStructure(scale+'methylcyclo'+name).formula,'C'+(2n*n)+'H'+(4n*n));
 assert.equal(largeStructure(scale+'-2-yne').formula,'C'+n+'H'+(2n*n-2n));
 for(const count of [n+1n,n+2n,n+3219n,n*999n+998n])assert.equal(readMultiplier(multiplier(count)),count);
}
for(const [input,formula] of [
 ['meg-1-en-4-yne','C1000000H1999996'],['mega-1,3-diene','C1000000H1999998'],
 ['1,4-dibromomegane','C1000000H2000000Br2'],['gigafluorocyclogigane','C1000000000H1000000000F1000000000'],
 ['cyclodimegamegaene','C2000000H2000000'],['megadi-1-ene','C1000002H2000004'],
 ['2,2-dimethylterane','C1000000000002H2000000000006']
]){
 const result=largeStructure(input);
 assert.equal(result?.formula,formula,input);
 assert.equal(largeStructure(result.systematicName).formula,formula,input);
}
for(const invalid of ['mega-1,2-diyne','megadiene','1,1,1-trimethylcyclomegane','1000000-megene',
 '1,1000001-dichloromegane','gigamethylcyclomegane','megachlorocyclomegyne','ter-1-en-1-yne',
 'quetta-9999999999999999999999999999999-ene','hexane','cyclohexaheptaene'])assert.equal(largeStructure(invalid),null,invalid);
console.log('Checked extended names, exact counts, compact structures and valence.');
for(const entry of [...catalog.elements,...catalog.isotopes]){
 const r=repeatedElement('megakis'+entry.name,catalog,()=>null);
 assert.equal(r.compact.element,entry.name);
 assert.equal(r.compact.number,entry.number);
 assert.equal(r.compact.isotope,entry.mass||0);
 assert.equal(r.compact.atoms,'1000000');
 assert.equal(r.compact.backbone,undefined);
}
for(const bad of ['oxygen','dioxygen','megakis','megakis(oxygen','mega(oxygen))','megakisoxygene','megakisoxygen;oxygen']){
 assert.equal(repeatedElement(bad,catalog,()=>null),null,bad);
}
