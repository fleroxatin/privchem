// Atmospheric and astronomical light phenomena. The symbols are PrivChem
// abbreviations. These labels describe light displays without fixing a wavelength.
const rays=[];
function group(category,rows){
  for(const [name,symbol,description,aliases=[]] of rows){
    const id=name.replaceAll(' ','-').replaceAll("'",'');
    rays.push({id,name,symbol,category,description,aliases});
  }
}

group('Transient luminous event',[
  // https://doi.org/10.1029/2009JA014857
  // https://doi.org/10.1029/2002JA009248
  // https://www.ee.psu.edu/Directory/FacultyInfo/Pasko/Publications/PaskoYairKuoSSR2012a.pdf#page=5
  ['red sprite','RSpr','A brief reddish discharge high above a thunderstorm, often with downward tendrils.',['sprite','sprites','red sprites']],
  ['column sprite','CSpr','A sprite in the form of a narrow vertical shaft of light.',['columniform sprite','c-sprite','column sprites']],
  ['carrot sprite','CrSp','A sprite with a bright body and branching filaments above and below it.',['carrot sprites']],
  ['jellyfish sprite','JfSp','A broad sprite with a luminous cap and long trailing filaments.',['jellyfish sprites']],
  ['dancing sprites','DnSp','Successive flashes of sprites that appear to step across a storm.',['dancing sprite']],
  ['sprite halo','SpHl','A diffuse disk of light in the mesosphere that may appear just before a sprite.',['sprite halos']],
  // https://www.nature.com/articles/s41467-023-42892-1
  ['green ghost','GhSt','A faint green afterglow at the top of some sprites. Its spectrum includes emission from iron atoms.',['ghost','mesospheric ghost','green ghosts']],
  // https://doi.org/10.1002/2014JA020780
  ['troll','TrLl','A secondary luminous discharge below a region recently crossed by sprite streamers.',['trolls','secondary jet','sprite troll']],
  // https://www.nature.com/articles/ncomms6995
  // https://www.nature.com/articles/s41586-020-03122-6
  // https://www.nature.com/articles/ngeo607
  ['blue starter','BlSt','A short upward discharge that fades just above a thundercloud.',['blue starters']],
  ['blue jet','BlJt','A blue electrical discharge extending upward from a storm cloud into the stratosphere.',['blue jets']],
  ['gigantic jet','GgJt','An upward lightning discharge that connects a thunderstorm to the ionosphere.',['gigantic jets']],
  ['elve','Elv','A rapidly expanding ring of light triggered in the lower ionosphere by an electromagnetic pulse from lightning.',['elves','elve ring']],
]);

group('Auroral and related light',[
  // https://www.nasa.gov/science-research/heliophysics/nasa-measuring-the-pulsating-aurora/
  // https://doi.org/10.1029/2020JA028805
  ['pulsating aurora','PuAu','Patches of auroral light that repeatedly brighten and fade.',['pulsating auroras']],
  ['diffuse aurora','DfAu','A broad glow spread across the sky with few sharp edges.',['diffuse auroral light']],
  ['diffuse auroral eraser','AuEr','A brief brightening followed by a dark patch where the background aurora slowly returns.',['auroral eraser']],
  // https://www.nature.com/articles/s41598-021-81363-9
  ['black aurora','BkAu','A dark patch or narrow gap in a brighter region of diffuse aurora.',['black auroras']],
  ['anti-black aurora','AbAu','A bright patch or arc seen moving alongside a similarly shaped dark gap in the aurora.',['antiblack aurora']],
  // https://doi.org/10.1029/2019AV000133
  ['auroral dunes','AuDn','Parallel stripes of green auroral light resembling ripples in sand.',['dune aurora','auroral dune']],
  // https://doi.org/10.1029/2005RG000174
  ['theta aurora','ThAu','A luminous band crossing the polar cap that gives the auroral oval the shape of the Greek letter theta.',['transpolar arc','theta auroral arc']],
  // https://doi.org/10.1029/2022GL098511
  // https://doi.org/10.1029/2025GL118616
  ['stable auroral red arc','SARa','A long-lived red arc produced by heated electrons exciting oxygen equatorward of the main auroral oval.',['sar arc','stable red arc']],
  ['steve','STVE','A narrow mauve ribbon of light associated with a fast flow of hot plasma below the main auroral latitudes.',['strong thermal emission velocity enhancement','steve light']],
  ['picket fence','PkFn','A row of upright green streaks that can appear beside the purple ribbon of STEVE.',['picket fence aurora','picket-fence emission']],
  // https://www.nasa.gov/news-release/newfound-martian-aurora-actually-the-most-common-sheds-light-on-mars-changing-climate/
  // https://doi.org/10.1029/2022GL099820
  ['proton aurora','PrAu','Auroral emission initiated by incoming energetic protons. At Mars it can be seen in ultraviolet light.',['proton auroras']],
  ['discrete aurora','DsAu','Auroral light concentrated in distinct arcs, bands or patches.',['discrete auroras']],
  ['sinuous aurora','SnAu','A winding ribbon of ultraviolet light observed across the night side of Mars.',['martian sinuous aurora','sinuous discrete aurora']],
]);

