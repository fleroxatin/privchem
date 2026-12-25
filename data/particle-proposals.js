// Symbols are local drawing abbreviations. Some of the papers name a class
// or a way to describe a known particle rather than a new independent species.
const entries=[];
function group(category,rows){
  for(const [name,symbol,description,aliases=[]] of rows){
    entries.push({id:name,name,symbol,category,description,aliases:[name+'s',...aliases]});
  }
}

// https://arxiv.org/abs/1010.0458
// https://academic.oup.com/ptp/article-pdf/53/6/1829/5383500/53-6-1829.pdf
group('Historical particle model',[
  ['sakaton','σₛ','A baryon treated as elementary in the Sakata model. The original set included the proton, neutron and lambda.'],
  ['urbaryon','Urᵦ','A proposed constituent of mesons and baryons in early models of hadron scattering.',['ur-baryon','ur-baryons']],
]);

// https://arxiv.org/abs/1304.3225
// https://arxiv.org/abs/1803.02202
// https://arxiv.org/abs/hep-ph/0012320
group('Hypothetical constituent',[
  ['haplon','Hₚ','A proposed building block of the weak bosons in a model where a new force binds pairs of fermions.'],
  ['helon','Hₗ','A ribbon in a model that represents quarks and leptons as braids of three ribbons. Its twist encodes electric charge.'],
  ['superon','Sᵤ','A spin-one-half constituent proposed to emerge when an extended supersymmetry breaks spontaneously.'],
]);

// https://arxiv.org/abs/1201.2281
group('Hypothetical excitation',[
  ['phinon','Φin','A vibration in an internal space proposed to account for the pattern of quarks and leptons.'],
  ['mignon','Mᵢ','A spin wave in an internal space proposed as an alternative explanation for the families of quarks and leptons.'],
]);

// https://arxiv.org/abs/hep-ph/0107053
// https://arxiv.org/abs/hep-ph/0504246
group('Hypothetical particle',[
  ['uniton','Uᵈ','A heavy particle with the ordinary charges of a down quark and a fractional charge under an extra gauge symmetry.'],
  ['tetron','T₄','A bound state of four fractionally charged constituents in a string model of cryptons.'],
  ['xyon','Xᵧ','A composite scalar that arises when a unified SU(5) symmetry breaks in a class of supersymmetric models.'],
]);

// https://arxiv.org/abs/1506.04435
// https://arxiv.org/abs/hep-ph/0006262
// https://arxiv.org/abs/1512.02152
group('Hypothetical particle',[
  ['anomalon','Anm','An extra fermion introduced to cancel quantum anomalies in a model with a new gauge force.'],
  ['katoptron','Ktp','A proposed mirror fermion whose left and right components have exchanged weak interactions. Katoptrons also feel a new force.'],
  ['leptomeson','ℓms','A colorless particle carrying lepton number that can couple to a lepton and a meson.'],
]);

// https://arxiv.org/abs/hep-ex/0311019
// https://arxiv.org/abs/hep-ph/9909349
group('Hypothetical supersymmetric particle',[
  ['sfermion','f̃','A spin-zero partner of a Standard Model fermion. Squarks and sleptons are examples.'],
  ['sbaryon','B̃ₛ','A baryon-like bound state that a long-lived squark could form with two quarks.'],
]);

// https://arxiv.org/abs/1402.0891
group('Hypothetical particle',[
  ['trianon','Trian','A matter field linking a new gauge group to one of the three original groups in the supersymmetric Pyramid model.'],
  ['pyrmeson','Mₚᵧ','A meson-like composite of confined trianons. The Pyramid model predicts both color singlet and color octet states.'],
  ['pyrmabaryon','Bₚᵧ','A baryon-like trianon composite proposed as a dark matter candidate in some versions of the Pyramid model.',['pyrma-baryon','pyrma-baryons']],
]);

// https://arxiv.org/abs/1307.6133
// https://arxiv.org/abs/0906.0577
group('Hypothetical particle',[
  ['hyperhadron','Hhc','A bound state held together by a proposed force called hypercolor. The term includes hypermesons and hyperbaryons.'],
  ['hypermeson','Mₕ','A hyperquark and an antihyperquark bound together in a hypercolor model.'],
  ['hyperbaryon','Bₕ','A baryon-like composite of hyperquarks with no net hypercolor.'],
  ['hyperpion','πhc','A light analogue of a pion arising from broken chiral symmetry in a confining hypercolor theory.'],
]);

