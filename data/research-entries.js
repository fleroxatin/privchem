// PrivChem symbols are drawing abbreviations. A reference identifies the
// context of a name, including mathematical models and tentative proposals.
// Charge is unset by default. Only explicitly optical entries get zero.
export function entry(category,source,name,symbol,description,aliases=[],light=false){
  const id=name.replaceAll(' ','-');
  return {id,name,symbol,category,description,
    aliases:[...(light||name.endsWith('s')?[]:[name+'s']),...aliases],
    reference:source.startsWith('https://')?source:'https://arxiv.org/abs/'+source,
    ...(light?{chargeThirds:0}:{})};
}
