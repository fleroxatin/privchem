// Optical modes and photon states. Symbols are local drawing abbreviations.
// These labels describe the field or its statistics independently of wavelength.
const rays=[];
function group(category,rows){
  for(const [name,symbol,description,aliases=[]] of rows){
    rays.push({id:name.replaceAll(' ','-'),name,symbol,category,description,aliases,chargeThirds:0});
  }
}

group('Structured light',[
  // https://arxiv.org/abs/2605.11498
  // https://arxiv.org/abs/1908.04428
  // https://arxiv.org/abs/1209.4680
  // https://arxiv.org/abs/2102.00265
  // https://arxiv.org/abs/2003.11051
  ['ince-gaussian beam','IGb','A laser mode with a pattern of nodes arranged along ellipses and hyperbolas.',['ince gaussian beam','ince-gaussian mode']],
  ['bessel-gauss beam','BGb','A Bessel field enclosed in a Gaussian envelope so the beam carries finite power.',['bessel-gaussian beam','bessel gauss beam']],
  ['weber beam','Wbr','A wave with a parabolic pattern of bright and dark fringes that can resist diffraction.',['weber wave','parabolic nondiffracting beam']],
  ['flat-top beam','Ftb','A beam whose intensity is nearly uniform across its center and falls sharply at the edges.',['top-hat beam','flat top beam','tophat beam']],
  ['frozen wave','Frw','A superposition of Bessel beams chosen to produce a specified intensity profile along the beam axis.',['optical frozen wave','frozen waves']],

  // https://pubmed.ncbi.nlm.nih.gov/23038535/
  // https://arxiv.org/abs/1703.07716
  // https://arxiv.org/abs/2404.13747
  // https://arxiv.org/abs/2103.01094
  ['pearcey beam','Pcy','A beam whose bright curved edges meet in a cusp and can refocus after an obstruction.',['cusp beam']],
  ['swallowtail beam','Swt','A light field shaped by a swallowtail caustic where several paths of light converge.',['swallowtail caustic beam']],
  ['butterfly beam','Btf','A structured beam with a higher-order pattern of folds and cusps called a butterfly caustic.',['butterfly caustic beam']],
  ['ring airy beam','RAy','An Airy pattern wrapped into concentric rings that can focus abruptly as they propagate.',['ring-airy beam','circular airy beam']],
  ['ring pearcey vortex beam','RPv','A circular Pearcey pattern with a twisting phase around the beam axis.',['ring-pearcey vortex beam']],
  ['tornado wave','Tnw','A rapidly rotating light pattern formed by interfering two ring Airy beams with opposite twists.',['optical tornado','tornado waves']],

  // https://arxiv.org/abs/1908.04428
  // https://arxiv.org/abs/1708.01786
  // https://arxiv.org/abs/2103.16138
  // https://arxiv.org/abs/2407.19443
  ['perfect vortex beam','Pvb','A ring of light designed to keep nearly the same radius as its phase winding changes.',['perfect optical vortex']],
  ['fractional vortex beam','Fvb','A beam prepared with a noninteger phase winding and a phase discontinuity.',['fractional optical vortex']],
  ['pin-like optical vortex beam','Povb','A long, narrow vortex beam whose ring size and brightness can be tailored along its path.',['pin-like vortex beam','povb']],
  ['optical vortex knot','Ovk','A beam with a dark line of undefined phase that forms a closed knot in space.',['knotted light','vortex knot']],

  // https://pubmed.ncbi.nlm.nih.gov/18059825/
  // https://arxiv.org/abs/1501.03192
  // https://www.nature.com/articles/nmat3280
  // https://arxiv.org/abs/0903.1693
  // https://arxiv.org/abs/1910.13047
  ['optical bottle beam','Obb','A three-dimensional dark pocket surrounded by brighter light.',['bottle beam','dark focus']],
  ['optical tractor beam','Otb','A beam that can pull a suitable particle toward the source through light scattering.',['optical pulling beam','tractor beam']],
  ['superoscillatory beam','Sob','A beam whose waves interfere to form a region of unusually fine spatial oscillations.',['superoscillation beam']],
  ['photonic nanojet','Pnj','A narrow concentration of light on the shadow side of a transparent microscopic object.',['photonic jet','optical nanojet']],
  ['photonic hook','Phk','A curved jet of light formed near a microscopic structure that focuses light asymmetrically.',['optical hook']],
]);

