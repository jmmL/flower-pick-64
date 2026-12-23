/* ===== wardrobe: what Erika and Magnús have to wear, and when. Outfit C is each one's favourite ===== */
const WARDROBE={
 erika:{
  dungarees:{top:{short:1,paint:hoops([0xf2c04a,0x2f5d8a],.075,.77),collar:0},bottom:{c:0x4a6f9c,long:1,turn:0x86a3c4,sock:0xfff6e6},over:{c:0x4a6f9c,pocket:0x3d5f89},shoe:{kind:'trainer',c:0xc4473a},bow:[0x2f5d8a,0x3f74a8],hat:0x3f74a8},
  pinafore:{top:{paint:flat(0xe0a63a),collar:0xfff6e6},skirt:{c:0x3f7058,hem:0x376350},over:{c:0x3f7058},bottom:{leg:{col:()=>0x34446e,breaks:[]},sock:0xfff6e6},shoe:{kind:'tbar',c:0x8a3a2c,sock:0xfff6e6},bow:[0x3f7058,0x4d8568],hat:0x3f7058},
  jumper:{top:{baggy:1,paint:{col:y=>y>.93&&y<1.04?0xfff0d0:y>.89&&y<.93?0xe8734a:0x2f8a8c,breaks:[.89,.93,1.04]}},bottom:{leg:hoops([0x6a4a86,0xf4ecd8],.062),sock:0xfff6e6},shoe:{kind:'pump',c:0x2e3550},bow:[0x6a4a86,0x8464a2],hat:0x2f8a8c},
  wellies:{top:{short:1,paint:{col:y=>y>.9&&y<1.0?0xfff6e6:0x2f9c96,breaks:[.9,1.0]}},bottom:{c:0x55749e,short:.19,sock:0xfff6e6},shoe:{kind:'welly',c:0xc9463a,rim:0xf4efe2,c2:0x8a2e28},bow:[0xc9463a,0xdd6252],hat:0xc9463a},
  dress:{dress:{c:0x34508a,hem:0xf4efe2,collar:0xf4efe2},bottom:{sock:0xfff6e6},shoe:{kind:'tbar',c:0xb03c32,sock:0xfff6e6},bow:[0x34508a,0x4668a8],hat:0x34508a},
  duffle:{top:{coat:{zip:0x8c2f2a,toggle:0xf0dfb8,hood:0xa83a32},paint:flat(0xc4473a),arm:flat(0xc4473a),fore:{col:y=>y<-.18?0x9c352d:0xc4473a,breaks:[-.18]}},bottom:{leg:flat(0x2e3a63),hips:0x2e3a63},shoe:{kind:'boot',c:0x7a4a30,rim:0xf0dfb8,c2:0x3a241a,lace:0x3a241a},mitts:0x2e3a63,woolly:{hat:0x2e3a63,trim:0xf4efe2,scarf:0xf4efe2},bow:[0x2e3a63,0x44548a]},
  skijacket:{top:{puffer:{zip:0xf4efe2,hood:0x6a4a86},paint:{col:y=>y>1.03?0x6a4a86:y>.86?0x2f9c96:0x6a4a86,breaks:[.86,1.03]},arm:flat(0x6a4a86),fore:{col:y=>y<-.18?0x2f9c96:0x6a4a86,breaks:[-.18]}},bottom:{c:0x3c4256,long:1},shoe:{kind:'boot',c:0x2f9c96,rim:0x6a4a86,c2:0x2e3550},mitts:0x2f9c96,woolly:{hat:0x2f9c96,trim:0x6a4a86,scarf:0xf2c04a},bow:[0x6a4a86,0x8464a2]}},
 magnus:{
  stripes:{top:{short:1,paint:hoops([0xc9463a,0xf4ecd8],.085,.785)},bottom:{c:0xa8956a,short:.2,sock:0xfff6e6},shoe:{kind:'trainer',c:0x3f6fb0}},
  rugby:{top:{paint:hoops([0x3f7a50,0x2c3e66],.135,.745),arm:flat(0x3f7a50),fore:{col:y=>y<-.17?0x2c3e66:0x3f7a50,breaks:[-.17]},collar:0xfff6e6},bottom:{c:0x8a6238,long:1},shoe:{kind:'pump',c:0x2e3550}},
  colourblock:{top:{paint:{col:y=>y>1.03?0x2f8a8c:y>.93?0xf2c04a:0x5a4a8a,breaks:[.93,1.03]},arm:flat(0x2f8a8c),fore:{col:y=>y<-.18?0x5a4a8a:0x2f8a8c,breaks:[-.18]}},bottom:{c:0x6e7480,long:1,turn:0x565c68},shoe:{kind:'trainer',c:0x2f8a8c}},
  tee:{top:{short:1,paint:flat(0x6f9a4c)},bottom:{c:0x4a6f9c,short:.2},shoe:{kind:'tbar',c:0x7a4a2c}},
  duffle:{top:{coat:{zip:0x1f2c4a,toggle:0xf0dfb8,hood:0x263a62},paint:flat(0x2c4270),arm:flat(0x2c4270),fore:{col:y=>y<-.18?0x1f2c4a:0x2c4270,breaks:[-.18]}},bottom:{c:0x8a6238,long:1},shoe:{kind:'boot',c:0x6e4428,rim:0x6e4428,c2:0x3a241a,lace:0xe8d2ae},mitts:0xc4473a,woolly:{hat:0xc4473a,trim:0xf4efe2,scarf:0xc4473a}},
  skijacket:{top:{puffer:{zip:0x2a2430,hood:0x2f5d9a},paint:{col:y=>y>1.01?0x2f5d9a:y>.93?0xf2c04a:0xc4473a,breaks:[.93,1.01]},arm:flat(0x2f5d9a),fore:{col:y=>y<-.18?0xc4473a:0x2f5d9a,breaks:[-.18]}},bottom:{c:0x5a606c,long:1},shoe:{kind:'boot',c:0x3a3f4a,rim:0xc4473a,c2:0x24242c},mitts:0x2a2f3c,woolly:{hat:0x4f8a62,trim:0xfbf8f2,scarf:0x4f8a62}}}};
/* by season, a new one each day in turn; the favourites come round every other day, or first */
const WEAR={
 spring:{erika:['jumper','dungarees'],magnus:['colourblock','stripes']},
 summer:{erika:['jumper','wellies','jumper','dress'],magnus:['colourblock','tee','colourblock','stripes']},
 autumn:{erika:['jumper','pinafore'],magnus:['colourblock','rugby']},
 winter:{erika:['duffle','skijacket'],magnus:['duffle','skijacket']}};
const putOn=()=>[[ERI,'erika'],[MAG,'magnus']].forEach(([k,who])=>{const list=WEAR[season][who],name=list[Math.max(0,(S.day||1)-1)%list.length];
 if(k.outfit!==name){k.outfit=name;dressKid(k,WARDROBE[who][name])}});
perFrame.push(putOn);onSeason.push(putOn);putOn();