group('Ice crystal halos',[
  // https://cloudatlas.wmo.int/en/halo-phenomena.html
  // https://cloudatlas.wmo.int/en/tangent-arc.html
  ['22 degree halo','H22','A ring about 22 degrees from the Sun or Moon formed by light bending through ice crystals.',['22° halo','22-degree halo','small halo']],
  ['46 degree halo','H46','A wide, usually faint ring about 46 degrees from the Sun or Moon.',['46° halo','46-degree halo','large halo']],
  ['upper tangent arc','UpTa','A curved or V-shaped arc touching the top of a circular ice halo.',['upper tangent arcs']],
  ['lower tangent arc','LoTa','An arc meeting a circular halo at its lowest point.',['lower tangent arcs']],
  ['circumscribed halo','CsHl','An oval halo formed when the upper and lower tangent arcs join around the 22 degree halo.',['circumscribed halos']],
  // https://cloudatlas.wmo.int/en/circumzenithal-arc.html
  // https://cloudatlas.wmo.int/en/circumhorizontal-arc.html
  ['circumzenithal arc','CzAr','A bright arc near the zenith with red on its lower edge, seen when the Sun is low.',['upper circumzenithal arc','upside-down rainbow']],
  ['circumhorizontal arc','ChAr','A colorful band parallel to the horizon that can form when the Sun is high.',['fire rainbow','lower circumzenithal arc']],
  // https://cloudatlas.wmo.int/en/supralateral-arc.html
  // https://cloudatlas.wmo.int/en/infralateral-arc.html
  // https://cloudatlas.wmo.int/en/subsun.html
  ['supralateral arc','SlAr','A bright curved band above the level of the Sun that can resemble part of a 46 degree halo.',['supralateral arcs']],
  ['infralateral arc','IlAr','One of a pair of colored arcs below the level of the Sun that can touch the 46 degree halo.',['infralateral arcs','lower lateral tangent arc']],
  ['subsun','SbSn','A white image below the Sun made by sunlight reflecting off flat ice crystals beneath the observer.',['undersun','sub-sun']],
  // https://science.nasa.gov/image-article/apod-2014-december-11-moondog-night/
  ['paraselene','PrSl','A bright spot to either side of the Moon produced by ice crystals, the lunar counterpart of a sundog.',['moon dog','moondog','mock moon','paraselenae']],
  // https://cloudatlas.wmo.int/en/other-halo-phenomena.html
  // https://www.sciencedirect.com/science/article/pii/S0022407322002485
  // https://atoptics.co.uk/blog/moilanen-arcs-ski-resorts-opod/
  ['parry arc','PrAr','A rare halo arc formed by column-shaped ice crystals aligned with a pair of side faces horizontal.',['parry arcs']],
  ['tape arc','TpAr','A rare relative of the Parry arc in the region of the 46 degree halo.',['46 degree parry arc','46° parry arc','tape arcs']],
  ['moilanen arc','MoAr','A small V-shaped arc above the Sun and well inside the 22 degree halo.',['moilanen arcs']],
  ['lowitz arc','LwAr','A faint curved arc that can extend from a sundog toward the 22 degree halo.',['lowitz arcs']],
]);

