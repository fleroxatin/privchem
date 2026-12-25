// Each entry is a selectable drawing label. Synonyms can describe the same
// physical phenomenon. Symbols are compact PrivChem abbreviations. For particle
// streams a charge, if given, is for one representative particle in thirds of e.
// Historical and unofficial labels do not imply a new particle or wavelength.
const rays=[];
function group(category,rows){
  for(const [id,name,symbol,description,aliases=[],chargeThirds] of rows){
    rays.push({id,name,symbol,category,description,aliases,
      ...(chargeThirds==null?{}:{chargeThirds})});
  }
}

// https://www.orau.org/health-physics-museum/articles/selected-radiological-nuclear-terms.html
// https://iopscience.iop.org/book/mono/978-0-7503-5032-7/chapter/bk978-0-7503-5032-7ch1
group('Particle radiation',[
  ['alpha-ray','alpha rays','α','Helium nuclei emitted in alpha decay.',['α-rays','alpha radiation','alpha particle beam'],6],
  ['beta-ray','beta rays','β','Electrons or positrons emitted in beta decay.',['β-rays','beta radiation']],
  ['beta-minus-ray','beta-minus rays','β⁻','Electrons from beta-minus decay.',['β− rays','beta negative','negative beta rays'],-3],
  ['beta-plus-ray','beta-plus rays','β⁺','Positrons from beta-plus decay.',['β+ rays','beta positive','positive beta rays'],3],
  ['delta-ray','delta rays','δ','Energetic secondary electrons knocked out by passing charged particles.',['δ-rays','δ-rays (Delta rays)','knock-on electrons'],-3],
  ['cathode-ray','cathode rays','e⁻','Electrons travelling from a cathode.',['cathode ray beam','cathodic rays'],-3],
  ['canal-ray','canal rays','I⁺','Positive ions in a gas discharge. Also called anode rays or positive rays.',['canal rays (anode rays)','anode rays','positive rays','positive ion beam','kanalstrahlen']],
  ['electron-ray','electron rays','e⁻','A beam of electrons.',['electron beam','electron radiation'],-3],
  ['positron-ray','positron rays','e⁺','A beam of positrons.',['positron beam','antielectron rays'],3],
  ['neutron-ray','neutron rays','n⁰','A beam of neutrons.',['neutron beam','neutron radiation'],0],
  ['proton-ray','proton rays','p⁺','A beam of protons.',['proton beam','proton radiation'],3],
  ['muon-ray','muon rays','μ±','A beam or stream of muons. The charge sign depends on the muons.',['muon beam','muon radiation']],
  ['neutrino-ray','neutrino rays','ν','A stream of neutrinos.',['neutrino beam','neutrino radiation'],0],
  ['meson-ray','meson rays','M','A general label for a stream of mesons.',['meson beam']],
  ['pion-ray','pion rays','π','A stream of pions.',['pion beam']],
  ['kaon-ray','kaon rays','K','A stream of kaons.',['kaon beam']],
  ['ion-beam','ion beam','I±','A stream of charged atoms or molecules.',['ionic rays','ion rays']],
  ['heavy-ion-beam','heavy ion beam','HI','A stream of heavy ions.',['heavy ion rays','heavy ion radiation']],
  ['deuteron-beam','deuteron beam','d⁺','A beam of deuterium nuclei.',['deuteron rays'],3],
  ['antiproton-beam','antiproton beam','p̄','A beam of antiprotons.',['antiproton rays'],-3],
  ['secondary-cathode-ray','secondary cathode rays','e₂⁻','An older term for electrons released when a primary beam strikes matter.',[],-3],
  ['corpuscular-ray','corpuscular rays','Cp','Historical term for streams of material particles.',['corpuscular radiation']],
  ['secondary-corpuscular-ray','secondary corpuscular rays','Cp₂','Particles produced through interactions of primary radiation.'],
  ['photoelectric-ray','photoelectric rays','eₚ⁻','Here used for electrons emitted when light releases them from matter.',['photoelectrons','photoelectron'],-3],
  ['auger-electrons','auger electrons','eₐ⁻','Electrons ejected when an atom relaxes after an inner-shell vacancy forms.',['auger rays'],-3],
]);

