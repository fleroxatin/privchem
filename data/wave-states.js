import {entry} from './research-entries.js?v=1';

// These names include solutions of nonlinear wave equations. They are not
// assigned a particle mass or an electric charge by the drawing editor.
const wave=(...row)=>entry('Solitary wave model',...row);
const plasma=(...row)=>entry('Plasma wave',...row);
const flow=(...row)=>entry('Fluid excitation',...row);
const pulse=(source,name,symbol,text,aliases=[])=>entry('Nonlinear optics',source,name,symbol,text,[name+'s',...aliases],true);

export const opticalWaves=[
  pulse('1204.1682','optomechanicon','OmcQ','A spatial soliton sustained by light deforming thin membranes in a microstructured optical fiber.'),
  pulse('2310.07139','ramaniton','RmnQ','A proposed hybrid excitation that transfers energy between light and lattice vibrations in a waveguide.'),
  pulse('1610.05557','populariton','PopQ','A collective mode combining a light field with changes in the populations of atomic energy levels.'),
  pulse('2003.12630','besselon','Bslw','An optical pulse train produced by adjusting the spectral phases of sinusoidally modulated light.'),
  pulse('quant-ph/0506195','adiabaton','Adbt','Two coupled optical pulses that evolve together in a medium under coherent population trapping.'),
  pulse('0907.2212','azimuthon','Azm','A rotating spatial soliton with a pattern that varies around its axis.'),
  pulse('physics/0609246','bisoliton','Bsl','Two solitons that propagate together as a bound pair in a dispersion-managed system.'),
  pulse('physics/0609034','boomeron','Bmrn','A solitary wave that changes its velocity during propagation in a nonlinear wave interaction.'),
  pulse('1609.02673','chaoticon','Chtq','A localized wave packet with chaotic internal dynamics in a nonlocal nonlinear medium.'),
  pulse('2510.07327','chirpon','Chrp','A localized oscillation with a sharp change in instantaneous frequency near a wave packet’s phase singularity.'),
  pulse('2412.05116','faticon','Ftc','A localized optical structure with a pair of bright lobes of opposite polarization in a Kerr resonator.',['polarization faticon']),
  pulse('1010.0331','linearon','Lnr','A pulse that travels as a soliton in a fiber whose liquid core responds very slowly to light.'),
  pulse('1906.02245','platicon','Pltc','A flat-topped optical pulse in a driven nonlinear microresonator.'),
  pulse('1301.0380','soleakon','Slk','A self-trapped wave that leaks energy to neighboring sites in a periodic optical structure.'),
  pulse('1204.4097','ultrasoliton','Uslt','An intensely localized mode predicted above a power threshold in a medium with competing nonlinear effects.'),
];

export default [
  flow('2201.08524','heton','Heto','A pair of counter-rotating vortices at different depths that transport fluid together.'),
  wave('nlin/0509018','positon','Pstn','A wave solution associated with a positive spectral parameter in a Korteweg-de Vries system.'),
  wave('nlin/0509018','negaton','Ngtn','A wave solution associated with a negative spectral parameter in a Korteweg-de Vries system.'),
  wave('nlin/0509018','complexiton','Cxtn','A nonlinear wave solution built from complex spectral parameters.'),
  wave('nlin/0210009','foldon','Fldn','A localized traveling wave whose profile folds back on itself in a mathematical model.'),
  wave('1208.3514','kovaton','Kvt','A compact wave formed by a rising and a falling front separated by a plateau.'),
  wave('1208.3514','anticompacton','ACpt','A compact wave with the opposite polarity from a compacton in the same model.',['anti-compacton']),
  wave('2106.15443','stumpon','Stmp','A traveling wave with a plateau joined to two steep sides in the Camassa-Holm equation.'),
  wave('1807.01910','ghostpeakon','GhPk','A zero-amplitude peakon used to trace characteristic curves of a nonlinear wave equation.'),
  wave('nlin/0603050','pulson','Plsn','A localized field configuration that oscillates in both height and width.'),
  wave('1406.6629','nanopteron','Npt','A localized traveling wave accompanied by small ripples far from its center.'),
  wave('1909.00770','micropteron','Mptn','A traveling pulse with a small periodic tail in a chain of alternating masses close to equal mass.'),
  wave('1312.4122','diffracton','Dfct','A solitary wave sustained by a balance between diffraction and nonlinearity in a periodic medium.'),
  wave('1708.03728','gausson','Gss','A Gaussian-shaped soliton of the logarithmic Schrodinger equation.'),
  wave('0804.1927','supersoliton','SupS','A solitary disturbance traveling along a chain of solitons.'),
  wave('cond-mat/0404091','semifluxon','SFx','A vortex carrying half a magnetic flux quantum at a phase discontinuity in a Josephson junction.',['half flux quantum vortex']),
  wave('2404.08583','longon','Lngn','One of the persistent interacting wave structures found in a truncated nonlinear wave model.'),

  plasma('physics/0410173','caviton','Cvtn','A localized dip in plasma density formed by intense Langmuir waves.'),
  plasma('1706.05153','modon','Mdn','A self-propagating pair of vortices, studied as a plasma drift wave and in rotating fluids.'),
  plasma('0806.0780','oscilliton','Osct','A localized nonlinear plasma wave with oscillations inside its envelope.'),
  plasma('physics/0410075','whistleron','Whst','A solitary envelope of whistler waves coupled to slow density variations in a plasma.',['whitleron','whitlerons']),
  flow('2411.12111','convecton','Cnvt','A localized pattern of convection surrounded by fluid at rest.'),
  flow('1210.1188','rogon','Rogn','A localized rogue wave in a model of Rossby waves in the atmosphere or solar photosphere.',['rossby rogon']),
  flow('1211.5523','vortexon','Vtxn','A localized ring-shaped vortex traveling in a model of flow through a pipe.'),
];
