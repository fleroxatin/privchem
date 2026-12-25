import {entry} from './research-entries.js?v=1';

const proposal='Hypothetical particle';
const constituent='Hypothetical constituent';
const composite='Hypothetical bound state';
const model='Theoretical excitation';
const statistics='Statistical model';

export default [
  entry(proposal,'1010.4493','alloton','Alₓ','A dark matter candidate assigned an imaginary electric charge in a speculative extension of electromagnetism.'),
  entry(proposal,'1009.3227','annihilon','φᴮ','A hypothetical particle whose annihilations reduce an early imbalance between matter and antimatter before its decay.'),
  entry(proposal,'2107.10739','elvisebrion','Evₛ','A hypothetical object that could travel faster than ordinary light in a hidden sector with a different speed limit.'),
  entry(proposal,'1707.04169','erebon','Eᵣᵦ','A proposed dark matter particle whose decay would generate a gravitational signal in conformal cyclic cosmology.'),
  entry(proposal,'0908.1945','etheron','Etₕ','A constituent of a speculative medium introduced to account for the masses of charged leptons.'),
  entry(proposal,'2512.16976','raritron','R₃₂','A massive spin-three-halves field coupled to gravity in a model of particle production in the early universe.'),
  entry(proposal,'hep-ph/9805288','uhecron','Uhₓ','A massive, strongly interacting particle proposed to explain some exceptionally high-energy cosmic rays.'),
  entry(proposal,'0902.4874','theton','Θₛ','A massless gauge boson of an extra force in a proposed shadow sector.'),
  entry(proposal,'hep-ph/0504287','terafermion','fᵀ','A heavy counterpart of an ordinary fermion in a model with a modified charge and parity symmetry.'),
  entry(proposal,'2011.06264','softon','Tₛᶠ','A hypothetical top-quark partner whose mass softly breaks a symmetry protecting a dark matter particle.'),

  entry(constituent,'0707.1187','antipreon','p̄ᵣ','The proposed antiparticle of a preon. Some models bind preons and antipreons into smaller building blocks of quarks.'),
  entry(composite,'1112.0181','dipreon','P₂ᵣ','A pair of preons bound into a spin-zero unit in a model of quark and lepton structure.'),
  entry(composite,'1112.0181','antidipreon','P̄₂ᵣ','A pair of antipreons proposed as one of the units inside a quark.',['anti-dipreon','anti-dipreons']),
  entry(composite,'2211.02211','prebaryon','Bₚᵣ','A fermion made of three preons in a model where quarks and leptons are composite.'),
  entry(composite,'https://lss.fnal.gov/archive/2021/pub/fermilab-pub-21-771-t.pdf#page=5','diprebaryon','B₂ᵣ','A six-preon state composed of two prebaryons. Some proposed Higgs fields take this form.',['di-prebaryon','di-prebaryons']),
  entry(composite,'https://lss.fnal.gov/archive/2021/pub/fermilab-pub-21-771-t.pdf#page=5','premeson','Mₚᵣ','A meson-like state in a preon model. A vector premeson can be made from one preon and one antipreon.'),
  entry(constituent,'1212.4893','weakton','Wₜₙ','A proposed massless constituent of matter particles and force carriers in the weakton model.'),
  entry(constituent,'1801.01379','hemion','h₁₂','A proposed fermion carrying a half-integer electric charge in units of the elementary charge. Stickons bind hemions together.'),
  entry(proposal,'1801.01379','stickon','gₛₜ','A gauge boson of the proposed force that confines hemions into bound states.'),
  entry(composite,'1801.01379','hemionium','Hₘₙ','A proposed bound state of a hemion and its antiparticle, analogous to quarkonium.',['hemionia']),
  entry(proposal,'1605.09404','hypergluon','gₕᵧ','One of three massless gauge bosons that would bind more elementary constituents into quarks in a composite model.'),
  entry(constituent,'2309.00072','hyperfermion','fₕᵧ','A proposed fermion that can participate in a condensate giving rise to a composite Higgs field.'),
  entry(proposal,'1803.08513','technigluon','gTc','An analogue of a gluon that mediates the proposed technicolor interaction.'),
  entry(constituent,'hep-ph/9403343','technilepton','ℓᵀ','A lepton-like constituent charged under technicolor. A technilepton and its antiparticle could form a technimeson.'),

  entry(model,'1909.00800','lipaton','Lptn','A fermionic excitation in a negative-spin chain model that can also be described as a soliton.'),
  entry(model,'2603.28854','flavomon','Flᵥ','A quantum of a collective flavor wave in a dense neutrino gas.'),
  entry(model,'hep-ph/0507054','quarkon','Qₖ','A quark cluster used to model how particles form as a quark-gluon plasma cools.'),
  entry(model,'hep-ph/0011027','superqualiton','Sqₗ','A soliton representing a quark excitation in a color superconductor with color-flavor locking.'),
  entry(model,'2403.06038','treeon','Tr₃','A proposed junction of color flux tubes in a theory containing gluons alone.'),
  entry(model,'0805.0799','unfermion','fᵤ','A fermionic field with a scaling dimension different from that of an ordinary free fermion.'),
  entry(model,'2305.06730','centron','Cₜᵣ','A mobile particle in Carrollian mechanics that corresponds to an elementary dipole in a fracton model.'),

  entry(statistics,'1702.03528','immanon','Imₙ','A hypothetical particle whose exchange symmetry is defined collectively for more than two particles.'),
  // The shorter form also appears in https://arxiv.org/abs/math-ph/0502050.
  entry(statistics,'1106.0849','boltzmannon','Bₗₜ','A distinguishable particle used in statistical models where individual particles can be tracked separately.',['boltzon','boltzons']),
  entry(statistics,'2210.16368','ewkon','Ewₖ','A hypothetical particle with unconventional statistics. An ewkon gas has been studied as a source of negative pressure.'),
];
