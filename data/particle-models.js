// Diagram abbreviations are local to PrivChem. Topological charge, model
// quantum numbers and hidden charges do not set the drawing's electric charge.
const models=[];
function group(category,rows){
  for(const [id,name,symbol,description,aliases=[],chargeThirds] of rows){
    models.push({id,name,symbol,category,description,aliases,
      ...(chargeThirds==null?{}:{chargeThirds})});
  }
}

// https://www.nature.com/articles/s41467-025-61342-8
// https://arxiv.org/abs/2509.02843
// https://arxiv.org/abs/1210.5477
// https://arxiv.org/abs/1305.7203
// https://arxiv.org/abs/1603.04427
group('Theoretical quasiparticle',[
  ['neglecton','neglecton','Nα','A theoretical anyon in an extended Ising model. The proposal studies what happens when Ising anyons move around a stationary neglecton.',['neglectons','neglecton anyon','non-semisimple Ising anyon']],
  ['metaplectic-anyon','metaplectic anyon','Aₘ','An anyon in a family of mathematical models that generalize Ising anyons.',['metaplectic anyons']],
  ['genon','genon','Gen','A proposed twist defect that connects layers of a topologically ordered system.',['genons','layer exchange defect']],
  ['twist-defect','twist defect','Tw','A defect that can change the type of an anyon that travels around it.',['anyon twist defect','twist defects']],
  ['parafermion-zero-mode','parafermion zero mode','PF₀','A localized mode in models that generalize Majorana zero modes.',['parafermion zero modes','parafermionic zero mode']],
]);

// https://arxiv.org/abs/1807.08490
// https://arxiv.org/abs/1601.03742
// https://arxiv.org/abs/1701.04456
// https://arxiv.org/abs/1806.08625
group('Topological excitation',[
  ['semion','semion','s⁺ⁱ','An anyon whose exchange phase is i.',['semions','semionic anyon']],
  ['antisemion','antisemion','s⁻ⁱ','An anyon with the conjugate exchange phase of a semion, minus i.',['anti-semion','anti semion','antisemions']],
  ['double-semion-boson','double semion boson','bₛ','The bosonic product of a semion and an antisemion in the double semion model.',['semion pair boson']],
  ['toric-code-charge','toric code charge','eₜ','The electric type of anyon in the toric code.',['electric anyon','e anyon','toric code e particle']],
  ['toric-code-flux','toric code flux','mₜ','The magnetic type of anyon in the toric code.',['magnetic anyon','m anyon','toric code m particle']],
  ['toric-code-fermion','toric code fermion','εₜ','The fermionic combination of the electric and magnetic anyons in the toric code.',['epsilon anyon','toric code epsilon']],
  ['chargeon','chargeon','Chₜ','An excitation with pure gauge charge in a quantum double model.',['chargeons','quantum double charge']],
  ['quantum-double-fluxon','quantum double fluxon','Flₜ','An excitation with pure gauge flux in a quantum double model.',['quantum double flux']],
  ['quantum-double-dyon','quantum double dyon','Dyₜ','An excitation carrying both flux and charge in a quantum double model.',['dyonic anyon']],
  ['lineon','lineon','Ln₁','An isolated excitation restricted to motion along a line in a fracton model.',['lineons','one-dimensional fracton excitation']],
  ['planon','planon','Pl₂','An excitation restricted to motion in a plane in a fracton model.',['planons','two-dimensional fracton excitation']],
  ['fracton-dipole','fracton dipole','Fr₂','A pair of fractons that can move together in some models even when each is immobile.',['fracton dipoles']],
]);

// https://arxiv.org/abs/0704.0570
// https://arxiv.org/abs/1711.01211
group('Quasiparticle or collective excitation',[
  ['laughlin-quasihole','laughlin quasihole','Lqh','A localized deficit of electron density carrying fractional charge in a Laughlin state.',['laughlin quasi-hole','laughlin quasiholes','laughlin anyon hole']],
  ['laughlin-quasielectron','laughlin quasielectron','Lqe','A localized excess of electron density carrying fractional charge in a Laughlin state.',['laughlin quasi-electron','laughlin quasielectrons']],
]);