// https://web.lemoyne.edu/giunta/ea/CURIEann.HTML
// https://en.wikipedia.org/wiki/Radon#History
group('Radioactive sources',[
  ['becquerel-ray','becquerel rays','Bqʳ','Historical collective name for emissions from radioactive material.',['becquerel radiations','becquerel radiation']],
  ['uranium-ray','uranium rays','Uʳ','Historical source label for emissions from uranium.',['uranium radiations','uranic rays','uranium radiation']],
  ['radium-ray','radium rays','Raʳ','Emissions associated with radium and its decay products.',['radium radiations','radium radiation']],
  ['polonium-ray','polonium rays','Poʳ','A source label for radiation from polonium.'],
  ['thorium-ray','thorium rays','Thʳ','A source label for radiation from thorium.'],
  ['actinium-ray','actinium rays','Acʳ','A source label for radiation from actinium.'],
  ['neptunium-ray','neptunium rays','Npʳ','A source label for radiation from neptunium.',['neptunium ray','neptunium radiation']],
  ['rutherfordium-ray','rutherfordium rays','Rfʳ','A source label for radiation from rutherfordium.',['rutherfordium ray','rutherfordium radiation']],
  ['radium-emanation-ray','radium emanation rays','Rnʳ','Historical description of radiation from radon and its decay products.'],
]);
group('Fictional rays',[
  ['newtonium-ray','newtonium rays','Nwʳᵃʸ','Fictional radiation from newtonium, element 119 in PrivChem.',['newtonium ray','newtonium radiation']],
  ['wisterium-ray','wisterium rays','²⁸⁴Puʳ','Fictional radiation from wisterium, the PrivChem name for plutonium-284.',['wisterium ray','wisterium radiation','plutonium-284 rays','Pu-284 rays','284Pu rays']],
]);
group('Related historical terms',[
  ['thorium-emanation','thorium emanation','²²⁰Rn','Old name for the gas radon-220, also known as thoron. This label denotes the source.',['thoron','radon-220']],
  ['radium-emanation','radium emanation','²²²Rn','Old name for the gas radon-222. This label denotes the source.',['radon-222']],
  ['actinium-emanation','actinium emanation','²¹⁹Rn','Old name for the gas radon-219, also known as actinon. This label denotes the source.',['actinon','radon-219']],
]);

// https://www.pmodwrc.ch/en/world-radiation-center-2/wcc-uv/history/
// https://jamanetwork.com/journals/jamadermatology/article-abstract/509939
// https://www.nature.com/articles/025274a0
group('Historical rays',[
  ['tithonic-ray','tithonic rays','Tiʳ','John William Draper’s historical term for chemically active light, especially ultraviolet light.',['tithonic radiation'],0],
  ['lenard-ray','lenard rays','Leʳ','Historical name for cathode rays studied beyond a discharge tube.',['lenard radiation'],-3],
  ['crookes-ray','crookes rays','Ckʳ','Older name for cathode rays associated with Crookes tubes.',['crookes radiation'],-3],
  ['goldstein-ray','goldstein rays','Goʳ','Eponym for the positive-ion canal rays studied by Eugen Goldstein.'],
  ['hertzian-ray','hertzian rays','Hzʳ','Early terminology for electromagnetic waves, especially radio waves.',['hertzian waves'],0],
  ['villard-ray','villard rays','Viʳ','Historical reference to the penetrating radiation Paul Villard observed, later called gamma rays.',[],0],
  ['ritter-ray','ritter rays','Riʳ','Historical reference to ultraviolet light beyond the violet end of the spectrum.',['ritterian rays'],0],
  ['dorno-ray','dorno rays','Doʳ','An older term for biologically active solar ultraviolet light.',['dorno radiation'],0],
  ['grenz-ray','grenz rays','Gz','Very soft X-rays. The name refers to their position near the ultraviolet boundary.',['bucky rays','border rays','grenz radiation'],0],
  ['infrarontgen-ray','infraroentgen rays','iX','An older term for very soft X-rays, also called Grenz rays.',['infrarontgen rays','infra-roentgen rays','infraröntgen rays','infraroentgen radiation','infraröntgen radiation'],0],
  ['caloric-ray','caloric rays','Cr','Old terminology associated with theories of heat.',['caloric ray']],
  ['calorific-ray','calorific rays','Cfʳ','An older description of rays distinguished by their heating effect.'],
  ['chemical-ray','chemical rays','Chʳ','Early term for light identified by its chemical effects, especially ultraviolet light.',[],0],
  ['luminous-ray','luminous rays','Luʳ','An earlier name for the visible portion of light.',[],0],
  ['obscure-ray','obscure rays','Obʳ','Historical expression for radiation invisible to the eye.'],
  ['obscure-heat-ray','obscure heat rays','Obʰ','Early expression for invisible heat radiation.',[],0],
  ['dark-ray','dark rays','Dr','Historical description of invisible radiation.'],
  ['black-ray','black rays','Brʳ','An ambiguous historical label for invisible radiation. See also Le Bon’s black rays.'],
  ['ultra-red-ray','ultra-red rays','UR','Older wording for infrared light.',[],0],
  ['extra-red-ray','extra-red rays','ER','Older wording for light beyond the red end of the spectrum.',[],0],
  ['extra-violet-ray','extra-violet rays','EV','Older wording for light beyond the violet end of the spectrum.',[],0],
  ['solar-chemical-ray','solar chemical rays','Sᶜ','Historical expression for photochemically active sunlight.',[],0],
  ['solar-beyond-violet','solar rays beyond violet','Sᵛ','An early description of solar ultraviolet light.',[],0],
  ['solar-beyond-red','solar rays beyond red','Sʳ','An early description of solar infrared light.',[],0],
  ['invisible-light-ray','invisible light rays','Inv','A broad term for radiation outside the visible spectrum.',[],0],
]);