group('Optical pulse',[
  // https://arxiv.org/abs/2508.05943
  // https://arxiv.org/abs/2307.01019
  // https://arxiv.org/abs/2109.02833
  // https://arxiv.org/abs/2006.12603
  // https://arxiv.org/abs/1905.00098
  // https://arxiv.org/abs/gr-qc/0603024
  ['light spring','Lspr','A pulse whose intensity winds into a helix because different colors carry different orbital angular momenta.',['helical light pulse']],
  ['spatiotemporal optical vortex','Stov','A pulse whose phase winds through space and time, carrying orbital angular momentum across its direction of travel.',['stov','space-time optical vortex']],
  ['photonic toroidal vortex','Ptv','A pulse with a vortex core that closes into a ring.',['optical vortex ring','toroidal vortex pulse']],
  ['flying doughnut pulse','Fdp','A pulse with toroidal electromagnetic fields whose spatial and temporal profiles are intertwined.',['flying doughnut','flying donut','flying donut pulse']],
  ['flying focus','Ffc','A pulse whose brightest focus travels along the beam axis at a speed set by its color and timing.',['flying focus pulse']],
  ['bessel-x pulse','BXp','A pulsed superposition of conical waves with an X-shaped profile in space and time.',['bessel x wave','bessel-x wave']],
]);

group('Light and optics',[
  // https://arxiv.org/abs/physics/0509054
  // https://arxiv.org/abs/1711.11128
  // https://arxiv.org/abs/1710.06869
  // https://arxiv.org/abs/1711.05463
  // https://arxiv.org/abs/1605.03899
  ['optical standing wave','Osw','Opposing light waves interfere to form alternating bright and dark regions at fixed positions.',['standing light wave']],
  ['optical speckle','Spkl','A grainy intensity pattern produced by interference of scattered waves with different phases.',['laser speckle','speckle field']],
  ['partially polarized light','Prpl','Light with a degree of polarization between zero and one.',['partially polarised light','partial polarization']],
  ['s-polarized light','Sγp','Light with its electric field perpendicular to the plane of incidence.',['s-polarised light','s polarization']],
  ['p-polarized light','Pγp','Light with its electric field parallel to the plane of incidence.',['p-polarised light','p polarization']],
  ['left circularly polarized light','Lcp','Light whose electric field traces a circle with left-handed rotation under the chosen viewing convention.',['left circularly polarised light','lcp light','left circular polarization']],
  ['right circularly polarized light','Rcp','Light whose electric field traces a circle with right-handed rotation under the chosen viewing convention.',['right circularly polarised light','rcp light','right circular polarization']],
]);

