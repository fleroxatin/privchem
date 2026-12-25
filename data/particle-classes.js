// Local diagram labels for particle classes and systems. The charge is
// unspecified unless every member has the same electric charge.
const entries=[];
function group(category,rows){
  for(const [name,symbol,description,aliases=[name+'s'],chargeThirds] of rows){
    entries.push({id:name.replaceAll(' ','-'),name,symbol,category,description,aliases,
      ...(chargeThirds==null?{}:{chargeThirds})});
  }
}

// https://home.cern/science/physics/standard-model/
// https://home.cern/science/physics/supersymmetry/
// https://home.cern/science/physics/antimatter/
// https://arxiv.org/abs/hep-th/0208090
group('Particle class',[
  ['fermion','fₘ','A particle of half-integer spin. Identical fermions cannot occupy the same quantum state.'],
  ['antifermion','f̄ₘ','The antiparticle of a fermion. Examples include the positron and the antiproton.'],
  ['boson','Bₛₙ','A particle of integer spin. Many identical bosons can occupy the same quantum state.'],
  ['antiboson','B̄ₛₙ','The antiparticle of a boson. The two charged W bosons are antiparticles of each other.'],
  ['lepton','Lpt','A member of the family containing the electron, muon, tauon and their three neutrinos.'],
  ['antilepton','L̄pt','The antimatter counterpart of a lepton. Positrons and antineutrinos are examples.'],
  ['quark','qᶠ','An elementary particle carrying color charge. The six flavors include up, down and strange.'],
  ['antiquark','q̄ᶠ','The antiparticle of a quark, with opposite electric charge and the corresponding anticolor.'],
  ['gauge boson','Gbs','A quantum of a gauge field. Standard Model examples include photons, gluons and the W and Z bosons.'],
  ['vector boson','Vᵇ','A spin-one boson. Both the photon and the massive weak force carriers have spin one.'],
]);

// https://home.cern/in-the-wake-of-partons
// https://arxiv.org/abs/hep-ph/0412169
group('Scattering terminology',[
  ['parton','Prtn','A constituent resolved inside a hadron in a high-energy collision, usually a quark, antiquark or gluon.'],
  ['antiparton','P̄rtn','The antiparticle corresponding to a parton in a scattering calculation. For a quark this is its antiquark.'],
]);

// https://pdg.lbl.gov/2024/reviews/rpp2024-rev-quark-model.pdf
// https://home.cern/cerns-lhcb-experiment-reports-observation-of-exotic-pentaquark-particles/
// https://arxiv.org/abs/hep-ph/0609215
// https://arxiv.org/abs/2209.15313
group('Hadron class',[
  ['hadron','hᵩ','A color-neutral composite held together by the strong force. Protons and pions are examples.'],
  ['antihadron','h̄ᵩ','The antiparticle of a hadron. Some neutral mesons are their own antiparticles.'],
  ['baryon','Bᵩ','A hadron with baryon number one. Ordinary baryons have three valence quarks.'],
  ['antibaryon','B̄ᵩ','A hadron with baryon number minus one. An ordinary antibaryon contains three valence antiquarks.'],
  ['meson','Mᵩ','A hadron with integer spin and zero baryon number. Ordinary mesons have a quark and an antiquark as valence constituents.'],
  ['antimeson','M̄ᵩ','The antiparticle of a meson. For example, the charged pions are antiparticles of each other.'],
  ['hyperon','Yₛ','A strange baryon such as a lambda, sigma, xi or omega.'],
  ['antihyperon','Ȳₛ','The antiparticle of a hyperon. An antilambda contains an up, a down and a strange antiquark.'],
  ['multiquark','qₘ','A general term for exotic quark configurations beyond the usual meson and baryon patterns. Examples include tetraquarks and pentaquarks.'],
  ['scalar meson','M₀⁺','A spin-zero meson with positive parity.'],
  ['pseudoscalar meson','M₀⁻','A spin-zero meson with negative parity, such as a pion.'],
  ['vector meson','M₁⁻','A spin-one meson with negative parity, such as a rho meson.'],
  ['axial vector meson','M₁⁺','A spin-one meson with positive parity.',['axial vector mesons','axial-vector meson','axial-vector mesons']],
  ['tensor meson','M₂⁺','A spin-two meson with positive parity.'],
]);