// The existence of a label in a historical list need not establish a distinct
// physical phenomenon. Ambiguous expressions are searchable as informal names.
group('Unofficial ray names',[
  ['orpiment-ray','orpiment rays','Opʳ','PrivChem uses this ray name without a fixed wavelength.',['orpiment ray']],
  ['gyge-ray','gyge rays','Gyʳ','PrivChem uses this ray name without a fixed wavelength.',['gyge ray']],
  ['curie-ray','curie rays','Cuʳ','Informal name associated with the Curies’ research on radioactivity.'],
  ['wiedemann-ray','wiedemann rays','Wiʳ','Unofficial label associated with gas discharge experiments.'],
  ['plucker-ray','plucker rays','Plʳ','Unofficial label associated with early discharge tubes.',['plücker rays','pluecker rays']],
  ['hittorf-ray','hittorf rays','Htʳ','Unofficial reference to Hittorf’s discharge tube experiments.'],
  ['glass-ray','glass rays','Glʳ','Informal description of emissions from glass in discharge tubes.'],
  ['niewenglowski-ray','niewenglowski rays','Nwʳ','Name linked to reported photographic effects of phosphorescent materials. The interpretation is uncertain.',["niewenglowski's rays",'niewenglowski’s rays']],
  ['d-ray','d-rays','Dʳ','Unverified ray label with no single accepted physical meaning.'],
  ['k-ray','k-rays','Kʳ','An ambiguous label. See K-series X-rays for the defined spectral lines.'],
  ['z-ray','z-rays','Zʳ','An unofficial ray name with no single accepted physical meaning.'],
  ['ultraray','ultrarays','Ulʳ','A broad informal label with no fixed spectral range.',['ultra rays']],
  ['cold-ray','cold rays','Coʳ','An informal name with no agreed wavelength or particle type.'],
  ['electric-ray','electric rays','Elʳ','Here used as an informal label for emissions from electrical discharges.'],
  ['discharge-ray','discharge rays','Dsʳ','A broad label for emissions associated with electrical discharges.'],
  ['gifford-ray','gifford rays','Giʳ','An unverified eponym with no established radiation category.'],
  ['biometric-ray','biometric rays','Bmʳ','An unofficial expression with no established radiation category.'],
  ['magnetic-ray','magnetic rays','Mgʳ','Righi proposed streams of bound charges in magnetic fields. This interpretation did not hold up.',['righi rays','righi magnetic rays']],
  ['diacathodic-ray','diacathodic rays','Diʳ','Obscure terminology associated with cathode rays. Its scope is uncertain.'],
  ['paracathodic-ray','paracathodic rays','Paʳ','Obscure terminology associated with discharge tubes. Its scope is uncertain.'],
  ['magnesium-ray','magnesium rays','Mgˡ','A descriptive name for light from burning magnesium.',[],0],
  ['phosphorus-ray','phosphorus rays','Pˡ','Informal description of light associated with phosphorus.',[],0],
  ['firefly-ray','firefly rays','Ff','An informal name for the light from firefly bioluminescence.',[],0],
  ['platinum-ray','platinum rays','Ptʳ','An informal example with no fixed spectral meaning.'],
]);

