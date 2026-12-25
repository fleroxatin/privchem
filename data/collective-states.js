import {entry} from './research-entries.js?v=1';

const mode=(...row)=>entry('Quasiparticle or collective excitation',...row);
const theory=(...row)=>entry('Theoretical quasiparticle',...row);
const defect=(...row)=>entry('Lattice defect',...row);
const model=(...row)=>entry('Statistical model',...row);

export default [
  theory('1807.02168','halon','Hloq','An impurity at a quantum critical point whose charge splits between a small core and a large halo.',['halon quasiparticle']),
  theory('2410.22418','moaton','Moaq','A quasiparticle whose energy reaches its minimum at a nonzero momentum in a proposed phase of dense matter.'),
  theory('2007.00551','neutralon','Ntlq','A neutral collective excitation that can mediate interactions between electrons in a quantum Hall device.'),
  theory('cond-mat/0005396','braggoriton','Brgp','A hybrid light and matter excitation in a photonic crystal where Bragg diffraction competes with polariton dispersion.'),
  {...mode('2303.04194','photoneutron','Phnq','A neutron emitted by a nucleus after it absorbs a photon.'),category:'Particle radiation',chargeThirds:0},
  {...mode('1609.02880','photoion','Phiq','An ion produced when light ejects one or more electrons.'),category:'Particle radiation'},
  defect('cond-mat/0310283','defecton','Dfn','A point defect that can propagate through a quantum crystal instead of staying at one lattice site.'),
  defect('1711.04222','impuriton','Impq','An impurity that moves as a quantum excitation, such as a helium-3 atom in solid helium-4.'),
  defect('cond-mat/0405010','vacancion','Vacq','A mobile vacancy in a quantum crystal. The empty site spreads through the lattice by atomic exchange.'),
  defect('1806.11002','crowdion','Cwd','An extra atom accommodated by compressing a row of neighboring atoms in a crystal.'),
  defect('2109.12631','twiston','Twf','A localized change in the twist angle of stacked graphene sheets.',['twist angle fault']),

  mode('cond-mat/0512149','gradon','Grd','A vibration confined to part of an elastic chain whose masses or spring strengths vary along its length.'),
  mode('cond-mat/9908042','shearon','Shrq','A collective motion of a confined layer excited as its boundaries slide past one another.'),
  mode('0905.4285','smecton','Smct','A low-energy fluctuation of the stripes in an ordered electronic system.'),
  mode('quant-ph/0507033','triphonon','Ph₃','A group of three vibrational quanta. In nonlinear lattices they can form a localized excitation.',['triphonon breather']),
  mode('quant-ph/0507033','quadriphonon','Ph₄','A four-phonon excitation studied in a nonlinear lattice.',['quadriphonon breather']),
  mode('2601.15231','antimagnon','Mg₋','A negative-energy spin wave with an inverted dispersion in a driven magnet.',['anti-magnon']),
  mode('1306.1118','geoelectron','eGeo','An electron in Earth’s interior, studied for the small statistical alignment of its spin by the geomagnetic field.'),
  mode('cond-mat/0304393','ripplopolaron','Rplp','An electron coupled to the dimple it creates on a liquid helium surface.'),
  theory('1612.06397','pseudomagnetic helicon','PmH','A collective wave predicted to propagate in strained Dirac or Weyl materials under an effective magnetic field.'),

  theory('2001.08112','alphonon','Alfv','A proposed quantum of an Alfven wave in a magnetized plasma.',['alfven wave quantum']),
  theory('1503.08824','chiral bogoliubon','ChBg','A directional Bogoliubov excitation predicted in a weakly interacting bosonic system with a vortex lattice.',['bogoliubon','bogoliubons']),
  theory('0906.0456','conformon','Cfmn','A proposed quantum of local shape change that can carry energy along a helical molecular chain.'),
  theory('2112.11603','depleton','Dpt','An impurity bound to a local drop in the density of a one-dimensional quantum fluid.'),
  theory('2211.08853','dissipaton','Dspt','An auxiliary excitation that represents fluctuations of the environment around an open quantum system.'),
  theory('2207.02369','entropon','Enp','A collective vibration associated with entropy production in an active solid.'),
  theory('1010.5100','flexuron','Flxr','An electron trapped by its interaction with bending fluctuations of a crystalline membrane.'),
  theory('0809.0204','heaton','Htn','A proposed packet of thermal waves in a model of heat transport on very short timescales.'),
  theory('2211.14991','incoherenton','Ich','A quasiparticle used to describe the loss of coherence in an open many-body system.'),
  theory('2106.10550','matteron','Mtrq','The proposed quantum of a coherent matter wave in a model of an atomtronic oscillator.'),
  theory('1112.5843','solectron','Sle','An electron bound to a traveling soliton in a lattice.'),
  theory('1104.2707','soundaron','Snd','A hole coupled to an acoustic plasmon in graphene near a metal gate.'),
  theory('2011.03797','pairon','Prnq','Two holes bound in a local antiferromagnetic environment in a model of cuprate superconductors.'),
  theory('2202.08379','pexciton','Pxq','A trion bound to two holes in the conduction band of a doped semiconductor monolayer.'),
  theory('2312.13070','quadron','Qdr','A correlated group of two electrons and two holes in a quantum dot, modeled as a single four-body complex.'),
  theory('2303.07087','quodon','Qdn','A proposed mobile packet of vibrational energy that travels along an atomic row.'),
  theory('1108.4872','rashbon','Rsh','A bound pair of fermions whose properties are set by Rashba spin-orbit coupling.'),
  theory('2311.12121','scramblon','Scb','A collective mode used to describe how initially local quantum information spreads through a many-body system.'),
  theory('cond-mat/0012445','berryon','Bryq','A vortex associated with a geometric phase in a model of the pseudogap in cuprates.'),
  theory('2203.05336','magnon-cooparon','MgCp','A magnon coupled to a cloud of superconducting correlations in a magnet next to a superconductor.',['cooparon','cooparons','magnon cooparon']),
  theory('cond-mat/0607736','branyon','Brny','A topological excitation associated with extended objects in higher-dimensional lattice models.'),
  theory('hep-th/9702017','superanyon','SAn','A supersymmetric generalization of a particle with fractional spin in two spatial dimensions.'),

  model('2107.06556','hysteron','Hys','A two-state unit with different thresholds for switching in each direction, used to model memory in materials.'),
  model('cond-mat/9601129','excluson','Excl','An excitation obeying fractional exclusion statistics. Occupying a state changes the number of states available to other excitations.'),
  model('hep-th/0105004','orthofermion','OrF','A hypothetical particle for which only one particle can occupy an orbital, regardless of spin.'),
  model('hep-th/0105004','orthoboson','OrtB','The boson-like counterpart of an orthofermion in a generalized theory of quantum statistics.'),
  model('hep-ph/0308089','paraboson','ParB','A particle obeying a generalization of Bose statistics called parabose statistics.'),
  model('1310.6049','parafermion','ParF','A generalized fermionic degree of freedom, studied in quantum clock chains.'),
  model('hep-th/0107003','quasiboson','QBs','A composite state, such as a pair of fermions, that approximately obeys Bose statistics.'),
  model('q-alg/9512015','quon','Qun','An excitation with modified exchange rules that can interpolate between Bose and Fermi statistics.'),
  model('hep-th/0005039','cliffordon','Clfd','A proposed quantum object with exchange rules built from a Clifford algebra.'),
];
