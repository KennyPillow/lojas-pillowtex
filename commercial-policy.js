const commercialPolicy=(()=>{
 const start=Date.parse('2026-11-24T00:00:00-03:00'),end=Date.parse('2026-11-28T00:00:00-03:00');
 const offers={
 '10030378':{installments:[49,79,99],configLabels:['Somente colchão','Colchão + box Standard Sky','Colchão + baú Promo Sky']},
 '10030381':{installments:[69,99,129],configLabels:['Somente colchão','Colchão + box Standard Sky','Colchão + baú Promo Sky']},
 '10030448':{installments:[89,119,159],configLabels:['Somente colchão','Colchão + box Standard Sky','Colchão + baú blindado Monarca em suede preto']},
 '10030377':{installments:[89,139,219],configLabels:['Somente colchão','Colchão + box Sky bipartido','Colchão + baú Sky bipartido em suede preto']}};
 const active=(now=Date.now())=>now>=start&&now<end;
 const variant=(v,now=Date.now())=>{
  const o=offers[v.code];const result={...v};
  // Previous Esquenta prices have no independently verified table fallback.
  if(v.esquenta&&o){result.prices=[null,null,null];result.installments=null;result.esquenta=false;result.configLabels=undefined;}
  if(v.esquenta&&!o){result.esquenta=false;result.installmentOffer=true;}
  if(o&&active(now))Object.assign(result,o,{prices:o.installments.map(x=>x*12),esquenta:true,blackFriday:true});
  return result;
 };
 const status=(v,index=0)=>index>0||!(v.stock>0)?'Disponibilidade a consultar':v.stock+' '+(v.stock===1?'unidade':'unidades');
 const historicalCodes=new Set(['10030078','10030038','10030037','10030185','10030212','10030074','10030012','10030018','10030015','10030013','10030120','10030354','10030014','10030383','10030039','10030166','10030126']);
 // Fora de linha com saldo confirmado <= 0 fica oculto; ausência ou erro de saldo exige consulta.
 const visible=v=>!(v.promo||historicalCodes.has(v.code))||v.stockIssue||!Number.isFinite(v.stock)||v.stock>0;
 return {start,end,offers,active,variant,status,visible};
})();