// https://www.aps.org/apsnews/2007/08/robert-wood-debunks-nrays
// https://phsc.ca/camera/wp-content/uploads/2019/07/Encyclopedia-of-19th-Century-Photography.pdf#page=1558
// https://www.nature.com/articles/1401007c0
group('Disproven rays',[
  ['n-ray','n-rays','Nr','Blondlot’s proposed radiation. Controlled tests exposed the reported effect as an illusion.',['n ray','n-ray','nancy rays']],
  ['blondlot-ray','blondlot rays','Blʳ','Another name for the discredited N-rays.'],
  ['charpentier-ray','charpentier rays','Chᶰ','Informal name for claims of N-rays from living tissue. The claims failed verification.'],
  ['n1-ray','n₁-rays','N₁','A proposed second kind of N-rays, part of the same discredited theory.',['n1-rays','n-1 rays','n₁ rays']],
  ['le-bon-black-ray',"le bon's black rays",'LB','A rejected claim that black rays were a distinct kind of radiation.',['le bon’s black rays','le bon black rays','gustave le bon']],
]);
// https://jamanetwork.com/journals/jama/article-abstract/463702
// https://journals.sagepub.com/doi/10.1177/030631277600600303
group('Speculative rays',[
  ['i-ray','i-rays','Iʳ','A proposed radiation discussed alongside N-rays in 1904. The claim remains unverified.'],
  ['j-ray','j-rays','Jʳ','A historical proposal for a series of X-rays beyond the K series, later abandoned.',['J series','Barkla rays','J phenomenon']],
  ['odic-ray','odic rays','Od','Associated with the proposed odic force. No such physical force is established.',['od rays','odic force']],
  ['vital-ray','vital rays','Vt','A speculative vitalist label with no established physical counterpart.'],
  ['mitogenetic-ray','mitogenetic rays','Mtʳ','Historical claim that weak emissions could induce cell division. The claimed effect is disputed.',['gurwitsch rays','mitogenetic radiation']],
  ['orgone-ray','orgone rays','Orʳ','An unofficial label for the unverified concept of orgone energy.',['orgone radiation']],
  ['scalar-ray','scalar rays','Scʳ','An unofficial term for speculative radiation claims. It has no defined wavelength.',['scalar radiation']],
]);

// https://goldbook.iupac.org/terms/view/C00985
// https://physics.nist.gov/PhysRefData/XrayTrans/Html/search.html
group('X-ray radiation',[
  ['secondary-x-ray','secondary x-rays','X₂','X-rays produced when primary radiation interacts with matter.',[],0],
  ['characteristic-x-ray','characteristic x-rays','Xᶜ','X-rays with energies characteristic of a particular element.',['characteristic radiations','characteristic radiation'],0],
  ['fluorescent-x-ray','fluorescent x-rays','XF','X-rays emitted after excitation by incident radiation.',['x-ray fluorescence','XRF'],0],
  ['scattered-x-ray','scattered x-rays','Xₛ','X-rays redirected through interactions with matter.',[],0],
  ['soft-x-ray','soft x-rays','sX','The lower-energy portion of the X-ray spectrum.',[],0],
  ['hard-x-ray','hard x-rays','hX','The higher-energy portion of the X-ray spectrum.',[],0],
  ['k-series-x-ray','k-series x-rays','Xᴋ','Characteristic X-rays emitted as a vacancy in the K shell is filled.',['K-shell X-rays'],0],
  ['k-alpha-x-ray','k-alpha x-rays','Kα','Characteristic emission from an L to K shell transition.',['Kα rays','K alpha rays'],0],
  ['k-beta-x-ray','k-beta x-rays','Kβ','A group of characteristic K lines including M to K shell transitions.',['Kβ rays','K beta rays'],0],
  ['l-series-x-ray','l-series x-rays','Xʟ','Characteristic X-rays associated with filling vacancies in the L shell.',['L-shell X-rays'],0],
  ['m-series-x-ray','m-series x-rays','Xᴍ','Characteristic X-rays associated with filling vacancies in the M shell.',['M-shell X-rays'],0],
]);

// https://science.nasa.gov/ems/07_infraredwaves/
// https://science.nasa.gov/ems/10_ultravioletwaves/
// https://www.weather.gov/media/chs/newsletters/StormCourier_2010.pdf#page=6
group('Light and optics',[
  ['actinic-ray','actinic rays','Acʳ','Light capable of driving a photochemical change.',['actinic waves','actinic radiation'],0],
  ['heat-ray','heat rays','Ht','Traditional term for radiant heat, often infrared light.',['radiant heat'],0],
  ['thermal-ray','thermal rays','Th','Electromagnetic radiation associated with an object’s temperature.',['thermal radiation'],0],
  ['black-light','black light','BL','A common name for long-wave ultraviolet light, often with some visible violet light.',['blacklight'],0],
  ['luminous-fluorescence','fluorescent rays','Flʳ','Light emitted by fluorescence.',['fluorescence radiations','fluorescence radiation'],0],
  ['phosphorescent-ray','phosphorescent rays','Phʳ','Light from phosphorescence, which can persist after excitation ends.',[],0],
  ['terahertz-ray','terahertz radiation','THz','Radiation between the microwave and infrared regions.',['T-rays','T ray','terahertz rays','terahertz waves'],0],
  ['near-infrared','near-infrared light','NIR','Infrared light near the red end of visible light.',['near infrared rays','near IR'],0],
  ['mid-infrared','mid-infrared light','MIR','Light in the middle part of the infrared range.',['mid infrared rays','middle infrared light'],0],
  ['far-infrared','far-infrared light','FIR','Light in the long-wavelength part of the infrared range.',['far infrared rays'],0],
  ['near-uv','near-ultraviolet light','NUV','Ultraviolet light near the violet end of the visible spectrum.',['near UV','near ultraviolet rays'],0],
  ['far-uv','far-ultraviolet light','FUV','Short-wavelength ultraviolet radiation.',['far UV','far ultraviolet rays'],0],
  ['extreme-uv','extreme ultraviolet light','EUV','Very short-wavelength ultraviolet radiation bordering soft X-rays.',['extreme UV','XUV','extreme ultraviolet rays'],0],
  ['uv-a','ultraviolet a','UVA','Long-wave ultraviolet light.',['UVA rays','UV-A light','ultraviolet A rays'],0],
  ['uv-b','ultraviolet b','UVB','Medium-wave ultraviolet light.',['UVB rays','UV-B light','ultraviolet B rays'],0],
  ['uv-c','ultraviolet c','UVC','Short-wave ultraviolet light.',['UVC rays','UV-C light','ultraviolet C rays'],0],
  ['crepuscular-ray','crepuscular rays','Crʳ','Sunbeams that appear to fan out from behind clouds.',['sunbeams','god rays','twilight rays'],0],
  ['anticrepuscular-ray','anticrepuscular rays','ACʳ','Sunbeams that seem to meet opposite the Sun.',['antisolar rays','anti-crepuscular rays'],0],
  ['ordinary-optical-ray','ordinary ray','oʳ','One of the two rays in a uniaxial birefringent material.',['ordinary rays','o-ray'],0],
  ['extraordinary-optical-ray','extraordinary ray','eʳ','The ray whose effective refractive index varies with direction in a uniaxial crystal.',['extraordinary rays','e-ray'],0],
  ['evanescent-wave','evanescent wave','Ev','An optical field that decays rapidly away from a surface.',['evanescent rays','evanescent light'],0],
]);

