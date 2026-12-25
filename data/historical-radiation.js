// Historical terms are searchable even when the proposed mechanism failed.
// Drawing abbreviations are local. No wavelength is assigned to a disputed ray.
const rays=[];
function group(category,rows){
  for(const [id,name,symbol,description,aliases=[],chargeThirds] of rows){
    rays.push({id,name,symbol,category,description,aliases,
      ...(chargeThirds==null?{}:{chargeThirds})});
  }
}

// https://einar.hi.is/Heimsfraedi/Kragh_2012.pdf#page=22
// https://upload.wikimedia.org/wikipedia/commons/b/bf/A_manual_of_photography_%28IA_gri_33125001045174%29.pdf#page=191
group('Disproven rays',[
  ['moser-ray','moser rays','Moʳ','Moser attributed impressions left by nearby objects in darkness to invisible light. This explanation was abandoned.',['moser ray','moser latent light']],
  ['selenic-ray','selenic rays','Seʳ','An early twentieth-century claim of a new kind of radiation, later dismissed as spurious.',['selenic ray']],
]);

// https://doi.org/10.1080/03087298.2018.1540182
// https://skepticalinquirer.org/1999/01/testing-dowsing-the-failure-of-the-munich-experiments/
// https://www.anomalistik.de/images/pdf/zfa/zfa2003_3_231_wunder.pdf
group('Unverified historical claims',[
  ['human-ray','human rays','Huʳ','Darget claimed that a photographic plate on the forehead could register rays emitted by thoughts. No such radiation has been established.',['rayons humains','darget human rays']],
  ['earth-ray','earth rays','Eaʳ','A supposed radiation invoked to explain dowsing. Controlled tests have not established the proposed effect.',['earthrays','earth ray','erdstrahlen']],
]);

// https://doi.org/10.1080/03087298.2018.1540182
// https://instructional-resources.physics.uiowa.edu/sites/instructional-resources.physics.uiowa.edu/files/field/demos/documents/5h20.25%20-%20The%20Museum%20of%20Unworkable%20Devices_1.pdf#page=15
// https://doi.org/10.3389/fphys.2015.00241
group('Historical radiation terms',[
  ['v-ray','v-rays','Vʳ','Darget used this abbreviation for his alleged vital rays. The claim of a special radiation from a vital fluid is discredited.',['v ray','v-ray','darget rays']],
  ['m-ray','m-rays','Mʳ','An abbreviation for the disputed mitogenetic rays said to trigger cell division.',['m ray','m-ray']],
  ['degradational-radiation','degradational radiation','Dgʳ','Gurwitsch used this term for reports of faint flashes from stressed tissue. Such emission alone would not show that light triggers cell division.',['degradation radiation']],
]);

// https://www.gutenberg.org/cache/epub/64693/pg64693-images.html
// https://www.nature.com/articles/120178a0
// https://www.nature.com/articles/092549a0
group('Historical radiation terms',[
  ['deviable-ray','deviable rays','Dvʳ','Early experimenters used this term for rays that a magnetic field bent noticeably, especially beta rays.',['magnetically deviable rays']],
  ['non-deviable-ray','non-deviable rays','Ndʳ','Early label for rays with no detectable deflection in a magnetic field. Alpha rays were initially misclassified this way.',['nondeviable rays','non-deviable radiation']],
  ['easily-absorbed-ray','easily absorbed rays','Eaᵅ','Rutherford used this expression for the short-range component of uranium radiation now called alpha rays.',['easily absorbed radiation'],6],
  ['h-ray','h-rays','HydR','Early nuclear experiments used this name for fast hydrogen nuclei, now called protons.',['h ray','h-ray','hydrogen rays'],3],
  ['positive-electricity-ray','rays of positive electricity','Epry','Thomson used this term for streams of positive ions studied in discharge tubes and in early mass analysis.',['positive electricity rays']],
]);

// https://comptes-rendus.academie-sciences.fr/physique/item/10.1016/j.crhy.2014.09.007.pdf#page=7
// https://upload.wikimedia.org/wikipedia/commons/0/0d/A_manual_of_X-ray_technic_%28IA_manualofxraytech1917chri%29.pdf#page=34
// https://escholarship.org/content/qt3h93s16q/qt3h93s16q.pdf#page=18
// https://www.index-precis.academie1744-rouen.fr/upload/bpt6k56983918.pdf#page=92
group('Historical radiation terms',[
  ['sagnac-ray','sagnac rays','Sgʳ','An early name for secondary rays produced when X-rays strike matter.',['sagnac ray','s-rays','rayons s']],
  ['homogeneous-x-ray','homogeneous x-rays','Xhm','Barkla used this term for characteristic X-rays of a narrow range of energies.',['homogeneous roentgen radiation'],0],
  ['heterogeneous-x-ray','heterogeneous x-rays','Xᵐˣ','Historical wording for a broad mixture of X-ray energies in the primary beam.',['heterogeneous roentgen radiation'],0],
]);

