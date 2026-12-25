// Historical proposals are labels for what authors claimed, not evidence that
// the rays exist. Reference links identify the source of the terminology.
// Local drawing symbols do not specify energy or wavelength.
const rays=[];
function add(category,source,rows){
  const reference=source.startsWith('https:')?source:'https://arxiv.org/abs/'+source;
  for(const [name,symbol,description,aliases=[],chargeThirds] of rows){
    rays.push({id:name.replaceAll(' ','-'),name,symbol,category,description,aliases,reference,
      ...(chargeThirds==null?{}:{chargeThirds})});
  }
}

add('Historical radiation terms','https://www.index-precis.academie1744-rouen.fr/upload/bpt6k56983918.pdf#page=98',[
  ['quaternary rays','Q₄ʳ','Lecaplain suggested this name for a fourth generation of radiation produced when tertiary rays hit matter. It describes a sequence of interactions.',['quaternary radiation','rayons quaternaires']],
]);

// The original text indexes capital ray under mental ray (p. 227).
// For controlled tests of dowsing see https://skepticalinquirer.org/1999/01/testing-dowsing-the-failure-of-the-munich-experiments/
add('Unverified historical claims','https://iapsop.com/ssoc/1935__mermet___principles_and_practice_radiesthesia.pdf#page=42',[
  ['radiesthetic rays','Rdₓ','A historical dowsing claim that objects emit rays detectable with a pendulum. No physical radiation of this kind has been established.',['radiesthetic ray','radiesthetic radiation','rayons radiesthesiques']],
  ['fundamental ray','Frₓ','Mermet claimed that a substance emitted a ray in a characteristic compass direction. This dowsing claim is unverified.',['fundamental rays','rayon fondamental']],
  ['mental ray','Mtₓ','Mermet supposed that a ray connected a distant object to an observer’s brain. No physical link of this kind has been demonstrated.',['mental rays','capital ray','capital rays','rayon mental','rayon capital']],
]);

const hypothetical='Hypothetical particle radiation';
const predicted='Predicted radiation';
const measured='Observed neutrino radiation';

add(hypothetical,'1611.04599',[
  ['dark cosmic rays','CRᵈ','Cosmic rays made of dark matter particles with a small electric charge. The model proposes that the same sources could accelerate these and ordinary particles.',['dark cosmic ray']],
]);
add(hypothetical,'2210.01815',[
  ['cosmic-ray boosted dark matter','CRχ','A proposed flux of dark matter particles that gain energy by colliding with ordinary cosmic rays.',['cosmic ray boosted dark matter','crdm']],
]);
add(hypothetical,'1903.07474',[
  ['mirror cosmic rays','CRᵐ','A proposed cosmic-ray population in a mirror sector. In one model mirror neutrons could turn into ordinary neutrons.',['mirror cosmic ray']],
]);
add(hypothetical,'nucl-ex/0506012',[
  ['cosmic-ray strangelets','CRₛ','Hypothetical small lumps of strange quark matter that could arrive at Earth as cosmic rays.',['cosmic ray strangelets','strangelet flux']],
]);
add(hypothetical,'1609.04451',[
  ['cosmic magnetic monopoles','CrMg','Proposed fast particles with isolated magnetic charge. An air-shower search at the Pierre Auger Observatory found no candidates in its 2004–2012 data.',['cosmic monopole flux','cosmic monopoles']],
]);
add(hypothetical,'1502.04490',[
  ['solar hidden photons','γ′☉','A hypothetical flux of hidden photons from the Sun. The SHIPS experiment looked for their conversion into visible photons.',['solar dark photons','solar hidden photon flux'],0],
]);
add(hypothetical,'1906.01084',[
  ['solar chameleons','χ☉','A hypothetical stream of particles from the Sun whose effective mass depends on their surroundings. CAST searched for their pressure on a membrane.',['solar chameleon flux'],0],
]);

add(hypothetical,'hep-ex/0702006',[
  ['solar axions','a☉','Axions that might escape the solar interior. The CAST experiment searched for their conversion back into X-rays.',['solar axion flux','solar axion beam'],0],
]);
add(hypothetical,'1310.0823',[
  ['primakoff solar axions','aₚ☉','Proposed axions produced when photons interact with electric fields in the solar plasma.',['primakoff axion flux'],0],
  ['abc solar axions','aₑ☉','Proposed solar axions from atomic processes, bremsstrahlung and Compton scattering involving electrons.',['abc axions','abc axion flux'],0],
]);
add(hypothetical,'2304.09539',[
  ['iron-57 solar axion line','a₅₇','A predicted narrow line near 14.4 keV if excited iron-57 nuclei in the Sun emit axions.',['14.4 kev solar axions','57fe axions'],0],
]);
add(hypothetical,'0903.0618',[
  ['geoaxions','a⊕','Axions that could carry energy away from the hot interior of Earth if they exist and interact with electrons.',['geo-axions','geoaxion flux'],0],
]);
add(hypothetical,'hep-ph/0012361',[
  ['axion string radiation','aₛₜ','Axions that could be emitted as hypothetical cosmic axion strings evolve and decay.',['axions from strings'],0],
]);
add(hypothetical,'2101.09287',[
  ['cosmic axion background','aᵇᵍ','A predicted population of relativistic axions spread across the universe. Its spectrum would depend on how the axions were produced.',['cosmic axion radiation'],0],
]);
add(hypothetical,'1110.6397',[
  ['diffuse supernova axion background','aₛₙ','The combined flux of axions that could have escaped from collapsing stars throughout cosmic history.',['dsab','supernova axion background'],0],
]);
add(hypothetical,'2003.02206',[
  ['axion echo','γₐₑ','A faint returning electromagnetic signal predicted if an outgoing wave stimulates the decay of dark matter axions into photon pairs.',['axion echoes','axion gegenschein'],0],
]);
add(hypothetical,'2211.03873',[
  ['dark bremsstrahlung','γ′ᵇ','A process in which a charged particle scattering from a nucleus would emit a hypothetical dark photon.',['dark photon bremsstrahlung'],0],
]);

