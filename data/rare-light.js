// Optical modes, confined excitations and pulses. The symbols are short
// local labels, and the names refer to particular experiments or models.
const modes=[];
function group(category,rows){
  for(const [name,symbol,description,aliases=[]] of rows){
    modes.push({id:name.replaceAll(' ','-'),name,symbol,category,description,aliases:[name+'s',...aliases]});
  }
}

group('Hybrid optical excitation',[
  // https://pubmed.ncbi.nlm.nih.gov/26176485/
  ['plexcimon','PxcM','A three-way hybrid of a molecular excitation, a localized plasmon on a nanoparticle and a propagating plasmon on a metal film.'],
  // https://pubs.acs.org/doi/full/10.1021/acsphotonics.7b01032
  // https://mpl.mpg.de/fileadmin/user_upload/Marquardt_Division/2017_Chiral_Photonics/ChiralPhotonics_Program_extended.pdf#page=13
  ['chiraliton','ChLt','A hybrid of a valley exciton and a surface plasmon in which the spin is tied to the direction of travel.'],
  // https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.84.5094
  ['dark-state polariton','DkPt','A light pulse mixed with a collective atomic excitation that avoids populating a short-lived excited state.',['dark state polariton']],
  // https://journals.aps.org/pra/abstract/10.1103/PhysRevA.93.041802
  ['rydberg polariton','RyPt','Light coupled to a collective excitation of atoms in highly excited Rydberg states.'],
  // https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.131.196602
  ['landau polariton','LdPt','A cavity photon mixed with a transition between magnetic energy levels of a two-dimensional electron gas.'],
  // https://pubmed.ncbi.nlm.nih.gov/24686676/
  ['bloch surface wave polariton','BsPt','A hybrid of an exciton and a light wave guided along the surface of a periodic dielectric stack.',['bloch surface polariton']],
  // https://www.sciencedirect.com/science/article/abs/pii/S0749603610001266
  ['tamm exciton polariton','TmPt','A hybrid of a quantum-well exciton and a Tamm plasmon at the interface of a metal and a layered mirror.',['tamm-exciton polariton']],
]);

group('Theoretical optical excitation',[
  // https://opg.optica.org/josab/abstract.cfm?uri=josab-30-9-2507
  ['soliplasmon','SlPm','A proposed bound state of a self-confined optical beam and a surface plasmon polariton.'],
  // https://hnmu.edu.vn/upload/user/tin-bai/tap-chi/tckh-so-24-kh-tu-nhien-va-cong-nghe-dh-thu-do-06-2018.pdf#page=45
  // https://doi.org/10.1515/nanoph-2022-0765
  ['hybridon','HybD','A confined vibration in a semiconductor model combining a longitudinal optical phonon with interface polariton modes.'],
  // https://www.nature.com/articles/nphys1534
  ['axion polariton','AxPt','Light coupled to a collective axion-like oscillation inside a magnetic topological insulator.'],
  // https://journals.aps.org/prl/abstract/10.1103/hlk5-589d
  ['higgs polariton','HgPt','A proposed hybrid of light and an oscillation in the strength of superconducting order.'],
]);

group('Optical surface wave',[
  // https://www.nature.com/articles/s41586-021-03755-1
  ['ghost polariton','GhPt','A surface mode whose field both oscillates and decays as it extends into a crystal such as calcite.',['ghost hyperbolic surface polariton']],
  // https://www.nature.com/articles/s41467-025-58197-4
  ['shear polariton','ShPt','A polariton with an asymmetric propagation pattern caused by direction-dependent optical losses in a low-symmetry material.',['hyperbolic shear polariton']],
  // https://doi.org/10.1515/nanoph-2021-0693
  ['image polariton','ImPt','A mode formed when a polariton in a thin layer interacts with its electromagnetic image in a nearby metal.'],
  // https://www.nature.com/articles/srep24447
  ['spoof localized surface plasmon','SfLp','A localized electromagnetic resonance in a patterned conductor that mimics an optical plasmon at much lower frequencies.',['spoof lsp']],
  // https://pubmed.ncbi.nlm.nih.gov/25166110/
  ['uller-zenneck wave','UzWv','A wave guided along the boundary of two dielectrics, one of which absorbs energy.',['uller zenneck wave','zenneck surface wave']],
  // https://pubmed.ncbi.nlm.nih.gov/27805637/
  ['bloch surface wave','BlSw','Light confined to the surface of a periodic stack of dielectric layers.',['bloch surface mode']],
  // https://opg.optica.org/abstract.cfm?uri=CLEO_SI-2020-SF2O.7
  // https://pure.psu.edu/en/publications/dyakonovvoigt-surface-waves/
  ['dyakonov surface wave','DySw','A wave guided along a dielectric interface in selected directions because one medium has direction-dependent optical properties.',['d’yakonov surface wave','dyakonov wave']],
  ['dyakonov-voigt wave','DvWv','A predicted surface wave whose field in one material decays as an exponential multiplied by a linear function of depth.',['dyakonov-voigt surface wave']],
  // https://www.sciencedirect.com/science/article/abs/pii/S0030402620304095
  ['dyakonov-tamm wave','DtWv','A surface mode supported by the combination of optical anisotropy and a periodically varying material.',['dyakonov-tamm surface wave']],
]);

group('Optical pulse or beam',[
  // https://www.nature.com/articles/nphys1740
  // https://www.nature.com/articles/srep10380
  ['peregrine soliton','PgSl','A single intense peak that grows out of a continuous wave and fades back into it, localized in both time and propagation distance.',['peregrine breather']],
  ['akhmediev breather','AkBr','A periodic train of peaks that grows and decays over a limited propagation distance.'],
  ['kuznetsov-ma soliton','KmSl','A pulse on a continuous background that repeatedly grows and shrinks as it propagates.',['kuznetsov-ma breather','ma breather']],
  // https://www.nature.com/articles/nphys438
  ['optical gap soliton','GapS','A nonlinear pulse able to travel through a periodic optical medium in a band where weak light cannot propagate.',['gap soliton','bragg soliton']],
  // https://www.nature.com/articles/s41467-017-00719-w
  ['dissipative kerr soliton','DkSl','A circulating pulse in an optical resonator sustained by a balance of driving, loss, dispersion and Kerr nonlinearity.',['kerr cavity soliton']],
  // https://pubmed.ncbi.nlm.nih.gov/29328198/
  ['vortex soliton','VxSl','A self-confined beam that carries a phase winding around a dark center.',['optical vortex soliton']],
  // https://www.nature.com/articles/nphoton.2009.264
  ['airy-bessel light bullet','AbLb','A localized pulse with an Airy profile in time and a Bessel profile across the beam, designed to resist spreading in both.',['airy-bessel wave packet']],
  // https://www.sciencedirect.com/science/article/pii/0030401895006362
  ['optical helicon','OpHc','A light wave whose transverse pattern rotates as it travels while keeping its shape in a rotating frame.',['optical helicon wave']],
]);

export default modes;