// https://www.nature.com/articles/127785a0
// https://www.nature.com/articles/134325b0
// https://www.aps.org/apsnews/2004/10/members-in-the-media
// https://www.loc.gov/aba/publications/Archived-LCSH36/M.pdf#page=340
// https://www.psi.ch/sites/default/files/import/lmu/EducationLecturesEN/A_Amato_04_02_2019.pdf#page=14
group('Historical radiation terms',[
  ['ultra-penetrating-ray','ultra-penetrating rays','Upʳ','A historical name for cosmic radiation referring to its ability to penetrate thick layers of matter.',['ultrapenetrating rays','ultra penetrating rays']],
  ['cosmic-ultra-radiation','cosmic ultra-radiation','Cuᵤ','A name for cosmic radiation used in early measurements of atmospheric ionization.',['cosmic ultraradiation','cosmic ultra radiation']],
  ['hohenstrahlung','hohenstrahlung','Hoʳ','An early German name for the radiation detected at high altitudes, now called cosmic rays.',['höhenstrahlung','hoehenstrahlung','high-altitude radiation']],
  ['millikan-ray','millikan rays','Mkʳ','A proposed name for cosmic rays in the 1920s. Victor Hess disputed the attribution because earlier balloon studies had detected the radiation.',['millikan ray']],
]);

// https://www.psi.ch/sites/default/files/import/mu3e/ThesesEN/DissertationBerg.pdf#page=24
// https://doi.org/10.1103/PhysRevAccelBeams.25.051601
group('Particle radiation',[
  ['surface-muon-beam','surface muon beam','μₛ⁺','Positive muons from pions that stop and decay near the surface of a target.',['surface muons','surface muon rays'],3],
  ['cloud-muon-beam','cloud muon beam','μᶜ','Muons from pions that decay in flight close to the production target.',['cloud muons']],
  ['decay-muon-beam','decay muon beam','μdec','Muons collected from pions that travel along a dedicated channel before decaying.',['decay muons','decay muon channel']],
]);

// https://inspirehep.net/literature/458991
// https://arxiv.org/abs/physics/9801006
// https://fsunuc.physics.fsu.edu/wiki/index.php/Triton_Beam_Project
// https://home.cern/rugby-or-football-isolde-reveals-shape-shifting-character-of-mercury-isotopes/
// https://www.iter.org/project/iter-neutral-beam-test-facility
group('Particle radiation',[
  ['antineutron-beam','antineutron beam','n̄ᵇ','A stream of antineutrons, used at CERN to study annihilation with protons.',['antineutron rays'],0],
  ['hyperon-beam','hyperon beam','Yᵇ','A beam containing short-lived strange baryons, such as the sigma particles studied at CERN.',['hyperon rays']],
  ['triton-beam','triton beam','tᵇ','A beam of tritium nuclei, each containing one proton and two neutrons.',['triton rays','tritium nucleus beam'],3],
  ['radioactive-ion-beam','radioactive ion beam','RIB','A stream of ions with unstable nuclei used to study short-lived isotopes.',['radioactive isotope beam','rare isotope beam']],
  ['negative-ion-beam','negative ion beam','I⁻ᵇ','A stream of atoms or molecules with extra electrons.',['anion beam','negative ion rays']],
  ['neutral-atom-beam','neutral atom beam','A⁰ᵇ','A directed stream of uncharged atoms. One way to produce it is to neutralize a beam of ions.',['neutral atomic beam','neutral particle beam'],0],
]);

// https://www.ill.eu/en/for-ill-users/instruments/instruments-list/d3/howitworks/
// https://www.nist.gov/ncnr/polarized-beam-reflectometer-pbr
// https://www-pub.iaea.org/MTCD/Publications/PDF/te_1223_prn.pdf#page=132
group('Particle radiation',[
  ['hot-neutron-beam','hot neutron beam','nₕ','Neutrons from a heated moderator, with shorter typical wavelengths than thermal neutrons.',['hot neutrons'],0],
  ['polarized-neutron-beam','polarized neutron beam','n↑','A beam in which neutron spins favor one orientation.',['polarised neutron beam','polarized neutrons'],0],
  ['epithermal-neutron-beam','epithermal neutron beam','nₑ','Neutrons with energies above the thermal range and below the fast-neutron range.',['epithermal neutrons'],0],
  ['fast-neutron-beam','fast neutron beam','nᶠ','A beam of neutrons with energies well above the thermal and epithermal ranges.',['fast neutrons'],0],
]);

// https://discovery.ucl.ac.uk/id/eprint/10099724/
// https://arxiv.org/abs/2512.19923
// https://home.cern/science/experiments/aegis
group('Particle radiation',[
  ['positronium-beam','positronium beam','Psᵇ','A beam of short-lived atoms made of an electron and a positron.',['positronium rays'],0],
  ['muonium-beam','muonium beam','Muᵇ','A beam of atoms formed by a positive muon bound to an electron.',['muonium rays'],0],
  ['antihydrogen-beam','antihydrogen beam','H̄ᵇ','A stream of neutral antiatoms made of an antiproton and a positron.',['antihydrogen rays'],0],
]);

export default rays;