group('Structured light',[
  // https://arxiv.org/abs/2101.06939
  // https://arxiv.org/abs/2005.08717
  // https://arxiv.org/abs/1906.05377
  // https://arxiv.org/abs/physics/0612114
  // https://arxiv.org/abs/1601.06072
  ['vector vortex beam','Vvb','A vortex beam whose polarization changes around its axis.',['vector vortex light']],
  ['hybrid vector beam','Hvb','A beam in which the orientation and ellipticity of the local polarization both vary across the field.',['hybrid vector light']],
  ['full poincare beam','Fpb','A beam containing every pure polarization state across its profile.',['full poincare light']],
  ['lemon polarization pattern','LemP','A circularly polarized point surrounded by polarization ellipses with one radial direction and positive half winding.',['lemon c-point']],
  ['star polarization pattern','StrP','A circularly polarized point with three radial directions and negative half winding.',['star c-point']],
  ['monstar polarization pattern','MonP','A circularly polarized point with three radial directions and positive half winding.',['monstar c-point']],
  ['polarization mobius strip','Mbp','A field in which the polarization ellipse axes trace a half-twisted ribbon around a loop.',['optical mobius strip','polarisation mobius strip']],

  // https://arxiv.org/abs/2308.05400
  // https://www.nature.com/articles/s41467-025-63641-6
  // https://arxiv.org/abs/2107.10810
  ['optical skyrmion','Osk','A light texture whose local polarization wraps a sphere as one crosses a two-dimensional region.',['photonic skyrmion','polarization skyrmion']],
  ['optical meron','Omrn','A light texture whose polarization covers half of a sphere.',['photonic meron','optical half-skyrmion']],
  ['optical hopfion','Ohpf','A three-dimensional light field in which curves of equal polarization form linked loops.',['photonic hopfion']],
]);

group('Quantum light',[
  // https://arxiv.org/abs/1212.4412
  // https://arxiv.org/abs/1806.09475
  // https://arxiv.org/abs/1702.08792
  // https://arxiv.org/abs/2005.05105
  ['photonic fock state','Fck','Light with an exact number of photons in a chosen mode.',['fock state','photon number state','number state']],
  ['coherent light state','Coh','A quantum state with a well-defined field amplitude and a Poisson distribution of photon counts.',['coherent state','glauber state']],
  ['photon-added coherent state','Pac','A coherent state modified by the addition of a photon.',['single-photon-added coherent state','spacs']],
  ['photon-subtracted thermal state','Psth','Thermal light selected by a detection event that removes one or more photons.',['photon-subtracted thermal light']],
  ['pseudothermal light','Pth','Light with thermal-like fluctuations produced by scattering coherent light.',['pseudo-thermal light']],
  ['superbunched light','Sbu','Light whose photons arrive in groups more strongly than in ordinary single-mode thermal light.',['photon superbunching']],
  ['antibunched light','Abu','Light in which detecting one photon reduces the chance of detecting another immediately afterward.',['photon antibunching','anti-bunched light']],

  // https://arxiv.org/abs/2512.17046
  // https://arxiv.org/abs/quant-ph/0302100
  // https://arxiv.org/abs/quant-ph/0703111
  // https://arxiv.org/abs/2210.13758
  ['amplitude-squeezed light','Asq','Light with fluctuations of the amplitude quadrature below the coherent-state level.',['amplitude squeezing']],
  ['phase-squeezed light','Psq','Light with fluctuations of the phase quadrature below the coherent-state level.',['phase squeezing']],
  ['polarization-squeezed light','Spsq','Light with reduced quantum fluctuations in a polarization observable.',['polarisation squeezed light','polarization squeezing']],
  ['two-mode squeezed light','Tmsq','Two optical modes with reduced noise in joint combinations of their field quadratures.',['two-mode squeezing','twin beams']],
  ['optical cat state','Catγ','A quantum superposition of distinct coherent states of light.',['schrodinger cat light','optical schrodinger cat state']],

  // https://arxiv.org/abs/1702.06636
  // https://arxiv.org/abs/1507.01876
  // https://arxiv.org/abs/0910.1325
  // https://arxiv.org/abs/quant-ph/0507128
  ['photonic noon state','Noon','A superposition in which all photons occupy one mode or all occupy the other.',['noon state','n00n state']],
  ['time-bin entangled photons','Tbe','Photons entangled across distinct possible emission times.',['time-bin entanglement']],
  ['frequency-bin entangled photons','Fbe','Photons entangled across distinct combinations of frequencies.',['frequency-bin entanglement']],
  ['hyperentangled photons','Hypγ','Photons entangled in more than one property at once, such as polarization and spatial mode.',['hyperentangled photon pair','hyperentanglement']],
]);

export default rays;
