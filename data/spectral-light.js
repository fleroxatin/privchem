import {entry} from './research-entries.js?v=1';
const light=(category,source,name,symbol,description,aliases)=>
  entry(category,source,name,symbol,description,aliases,true);
const line=(...row)=>light('Atomic and molecular lines',...row);
const beam=(...row)=>light('Light and optics',...row);
const scatter=(...row)=>light('Scattered light',...row);
const radiation=(...row)=>light('Radiation processes',...row);
const astrophysical=(...row)=>light('Astronomical radiation',...row);

// Extend the existing named hydrogen lines without creating new wavelength
// presets. A parent transition can include several fine-structure components.
// https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm
// https://www2.gemini.edu/observing/resources/near-ir-resources/spectroscopy/hydrogen-recombination-lines
const hydrogen=[];
const orders=['alpha','beta','gamma','delta','epsilon','zeta'];
for(const [series,symbol,lower,existing,last] of [
  ['lyman','Ly',1,2,6],['balmer','H',2,4,6],['paschen','Pa',3,1,6],
  ['brackett','Br',4,0,6],['pfund','Pf',5,0,6],['humphreys','Hu',6,0,6]
]){
  for(let i=existing;i<last;i++){
    const letter=orders[i],short=symbol+'αβγδεζ'[i],upper=lower+i+1;
    const prefix=lower===2?'hydrogen':series;
    const name=prefix+'-'+letter+(lower===2?' light':' radiation');
    const aliases=[series+' '+letter,series+'-'+letter,series+'-'+letter+' line',short];
    if(lower===2)aliases.push('hydrogen '+letter,'h-'+letter);
    hydrogen.push(light('Hydrogen spectral lines',lower<=2?'1311.7538':'2206.03819',name,short==='Brγ'?'Brkγ':short,
      'Light emitted by atomic hydrogen in a transition from level '+upper+' to level '+lower+'.',aliases));
  }
}

