import assert from 'node:assert/strict';
import particles,{rays,particleByName} from '../data/particles.js';
import {particleEntries,lightEntries} from '../data/research-catalog.js?v=1';
import {photonAt} from '../data/photons.js';
import {normalizeNames,plainTerminology} from '../name-spelling.js';
import {recordMatcher} from '../record-match.js';
import {createdRecords} from '../local-records.js';
assert.equal(new Set(particles.map(p=>p.id)).size,particles.length);
assert.equal(new Set(particles.map(p=>p.name)).size,particles.length);
assert.ok(rays.length>=709);
assert.ok(particleEntries.length>=420);
assert.ok(lightEntries.length>=468);
const symbolKey=s=>s.normalize('NFKC').toLowerCase();
const counts=new Map();
for(const p of particles){
 const key=symbolKey(p.symbol);
 counts.set(key,(counts.get(key)||0)+1);
}
for(const entry of [...particleEntries,...lightEntries]){
 assert.equal(particleByName(entry.name),entry,entry.name);
 assert.equal(rays.includes(entry),lightEntries.includes(entry),entry.name);
 assert.ok(entry.description,entry.name);
 if(entry.reference)assert.equal(new URL(entry.reference).protocol,'https:',entry.name);
 assert.equal(counts.get(symbolKey(entry.symbol)),1,entry.symbol);
 for(const alias of entry.aliases)assert.equal(particleByName(alias),entry,alias);
}
for(const source of ['newtonium','wisterium','neptunium','rutherfordium']){
 const ray=particleByName(source+' rays');
 assert.equal(ray.id,source+'-ray');
 assert.ok(rays.includes(ray));
 assert.equal(counts.get(symbolKey(ray.symbol)),1);
 for(const alias of ray.aliases)assert.equal(particleByName(alias),ray,alias);
}
assert.equal(particleByName('wisterium'),undefined);
assert.equal(particleByName('tetron').id,'tetron');
assert.equal(particleByName('suris tetron').id,'suris-tetron');
assert.equal(particleByName('photoelectrons').id,'photoelectric-ray');
assert.equal(particleByName('planck radiation').id,'planck-ray');
assert.equal(particleByName('whitleron').name,'whistleron');
for(const [alias,id] of [['nonabelion','non-abelian-anyon'],['vibropolariton','vibrational-polariton'],
 ['fluctuon','ferron'],['s-rays','sagnac-ray'],['quintexcitons','pentaexciton']]){
 assert.equal(particleByName(alias)?.id,id,alias);
}
for(const name of ['anchoron','binaron','celeston','spectron','simulton','similariton','propagon','collexon','axiflavon']){
 const p=particleByName(name);
 assert.equal(p.name,name);
 assert.equal(particleByName(name+'s'),p);
 assert.equal(particles.filter(q=>q.symbol===p.symbol).length,1);
 assert.ok(p.description);
 assert.equal(rays.includes(p),['spectron','simulton','similariton'].includes(name));
}
for(const name of ['anchoron','binaron','celeston']){
 const p=particleByName(name);
 assert.equal(p.category,'PrivChem particle');
 assert.equal(p.chargeThirds,undefined);
}
for(const p of particles){
 assert.equal(particleByName(p.name),p);
 assert.ok(p.symbol&&p.category&&p.id,p.name);
}
for(const term of ['neglecton','Neglectons','neglecton anyon']){
 const p=particleByName(term);
 assert.equal(p.id,'neglecton');
 assert.match(p.description,/theoretical anyon/i);
 assert.equal(p.chargeThirds,undefined);
}
for(const term of ['N(1440)','roper resonance','nucleon 1440'])assert.equal(particleByName(term).id,'res-nucleon-1440');
for(const term of ['hydrogen','K+','He'])assert.equal(particleByName(term),undefined);
assert.equal(particleByName('five-body exciton').name,'quinton');
assert.ok(rays.includes(particleByName('hawking radiation')));
assert.ok(!rays.includes(particleByName('neglecton')));
for(const entry of particles)assert.equal(entry.name,plainTerminology(entry.name),entry.name);
assert.equal(plainTerminology('Ro\u0308ntgen;RÖNTGEN;moiré;čerenkov;Å;γ∞'),'Roentgen;ROENTGEN;moire;cerenkov;Å;γ∞');
for(const [id,symbol] of [['orpiment-ray','Opʳ'],['gyge-ray','Gyʳ']]){
 const ray=rays.find(p=>p.id===id);
 assert.ok(particles.includes(ray));
 assert.equal(ray.name,id.replace('-',' ')+'s');
 assert.deepEqual(particles.filter(p=>p.symbol===symbol),[ray]);
}
const rows=[];
for(const [kind,prior,current] of [
 ['plucker-ray','plücker rays','plucker rays'],
 ['infrarontgen-ray','infraröntgen rays','infraroentgen rays']
]){
 const ray=rays.find(e=>e.id===kind);
 assert.equal(ray.name,current);
 assert.ok(ray.aliases.includes(prior));
 assert.ok(recordMatcher(prior)({name:current}));
 assert.ok(recordMatcher(current)({name:prior}));
 const diagram={atoms:[],bonds:[],particles:[{id:1,x:0,y:0,kind,name:prior,symbol:ray.symbol}]};
 for(const name of [prior,'Mon étoile'])rows.push({local:rows.length+1,creatorId:'owner',diagram,name,componentName:prior,aliases:[prior]});
}
const store=new Map([['privchem.created',JSON.stringify(rows)],['privchem.creatorId','owner']]);
globalThis.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
const drafts=createdRecords();
for(const [i,r] of drafts.entries()){
 const expected=i<2?'plucker rays':'infraroentgen rays';
 assert.equal(r.diagram.particles[0].name,expected);
 assert.equal(r.particleComposition,expected);
 assert.equal(r.componentName,expected);
 assert.equal(r.name,i%2?'Mon étoile':expected);
 assert.deepEqual(r.aliases,[expected]);
}
assert.deepEqual(createdRecords(),drafts);
for(const name of ['infrared light','ultraviolet light','caloric rays','n-rays','cosmic rays','planck rays']){
 assert.ok(rays.find(p=>p.name===name&&p.symbol&&p.category),name);
}
for(const [n,unit,band] of [[300,'nm','ultraviolet light'],[10,'µm','infrared light']]){
 const p=photonAt(n,unit);
 assert.equal(p.name,band);
 const old=p.name.replace(' light',' rays')+' ('+n+' '+unit+')';
 const record={name:'A custom title',componentName:old,diagram:{particles:[p]}};
 assert.equal(normalizeNames(record),true);
 assert.equal(record.name,'A custom title');
 assert.equal(record.componentName,p.name);
}
const fallback={name:'A custom title',formula:'C31H64',componentName:'31 × carbon · 64 × hydrogen'};
assert.ok(normalizeNames(fallback));
assert.equal(fallback.componentName,undefined);
assert.equal(fallback.name,'A custom title');
console.log('Ray labels, IDs and existing draft upgrade checks passed');