group('Atmospheric optics',[
  // https://cloudatlas.wmo.int/en/rainbow.html
  // https://cloudatlas.wmo.int/en/supernumerary-bow.html
  ['primary rainbow','Rb1','A colored bow formed by light reflecting once inside water drops, with red on the outer edge.',['rainbow','rainbows','primary bow']],
  ['secondary rainbow','Rb2','The fainter outer bow of a double rainbow. Two internal reflections reverse the color order.',['secondary bow','double rainbow']],
  ['supernumerary bow','SnBw','An extra narrow band of color beside a rainbow caused by interference between light waves.',['supernumerary rainbow','supernumerary bows']],
  ['moonbow','MnBw','A rainbow illuminated by moonlight, often too faint for the eye to distinguish its colors.',['lunar rainbow','moon rainbow']],
  ['sea spray bow','SsBw','A rainbow formed by sunlight crossing droplets in sea spray.',['spray bow','sea-spray bow']],
  // https://cloudatlas.wmo.int/en/reflection-rainbow.html
  // https://cloudatlas.wmo.int/en/reflected-rainbow.html
  ['reflection rainbow','RfRb','A bow formed when sunlight reflects off smooth water before reaching raindrops.',['reflection bow']],
  ['reflected rainbow','RdRb','A rainbow seen reflected in a smooth water surface after light has passed through raindrops.',['reflected bow']],
  // https://cloudatlas.wmo.int/en/corona.html
  // https://cloudatlas.wmo.int/en/bishops-ring.html
  // https://cloudatlas.wmo.int/en/irisation-or-iridescence.html
  ['atmospheric corona','AtCo','Small rings around the Sun or Moon caused by diffraction through tiny cloud particles.',['lunar corona','cloud corona','diffraction corona']],
  ['pollen corona','PoCo','Colored rings around a bright sky object caused by diffraction through airborne pollen.',['pollen rings']],
  ["bishop's ring",'BpRg','A broad pale ring with a reddish outer edge caused by diffraction through fine particles such as volcanic dust.',['bishop ring','bishops ring']],
  ['cloud iridescence','ClIr','Pastel colors appearing in patches or bands in a cloud, often near its edge.',['irisation','iridescent cloud','cloud irisation']],
  // https://cloudatlas.wmo.int/en/scintillation.html
  // https://science.nasa.gov/image-article/apod-2017-april-14-earth-shadow-over-damavand/
  ['atmospheric scintillation','AtSc','Rapid changes in a star’s apparent brightness and color as light passes through turbulent air.',['stellar scintillation','twinkling starlight']],
  ['belt of venus','BVen','A pink band above the shadow of Earth on the side of the sky opposite sunrise or sunset.',['antitwilight arch','anti-twilight arch']],
]);

group('Astronomical light',[
  // https://science.nasa.gov/moon/moon-phases/
  // https://science.nasa.gov/missions/hubble/light-echoes-from-a-red-supergiant/
  ['moonlight','MnLt','Sunlight reflected by the surface of the Moon.',['moonshine','lunar light']],
  ['earthshine','EaSh','Sunlight reflected from Earth that faintly lights the dark part of a crescent Moon.',['earthlight','earth shine']],
  ['light echo','LtEc','Light from a past flash arriving late after scattering from surrounding dust.',['light echoes','stellar light echo']],
  // https://www.esa.int/esapub/bulletin/bullet87/doming87.htm
  ['geocoronal glow','GeGl','Ultraviolet sunlight scattered by the extended cloud of hydrogen surrounding Earth.',['geocoronal light','geocorona']],
  // https://eclipse.gsfc.nasa.gov/SENL/SENL0009.pdf#page=13
  ['k-corona','KCr','The continuous component of solar coronal light produced by free electrons scattering sunlight.',['electron corona','k corona']],
  ['f-corona','FCr','The component of solar coronal light produced by interplanetary dust scattering sunlight.',['fraunhofer corona','dust corona','f corona']],
  ['e-corona','ECr','Light emitted in spectral lines by highly ionized atoms in the solar corona.',['emission corona','e corona']],
]);

export default rays;
