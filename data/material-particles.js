// Material excitations. Symbols are drawing abbreviations local to PrivChem.
// The name is also the stable drawing ID for each of these single-word entries.
const mode='Quasiparticle or collective excitation';
const proposed='Theoretical quasiparticle';
function entry(name,symbol,description,aliases=[],category=mode){
  return {id:name,name,symbol,category,description,aliases:[name+'s',...aliases]};
}

export default [
  // Vibrational modes of disordered solids, molecular crystals and phonon pairs.
  // https://arxiv.org/abs/cond-mat/9907132
  // https://arxiv.org/abs/cond-mat/9605083
  // https://arxiv.org/abs/cond-mat/9812122
  entry('propagon','Prg','A vibration that travels like a wave through a disordered solid.',['propagating vibrational mode']),
  entry('diffuson','Dfs','An extended vibration that spreads energy by diffusion through a disordered solid.',['diffusive vibrational mode']),
  entry('locon','Lcn','A vibration confined to a small group of atoms in a disordered solid.',['localized vibrational mode']),
  entry('vibron','Vib','A quantum of internal molecular vibration, such as the stretching of a bond.',['molecular vibration']),
  entry('libron','Lib','A quantum of the rocking motion of a molecule around its preferred orientation.',['molecular libration']),
  entry('biphonon','BPh','A bound pair of phonons in a vibrating lattice.',['two-phonon bound state']),

  // Spin waves, magnetized spin chains and spin-orbit models.
  // https://arxiv.org/abs/1504.06609
  // https://arxiv.org/abs/cond-mat/0005174
  // https://iopscience.iop.org/article/10.1088/1742-6596/200/2/022027
  // https://arxiv.org/abs/1508.00744
  // https://arxiv.org/abs/2002.07351
  entry('bimagnon','BiMg','An excitation involving two quanta of spin waves in a magnet.',['two-magnon excitation']),
  entry('trimagnon','TriMg','An excitation involving three quanta of spin waves in a magnet.',['three-magnon excitation']),
  entry('psinon','ψₚ','A quasiparticle used to describe spin fluctuations in a partially magnetized antiferromagnetic chain.'),
  entry('antipsinon','ψ̄ₚ','A partner excitation that pairs with a psinon in a magnetized spin chain.'),
  entry('singlon','Sg₀','A proposed collective excitation with zero total spin in a square lattice antiferromagnet.',['spin singlet excitation'],proposed),
  entry('quintuplon','Qt₂','A predicted fivefold excitation in a model of electrons with spin-orbit coupling.',['quintuplet excitation'],proposed),

  // Electronic interference, vibrations of electron crystals and electron-phonon coupling.
  // https://arxiv.org/abs/cond-mat/0211590
  // https://arxiv.org/abs/cond-mat/0211324
  // https://arxiv.org/abs/cond-mat/0306423
  // https://arxiv.org/abs/cond-mat/0002229
  entry('cooperon','Cpr','A mode describing interference between electron paths that trace each other in reverse through a disordered material.',['time-reversed diffusion mode'],proposed),
  entry('magnetophonon','MPhₑ','A collective vibration of a crystal of electrons in a magnetic field.',['electron crystal vibration']),
  entry('magnetopolaron','MgP','An excitation formed when electronic motion in a magnetic field couples to lattice vibrations.',['magnetic field polaron']),

  // Electron-hole complexes in doped semiconductors, monolayers and quantum dots.
  // https://www.nature.com/articles/s42005-018-0033-4
  // https://arxiv.org/abs/2207.12760
  // https://arxiv.org/abs/2509.12461
  entry('collexon','Clx','A proposed electron-hole pair stabilized by exchange with an electron gas in a doped semiconductor.',[],proposed),
  entry('bicollexon','BClx','A proposed complex of a collexon and an additional excitation within the electron gas.',[],proposed),
  entry('quadruplon','Qpl','A proposed state in a semiconductor monolayer where two electrons and two holes act as one inseparable group.',['four-body exciton'],proposed),
  entry('triexciton','XXX','A state containing three electron-hole pairs, studied in individual semiconductor quantum dots.',['triple exciton']),
];
