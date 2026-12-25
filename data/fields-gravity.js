import {entry} from './research-entries.js?v=1';
const field=(...row)=>entry('Hypothetical field',...row);
const particle=(...row)=>entry('Hypothetical particle',...row);
const object=(...row)=>entry('Hypothetical compact object',...row);
const config=(...row)=>entry('Theoretical field configuration',...row);
const kind=(...row)=>entry('Particle class',...row);

export default [
  field('0910.1853','gelaton','Glt','A heavy scalar field whose effective potential depends on the kinetic energy of the inflaton.'),
  field('1201.1220','gaugeon','Gauq','An auxiliary field used to describe changes of gauge in a quantized field theory.'),
  kind('0712.4368','bradyon','Brd','A category for particles with mass that move below the speed of light.',['tardyon','tardyons']),
  kind('0712.4368','luxon','Lxn','A category for massless particles traveling at the speed of light in vacuum.'),
  particle('0711.4716','kairon','Kai','A speculative excitation in a model that prescribes its initial data along a worldline.'),
  particle('0905.4146','superbradyon','SBr','A proposed constituent with a limiting speed much greater than the speed of light.'),
  particle('1105.6327','lighton','Lgt','The massless scalar source in a model of the lightlike limit of a gravitational field.'),
  particle('1105.6327','helixon','Hlx','The massless source with helicity in a model of the lightlike limit of a rotating gravitational field.'),
  particle('hep-th/0610240','riccion','Ric','A proposed scalar particle associated with spacetime curvature in a higher-derivative model of gravity.'),
  particle('hep-ph/0306191','gravexciton','Gvx','A proposed excitation of the size of extra spatial dimensions.',['gravitational exciton']),
  particle('hep-ph/0606153','kaluza-klein graviton','Gkk','A graviton mode carrying momentum in an extra compact dimension.',['kk graviton','kaluza klein graviton']),
  particle('hep-ph/0504203','gravireggeon','GRg','A gravitational exchange described by a Regge trajectory in a model with an extra dimension.'),
  particle('1905.07232','susyon','Susy','The stable, massive gravitino proposed in a model of frozen supersymmetry.'),
  particle('2601.14389','loryon','Lry','A proposed particle that acquires a substantial fraction of its mass from electroweak symmetry breaking.'),
  particle('1403.5027','hooperon','Hpr','A proposed dark matter particle studied as a possible explanation of excess gamma rays near the Galactic center.'),
  particle('1807.09606','magneticon','Mgc','A proposed spin-half carrier of magnetic charge in a model with electric and magnetic symmetry.'),
  particle('hep-th/0002083','bidyon','Bdy','A model pair of dyons with equal electric charges and opposite magnetic charges.'),
  particle('0707.3228','branion','Brnq','A fermion confined to move along a one-dimensional brane in a gauge theory.'),
  particle('hep-ph/0103102','qualiton','Qlt','A soliton used to model a quark carrying color.'),
  particle('1801.00915','fakeon','Fko','A degree of freedom kept in internal processes of a quantum field theory but excluded from physical incoming and outgoing particles.'),

  field('hep-ph/9905467','flaton','Fltn','A scalar with a very flat potential that can drive a short period of thermal inflation.'),
  field('1007.4277','modulaton','Mdt','A light field whose fluctuations change the local decay rate of the inflaton during reheating.',['modulon','modulons']),
  field('1903.11607','isocurvaton','Icv','An additional massive scalar coupled to the inflaton in a model of early cosmic expansion.'),
  field('2511.02184','reheaton','Rht','A field whose decay produces radiation as the early universe reheats.'),
  field('astro-ph/0702002','cuscuton','Csc','A scalar field with a constraint in place of the usual local propagation of scalar waves.'),
  field('1111.1437','systolon','Sys','The scalar gravitational mode in unimodular bimode gravity.'),
  field('2603.28966','conformalon','Cfl','An effective scalar degree of freedom associated with the conformal anomaly in gravity.'),
  field('1612.05492','flaxion','Flxq','A proposed particle that plays the roles of both an axion and a flavon in a theory of flavor.'),
  field('1812.03999','thraxion','Thrx','A light axion mode associated with linked throat regions in a compact extra-dimensional geometry.'),
  field('1808.08971','axiodilaton','AxD','A complex field combining the axion and the dilaton in type IIB string theory.',['axio-dilaton']),

  config('astro-ph/9311037','axiton','Axt','A dense, localized pattern of oscillating axion fields.'),
  config('hep-ph/9908316','q-axiton','Qax','An oscillating charged scalar lump studied in models of a fragmenting cosmic condensate.',['q axiton']),
  config('2112.14183','thermalon','Thm','A static bubble configuration used to model a thermal transition between gravitational vacua.'),
  config('1106.5377','gravipulson','Gpl','A self-gravitating, pulsating lump of a scalar field.'),
  config('hep-th/0509044','gyraton','Gyrt','A model of a spinning pulse of radiation and the gravitational field it creates.'),
  config('hep-th/0606064','flucton','Fct','A proposed topological fluctuation of the vacuum in a field theory that generalizes instantons.'),
  config('hep-th/0412276','bisphaleron','Bsp','An unstable field configuration on a separate branch of solutions from the ordinary sphaleron.'),
  config('0802.3275','antisphaleron','ASph','The partner of a sphaleron in electroweak field configurations with opposite topological contributions.',['anti-sphaleron']),
  config('hep-th/0209153','gauge toron','Torg','A gauge field configuration defined on a torus with twisted boundary conditions.',['yang-mills toron']),
  config('1305.1241','instanton-dyon','Idy','A monopole-like constituent of a finite-temperature instanton with nontrivial holonomy.',['monopole-instanton','instanton dyon']),
  config('1105.0436','torelon','Torl','A tube of color flux that wraps around a periodic spatial direction in a lattice gauge theory.'),

  object('1302.6581','classicalon','Clsn','A proposed extended configuration of many soft quanta in a theory of high-energy scattering.'),
  object('2302.08353','saturon','Strq','A hypothetical object whose microscopic states reach an entropy bound.'),
  object('2004.03947','eicheon','Eic','A nonsingular compact object proposed in a model of gravitational collapse.'),
  object('hep-th/9308068','cornucopion','Crnp','A gravitational configuration with a long internal throat in dilaton gravity.'),
  object('2506.13145','planckon','Plnq','A proposed constituent of a black hole with a mass set by the reduced Planck mass.'),
  object('2505.02804','planckeon','Plke','A proposed Planck-scale fluctuation modeled as the mouth of a quantum wormhole.'),
  object('1611.04895','planckonion','Plko','A layered theoretical model of a compact object with a black-hole-like mass-to-radius ratio at each layer.'),
];
