// Particle Data Group, 2026 summary tables. The numbers in names identify
// states. They are not measured masses or atomic mass numbers.
// https://pdg.lbl.gov/2026/tables/rpp2026-qtab-mesons.pdf
// https://pdg.lbl.gov/2026/tables/rpp2026-qtab-baryons.pdf
// https://pdg.lbl.gov/2026/tables/rpp2026-tab-mesons-other.pdf
// https://pdg.lbl.gov/2026/tables/rpp2026-tab-mesons-c-cbar.pdf
// The main catalog already includes the ground states, f0(980), X(3872),
// psi(2S), psi(3770), several upsilons and the doubly charmed tetraquark.
const states=[];
const otherNames={
  'f0 500':['sigma meson','sigma resonance'],
  'k0 star 700':['kappa meson','kappa resonance'],
  'nucleon 1440':['roper resonance','roper baryon'],
  'lambda 1405':['lambda star 1405'],
  'phi 2170':['y(2175)'],
  'psi2 3823':['psi(3823)','x(3823)'],
  'psi 4230':['y(4230)','y(4260)','psi(4260)'],
  'psi 4360':['y(4360)','x(4360)'],
  'psi 4660':['y(4660)','x(4660)'],
  'chi c1 4140':['x(4140)','y(4140)'],
  'chi c1 4274':['x(4274)'],
  'chi c0 3915':['x(3915)'],
  'chi c0 4500':['x(4500)'],
  'upsilon 10860':['upsilon(5s)'],
  'upsilon 11020':['upsilon(6s)'],
  'zc 3900':['tcc1(3900)','x(3900)'],
  'zc 4020':['tcc(4020)','x(4020)'],
  'zc 4430':['tcc1(4430)','x(4430)'],
  'zb 10610':['tbb1(10610)','x(10610)'],
  'zb 10650':['tbb1(10650)','x(10650)'],
  'x 6900':['tcccc(6900)'],
};

// The first list contains the PDG summary entries (three or four stars for
// baryons). The second contains less certain states. A label covering a
// multiplet has no single charge, so those entries omit chargeThirds.
function family(type,label,glyph,confirmed,candidates=[],chargeThirds){
  const ascii=label.replace(' star','*').replace(' prime',"'").replaceAll(' ','');
  function add(level,candidate){
    const tag=String(level).toLowerCase();
    const name=label+' '+tag;
    const aliases=new Set([ascii+'('+tag+')',glyph+'('+String(level)+')',...otherNames[name]||[]]);
    if(ascii.includes('*'))aliases.add(ascii.replace(/(\d)\*/,'*$1')+'('+tag+')');
    if(label==='nucleon')aliases.add('n('+tag+')');
    if(label==='pc'||label==='pcs')aliases.add('pentaquark '+tag);
    if(label==='zc'||label==='zb'||label==='zcs')aliases.add('z('+tag+')');
    states.push({
      id:'res-'+name.replaceAll(' ','-'),name,symbol:glyph+String(level),
      category:type+(candidate?' candidate':' resonance'),
      aliases:[...aliases],...(chargeThirds==null?{}:{chargeThirds})
    });
  }
  for(const level of confirmed)add(level,false);
  for(const level of candidates)add(level,true);
}

const meson=(...args)=>family('Meson',...args);
const baryon=(...args)=>family('Baryon',...args);
const exotic=(...args)=>family('Exotic hadron',...args);

// Light mesons, grouped by family and spin.
meson('f0','f₀',[500,1370,1500,1710,2020],[1810,2100,2200,2330,2470],0);
meson('f1','f₁',[1285,1420],[1510],0);
meson('f2','f₂',[1270,1565,1950,2010,2150,2300,2340],[1430,1640,1810,1910],0);
meson('f2 prime','f₂′',[1525],[],0);
meson('f4','f₄',[2050],[2300],0);
meson('f6','f₆',[],[2510],0);
meson('fj','fJ',[],[2220],0);
meson('a0','a₀',[980,1450],[1710,1950]);
meson('a1','a₁',[1260,1640]);
meson('a2','a₂',[1320,1700]);
meson('a4','a₄',[1970]);
meson('b1','b₁',[1235]);
meson('h1','h₁',[1170,1415],[1595],0);
meson('eta','η',[1295,1405,1475],[1760,2225,2370],0);
meson('eta1','η₁',[],[1855],0);
meson('eta2','η₂',[1645,1870],[],0);
meson('pi','π',[1300,1800]);
meson('pi1','π₁',[1600],[1400]);
meson('pi2','π₂',[1670,1880],[2005,2100]);
meson('rho','ρ',[1450,1700],[1570,1900,2150]);
meson('rho3','ρ₃',[1690],[1990,2250]);
meson('rho5','ρ₅',[],[2350]);
meson('omega','ω',[1420,1650],[2220],0);
meson('omega3','ω₃',[1670],[],0);
meson('phi','ϕ',[1680,2170],[],0);
meson('phi3','ϕ₃',[1850],[],0);
meson('x','X',[],[1750,1835,3940,4160,4350,4630]);