// https://arxiv.org/abs/1308.2129
// https://arxiv.org/abs/1605.08362
// https://arxiv.org/abs/hep-ph/0701254
// https://arxiv.org/abs/0709.3816
group('Hypothetical particle',[
  ['yukawaon','Yᶠ','A scalar whose value in the vacuum determines how strongly fermions couple to a Higgs field in a family symmetry model.'],
  ['diracon','Dₙ','A Goldstone boson in a model of light Dirac neutrinos. A Higgs boson could decay invisibly into a pair of diracons.'],
  ['scalon','S꜀','A scalar associated with broken scale symmetry. In the shadow Higgs model it gains mass through quantum corrections.'],
  ['pseudoaxion','ηₐ','A light boson associated with a broken global symmetry in Little Higgs models.',['pseudo-axion','pseudo-axions']],
]);

// https://arxiv.org/abs/hep-ph/0103190
// https://csnsdoc.ihep.ac.cn/article/id/bf332a0e-067c-43c9-9165-e7673508d009
group('Hypothetical particle',[
  ['arion','Xα','A proposed neutral, massless pseudoscalar boson that interacts weakly with fermions.'],
  ['archion','Aᵣ','An axion-like particle whose interactions can change a fermion from one flavor to another.'],
  ['techniaxion','aᵀ','An axion-like boson proposed in theories of dynamical symmetry breaking involving technicolor.',['techni-axion','techni-axions']],
]);

// https://arxiv.org/abs/1708.02956
// https://arxiv.org/abs/hep-ph/0607051
// https://arxiv.org/abs/0803.2977
group('Hypothetical particle',[
  ['baryphoton','γᵇ','A proposed light force carrier that couples to the difference between baryon number and lepton number.',['baryo-photon','baryo-photons','baryophoton','baryophotons']],
  ['chiron','χₜ','A proposed massive spin-one particle arising from a chiral tensor field in a model of electroweak symmetry breaking.'],
  ['steron','ϕst','A hidden scalar in a model where sterile particles interact with ordinary matter through a photon coupling.'],
]);

// https://arxiv.org/abs/hep-ph/0310061
group('Proposed meson class',[
  ['paulon','Pₚ','A meson whose spin wave function reduces to the familiar Pauli form in a proposed relativistic classification.'],
  ['chiralon','Chrl','A proposed chiral partner of a conventional meson in the same relativistic classification as the paulon.'],
]);

// https://doi.org/10.1103/PhysRevD.107.054024
// https://arxiv.org/abs/2401.11442
group('Proposed gluon class',[
  ['chromon','Gᶜ','A gluon carrying color in a proposed decomposition of the gluon field into charged and neutral components.'],
  ['neuron','Gₙ','The color-neutral gluon component in a proposed decomposition of the strong interaction.',['neuron gluon','neuron gluons']],
]);

// https://arxiv.org/abs/hep-ph/9501232
group('Theoretical exchange',[
  ['reggeon','Rᵍ','An effective exchange used to describe high-energy scattering. In quantum chromodynamics a reggeized gluon is one example.'],
]);

// https://arxiv.org/abs/1612.05092
// https://arxiv.org/abs/2009.06220
// https://arxiv.org/abs/2310.00383
// https://arxiv.org/abs/2507.13935
group('Hadron class',[
  ['dibaryon','B₂','A system with baryon number two. The d*(2380) resonance is studied as a six-quark example.'],
]);
group('Hypothetical multiquark state',[
  ['tribaryon','B₃','A compact nine-quark configuration with the baryon number of three nucleons.'],
  ['tetrabaryon','B₄','A proposed twelve-quark state with baryon number four.'],
  ['pentabaryon','B₅','A proposed fifteen-quark configuration with baryon number five.'],
  ['hexabaryon','B₆','An eighteen-quark configuration with baryon number six studied in a chromomagnetic model.'],
  ['strangeon','Sᵩ','A proposed cluster of up, down and strange quarks that could form the basic unit of a dense phase of matter.'],
]);

export default entries;