// https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/cosmic.html
// https://fermi.gsfc.nasa.gov/science/eteu/tgfs/
// https://science.nasa.gov/universe/glossary/
group('Astronomy and atmosphere',[
  ['solar-ray','solar rays','S☉','Radiation from the Sun.',['solar radiation','sun rays','sunlight'],0],
  ['stellar-ray','stellar rays','S✦','Radiation from stars.',['starlight','stellar radiation'],0],
  ['galactic-cosmic-ray','galactic cosmic rays','GCR','Energetic particles from outside the solar system, within our galaxy.',['galactic cosmic radiation']],
  ['extragalactic-cosmic-ray','extragalactic cosmic rays','EG','Cosmic rays originating beyond our galaxy.'],
  ['solar-cosmic-ray','solar cosmic rays','SCR','Energetic particles from the Sun.',['solar energetic particles','SEP']],
  ['anomalous-cosmic-ray','anomalous cosmic rays','ACR','A cosmic-ray population linked to neutral interstellar atoms entering the heliosphere.'],
  ['ultra-high-energy-ray','ultra-high-energy cosmic rays','UHE','Cosmic rays at the highest measured particle energies.',['UHECR']],
  ['secondary-cosmic-ray','secondary cosmic rays','CR₂','Particles generated when cosmic rays interact with matter, such as Earth’s atmosphere.',['cosmic ray showers','air showers']],
  ['terrestrial-gamma-flash','terrestrial gamma-ray flash','TGF','A brief burst of gamma rays associated with a thunderstorm.',['terrestrial gamma-ray flashes','lightning gamma rays'],0],
  ['gamma-ray-burst','gamma-ray burst','GRB','A transient astronomical burst of gamma radiation.',['gamma ray bursts'],0],
  ['cosmic-microwave-background','cosmic microwave background','CMB','Microwave radiation left over from the early universe.',['relic radiation','cosmic background radiation'],0],
  ['cosmic-x-ray-background','cosmic x-ray background','CXB','Diffuse X-ray glow across the sky from many sources.',['x-ray background'],0],
]);
group('Radiation processes',[
  ['penetrating-ray','penetrating rays','Pnʳ','A general label for radiation that travels through matter.'],
  ['primary-ray','primary rays','R₁','Radiation coming directly from a source.',['primary radiation']],
  ['secondary-ray','secondary rays','R₂','Radiation generated by primary radiation interacting with matter.',['secondary radiation']],
  ['tertiary-ray','tertiary rays','R₃','Radiation generated by a further interaction of secondary radiation.',['tertiary radiation']],
  ['scattered-ray','scattered rays','Rₛ','Radiation whose direction has changed through an interaction.',['scattered radiation']],
  ['bremsstrahlung','bremsstrahlung','Brγ','Radiation from accelerated or decelerated charged particles, often electrons near nuclei.',['braking radiation','braking rays','continuous x-rays'],0],
  ['cherenkov-radiation','cherenkov radiation','Čγ','Light emitted when a charged particle travels faster than the phase velocity of light in a medium.',['čerenkov radiation','cerenkov radiation','cherenkov rays','cherenkov light'],0],
  ['synchrotron-radiation','synchrotron radiation','Syγ','Radiation from relativistic charged particles moving along curved paths.',['synchrotron rays','synchrotron light'],0],
  ['cyclotron-radiation','cyclotron radiation','Cyγ','Radiation from charged particles spiralling in a magnetic field.',['cyclotron rays'],0],
  ['transition-radiation','transition radiation','Trγ','Radiation produced when a charged particle crosses a boundary between different media.',[],0],
  ['annihilation-radiation','annihilation radiation','γγ','Here used for photons from electron–positron annihilation.',['annihilation rays','annihilation gamma rays'],0],
  ['raman-radiation','raman scattering','Raγ','Light scattered with an energy change due to interactions with matter.',['raman rays','raman radiation'],0],
  ['rayleigh-radiation','rayleigh scattering','Ryγ','Light scattered elastically by particles much smaller than the wavelength.',['rayleigh rays','rayleigh radiation'],0],
  ['compton-radiation','compton scattering','Coγ','A photon exchanges energy and momentum with an electron.',['compton rays','compton radiation'],0],
]);

