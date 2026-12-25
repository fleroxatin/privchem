// Labels for emitted light. Drawing symbols are local abbreviations.
// Line energies are rounded reference values, independent of the drawing scale.
const rays=[];
function group(category,rows){
  for(const [name,symbol,description,aliases=[]] of rows){
    rays.push({id:name.replace(/[ .]/g,'-'),name,symbol,category,description,aliases,chargeThirds:0});
  }
}

group('Luminescence',[
  // https://www.nature.com/articles/s41377-025-02063-x
  // https://www.nature.com/articles/ncomms13680
  // https://www.nature.com/articles/s41467-026-72483-9
  // https://www.nature.com/articles/nature14868
  ['fluorescence','Fluγ','Light emitted as an excited system relaxes between states of the same spin multiplicity.',['fluorescent light']],
  ['prompt fluorescence','Pflγ','Fluorescence emitted directly after excitation without storage in a long-lived state.'],
  ['delayed fluorescence','Dflγ','Fluorescence emitted after the light-emitting state is repopulated from a longer-lived state.'],
  ['thermally activated delayed fluorescence','TADF','Delayed fluorescence in which thermal energy helps a triplet population return to an emitting singlet state.',['tadf']],
  ['phosphorescence','Phoγ','Emission between states of different spin multiplicity, often from a long-lived triplet state.',['phosphorescent light']],
  ['persistent luminescence','Perγ','Light that continues after excitation ends because stored energy is released slowly.',['afterglow','long persistent luminescence']],
  ['resonance fluorescence','Rflγ','Light scattered and emitted by a quantum system driven near one of its optical transitions.',['resonant fluorescence']],

  // https://www.nature.com/articles/s41377-018-0028-7
  // https://www.nature.com/articles/srep31366
  // https://www.nature.com/articles/s41467-023-36679-7
  // https://www.nature.com/articles/s41586-020-03092-9
  // https://www.nature.com/articles/nmeth.4183
  ['anti-stokes fluorescence','Asfγ','Fluorescence with more photon energy than the exciting light, often supplied by thermal motion.',['anti stokes fluorescence']],
  ['upconversion emission','Upcγ','Emission that combines energy from multiple lower-energy photons into a higher-energy photon.',['upconversion luminescence','photon upconversion']],
  ['triplet-triplet annihilation upconversion','TTAγ','Two excited triplets pool their energy so that one higher-energy photon can be emitted.',['tta upconversion','tta-uc']],
  ['photon avalanche','Pavγ','An upconversion process in which excitation reinforces further absorption, causing a steep rise in emission.',['avalanche upconversion']],
  ['two-photon fluorescence','2Pf','Fluorescence after simultaneous absorption of two photons.',['two-photon excited fluorescence','2pef']],
  ['three-photon fluorescence','3Pf','Fluorescence after simultaneous absorption of three photons.',['three-photon excited fluorescence','3pef']],

  // https://www.nature.com/articles/s41467-025-59843-7
  // https://www.nature.com/articles/s41598-020-65218-3
  // https://www.nature.com/articles/pj200647
  ['biofluorescence','Bflγ','An organism absorbs incident light and emits it again at a different wavelength.',['biological fluorescence']],
  ['autofluorescence','Aflγ','Fluorescence from substances already present in a specimen without added fluorescent labels.',['intrinsic fluorescence']],
  ['exciplex fluorescence','Epfγ','Light released by a short-lived excited complex of two different molecular species.',['exciplex emission']],

  // https://www.nature.com/articles/s41586-018-0683-0
  // https://www.nature.com/articles/s41467-022-29805-4
  // https://arxiv.org/abs/2306.02891
  ['superfluorescence','Sflγ','A burst of light from initially incoherent emitters that spontaneously synchronize.',['superfluorescent pulse']],
  ['superradiance','Srdγ','Collective emission that speeds up when radiation from multiple emitters adds constructively.',['dicke superradiance']],
  ['subradiance','Subγ','A collective state in which destructive interference slows radiative decay.',['dicke subradiance']],

  // https://www.nature.com/articles/s41377-026-02274-w
  // https://www.nature.com/articles/s41377-019-0235-x
  // https://www.nature.com/articles/2051203a0
  // https://www.nature.com/articles/247193a0
  // https://ntrs.nasa.gov/citations/19710000602
  ['mechanoluminescence','Mecγ','Light produced by a mechanical action such as pressing, bending or breaking a material.',['mechanically stimulated luminescence']],
  ['piezoluminescence','Pzlγ','Light released when mechanical pressure acts on a luminescent material.',['pressure-induced luminescence']],
  ['elastico-mechanoluminescence','Emlγ','Light emitted during reversible deformation of a material.',['elastic mechanoluminescence']],
  ['fractoluminescence','Frlγ','A flash of light produced as cracks form or propagate through a material.',['fracture luminescence']],
  ['crystalloluminescence','Crlγ','Light emitted as crystals form or grow.',['crystallization luminescence']],
  ['lyoluminescence','Lyoγ','Light released when a previously irradiated solid dissolves.',['dissolution luminescence']],
  ['candoluminescence','Cdlγ','Emission from a solid excited by reactive species in a flame.',['candoluminescent light']],

  // https://www.nature.com/articles/29260
  // https://doi.org/10.1039/C5AY03193A
  // https://www.nature.com/articles/s41467-025-60140-6
  ['electrochemiluminescence','Eclγ','Light from an excited species produced through electrochemical reactions.',['electrogenerated chemiluminescence','electrochemically generated luminescence']],
  ['cataluminescence','Ctlγ','Light from a chemical reaction occurring on a catalyst surface.',['catalytic luminescence']],
  ['optically stimulated luminescence','Oslγ','Light released when illumination frees charge carriers from traps in a previously excited material.',['osl']],
  ['infrared stimulated luminescence','Islγ','Light released when infrared illumination stimulates trapped charge carriers, as in feldspar.',['irsl']],
]);