add(predicted,'hep-ph/0505211',[
  ['gravitational cherenkov radiation','GCkv','Radiation that sufficiently fast particles could lose to gravity if a gravitational mode travels more slowly than light.',['gravitational cherenkov effect'],0],
]);
add(predicted,'2109.10812',[
  ['scalar cherenkov radiation','ϕᶜʳ','A predicted loss of energy into scalar waves by a particle traveling faster than those waves in certain theories of gravity.',['scalar cherenkov effect'],0],
]);
add(predicted,'hep-ph/0507200',[
  ['spin light of neutrino','γₛν','A proposed emission of a photon as a neutrino with a magnetic moment changes its spin state in dense matter.',['neutrino spin light','spin light of a neutrino'],0],
]);
add(predicted,'hep-ph/0611128',[
  ['spin light of electron','γₛₑ','A proposed electromagnetic signal from a change in the spin state of an electron moving through dense nuclear matter.',['electron spin light','spin light of an electron'],0],
]);
add(predicted,'hep-ph/9710431',[
  ['z-burst','Zᵇᵗ','A proposed shower of particles from the decay of a Z boson formed when an extremely energetic neutrino collides with a relic antineutrino.',['z burst','z-bursts']],
]);

add(measured,'1909.02257',[
  ['geoneutrinos','ν⊕','Antineutrinos emitted by radioactive decay inside Earth. Measurements give information about heat produced by that decay.',['geoneutrino flux','geo-neutrinos','terrestrial antineutrinos'],0],
]);
add(measured,'2204.07029',[
  ['solar neutrinos','ν☉','Neutrinos emitted by nuclear reactions in the Sun. Detectors can follow the changing flux as Earth moves around the Sun.',['solar neutrino flux'],0],
  ['pp neutrinos','νₚₚ','Solar neutrinos emitted when two protons fuse into a deuteron and release a positron.',['proton-proton neutrinos'],0],
  ['pep neutrinos','νₚₑₚ','Solar neutrinos released as two protons and an electron combine to form a deuteron.',['proton electron proton neutrinos'],0],
]);
add(measured,'2205.15975',[
  ['cno neutrinos','ν꜀ₙₒ','Neutrinos from a chain of stellar fusion reactions that uses carbon, nitrogen and oxygen as catalysts. Borexino detected them from the Sun.',['cno cycle neutrinos'],0],
]);
add(measured,'astro-ph/0107260',[
  ['supernova neutrino burst','νₛₙ','A brief pulse of neutrinos and antineutrinos from a collapsing star. Detectors recorded such a burst from supernova 1987A.',['supernova neutrinos','supernova antineutrinos'],0],
]);
add(measured,'2309.07560',[
  ['atmospheric neutrinos','νₐₜ','Neutrinos created when particles in cosmic-ray showers decay in the atmosphere of Earth.',['atmospheric neutrino flux'],0],
]);
add(predicted,'2309.07560',[
  ['prompt atmospheric neutrinos','νₚᵣ','A predicted component of the atmospheric flux produced mainly by the rapid decay of charmed hadrons.',['prompt atmospheric neutrino flux'],0],
]);
add(predicted,'1912.13135',[
  ['solar atmospheric neutrinos','νₐ☉','Cosmic rays striking the outer layers of the Sun should produce showers that emit neutrinos.',['solar atmospheric neutrino flux'],0],
]);
add(predicted,'2111.14870',[
  ['cosmic neutrino background','νᵇᵍ','A relic population of neutrinos and antineutrinos left over from the early universe. Direct detection remains a goal of experiments.',['relic neutrinos','cnub','cosmic neutrino background radiation'],0],
]);
add(predicted,'0812.3157',[
  ['diffuse supernova neutrino background','νᵈˢ','The combined neutrino signal expected from stellar core collapses throughout cosmic history.',['dsnb','supernova relic neutrinos'],0],
]);
add(predicted,'2409.01740',[
  ['cosmogenic neutrinos','νᵍᶻ','Very high-energy neutrinos expected from cosmic rays interacting with background light on their way through space.',['gzk neutrinos','cosmogenic neutrino flux'],0],
]);

export default rays;