// Strange, charmed and bottom mesons.
meson('k','K',[1460],[1630,1830,3100]);
meson('k1','K₁',[1270,1400,1650]);
meson('k2','K₂',[1770,1820],[1580,2250]);
meson('k3','K₃',[],[2320]);
meson('k4','K₄',[],[2500]);
meson('k star','K*',[1410,1680]);
meson('k0 star','K₀*',[700,1430,1950]);
meson('k2 star','K₂*',[1430,1980]);
meson('k3 star','K₃*',[1780]);
meson('k4 star','K₄*',[2045]);
meson('k5 star','K₅*',[],[2380]);
meson('d0','D₀',[],[2550],0);
meson('d1','D₁',[2420]);
meson('d1','D₁',[2430],[],0);
meson('d2','D₂',[],[2740],0);
meson('d star','D*',[],[2640]);
meson('d0 star','D₀*',[2300]);
meson('d1 star','D₁*',[],[2600,2760],0);
meson('d2 star','D₂*',[2460]);
meson('d3 star','D₃*',[2750]);
meson('ds0','Ds₀',[],[2590],3);
meson('ds1','Ds₁',[2460,2536]);
meson('dsj','DsJ',[],[3040]);
meson('ds0 star','Ds₀*',[2317]);
meson('ds1 star','Ds₁*',[2700],[2860]);
meson('ds2 star','Ds₂*',[2573]);
meson('ds3 star','Ds₃*',[2860]);
meson('b1','B₁',[5721]);
meson('b2 star','B₂*',[5747]);
meson('bj star','BJ*',[],[5732]);
meson('bj','BJ',[5970],[5840]);
meson('bs1','Bs₁',[5830],[],0);
meson('bs2 star','Bs₂*',[5840],[],0);
meson('bsj','BsJ',[],[6063,6114],0);
meson('bsj star','BsJ*',[],[5850]);
meson('bc','Bc',['2S'],['1P']);

// Quarkonium and related neutral states.
meson('eta c','ηc',['2S'],[],0);
meson('psi','ψ',[4040,4160,4230,4360,4415,4660],[],0);
meson('psi2','ψ₂',[3823],[],0);
meson('psi3','ψ₃',[3842],[],0);
meson('chi c0','χc₀',[3915,4500],[3860,4700],0);
meson('chi c1','χc₁',[4140,4274],[4685],0);
meson('chi c2','χc₂',[3930],[],0);
meson('eta b','ηb',[],['2S'],0);
meson('h b','hb',['2P'],[],0);
meson('chi b0','χb₀',['2P'],[],0);
meson('chi b1','χb₁',['2P','3P'],[],0);
meson('chi b2','χb₂',['2P','3P'],[],0);
meson('upsilon','Υ',[10753,10860,11020],[],0);
meson('upsilon2','Υ₂',['1D'],[],0);

// Baryon resonances.
baryon('nucleon','N',[1440,1520,1535,1650,1675,1680,1700,1710,1720,1875,1880,1895,1900,2060,2100,2120,2190,2220,2250,2600],
  [1860,1990,2000,2040,2300,2570,2700]);
baryon('delta','Δ',[1600,1620,1700,1900,1905,1910,1920,1930,1950,2200,2420],
  [1750,1940,2000,2150,2300,2350,2390,2400,2750,2950]);
baryon('lambda','Λ',[1405,1520,1600,1670,1690,1800,1810,1820,1830,1890,2100,2110,2350],
  [1380,1710,2000,2050,2070,2080,2085,2325,2585],0);
baryon('sigma','Σ',[1385,1660,1670,1750,1775,1910,1915,2030],
  [1580,1620,1780,1880,1900,1940,2010,2070,2080,2100,2110,2230,2250,2455,2620,3000,3170]);
baryon('xi','Ξ',[1530,1690,1820,1950,2030],[1620,2120,2250,2370,2500]);
baryon('omega','Ω',[2012,2250],[2109,2380,2470],-3);
baryon('lambda c','Λc',[2595,2625,2860,2880,2940],[2765,2910],3);
baryon('sigma c','Σc',[2520,2800]);
baryon('xi c','Ξc',[2645,2790,2815,2970,3055,3080],[2882,2923,2930,3123]);
baryon('omega c','Ωc',[2770,3000,3050,3065,3090,3120,3185,3327],[],0);
baryon('lambda b','Λb',[5912,5920,6070,6146,6152],[],0);
baryon('sigma b','Σb',[6097]);
baryon('xi b prime','Ξb′',[5935],[],-3);
baryon('xi b','Ξb',[5945,6087,6095,6327,6333],[],0);
baryon('xi b','Ξb',[5955,6100],[],-3);
baryon('xi b','Ξb',[6227]);
baryon('omega b','Ωb',[6316,6330,6340,6350],[],-3);

// Familiar X, Z and P labels leave the internal structure open.
exotic('x','X',[6900],[6600,7100],0);
exotic('zc','Zc',[3900,4020]);
exotic('zc','Zc',[4430],[4050,4055,4100,4200,4240,4250],3);
exotic('zcs','Zcs',[],[4000]);
exotic('zcs','Zcs',[],[4220],3);
exotic('zb','Zb',[10610,10650]);
exotic('pc','Pc',[],[4312,4380,4440,4457],3);
exotic('pcs','Pcs',[],[4338,4459],0);

export default states;