// https://home.cern/alice-pins-down-hypermatter-properties/
// https://arxiv.org/abs/1003.2030
// https://arxiv.org/abs/2104.03195
// https://arxiv.org/abs/nucl-th/0308045
group('Nuclear system',[
  ['hypernucleus','NΛ','A nucleus containing at least one hyperon in addition to ordinary nucleons.',['hypernuclei']],
  ['antihypernucleus','N̄Λ','An antimatter nucleus containing an antihyperon. The antihypertriton was the first observed example.',['antihypernuclei']],
  ['dinucleon','NN','A two-nucleon system. The label also covers correlated pairs inside a larger nucleus.'],
  ['trinucleon','NNN','A system of three nucleons. The nuclei of tritium and helium-3 are bound examples.'],
]);

// https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.17.701
// https://arxiv.org/abs/nucl-th/9510017
// https://inspirehep.net/literature/1444214
// https://indico.cern.ch/event/1012633/attachments/2234537/3934788/book_of_abstracts_Nucleus_2021.pdf#page=88
// https://arxiv.org/abs/nucl-ex/9803008
group('Hypothetical nuclear cluster',[
  ['trineutron','3n','A proposed three-neutron cluster. Searches have not established a bound state.',['trineutrons','triple neutron'],0],
  ['triproton','3p','A hypothetical three-proton cluster. Detecting three outgoing protons alone does not establish a bound state.',['triprotons','triple proton'],9],
  ['hexaneutron','6n','A six-neutron cluster sought in multineutron experiments. No bound state is established.',['hexaneutrons'],0],
  ['octaneutron','8n','A proposed cluster of eight neutrons. Its existence as a bound system is unconfirmed.',['octaneutrons'],0],
  ['hyperdeuteron','Λp','A proposed bound state of a lambda hyperon and a proton. Scattering data indicate that the pair is unbound.',['hyperdeuterons'],3],
]);

// https://arxiv.org/abs/nucl-th/9901069
// https://arxiv.org/abs/nucl-th/9708011
group('Proposed hadron configuration',[
  ['deltaron','ΔΔ','A proposed six-quark dibaryon modeled with a pair of delta baryons and a hidden-color component.'],
  ['dihyperon','YY','A two-hyperon configuration studied as a possible strange dibaryon.'],
]);

// These labels denote systems measured together, without implying a bound state.
// https://home.cern/search-new-physics-through-multiboson-production/
// https://arxiv.org/abs/2202.12327
// https://arxiv.org/abs/2210.02598
// https://arxiv.org/abs/2010.04681
// https://arxiv.org/abs/1409.8113
// https://arxiv.org/abs/nucl-th/0506040
group('Multiparticle system',[
  ['diboson','VV','A pair of bosons studied together in a collision, often two electroweak gauge bosons.'],
  ['triboson','VVV','Three bosons produced together, such as two W bosons and a Z boson.'],
  ['dilepton','ℓℓ','Two leptons treated as a pair. Examples include an electron and positron or two muons.'],
  ['dielectron','ee','A pair of electrons or positrons, commonly an electron and a positron.'],
  ['dimuon','μμ','Two muons studied as a pair. They can have the same or opposite electric charges.'],
  ['diphoton','γ₂','A pair of photons, such as those from a neutral pion decay.',['diphotons'],0],
  ['triphoton','γγγ','Three photons measured together in a single event.',['triphotons'],0],
  ['dipion','ππ','Two pions considered together, for example as products of a meson decay.'],
  ['dikaon','K₂','A pair of kaons. A charged kaon and its antiparticle are one example.'],
  ['dihadron','hh','Two hadrons studied together in a collision or decay.'],
  ['trihadron','hhh','Three hadrons considered together, for example in a study of how a parton forms hadrons.'],
]);

export default entries;