// Siegbahn notation and principal characteristic energies.
// https://xdb.lbl.gov/Section1/Table_1-2.pdf
// https://www.nist.gov/pml/x-ray-transition-energies-database
// https://xraydb.xrayabsorption.org/element/W
group('X-ray radiation',[
  ['k-alpha1 x-rays','Kα₁','The K-alpha component from the L3 subshell filling a K-shell vacancy.',['ka1 x-rays','k alpha 1','kα1']],
  ['k-alpha2 x-rays','Kα₂','The K-alpha component from the L2 subshell filling a K-shell vacancy.',['ka2 x-rays','k alpha 2','kα2']],
  ['l-alpha x-rays','Lαx','X-ray lines produced when electrons from the M shell fill an L3 vacancy.',['l alpha rays','lα rays']],
  ['l-beta x-rays','Lβx','A group of L-series lines including the transition from M4 to L2.',['l beta rays','lβ rays']],
  ['l-gamma x-rays','Lγx','Higher-energy L-series lines including the transition from N4 to L2.',['l gamma rays','lγ rays']],
  ['m-alpha x-rays','Mαx','A group of X-rays produced as N-shell electrons fill M5 vacancies.',['m alpha rays','mα rays']],
]);

// Representative line groups. Where the line is a doublet, the energy
// identifies its principal component rather than the centroid of a blend.
const characteristic=[
  ['carbon','C','k-alpha',0.277],['oxygen','O','k-alpha',0.525],
  ['aluminium','Al','k-alpha',1.487],['silicon','Si','k-alpha',1.740],
  ['sulfur','S','k-alpha',2.308],['calcium','Ca','k-alpha',3.692],
  ['titanium','Ti','k-alpha',4.511],['chromium','Cr','k-alpha',5.415],
  ['manganese','Mn','k-alpha',5.899],['iron','Fe','k-alpha',6.404],
  ['iron','Fe','k-beta',7.058],['cobalt','Co','k-alpha',6.930],
  ['nickel','Ni','k-alpha',7.478],['copper','Cu','k-alpha',8.048],
  ['copper','Cu','k-beta',8.905],['molybdenum','Mo','k-alpha',17.479],
  ['silver','Ag','k-alpha',22.163],['tungsten','W','k-alpha',59.318],
  ['tungsten','W','l-alpha',8.398],['tungsten','W','l-beta',9.672],
  ['gold','Au','l-alpha',9.713],['gold','Au','m-alpha',2.123],
  ['lead','Pb','l-alpha',10.552],['uranium','U','l-gamma',20.167],
];
group('X-ray radiation',characteristic.map(([element,symbol,line,energy])=>{
  const [shell,series]=line.split('-');
  const short=shell.toUpperCase()+({alpha:'α',beta:'β',gamma:'γ'})[series];
  const atom=symbol.toLowerCase();
  const aliases=[atom+' '+line,atom+' '+short.toLowerCase(),element+' '+short.toLowerCase(),element+' '+line+' line'];
  if(symbol==='Al')aliases.push('aluminum k-alpha');
  return [element+' '+line+' x-rays',symbol+short,
    'Characteristic '+short+' emission of '+element+' with a principal line near '+energy+' keV.',aliases];
}));

