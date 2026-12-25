// The diagrams use local abbreviations. Model-specific states have their own
// labels even when the underlying spins or particles are already in the catalog.
const modes=[];
function group(category,rows){
  for(const [name,symbol,description,aliases=[]] of rows){
    modes.push({id:name.replaceAll(' ','-'),name,symbol,description,category,aliases:[name+'s',...aliases]});
  }
}

group('Magnetic excitation',[
  // https://arxiv.org/abs/2501.17380
  ['altermagnon','AltM','A spin wave of an altermagnet. Its polarization can change with the direction it travels.',['chiral altermagnon']],
  // https://www.nature.com/articles/s41467-022-34342-1
  // https://arxiv.org/abs/2011.02448
  ['quarton','Qrt','A group of three spin-1/2 sites excited into a spin-3/2 quartet in a magnetic chain.'],
  ['spin doublon','Sdb','An excited doublet of three spin-1/2 sites in a trimer chain. The three spins have total spin 1/2.',['trimer doublon']],
  // https://arxiv.org/abs/2107.08915
  ['dirac magnon','Dmg','A spin wave near a cone-shaped crossing of magnon bands, observed in the kagome magnet FeSn.'],
]);

group('Theoretical magnetic excitation',[
  // https://www.nature.com/articles/s41598-020-76321-w
  // https://doi.org/10.1103/PhysRevB.81.184401
  ['dimeron','Dmr','A proposed magnetic pair in a manganite in which two manganese sites share an electron.'],
  // https://arxiv.org/abs/2503.12565 (Fig. 2)
  ['singleton','Snt','A spin-zero singlet excitation of a trimer in a chain of weakly coupled groups of three spin-1 sites.'],
  ['penton','Pnt','A spin-two excitation of three spin-1 sites in a trimer chain. It has five spin projections.'],
  ['hepton','Hpt','A spin-three excitation of three spin-1 sites in a trimer chain. It has seven spin projections.'],
  // https://arxiv.org/abs/2504.16847
  ['bitriplon','Btt','A pair of triplet excitations in a quantum magnet. A lattice vibration can excite the pair together.',['triplon pair']],
  // https://arxiv.org/abs/1406.0570
  ['dipolar chiron','Chn','A chiral excitation predicted when dipolar interactions couple rotational states and motion in a gas of polar molecules.',['molecular chiron']],
  // https://arxiv.org/abs/cond-mat/9504122
  ['antispinon','Asp','The counterpart of a spinon in a one-dimensional model with separate spin and charge excitations.',['anti-spinon']],
  // https://arxiv.org/abs/2310.11646
  ['dirac spinon','Dsp','A fractional spin excitation with a cone-shaped energy spectrum proposed for kagome quantum spin liquids.'],
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC5036007/
  ['weyl magnon','Wmg','A spin wave near an isolated crossing of two magnon bands carrying a topological charge in three dimensions.'],
]);

group('Magnetic texture',[
  // https://pubmed.ncbi.nlm.nih.gov/30069062/
  ['magnetic droplet soliton','Drs','A localized region of precessing spins sustained by a spin-polarized current in a magnetic film.',['droplet soliton','spin droplet']],
  // https://arxiv.org/abs/2001.00729
  // https://www.nature.com/articles/s41467-025-63759-7
  ['neel skyrmion','Nsk','A skyrmion whose in-plane spins point toward or away from the center.',['radial skyrmion']],
  ['bloch skyrmion','Bsk','A skyrmion whose in-plane spins circulate around its center.',['tangential skyrmion']],
  ['hybrid skyrmion','Hsk','A skyrmion combining radial and circulating spin patterns. Their balance can vary through a magnetic multilayer.',['hybrid chiral skyrmion']],
]);

group('Theoretical spin texture',[
  // https://arxiv.org/abs/1805.04990
  ['toron','Trn','In a chiral magnet, a finite skyrmion filament with a point defect called a Bloch point at each end.',['magnetic toron']],
  // https://www.colorado.edu/soft-matter-physics/sites/default/files/attached-files/2020_voinescu_prl.pdf
  ['heliknoton','Hkn','A knotted Hopf soliton in a helical background. Observed in liquid crystals and modeled in chiral magnets.'],
  // https://arxiv.org/abs/1108.4330
  ['antihopfion','Ahp','A knotted texture with the opposite Hopf index to its partner hopfion.',['anti-hopfion']],
  // https://arxiv.org/abs/2509.09344
  ['antibimeron','Abm','An in-plane magnetic texture with the opposite topological charge to its partner bimeron.',['anti-bimeron']],
  // https://arxiv.org/abs/1510.08200
  ['antisoliton','Asl','A localized excitation with opposite topological charge to a soliton, as in a sine-Gordon spin chain.',['anti-soliton']],
]);

group('Theoretical topological excitation',[
  // https://arxiv.org/abs/1012.1080
  ['yang-lee anyon','Yla','An anyon in a nonunitary model with the same fusion rule as a Fibonacci anyon.',['yang lee anyon']],
  // https://arxiv.org/abs/2106.05451
  ['freeon','Fre','A point excitation that can move freely in all three dimensions of a lattice model that also hosts immobile fractons.'],
  // https://arxiv.org/abs/1909.02814 (Tables VI and VII, Figs. 7 and 10)
  ['volumeon','Vmn','A point excitation confined to move within a three-dimensional slice of a higher-dimensional lattice.'],
  ['chairon','Chir','A chair-shaped string excitation with a crease in a higher-dimensional fracton model.'],
  ['yuon','Yun','A Y-shaped excitation formed by three joined strings in a four-dimensional fracton model.'],
  ['cloverion','Clv','A string excitation in a five-dimensional fracton model whose projection has three petals.'],
  ['xuon','Xun','An X-shaped excitation formed by four U-shaped strings in a five-dimensional fracton model.'],
]);

export default modes;
