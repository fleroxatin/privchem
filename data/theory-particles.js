// These hypothetical fields and particles use local PrivChem diagram symbols.
const entries=[];
function group(category,rows){
  for(const [name,symbol,description,aliases=[]] of rows){
    entries.push({id:name,name,symbol,category,description,aliases:[name+'s',...aliases]});
  }
}

// https://arxiv.org/abs/2207.00267
// https://arxiv.org/abs/2101.00641
// https://arxiv.org/abs/1510.08864
// https://arxiv.org/abs/1007.2700
// https://arxiv.org/abs/1407.0497
// https://arxiv.org/abs/1508.01384
group('Hypothetical field',[
  ['scalaron','Sc₀','An extra scalar mode of gravity in metric f(R) models. Some models explore it as dark matter.'],
  ['khronon','Kₕ','A scalar field that defines a preferred time coordinate in Horava gravity.'],
  ['galileon','Gaₗ','A scalar field whose equations in flat space are unchanged when a linear function of the coordinates is added to the field.'],
  ['bolon','Bₗ','In a two-field model, this light scalar supplies dark matter while the cosmon supplies dark energy.'],
  ['asymmetron','Asy','A proposed dark matter field that can acquire a nonzero value in dense matter.'],
]);

// https://arxiv.org/abs/1802.03005
// https://arxiv.org/abs/1103.0956
// https://arxiv.org/abs/0911.2955
// https://arxiv.org/abs/hep-ph/9609316
// https://arxiv.org/abs/1510.04872
group('Hypothetical particle',[
  ['coloron','C₈','A massive spin-one particle in a color octet in models that extend the strong interaction.',['colouron','colourons']],
  ['axigluon','Gₐ','A proposed color-octet boson with axial couplings to quarks in chiral color models.'],
  ['topgluon','Gₜ','A massive gluon-like particle in topcolor models that interacts mainly with top and bottom quarks.'],
  ['leptogluon','ℓ₈','A proposed composite partner of a lepton that carries color in an octet.'],
]);

// https://arxiv.org/abs/2012.15771
// https://arxiv.org/abs/hep-ph/0403291
group('Hypothetical particle',[
  ['sgluon','S₈','A spin-zero color octet in supersymmetric theories with Dirac gluinos.'],
  ['smajoron','sJ','A proposed scalar partner of the majoron in supersymmetric models.'],
]);

// https://arxiv.org/abs/1403.0467
// https://arxiv.org/abs/1305.6352
// https://arxiv.org/abs/hep-ph/9310290
// https://arxiv.org/abs/hep-ph/0608055
// https://arxiv.org/abs/hep-ph/9403343
group('Hypothetical particle',[
  ['technipion','πᵀ','An analogue of a pion made of constituents bound by the proposed technicolor force.'],
  ['technidilaton','φᵀ','A composite scalar associated with approximate scale symmetry in walking technicolor models.'],
  ['technibaryon','Bᵀ','A baryon-like bound state of technifermions. Stable examples have been proposed as dark matter.'],
  ['technimeson','Mᵀ','A meson-like state bound by the proposed technicolor interaction.'],
]);

// https://arxiv.org/abs/1612.08040
// https://arxiv.org/abs/1505.05472
// https://arxiv.org/abs/2506.19719
// https://arxiv.org/abs/1901.02781
group('Hypothetical particle',[
  ['axiflavon','aᶠ','A proposed particle linking the axion mechanism to the pattern of fermion masses.'],
  ['framon','Fᵣ','A scalar field representing an internal reference frame in the Framed Standard Model.'],
  ['higgson','hₓ','A proposed dark matter particle in models with an enlarged Higgs sector.'],
]);

export default entries;
