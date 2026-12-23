// Condensed-matter excitations and localized textures. These are labels for
// states in a host material. The short drawing symbols are local to PrivChem.
// Keep IDs independent of spelling for stored diagrams.
const category='Quasiparticle or collective excitation';
function entry(id,name,symbol,description,aliases=[],chargeThirds){
  return {id,name,symbol,category,description,aliases,...(chargeThirds==null?{}:{chargeThirds})};
}

export default [
  // Exciton complexes. Six- and eight-body states include vacancies in multiple Fermi seas.
  // https://www.graphene.cam.ac.uk/news/quintons
  // https://www.nature.com/articles/s41467-018-05632-4
  // https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.129.076801
  // https://www.nature.com/articles/s41563-023-01678-y
  entry('quinton','quinton','XX⁻','A negatively charged biexciton made of three electrons and two holes.',['negative biexciton','negatively charged biexciton','five-body exciton'],-3),
  entry('hexciton','hexciton','X₆','A six-body state in which a light-created electron-hole pair couples to excitations in two Fermi seas.',['six-body exciton'],0),
  entry('oxciton','oxciton','X₈','An eight-body state in which a light-created electron-hole pair couples to excitations in three Fermi seas.',['eight-body exciton'],0),
  entry('dipolar-exciton','dipolar exciton','Xᴾ','An electron-hole pair with a permanent electric dipole moment.',['dipole exciton'],0),
  entry('quadrupolar-exciton','quadrupolar exciton','Xᵠ','An exciton with a quadrupole moment that can arise from mixing opposite dipoles.',['quadrupole exciton'],0),

  // Valley, molecular and correlated excitations.
  // https://academic.oup.com/nsr/article/2/1/57/2606155
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC7935363/
  // https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.202411998
  // https://nano-bio.ehu.es/files/articles/Pierluigi_Cudazzo__2015_1027.pdf
  // https://arxiv.org/abs/1205.4609
  // https://www.tuwien.at/en/all-news/news/new-quasi-particle-discovered-the-pi-ton-1
  entry('intravalley-exciton','intravalley exciton','Xᴋᴋ','The electron and hole occupy the same valley of the band structure.',['intra-valley exciton'],0),
  entry('intervalley-exciton','intervalley exciton','Xᴋᴋ′','The electron and hole occupy different valleys of the band structure.',['inter-valley exciton'],0),
  entry('spin-dark-exciton','spin-dark exciton','Xˢᴅ','An exciton whose spin configuration suppresses direct light emission.',['spin-forbidden exciton'],0),
  entry('momentum-dark-exciton','momentum-dark exciton','Xᵏᴅ','An exciton whose momentum prevents direct emission of a photon.',['momentum-forbidden exciton'],0),
  entry('charge-transfer-exciton','charge-transfer exciton','Xᶜᵀ','An electron and a hole bound across different molecules or sites.',['CT exciton'],0),
  entry('self-trapped-exciton','self-trapped exciton','Xˢᵀ','An exciton confined by the local lattice distortion it induces.',['STE'],0),
  entry('hubbard-exciton','hubbard exciton','Xᴴ','A bound pair of a doubly occupied site and a vacant site in a correlated material.',['doublon-holon exciton'],0),
  entry('pi-ton','pi-ton','πₜ','A proposed optical excitation in which fluctuations couple two electron-hole pairs.',['pi ton','π-ton'],0),

  // Charge motion in a magnetic field.
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC3386025/
  // https://journals.aps.org/prb/abstract/10.1103/PhysRevB.100.125409
  // https://www.icts.res.in/sites/default/files/2019-12-27-Son.pdf
  entry('magnetoexciton','magnetoexciton','Xᴮ','An electron-hole excitation in a magnetic field.',['magneto-exciton','magnetic exciton in a field'],0),
  entry('magnetoplasmon','magnetoplasmon','Plᴮ','A collective oscillation of charge carriers in a magnetic field.',['magneto-plasmon']),
  entry('edge-magnetoplasmon','edge magnetoplasmon','EMp','A magnetoplasmon that travels along the boundary of an electron system.',['edge magneto-plasmon']),
  entry('magnetoroton','magnetoroton','MRo','A neutral collective excitation in a fractional quantum Hall fluid.',['magneto-roton'],0),

  // Phonons in layered materials and mixed light-lattice excitations.
  // https://www.nature.com/articles/s41567-025-03134-x
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC12118635/
  // https://www.nature.com/articles/ncomms9789
  // https://www.nature.com/articles/s41586-025-08686-9
  // https://iopscience.iop.org/article/10.1088/1361-6463/aab8bd
  entry('chiral-phonon','chiral phonon','Phχ','A lattice vibration with a handed pattern of atomic motion.',['circularly polarized phonon']),
  entry('flexural-phonon','flexural phonon','ZA','An acoustic bending vibration perpendicular to a sheet.',['out-of-plane acoustic phonon','ZA phonon']),
  entry('out-of-plane-optical-phonon','out-of-plane optical phonon','ZO','An optical vibration with atomic motion perpendicular to a sheet.',['ZO phonon']),
  entry('interlayer-shear-phonon','interlayer shear phonon','Phˢ','A vibration in which layers slide against one another.',['shear mode','interlayer shear mode']),
  entry('layer-breathing-phonon','layer breathing phonon','Phᴮ','A vibration in which the spacing between layers oscillates.',['layer breathing mode','interlayer breathing phonon']),
  entry('surface-phonon-polariton','surface phonon polariton','SPhP','A light wave coupled to a lattice vibration at an interface.',['surface phonon-polariton']),
  entry('hyperbolic-phonon-polariton','hyperbolic phonon polariton','HPhP','A phonon polariton with hyperbolic dispersion in an anisotropic material.',['hyperbolic phonon-polariton']),
  entry('plasmon-phonon-polariton','plasmon-phonon polariton','PlPh','A mode that mixes light, a collective charge oscillation and a lattice vibration.',['phonon-plasmon polariton']),

  // Magnetic excitations.
  // https://www.nature.com/articles/s41467-023-41791-9
  // https://www.nature.com/articles/s41578-023-00632-3
  // https://www.nature.com/articles/nphys2041
  // https://www.nature.com/articles/nphys2161
  // https://www.nature.com/articles/srep09552
  // https://journals.aps.org/prb/abstract/10.1103/PhysRevB.79.224433
  entry('magnon-polaron','magnon polaron','MPh','A hybrid of a spin wave and a lattice vibration.',['magnon-phonon hybrid']),
  entry('spinaron','spinaron','Spn','A bound state formed by coupling an electron to a localized spin excitation.'),
  entry('paramagnon','paramagnon','pMag','A spin-wave-like excitation that persists without long-range magnetic order.'),
  entry('electromagnon','electromagnon','eMag','A spin excitation that an oscillating electric field can drive.',['electric dipole active magnon']),
  entry('helimagnon','helimagnon','hMag','A spin wave in a magnet with helical spin order.',['helical magnon']),
  entry('spin-orbital-polaron','spin-orbital polaron','SOP','A theoretical description of a carrier dressed by both spin and orbital excitations.',['spin-orbit polaron']),

  // Localized magnetic textures.
  // https://www.nature.com/articles/s41467-024-45375-z
  // https://www.nature.com/articles/s41467-024-55489-z
  // https://advanced.onlinelibrary.wiley.com/doi/10.1002/adma.201900264
  // https://journals.aps.org/prb/abstract/10.1103/PhysRevB.99.140407
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC13888440/
  entry('bimeron','bimeron','BiM','A bound pair of half-skyrmion spin textures.',['magnetic bimeron']),
  entry('biskyrmion','biskyrmion','BiSk','A magnetic texture formed from two coupled skyrmions.',['bi-skyrmion']),
  entry('skyrmion-bag','skyrmion bag','SkB','A ring-shaped spin texture enclosing one or more skyrmions.',['magnetic skyrmion bag']),
  entry('skyrmion-tube','skyrmion tube','SkT','A skyrmion texture extending through a three-dimensional magnet.',['skyrmion string']),
  entry('chiral-bobber','chiral bobber','ChB','A short skyrmion tube ending inside a magnet at a Bloch point.',['magnetic bobber']),
  entry('bloch-point','bloch point','BlP','A point in a magnetic texture where the magnetization direction becomes undefined.',['magnetic bloch point']),

  // Superconducting bound states, vortices and collective modes.
  // https://www.nature.com/articles/nphys4150
  // https://www.nature.com/articles/s41467-023-42454-5
  // https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.124.097001
  // https://www.mdpi.com/2410-3896/2/2/21
  // https://www.annualreviews.org/content/journals/10.1146/annurev-conmatphys-031119-050813
  // https://www.nature.com/articles/s41567-024-02412-4
  // https://journals.aps.org/prx/abstract/10.1103/PhysRevX.12.011024
  entry('andreev-bound-state','andreev bound state','ABS','An electron-hole state confined by repeated Andreev reflection.',['andreev state']),
  entry('yu-shiba-rusinov-state','yu-shiba-rusinov state','YSR','A bound state inside the superconducting gap near a magnetic impurity.',['shiba state','YSR state']),
  entry('caroli-de-gennes-matricon-state','caroli-de gennes-matricon state','CdGM','A quantized excitation confined in the core of a superconducting vortex.',['CdGM state','vortex core bound state']),
  entry('abrikosov-vortex','abrikosov vortex','Vᴬ','A magnetic flux line with a core of suppressed superconductivity in a type-II superconductor.',['abrikosov flux line']),
  entry('josephson-vortex','josephson vortex','Vᴶ','A localized phase winding carrying magnetic flux along a Josephson junction.',['josephson fluxon','fluxon']),
  entry('pancake-vortex','pancake vortex','Vᴾ','A vortex concentrated in one sheet of a layered superconductor.'),
  entry('higgs-mode','higgs mode','Hₘ','An oscillation of the magnitude of an order parameter, such as the superconducting gap.',['superconducting higgs mode']),
  entry('leggett-mode','leggett mode','Lₘ','An oscillation of the phase difference between coupled condensates.',['relative phase mode']),
  entry('goldstone-mode','goldstone mode','Gₘ','A low-energy collective motion associated with spontaneously broken continuous symmetry.',['nambu-goldstone mode']),

  // Excitations in quantum liquids.
  // https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.65.1454
  // https://www.sbfisica.org.br/bjp/download/v16/v16a14.pdf
  // https://www.nature.com/articles/nature12136
  // https://journals.aps.org/pr/abstract/10.1103/PhysRev.113.962
  // https://pmc.ncbi.nlm.nih.gov/articles/PMC12840215/
  entry('maxon','maxon','Max','An excitation near the energy maximum between the phonon and roton regions of superfluid helium.'),
  entry('ripplon','ripplon','Rip','A quantum of a capillary wave on a liquid surface.',['quantized capillary wave']),
  entry('first-sound','first sound','S₁','A pressure wave in which the superfluid and normal components move together.'),
  entry('second-sound','second sound','S₂','A wave of temperature or entropy carried by relative motion of the two fluid components.',['entropy wave']),
  entry('third-sound','third sound','S₃','A wave in the thickness of a thin superfluid film.'),
  entry('fourth-sound','fourth sound','S₄','A pressure wave in a confined superfluid with its normal component held still.'),
  entry('electron-bubble','electron bubble','eᴮ','An electron confined inside a cavity it creates in liquid helium.',['helium electron bubble'],-3),
  entry('ionic-snowball','ionic snowball','ISb','A positive ion surrounded by a dense shell of helium atoms in liquid helium.',['helium snowball','atkins snowball']),

  // Electronic excitations named for their local band crossings.
  // https://www.nature.com/articles/nature15768
  // https://physics.aps.org/articles/v10/74
  // https://www.nature.com/articles/nature22390
  // https://www.nature.com/articles/s41586-019-1031-8
  entry('type-i-weyl-fermion','type i weyl fermion','Wᵢ','An electronic excitation near a Weyl crossing with a point-like Fermi surface at the crossing energy.',['type 1 weyl fermion','type-i weyl fermion']),
  entry('type-ii-weyl-fermion','type ii weyl fermion','Wᵢᵢ','A Weyl excitation at the contact between electron and hole pockets.',['type 2 weyl fermion','type-ii weyl fermion']),
  entry('type-i-dirac-fermion','type i dirac fermion','Dᵢ','An excitation near a Dirac crossing whose cone is not overtilted.',['type 1 dirac fermion','type-i dirac fermion']),
  entry('type-ii-dirac-fermion','type ii dirac fermion','Dᵢᵢ','An excitation near a strongly tilted Dirac crossing where electron and hole pockets meet.',['type 2 dirac fermion','type-ii dirac fermion']),
  entry('three-component-fermion','three-component fermion','ψ₃','A quasiparticle at a triply degenerate crossing of electronic bands.',['triple-point fermion','triply degenerate fermion']),
  entry('multifold-fermion','multifold fermion','ψₙ','A quasiparticle formed at a symmetry-protected crossing of several energy bands.',['multifold chiral fermion']),

  // Impurities and carriers dressed by their surroundings.
  // https://advanced.onlinelibrary.wiley.com/doi/10.1002/advs.202305139
  // https://pure.mpg.de/rest/items/item_3650347_1/component/file_3650348/content
  entry('frohlich-polaron','frohlich polaron','FrP','A model of a charge carrier coupled to long-range electric fields from optical phonons.',['fröhlich polaron','froehlich polaron']),
  entry('holstein-polaron','holstein polaron','HoP','A model of a moving charge that couples to local lattice vibrations.'),
  entry('attractive-fermi-polaron','attractive fermi polaron','FP₋','An impurity on the attractive energy branch in a Fermi gas.',['attractive polaron']),
  entry('repulsive-fermi-polaron','repulsive fermi polaron','FP₊','A metastable impurity excitation on the repulsive energy branch in a Fermi gas.',['repulsive polaron'])
];
