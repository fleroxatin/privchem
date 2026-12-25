// Drawing symbols here are PrivChem abbreviations. A named pulse, wave or
// field configuration is a catalog entry, not necessarily a single quantum.
function group(category,rows){
  return rows.map(([name,symbol,description])=>({id:name,name,symbol,category,description,aliases:[name+'s']}));
}

export const opticalPulses=group('Optical pulse',[
  // https://etd.nla.am/7578/1/Toneyan_thesis.pdf#page=62
  ['spectron','Spc','A dispersed light pulse whose intensity over time reproduces the shape of its spectrum.'],
  // https://arxiv.org/abs/1707.04611
  ['simulton','Simt','Coupled light pulses at different frequencies that travel together, such as a bright pulse paired with a dip in a second beam.'],
  // https://arxiv.org/abs/1106.2740
  ['similariton','Sml','A light pulse that keeps the same shape as it propagates when its width and intensity are rescaled.'],
]);

const fictional='A fictional PrivChem particle. Its mass and electric charge are unspecified.';
export default [
  ...group('PrivChem particle',[
    ['anchoron','Anc',fictional],
    ['binaron','Bin',fictional],
    ['celeston','Cel',fictional],
  ]),
  ...group('Solitary wave',[
    // https://arxiv.org/abs/patt-sol/9904007
    ['compacton','Cpt','A solitary wave whose amplitude falls to exactly zero outside a finite region.'],
    // https://arxiv.org/abs/nlin/0403044
    ['dromion','Drm','A localized wave that fades exponentially in both spatial directions.'],
    // https://arxiv.org/abs/2106.15443
    ['peakon','Pkn','A traveling wave with a sharp peak and a finite slope on each side.'],
    ['cuspon','Cspn','A traveling wave whose slope becomes unbounded at a sharp crest or trough.'],
  ]),
  ...group('Theoretical field configuration',[
    // https://arxiv.org/abs/2208.04808
    ['instanton','Inst','A localized field configuration with finite action in imaginary time, used to describe quantum tunneling.'],
    ['caloron','Caln','An instanton at finite temperature that repeats in imaginary time.'],
    ['circulon','Crln','A ring-shaped field configuration predicted in a model of rapidly rotating calorons.'],
    // https://arxiv.org/abs/gr-qc/0310006
    ['oscillaton','Oslt','A hypothetical compact object made of an oscillating real scalar field held together by gravity.'],
    // https://arxiv.org/abs/hep-ph/9701246
    ['vorton','Vtn','A hypothetical loop of superconducting cosmic string stabilized by a current.'],
  ]),
];
