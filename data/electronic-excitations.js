// Electronic states and collective modes. Drawing symbols are local abbreviations.
const mode='Quasiparticle or collective excitation';
const proposed='Theoretical quasiparticle';
function entry(name,symbol,description,aliases=[],category=mode){
  return {id:name.replaceAll(' ','-'),name,symbol,category,description,aliases:[name+'s',...aliases]};
}

export default [
  // Exciton fine structure and multiexciton cascades in quantum dots.
  // https://arxiv.org/abs/cond-mat/0408605
  // https://arxiv.org/abs/cond-mat/0502584
  // https://arxiv.org/abs/1508.03193
  // https://pubs.rsc.org/en/content/articlehtml/2025/cp/d5cp00608b
  // https://arxiv.org/abs/1907.08815
  entry('orthoexciton','Xor','The triply degenerate exciton in the yellow series of cuprous oxide.',['ortho exciton']),
  entry('paraexciton','Xpa','The lower-energy singlet partner of the orthoexciton in cuprous oxide.',['para exciton']),
  entry('quadexciton','X₄','A state with four electron-hole pairs in a quantum dot. It can emit light as it decays to a triexciton.',['tetraexciton','tetraexcitons']),
  entry('pentaexciton','X₅','A state of five electron-hole pairs confined in the same quantum dot.',['five-pair exciton','quintexciton','quintexcitons']),

  // Excitations of semiconductor electron gases and quantum Hall liquids.
  // https://www.nature.com/articles/s41467-020-14683-5
  // https://arxiv.org/abs/1810.13061
  // https://arxiv.org/abs/cond-mat/0510095
  // https://arxiv.org/abs/0908.3039
  entry('mahan exciton','Xmh','An optical excitation enhanced by the response of a dense electron gas to a newly created hole.',['fermi edge exciton']),
  entry('suris tetron','Tsu','A proposed four-body state combining a negative trion with a hole in the surrounding Fermi sea.',['suris four-body state'],proposed),
  entry('quasiexciton','Xqe','A predicted complex formed when a trion couples to the surrounding electrons in a fractional quantum Hall liquid.',['quasi-exciton'],proposed),
  entry('magnetobiexciton','MBx','A predicted pair of magnetoexcitons with opposing electric dipoles in a stack of conducting layers.',['magnetic biexciton'],proposed),

  // Charged complexes and light coupled to matter in cavities.
  // https://iopscience.iop.org/article/10.1088/0953-8984/19/29/295212
  // https://arxiv.org/abs/1703.07873
  // https://arxiv.org/abs/2403.10693
  // https://www.np.phy.cam.ac.uk/wp-content/uploads/sites/50/2024/06/science12-adqwmcav3.pdf
  // https://arxiv.org/abs/0908.3040
  // https://arxiv.org/abs/cond-mat/0312286
  // https://arxiv.org/abs/2210.14331
  entry('quatron','Qtn','A proposed charged complex of three electrons and one hole, or three holes and one electron, in semiconductor layers.',[],proposed),
  entry('quatron-polariton','Qtp','A proposed hybrid of a cavity photon and a doubly charged quatron.',['quatron polariton'],proposed),
  entry('trion-polariton','TrP','A hybrid light-matter state produced by strong coupling between light and a charged exciton.',['trion polariton','charged exciton polariton']),
  entry('dipolariton','Dpl','A cavity photon mixed with direct and indirect excitons in coupled quantum wells.',['dipolar polariton']),
  entry('magnetopolariton','MgtP','A hybrid of a magnetoexciton and a cavity photon predicted in graphene under a strong magnetic field.',['magnetoexciton polariton'],proposed),
  entry('bipolariton','Bplt','A bound pair of polaritons used to model a biexciton coupled to light in a quantum well.',['polariton molecule'],proposed),
  entry('phonoriton','Phrt','A hybrid mode of a phonon, an exciton and a photon observed in a semiconductor microcavity.',['phonon exciton photon hybrid']),

  // Polaron clusters assembled in chromium tribromide and charge order in magnetite.
  // https://www.nature.com/articles/s41467-025-62552-w
  // https://www.nature.com/articles/nature10704
  entry('tripolaron','Pol₃','A cluster of three polarons observed in a single sheet of chromium tribromide.'),
  entry('tetrapolaron','Pol₄','A four-polaron cluster whose apparent charge in a surface measurement can be smaller than its electron count.'),
  entry('pentapolaron','Pol₅','A cluster of five polarons assembled from individually trapped electrons in chromium tribromide.'),
  entry('trimeron','Tmr','An electronic state spread across a line of three iron sites in magnetite.',['three-site trimeron']),

  // Charge dynamics in Hubbard models, doped Mott systems and the electron gas.
  // https://arxiv.org/abs/cond-mat/0208480
  // https://iopscience.iop.org/article/10.1088/1367-2630/18/2/023033
  // https://arxiv.org/abs/cond-mat/0601174
  // https://arxiv.org/abs/1102.2221
  // https://arxiv.org/abs/2407.09746
  entry('antiholon','Ahl','The charge partner of a holon in the upper Hubbard band of a one-dimensional electron model.',['anti-holon'],proposed),
  entry('multiplon','Mpln','A family of correlated groups of holes predicted in the spectrum of a Hubbard chain.',[],proposed),
  entry('dopon','Dpn','A charged spin-half fermion used to represent a doped carrier in models of strongly correlated electrons.',[],proposed),
  entry('cofermion','Cfm','A predicted composite of an electron with a holon or a hole with a doublon in a doped Mott system.',[],proposed),
  entry('excitron','Exr','A predicted electron dressed by low-energy electron-hole excitations in a three-dimensional electron gas.',[],proposed),

  // Driven Fermi seas, charge oscillations and electromagnetic modes.
  // https://arxiv.org/abs/1603.04903
  // https://arxiv.org/abs/1906.07712
  // https://arxiv.org/abs/1507.03140
  // https://arxiv.org/abs/1909.05538
  // https://arxiv.org/abs/1801.04580
  // https://arxiv.org/abs/2205.06239
  // https://arxiv.org/abs/1604.00068
  entry('anti-leviton','ALev','A single hole in an electron sea produced by reversing the polarity of a leviton pulse.',['antileviton','antilevitons']),
  entry('half-leviton','HLv','A predicted zero-energy excitation with half an electron charge on average, accompanied by electron-hole pairs.',['half leviton'],proposed),
  entry('helicon','Hlc','A transverse electromagnetic wave that travels through a conductor in a static magnetic field.',['helicon wave']),
  entry('tamm plasmon','Ptm','An optical mode trapped at the boundary between a metal and a layered dielectric mirror.',['tamm plasmon polariton']),
  entry('charge-transfer plasmon','Pctr','An oscillation that moves charge back and forth across a conducting link between nanoparticles.',['charge transfer plasmon']),
  entry('interband plasmon','Pib','A collective oscillation of electrons involving transitions between different energy bands.'),
  entry('intraband plasmon','Pia','A collective oscillation of charge within a single partially filled energy band.'),
  entry('intervalley plasmon','Piv','A predicted collective mode that transfers electrons between separate valleys of a semiconductor band.',['inter-valley plasmon'],proposed),
];