// Historical apparatus and terminology.
// https://www.gutenberg.org/cache/epub/32063/pg32063-images.html (Conduction, Electric)
// https://history.aip.org/exhibits/rutherford/sections/atop-physics-wave.html
// https://www.actaphys.uj.edu.pl/R/41/2/229/pdf (section 3.8)
group('Historical rays',[
  ['magneto-cathode-ray','magneto-cathode rays','Mcʳ','Villard’s proposed neutral rays in a magnetic field. The claim was never established.',['magneto-cathodic rays','magnetocathode rays','villard magneto-cathode rays']],
  ['retrograde-ray','retrograde rays','Rtʳ','Early name for positive rays travelling away from the cathode in a discharge tube.',['retrograde ray','retrograde positive rays']],
  ['beryllium-radiation','beryllium radiation','Beʳ','The penetrating emission from beryllium that helped Chadwick identify the neutron.',['beryllium rays','bothe-becker radiation']],
]);

// https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.118.151801
// https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=103275 (Table 1)
// Neutron energy bands overlap across conventions. None defines a fixed wavelength.
group('Particle radiation',[
  ['antineutrino-beam','antineutrino beam','ν̄ʳ','A beam of antineutrinos, used to study neutrino oscillations.',['antineutrino rays','antineutrino radiation'],0],
  ['thermal-neutron-beam','thermal neutron beam','nₜ','Neutrons with energies typical of thermal motion at room temperature.',['thermal neutrons','thermal neutron radiation'],0],
  ['cold-neutron-beam','cold neutron beam','nᶜ','A beam of neutrons with energies below the usual thermal range.',['cold neutrons','cold neutron radiation'],0],
  ['very-cold-neutron-beam','very cold neutron beam','VCN','Neutrons in the energy band between cold and ultracold neutrons.',['very cold neutrons','VCN beam'],0],
  ['ultracold-neutron-beam','ultracold neutron beam','UCN','Neutrons slow enough for suitable surfaces to reflect them at any angle.',['ultracold neutrons','ultra-cold neutrons','UCN beam'],0],
]);

// https://www.rp-photonics.com/luminescence.html
// https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.74.425
group('Luminescence',[
  ['photoluminescence','photoluminescence','PLγ','Light emitted by a material after it absorbs light.',['photo-luminescence','photoluminescent light'],0],
  ['electroluminescence','electroluminescence','ELγ','Light generated by electrical excitation, as in an LED.',['electroluminescent light','led light'],0],
  ['cathodoluminescence','cathodoluminescence','CLγ','Light emitted by a material struck by a beam of electrons.',['cathodoluminescent light'],0],
  ['radioluminescence','radioluminescence','RLγ','Light emitted by a material exposed to ionizing radiation.',['radioluminescent light','scintillation light','scintillation'],0],
  ['triboluminescence','triboluminescence','Tbγ','Light produced by rubbing, crushing or separating materials.',['triboluminescent light'],0],
  ['chemiluminescence','chemiluminescence','Chγ','Light released as excited products of a chemical reaction lose energy.',['chemoluminescence','chemiluminescent light'],0],
  ['bioluminescence','bioluminescence','Biγ','Light generated by chemical reactions in living organisms.',['bioluminescent light'],0],
  ['thermoluminescence','thermoluminescence','TLγ','Light released on warming a material that stored energy during earlier exposure to radiation.',['thermally stimulated luminescence'],0],
  ['sonoluminescence','sonoluminescence','Soγ','Flashes of light from collapsing bubbles driven by sound in a liquid.',['sonoluminescent light','single-bubble sonoluminescence'],0],
]);