// https://arxiv.org/abs/1609.03592
// https://arxiv.org/abs/1705.05189
// https://arxiv.org/abs/2204.00033
// https://arxiv.org/abs/2405.20061
// https://arxiv.org/abs/2406.18635
// https://arxiv.org/abs/1607.00374
group('Hypothetical dark sector',[
  ['dark-electron','dark electron','eᴰ','A proposed light constituent of dark atoms.',['dark electrons']],
  ['dark-proton','dark proton','pᴅ','A proposed heavy constituent of dark hydrogen.',['dark protons']],
  ['dark-hydrogen','dark hydrogen','Hᴅ','A model atom binding a dark proton to a dark electron.',['dark hydrogen atom']],
  ['dark-neutron','dark neutron','nᴅ','A hypothetical dark baryon analogous to a neutron.',['dark neutrons']],
  ['dark-neutrino','dark neutrino','νᴅ','A neutrino-like particle in a hidden sector.',['dark neutrinos']],
  ['dark-baryon','dark baryon','Bᴅ','A proposed baryon made of bound dark quarks.',['dark baryons']],
  ['dark-deuteron','dark deuteron','dᴅ','A proposed bound pair of dark nucleons.',['dark deuterons']],
  ['dark-pion','dark pion','πᴅ','A proposed pion-like meson in a dark sector.',['dark pions','dark pi meson']],
  ['dark-rho','dark rho meson','ρᴅ','A proposed vector meson that can decay into dark pions.',['dark rho','dark rhos']],
  ['dark-glueball','dark glueball','Gᴅ','A proposed bound state of dark gauge bosons.',['dark glueballs']],
  ['darkonium','darkonium','Dk₀','A proposed bound state of interacting dark matter particles.',['dark positronium']],
  // https://arxiv.org/abs/1907.06405
  // https://arxiv.org/abs/0911.4463
  ['mirror-electron','mirror electron','e′','A proposed electron counterpart in a mirror copy of the particle sector.',['mirror electrons']],
  ['mirror-proton','mirror proton','p′','The hypothetical proton of a mirror sector.',['mirror protons']],
  ['mirror-neutron','mirror neutron','n′','The hypothetical neutron of a mirror sector.',['mirror neutrons']],
  ['mirror-hydrogen','mirror hydrogen','H′','A proposed atom made of a mirror electron and a mirror proton.',['mirror hydrogen atom']],
]);

// https://arxiv.org/abs/hep-ph/0404052
// https://arxiv.org/abs/hep-ph/0302215
// https://arxiv.org/abs/1512.04545
// https://arxiv.org/abs/hep-ph/9709492
// https://arxiv.org/abs/1811.01965
group('Proposed particle class',[
  ['wimpzilla','wimpzilla','WZᵈ','A proposed superheavy dark matter particle.',['wimpzillas','superheavy dark matter particle']],
  ['superwimp','superwimp','sWIMP','A superweakly interacting massive particle that can be produced by heavier particles decaying.',['superwimps','superweakly interacting massive particle']],
  ['elder','elastically decoupling relic','ELDER','A proposed dark matter relic whose abundance depends on elastic scattering.',['elder','elder dark matter']],
  ['q-ball','q-ball','Qᵦ','A localized field configuration stabilized by a conserved charge.',['q balls','qball','q-balls']],
  ['b-ball','b-ball','Bᵦ','A proposed Q-ball carrying baryon number.',['baryonic q-ball','b-balls']],
  ['l-ball','l-ball','Lᵦ','A proposed Q-ball carrying lepton number.',['leptonic q-ball','l-balls']],
  ['axion-quark-nugget','axion quark nugget','AQN','A proposed lump of dense quark matter confined by an axion wall.',['axion quark nuggets']],
]);

// https://arxiv.org/abs/1708.00010
// https://arxiv.org/abs/hep-ph/0207059
// https://arxiv.org/abs/1209.3259
// https://arxiv.org/abs/hep-ph/9811451
// https://arxiv.org/abs/hep-ph/0101048
// https://arxiv.org/abs/1012.2072
group('Hypothetical particle',[
  ['relaxion','relaxion','Rₓ','A proposed axion-like field whose evolution could set the electroweak scale.',['relaxions']],
  ['flavon','flavon','Fᵥ','A hypothetical scalar field associated with flavor symmetry breaking.',['flavons','flavour scalar']],
  ['radion','radion','Rᵈ','A proposed scalar associated with the size of an extra dimension.',['radions']],
  ['saxion','saxion','sₐ','A scalar partner of the axion in supersymmetric models.',['saxions']],
  ['bilepton','bilepton','Yₗ','A proposed boson carrying two units of lepton number in magnitude.',['bileptons']],
  ['quirk','quirk','Qᵢ','A hypothetical heavy particle that carries a new confining charge.',['quirks','infracolor quirk']],
  ['quirkonium','quirkonium','QᵢQ̄ᵢ','A proposed bound state of a quirk and its antiparticle.',['quirk-antiquirk bound state']],
]);