group('X-ray spectral lines',[
  // https://arxiv.org/abs/astro-ph/0311141
  // https://arxiv.org/abs/astro-ph/0104125
  // https://arxiv.org/abs/astro-ph/0012218
  ['oxygen vii triplet','OVII','A group of resonance, intercombination and forbidden lines of helium-like oxygen near 22 angstroms.',['o vii triplet','ovii triplet']],
  ['oxygen viii lyman-alpha','OVIII','Hydrogen-like oxygen emission near 18.97 angstroms, commonly seen in hot cosmic gas.',['o viii ly alpha','o viii lyman-alpha']],
  ['neon ix triplet','NeIX','Three groups of helium-like neon lines near 13.5 angstroms used to study hot plasma.',['ne ix triplet']],
  ['neon x lyman-alpha','NeX','A soft X-ray line of hydrogen-like neon near 12.13 angstroms.',['ne x ly alpha','ne x lyman-alpha']],

  // https://arxiv.org/abs/0810.0317
  // https://arxiv.org/abs/1607.04487
  // https://arxiv.org/abs/2408.14300
  ['iron xxv k-alpha','FeXXV','A complex of lines near 6.7 keV from iron with two remaining electrons.',['fe xxv he alpha','fe xxv k alpha','helium-like iron line']],
  ['iron xxvi lyman-alpha','FeXXVI','The hydrogen-like iron doublet near 6.97 keV from ions with one remaining electron.',['fe xxvi ly alpha','fe xxvi k alpha','hydrogen-like iron line']],

  // https://arxiv.org/abs/1402.2301
  // https://arxiv.org/abs/1607.07420
  // https://arxiv.org/abs/2510.24560
  ['unidentified 3.5 kev line','X3.5','A disputed X-ray feature reported in some galaxy cluster spectra. Follow-up searches have placed limits on its strength.',['3.5 kev line','3.5 kev x-ray line']],
]);

group('Gamma-ray spectral lines',[
  // https://arxiv.org/abs/astro-ph/0506026
  // https://arxiv.org/abs/2212.11228
  // https://arxiv.org/abs/astro-ph/0502219
  ['511 kev annihilation line','γ511','A narrow gamma-ray signal from electrons and positrons annihilating nearly at rest.',['positron annihilation line','511 kev line']],
  ['aluminium-26 gamma line','²⁶Alγ','The 1.809 MeV line from the decay of aluminium-26, traced across the Milky Way.',['26al line','aluminum-26 gamma line','1809 kev line']],
  ['iron-60 gamma lines','⁶⁰Feγ','The 1173 and 1333 keV lines from the decay chain of iron-60 through cobalt-60.',['60fe lines','cobalt-60 gamma lines']],

  // https://arxiv.org/abs/1505.05999
  // https://arxiv.org/abs/1501.05648
  // https://arxiv.org/abs/2104.00363
  ['titanium-44 decay lines','⁴⁴Tiγ','Emission near 68, 78 and 1157 keV from the titanium-44 decay chain in supernova debris.',['44ti lines','titanium-44 gamma rays']],
  ['nickel-56 gamma lines','⁵⁶Niγ','Decay lines near 158 and 812 keV observed early in supernova SN 2014J.',['56ni lines']],
  ['cobalt-56 gamma lines','⁵⁶Coγ','Gamma rays near 847 and 1238 keV from cobalt-56 decay in expanding supernova material.',['56co lines']],
  ['beryllium-7 gamma line','⁷Beγ','A 478 keV line from beryllium-7 decay sought in observations of classical novae.',['7be line','478 kev line']],
  ['sodium-22 gamma line','²²Naγ','A 1275 keV line from sodium-22 decay sought in nova spectra.',['22na line','1275 kev line']],

  // https://arxiv.org/abs/2104.06073
  // https://arxiv.org/abs/1110.2432
  ['neutron capture gamma line','γnp','A photon near 2.223 MeV emitted when a proton captures a neutron to form deuterium.',['2.223 mev line','hydrogen neutron capture line']],
  ['carbon-12 gamma line','¹²Cγ','A nuclear emission line near 4.44 MeV from excited carbon-12 in solar flares.',['12c line','4.44 mev line']],
  ['oxygen-16 gamma line','¹⁶Oγ','A nuclear emission line near 6.13 MeV from excited oxygen-16 in solar flares.',['16o line','6.13 mev line']],
]);

export default rays;