// https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2021.688284/full
// https://www.rp-photonics.com/polarization_of_light.html
group('Structured light',[
  ['gaussian-beam','gaussian beam','GB','A light beam with a bell-shaped intensity profile across its width.',['gaussian light beam','gaussian mode'],0],
  ['hermite-gaussian-beam','hermite-gaussian beam','HG','A laser mode with a rectangular arrangement of bright lobes.',['hermite gaussian beam','hermite-gaussian mode'],0],
  ['laguerre-gaussian-beam','laguerre-gaussian beam','LG','A family of circular laser modes that can carry orbital angular momentum.',['laguerre gaussian beam','laguerre-gaussian mode'],0],
  ['bessel-beam','bessel beam','Bsγ','A beam with a Bessel function profile. Its ideal form propagates without spreading.',['bessel light beam','bessel mode'],0],
  ['airy-beam','airy beam','Ayγ','A beam whose main intensity lobe follows a curved path in free space.',['airy light beam','self-bending airy beam'],0],
  ['mathieu-beam','mathieu beam','Maγ','A beam whose transverse field follows Mathieu functions in elliptical coordinates.',['mathieu light beam','mathieu mode'],0],
  ['optical-vortex','optical vortex','OV','A light field whose phase winds around a dark core.',['vortex beam','twisted light','optical vortex beam'],0],
  ['radially-polarized-light','radially polarized light','Rₚ','Light whose electric field points along radii across the beam.',['radial polarization','radially polarised light'],0],
  ['azimuthally-polarized-light','azimuthally polarized light','Aₚ','Light whose electric field follows circles around the beam axis.',['azimuthal polarization','azimuthally polarised light'],0],
]);

group('Light and optics',[
  ['linearly-polarized-light','linearly polarized light','Lₚ','Light whose electric field oscillates along one line.',['linear polarization','linearly polarised light','plane polarized light'],0],
  ['circularly-polarized-light','circularly polarized light','Cₚ','Light whose electric field traces a circle over one cycle.',['circular polarization','circularly polarised light'],0],
  ['elliptically-polarized-light','elliptically polarized light','Eₚ','Light whose electric field traces an ellipse over one cycle.',['elliptical polarization','elliptically polarised light'],0],
  ['unpolarized-light','unpolarized light','Uₚ','Light with no preferred polarization when averaged over time.',['unpolarised light'],0],
]);

// https://www.rp-photonics.com/quantum_light_sources.html
// https://physics.aps.org/articles/v7/6
// https://www.nature.com/articles/nature10561
group('Quantum light',[
  ['squeezed-light','squeezed light','Sqγ','A light state with fluctuations below the vacuum level in one field quadrature.',['squeezed vacuum','quadrature squeezed light'],0],
  ['entangled-photon-pair','entangled photon pair','γ∿γ','Two photons whose shared quantum state cannot be factored into independent states.',['entangled photons','entangled light'],0],
  ['single-photon-light','single-photon state','1γ','Light prepared with one photon in a given mode.',['single photon state','single-photon light','one-photon state'],0],
  ['dynamical-casimir-radiation','dynamical casimir radiation','DCγ','Photons created when the boundary conditions of a quantum field change rapidly.',['dynamical casimir effect','dynamical casimir photons'],0],
]);

// https://science.nasa.gov/universe/glossary/ (Balmer series)
// https://cosmos.phy.tufts.edu/~danilo/AST31/Material/Lecture6.pdf (Table 5.2)
// https://science.nasa.gov/image-article/apod-2001-january-13-a-sky-full-of-hydrogen/
group('Hydrogen spectral lines',[
  ['lyman-alpha','lyman-alpha radiation','Lyα','Ultraviolet light from a hydrogen transition from level 2 to level 1.',['lyman alpha','lyman-alpha line','lyman alpha light','lyman alpha rays'],0],
  ['lyman-beta','lyman-beta radiation','Lyβ','Ultraviolet light from a hydrogen transition from level 3 to level 1.',['lyman beta','lyman-beta line'],0],
  ['balmer-alpha','hydrogen-alpha light','Hα','Red light emitted when hydrogen drops from level 3 to level 2.',['h-alpha','hydrogen alpha','balmer alpha','balmer-alpha line'],0],
  ['balmer-beta','hydrogen-beta light','Hβ','Blue-green light emitted when hydrogen drops from level 4 to level 2.',['h-beta','hydrogen beta','balmer beta','balmer-beta line'],0],
  ['balmer-gamma','hydrogen-gamma light','Hγ','Violet light emitted when hydrogen drops from level 5 to level 2.',['h-gamma','hydrogen gamma','balmer gamma','balmer-gamma line'],0],
  ['balmer-delta','hydrogen-delta light','Hδ','Violet light emitted when hydrogen drops from level 6 to level 2.',['h-delta','hydrogen delta','balmer delta','balmer-delta line'],0],
  ['paschen-alpha','paschen-alpha radiation','Paα','Infrared light emitted when hydrogen drops from level 4 to level 3.',['paschen alpha','paschen-alpha line'],0],
  ['hydrogen-21cm','21 cm radiation','21cm','Radio emission from a spin transition in the ground state of neutral hydrogen.',['hydrogen line','21-centimeter line','21 cm line','21cm radiation','hydrogen spin-flip line'],0],
]);