// https://arxiv.org/abs/hep-ph/0410359
// https://arxiv.org/abs/hep-ph/0210256
group('Hypothetical superpartner',[
  ['singlino','singlino','S̃₀','The fermionic partner of a singlet scalar in extended supersymmetry models.',['singlinos']],
  ['modulino','modulino','M̃₀','The hypothetical fermionic partner of a modulus field.',['modulinos']],
]);

// https://neutrinos.fnal.gov/types/masses/
// These labels select mass states separately from the three flavor states.
for(const [i,index] of ['₁','₂','₃'].entries()){
  for(const [name,symbol,alias] of [['neutrino','ν','nu'],['antineutrino','ν̄','antinu']]){
    const n=i+1;
    models.push({id:name+'-mass-'+n,name:name+' mass eigenstate '+n,
      symbol:symbol+index,category:'Lepton',chargeThirds:0,
      aliases:[name+' '+n,name+' mass state '+n,alias+n,alias+' '+n],
      description:'Mass state '+n+' in the three-neutrino model. Flavor states are mixtures of mass states.'});
  }
}

// https://arxiv.org/abs/1208.4768
// https://journals.yu.edu.jo/jjp/JJPIssues/Vol11No2pdf2018/1.pdf
// https://www.nature.com/articles/s41586-020-2240-x
// https://arxiv.org/abs/1605.03300
// https://collaborations.fz-juelich.de/ikp/exotic-atoms/papers/ppnp_52_2004_133_gotta.pdf
// https://siddharta2.lnf.infn.it/siddharta2/
// https://arxiv.org/abs/1306.5912
// https://arxiv.org/abs/hep-ph/9302293
group('Bound state',[
  ['muonic-tritium','muonic tritium','μT','A triton bound to a negative muon.',[],0],
  ['muonic-helium','muonic helium','μHe','A helium atom with one electron replaced by a negative muon.',[],0],
  ['pionic-deuterium','pionic deuterium','πD','A deuteron bound to a negative pion.',[],0],
  ['pionic-helium','pionic helium','πHe','A helium nucleus bound to a negative pion and an electron.',[],0],
  ['pionic-nitrogen','pionic nitrogen','πN','A nitrogen nucleus with a negative pion in an atomic orbit.'],
  ['antiprotonic-deuterium','antiprotonic deuterium','p̄D','A deuteron bound to an antiproton.',[],0],
  ['kaonic-deuterium','kaonic deuterium','K⁻D','A deuteron bound to a negative kaon.',[],0],
  ['kaonic-helium','kaonic helium','K⁻He','A helium nucleus with an orbiting negative kaon.'],
  ['kaonic-carbon','kaonic carbon','K⁻C','A carbon nucleus with an orbiting negative kaon.'],
  ['kaonic-nitrogen','kaonic nitrogen','K⁻N','A nitrogen nucleus with an orbiting negative kaon.'],
  ['kaonic-oxygen','kaonic oxygen','K⁻O','An oxygen nucleus with an orbiting negative kaon.'],
  ['kaonic-aluminium','kaonic aluminium','K⁻Al','An aluminium nucleus with an orbiting negative kaon.',['kaonic aluminum']],
  ['pion-kaon-atom','pion-kaon atom','πK','A pion and a kaon bound by their opposite electric charges.',['pi-k atom','kaon-pion atom'],0],
]);

// https://arxiv.org/abs/hep-ph/0307288
// https://arxiv.org/abs/1107.3595
// https://www.sciencedirect.com/science/article/abs/pii/S0009261403017597
group('Theoretical bound state',[
  ['kaonium','kaonium','K⁺K⁻','A proposed atom made of two oppositely charged kaons.',['kaon-antikaon atom'],0],
  ['muonium-positronium','muonium-positronium','MuPs','A predicted system of a positive muon, a positron and two electrons.',['muonium positronium','mups'],0],
  ['positronium-deuteride','positronium deuteride','PsD','The deuterium analogue of positronium hydride.',[],0],
  ['positronium-tritide','positronium tritide','PsT','The tritium analogue of positronium hydride.',[],0],
  ['positronium-fluoride','positronium fluoride','PsF','A theoretical complex of a positron and a fluoride ion.',[],0],
  ['positronium-chloride','positronium chloride','PsCl','A theoretical complex of a positron and a chloride ion.',[],0],
  ['positronium-bromide','positronium bromide','PsBr','A theoretical complex of a positron and a bromide ion.',[],0],
  ['positronium-iodide','positronium iodide','PsI','A theoretical complex of a positron and an iodide ion.',[],0],
]);

export default models;
