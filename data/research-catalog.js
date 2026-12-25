// Only labels explicitly included in lightEntries also appear in Rays & light.
// Keeping the import list here makes it possible to audit the whole addition.
import proposals from './particle-proposals.js?v=1';
import classes from './particle-classes.js?v=1';
import electronic from './electronic-excitations.js?v=1';
import spin from './spin-excitations.js?v=1';
import collective from './collective-states.js?v=1';
import fields from './fields-gravity.js?v=1';
import waves,{opticalWaves} from './wave-states.js?v=1';
import beams from './beam-light.js?v=1';
import history from './historical-radiation.js?v=1';
import sky from './sky-light.js?v=1';
import spectra from './spectral-light.js?v=1';
import lines from './line-light.js?v=1';
import space from './space-radiation.js?v=1';

import abstracts from './abstract-states.js?v=1';
import matter from './matter-states.js?v=1';
import proposed from './proposed-states.js?v=1';
import quantum from './quantum-states.js?v=1';
import rareRays from './rare-rays.js?v=1';
import rareLight from './rare-light.js?v=1';

export const lightEntries=[...opticalWaves,...beams,...history,...sky,...spectra,...lines,...space,...rareRays,...rareLight];
export const particleEntries=[...proposals,...classes,...electronic,...spin,...collective,...fields,...waves,
  ...abstracts,...matter,...proposed,...quantum];