// https://science.nasa.gov/earth/earth-observatory/iconic-views-of-the-atmosphere-146079/
// https://science.nasa.gov/image-article/apod-2006-december-26-the-gegenschein/
// https://science.nasa.gov/missions/new-horizons/new-horizons-spacecraft-answers-question-how-dark-is-space/
// https://lambda.gsfc.nasa.gov/product/cobe/
group('Astronomy and atmosphere',[
  ['airglow','airglow','Agγ','Faint light emitted by atoms and molecules in the upper atmosphere.',['air glow','nightglow','dayglow'],0],
  ['auroral-light','auroral light','Auγ','Light released when particles excite gases in the upper atmosphere.',['aurora','aurora borealis','aurora australis','northern lights','southern lights','auroral rays'],0],
  ['zodiacal-light','zodiacal light','ZL','Sunlight scattered by interplanetary dust along the plane of the solar system.',['false dawn'],0],
  ['gegenschein','gegenschein','Ggγ','A bright patch of zodiacal light opposite the Sun in the sky.',['counterglow','zodiacal counterglow'],0],
  ['cosmic-optical-background','cosmic optical background','COB','Diffuse visible light from sources beyond the Milky Way.',['extragalactic optical background'],0],
  ['cosmic-infrared-background','cosmic infrared background','CIB','Infrared background light from distant galaxies, much of it emitted by dust.',['extragalactic infrared background'],0],
]);

// https://cloudatlas.wmo.int/en/general-classification-of-meteors-photometeors.html
// https://cloudatlas.wmo.int/en/parhelic-circle.html
// https://cloudatlas.wmo.int/halo-phenomena.html
group('Atmospheric optics',[
  ['sun-pillar','sun pillar','SPγ','A column of sunlight reflected by ice crystals above or below the Sun.',['solar pillar','light pillar','sun pillars'],0],
  ['parhelion','parhelion','Pʰγ','A bright spot to one side of the Sun formed by ice crystals in the air.',['parhelia','sun dog','sundog','mock sun'],0],
  ['parhelic-circle','parhelic circle','Pcγ','A white band circling the sky at the same height as the Sun.',['parhelic ring'],0],
  ['anthelion','anthelion','Anγ','A bright spot on the parhelic circle opposite the Sun in azimuth.',['counter sun','anthelia'],0],
  ['glory','glory','Glγ','Colored rings around the observer’s shadow on a cloud or mist.',['optical glory','glory rings'],0],
  ['fogbow','fogbow','Fgγ','A broad, pale rainbow produced by tiny water droplets in fog.',['white rainbow','fog bow','cloudbow','mistbow'],0],
  ['green-flash','green flash','Gfγ','A brief green glint near the solar disk at sunrise or sunset.',['green flash phenomenon'],0],
]);

// https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.86.2802
// https://journals.aps.org/prb/abstract/10.1103/PhysRevB.48.5818
// https://www.nature.com/articles/s41467-019-08488-4
group('Radiation processes',[
  ['askaryan-radiation','askaryan radiation','Asγ','Coherent radio emission from an excess of charge in a particle shower in a medium.',['askaryan effect','askaryan emission'],0],
  ['channeling-radiation','channeling radiation','Cnγ','Light emitted as fast charged particles oscillate between rows or planes of atoms in a crystal.',['channelling radiation','channeling rays'],0],
  ['smith-purcell-radiation','smith-purcell radiation','Spγ','Radiation emitted when charged particles pass close to a periodic grating.',['smith purcell effect','smith purcell radiation'],0],
]);

// https://physics.aps.org/articles/v2/s81
// https://arxiv.org/abs/quant-ph/0012134
// https://arxiv.org/abs/1412.5948
group('Theoretical radiation',[
  ['hawking-radiation','hawking radiation','Hʳ','Predicted thermal radiation from a black hole. The emitted particles can belong to several species.',['black hole radiation','hawking emission','hawking rays']],
  ['unruh-radiation','unruh radiation','Unʳ','The predicted thermal bath perceived by a uniformly accelerating detector in vacuum.',['unruh effect','fulling-davies-unruh effect','acceleration radiation']],
  ['dark-radiation','dark radiation','Dkʳ','A cosmological term for hypothetical extra relativistic particles in the early universe.',['extra relativistic species']],
]);

export default rays;