export default [
  ...hydrogen,
  line('astro-ph/0512206','92 cm radiation','D92','A radio signal from the hyperfine transition of neutral deuterium.',['deuterium line','92 cm line']),
  line('1405.4893','helium-3 hyperfine line','He3r','A radio line near 8.66 GHz from singly ionized helium-3.',['3.46 cm line','3he ii line']),
  line('1002.3554','sodium d1 light','NaD₁','The longer-wavelength member of the yellow sodium doublet, near 589.6 nm.',['sodium d1 line','na d1']),
  line('1002.3554','sodium d2 light','NaD₂','The shorter-wavelength member of the yellow sodium doublet, near 589.0 nm.',['sodium d2 line','na d2']),
  line('1805.04483','calcium h line','CaHγ','A strong spectral line of singly ionized calcium near 396.8 nm.',['ca ii h']),
  line('1805.04483','calcium k line','CaKγ','A strong spectral line of singly ionized calcium near 393.4 nm.',['ca ii k']),
  line('2506.14921','oxygen iii green line','O3g','The green nebular line of doubly ionized oxygen near 500.7 nm.',['[o iii] 5007','oiii 5007','5007 angstrom line']),
  line('2506.14921','nitrogen ii red line','N2r','The nebular line of singly ionized nitrogen near 658.3 nm.',['[n ii] 6583','nii 6583']),
  line('2506.14921','sulfur ii doublet','S2d','Two red lines of singly ionized sulfur near 671.6 and 673.1 nm.',['[s ii] doublet','sii doublet']),
  line('1705.04326','oxygen i 63 micron line','O63','A fine-structure line of neutral oxygen in the far infrared.',['[o i] 63']),
  line('1705.04326','oxygen iii 88 micron line','O88','A far-infrared line of doubly ionized oxygen.',['[o iii] 88']),
  line('1705.04326','nitrogen ii 122 micron line','N122','A far-infrared line of singly ionized nitrogen.',['[n ii] 122']),
  line('1705.04326','carbon ii 158 micron line','C158','A far-infrared cooling line of singly ionized carbon.',['[c ii] 158','cii 158']),
  line('astro-ph/0011114','hydroxyl main lines','OHm','Radio lines of the OH radical near 1665 and 1667 MHz.',['oh main lines','1665 mhz','1667 mhz']),
  line('astro-ph/0011114','hydroxyl satellite lines','OHs','Radio lines of the OH radical near 1612 and 1720 MHz.',['oh satellite lines','1612 mhz','1720 mhz']),
  line('1004.2479','water maser emission','Wms','Microwave emission amplified by excited water molecules near 22 GHz.',['water maser','h2o maser']),
  line('1004.2479','methanol maser emission','Mms','Radio emission amplified by methanol molecules near 6.7 GHz.',['methanol maser','ch3oh maser']),
  line('2503.17472','carbon monoxide rotational emission','COro','Millimeter and submillimeter lines emitted as carbon monoxide molecules change rotational level.',['co rotational lines']),

  beam('physics/0506132','vacuum ultraviolet light','VUV','Ultraviolet light strongly absorbed by air, often studied in a vacuum.',['vacuum uv','vuv light','vacuum ultraviolet rays']),
  beam('cond-mat/0512163','millimeter waves','mmW','Electromagnetic waves with wavelengths of roughly one to ten millimeters.',['millimetre waves','mmwave','millimeter wave radiation']),
  beam('astro-ph/9904292','submillimeter waves','SmW','Radiation between the far infrared and millimeter bands.',['submillimetre waves','submillimeter radiation']),
  beam('1806.03372','blackbody radiation','BBγ','Thermal radiation with a spectrum determined by temperature alone.',['black-body radiation','planck spectrum']),
  beam('1005.2082','random laser light','RndL','Laser light whose feedback comes from multiple scattering inside a disordered material.',['random lasing']),
  beam('physics/0602076','free-electron laser light','FEL','Coherent radiation from a beam of free electrons traveling through a periodic magnetic field.',['free electron laser','fel radiation','xfel']),
  beam('2004.00763','amplified spontaneous emission','ASE','Spontaneously emitted light amplified as it travels through a gain medium.',['ase light','ase radiation']),
  beam('1202.1216','optical frequency comb','Ofc','Light with a series of evenly spaced spectral lines.',['frequency comb','optical comb']),
  beam('1707.04437','supercontinuum light','SCon','Light broadened across a wide range of frequencies by nonlinear propagation.',['supercontinuum radiation','supercontinuum generation']),
  beam('2601.09608','attosecond pulse train','Aptγ','A sequence of light bursts, each lasting on the scale of billionths of a billionth of a second.',['attosecond train']),
  beam('2601.09608','isolated attosecond pulse','Iapγ','A single ultrashort light pulse on the attosecond timescale.',['attosecond light pulse']),
  beam('0711.1054','heralded single photon','Hspγ','A single photon whose arrival is signaled by detecting its partner.',['heralded photon']),
  beam('quant-ph/0210142','biphoton','Bipγ','Two photons described by a joint optical wavefunction.',['biphotons','biphoton state']),
  beam('1007.4967','photon triplet','Triγ','Three correlated photons generated together, for example by cascaded down-conversion.',['photon triplets']),
  beam('2208.06575','mollow triplet','Mlw','Three peaks in the resonance fluorescence of a strongly driven two-level emitter.',['mollow sidebands']),
  beam('0901.3439','second-harmonic light','SHG','Light generated at twice the input frequency in a nonlinear medium.',['second harmonic generation','frequency doubling']),
  beam('0901.3439','third-harmonic light','THG','Light generated at three times the input frequency.',['third harmonic generation','frequency tripling']),
  beam('1404.3779','high-harmonic radiation','HHG','Radiation at high multiples of the driving laser frequency.',['high harmonic generation','high order harmonics']),
  beam('1811.02604','sum-frequency light','SFG','Light produced at the sum of two input frequencies.',['sum frequency generation']),
  beam('1811.02604','difference-frequency light','DFG','Light generated at the frequency difference of two input waves.',['difference frequency generation']),
  beam('2502.01305','four-wave mixing light','Fwm','Light from the nonlinear mixing of optical waves in a third-order process.',['four wave mixing','four-wave mixing']),
  beam('quant-ph/0210142','parametric down-conversion light','Spdc','Light from the conversion of a pump photon into two lower-energy photons in a nonlinear medium.',['spontaneous parametric down-conversion','downconverted light']),

  scatter('2401.04146','mie scattering','Mie','Light scattered by a sphere, including cases where its size is comparable to the wavelength.',['mie light scattering']),
  scatter('quant-ph/0511258','bragg scattering','Brgγ','Light reinforced in particular directions by a regularly spaced structure.',['bragg diffraction']),
  scatter('1401.2362','brillouin scattering','Briγ','Light shifted in frequency by interactions with sound waves in a material.',['brillouin light scattering']),
  scatter('1901.06973','stimulated raman scattering','SRS','Light amplified by the transfer of energy between optical fields through a molecular or lattice vibration.',['stimulated raman light']),
  scatter('1901.06973','coherent anti-stokes raman scattering','CARS','Coherent light shifted upward in frequency by an excited vibration.',['coherent anti-stokes light']),
  scatter('1910.09832','hyper-rayleigh scattering','HRy','Light scattered at twice the incident frequency by a collection of nonlinear scatterers.',['hyper rayleigh scattering']),
  scatter('1803.05415','thomson scattering','Thγ','Elastic scattering of low-energy light by a free charged particle in its rest frame.',['thomson radiation']),
  scatter('1807.00101','light-by-light scattering','LbL','A quantum process in which photons scatter from one another.',['photon-photon scattering','gamma gamma scattering']),
  scatter('nucl-ex/0209005','delbruck scattering','Dlb','Elastic photon scattering through virtual electron-positron pairs in a nuclear electric field.',['delbrueck scattering']),

  radiation('physics/0003021','diffraction radiation','Difγ','Radiation generated as a charged particle passes an edge or an opening without striking the material.'),
  radiation('physics/0612077','edge radiation','Edγ','Radiation associated with a relativistic particle entering or leaving a bending magnet.'),
  radiation('physics/0609151','parametric x-rays','PXR','X-rays generated when the field of a fast charged particle interacts with a crystal lattice.',['parametric x-ray radiation']),
  radiation('1712.06140','undulator radiation','Undγ','Radiation that builds up coherently as relativistic electrons undergo small periodic deflections.',['undulator light']),
  radiation('1712.06140','wiggler radiation','Wigγ','Broadband radiation produced by larger repeated magnetic deflections of a relativistic particle.'),
  radiation('1803.05415','betatron radiation','Btrγ','Radiation from transverse oscillations of energetic electrons in a focusing field.',['betatron x-rays']),
  radiation('2005.00885','reversed cherenkov radiation','RCk','Cherenkov radiation directed backward relative to a moving charge in certain materials.',['reverse cherenkov radiation']),
  radiation('2607.26573','cherenkov diffraction radiation','CDr','Light generated as a fast charge passes close to a dielectric without crossing it.'),
  radiation('astro-ph/0507230','resonant transition radiation','Rtrγ','Transition radiation enhanced near a resonant frequency of an inhomogeneous plasma.'),
  radiation('1702.02804','josephson radiation','JJγ','Electromagnetic emission from the oscillating current in a voltage-biased Josephson junction.',['ac josephson radiation']),
  light('Theoretical radiation','2508.21212','vacuum cherenkov radiation','VCk','A proposed emission in theories where a charged particle can outrun light in a vacuum.'),

  astrophysical('astro-ph/0001314','jitter radiation','Jitγ','Radiation from relativistic electrons making small deflections in a tangled magnetic field.'),
  astrophysical('1501.04994','curvature radiation','Crvγ','Emission from relativistic charges following curved magnetic field lines.'),
  astrophysical('1501.04994','synchro-curvature radiation','SCv','Emission combining motion along curved field lines with gyration around them.',['synchrocurvature radiation']),
  astrophysical('astro-ph/0010159','inverse compton radiation','ICγ','Photons boosted to higher energies by fast electrons.',['inverse compton scattering']),
  astrophysical('astro-ph/0010159','synchrotron self-compton radiation','SSC','Synchrotron photons boosted by the same population of electrons that produced them.',['synchrotron self compton']),
  astrophysical('astro-ph/0010159','external compton radiation','ECγ','Light from outside an energetic plasma that gains energy by scattering from its electrons.',['external compton scattering']),
  astrophysical('1609.04815','synchrotron maser emission','SynM','Coherent radiation produced by stimulated emission from relativistic particles in a magnetic field.',['synchrotron maser']),
  astrophysical('astro-ph/0311584','lyman continuum radiation','LyC','Radiation energetic enough to ionize hydrogen in its ground state.',['lyman continuum photons']),
  astrophysical('1612.01786','lyman-werner radiation','LWγ','Ultraviolet light that can dissociate molecular hydrogen through electronic excitation.',['lyman werner photons']),
  astrophysical('1611.08305','free-bound radiation','Fbγ','Continuum light emitted when a free electron is captured into a bound state of an ion.',['recombination continuum']),
  astrophysical('1611.08305','hydrogen two-photon continuum','H2γ','Pairs of photons that share the energy of a hydrogen transition from the metastable 2s level to the 1s level.',['two-photon continuum']),
];
