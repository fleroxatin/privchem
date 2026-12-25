// Keep ambiguous terms qualified so names for atoms and high-energy particles
// stay distinct. The linked papers document the interpretation for each label.
import {entry} from './research-entries.js?v=1';
const mode='Quasiparticle or collective excitation';
const model='Theoretical quasiparticle';
const texture='Topological excitation';

export default [
  entry(mode,'https://www.nature.com/articles/s41565-023-01421-3',
    'water hydron','Wdyn','A collective fluctuation of electric charge in water that can exchange energy with a graphene plasmon.',['hydron quasiparticle']),
  entry(mode,'https://www.nature.com/articles/s41467-024-47852-x',
    'hund exciton','Xhd','An excitation in nickel phosphorus trisulfide whose energy is set mainly by Hund exchange and whose motion is linked to the spins.',['hunds exciton']),
  entry(mode,'https://www.nature.com/articles/s41535-024-00675-x',
    'spin-orbit exciton-magnon','Xom','A spin wave mixed with an excitation between spin-orbit levels in iron phosphorus trisulfide.',['hybrid spin-orbit exciton-magnon']),
  entry(mode,'https://www.nature.com/articles/s41586-025-08862-x',
    'dynamical axion','Dax','A collective magnetic mode that modulates the magnetoelectric response of layered manganese bismuth telluride.',['dynamical axion quasiparticle','axion quasiparticle']),

  entry(mode,'https://www.nature.com/articles/s41586-024-08274-3',
    'fractional exciton','Xfr','A bound pair of oppositely charged fractional excitations in separate layers of a quantum Hall system.',['fractional quantum hall exciton']),
  entry(model,'https://journals.aps.org/prxquantum/abstract/10.1103/hxmb-pn4z',
    'anyon-trion','Atrn','A predicted bound state of an exciton and a fractional quasihole in neighboring layers.',['anyon trion']),
  entry(mode,'https://www.nature.com/articles/s41586-024-07201-w',
    'chiral graviton','Cgrv','A spin-two collective mode associated with fluctuations of the internal geometry of a quantum Hall liquid.',['chiral graviton mode']),
  entry(model,'https://www.nature.com/articles/s41567-026-03338-9',
    'quantum hall parton','Qptn','An emergent constituent used to describe fractionalization of an electron in a quantum Hall liquid.',['emergent parton']),

  entry('Theoretical spin texture','https://pubs.acs.org/doi/10.1021/acs.jpclett.3c02419',
    'multimeron','Mmrn','A sequence of coupled merons predicted in an antiferromagnetic layer of manganese on iridium.',['antiferromagnetic multimeron']),
  entry(texture,'https://www.nature.com/articles/s41467-022-34370-x',
    'skyrmionic cocoon','Scoc','A compact three-dimensional magnetic texture confined to a portion of the thickness of a multilayer.',['skyrmion cocoon']),
  entry(texture,'https://pubmed.ncbi.nlm.nih.gov/27300955/',
    'twistion','Tstn','A localized twist in a confined chiral liquid crystal accompanied by four point defects.'),
  entry(texture,'https://www.nature.com/articles/s41467-023-40710-2',
    'alice ring','Alrg','A half-quantum vortex loop that can form as a point defect decays in a spinor condensate.'),
  entry(texture,'https://journals.aps.org/prl/abstract/10.1103/mn34-7bj5',
    'antifluxon','Afxn','A Josephson vortex carrying a quantum of magnetic flux in the opposite direction to a fluxon.',['anti-fluxon']),

  entry(model,'https://journals.aps.org/prb/abstract/10.1103/PhysRevB.91.165102',
    'flavoron','Flvr','A fractional excitation in an SU(4) chain with intertwined spin and orbital quantum numbers.',['flavouron']),
  entry(model,'cond-mat/0511604',
    'spin-chain coloron','Scol','A fractional excitation carrying one of three color labels in the SU(3) Haldane-Shastry spin chain.',['su(3) coloron']),
];
