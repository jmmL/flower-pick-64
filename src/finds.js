/* ===== the newer things, in the New Game+ journal =====
   Rows added after the other files have added theirs: the order is part of the save code, so only ever add to the
   end. A row with group 'friend' starts the Friends chapter. Each has a portrait, as in art.js. */
GROUPS.friend=['Friends','Somebody could use a friend.'];
FINDS.push(
 ['tower','game','Danger Tower','Six dangerous things, and nothing fell.',()=>q4().towerBest>=TOWER_GOAL],
 ['hockey','game','Ice hockey','First to three, out on the ice.',()=>q4().hockeyWins],
 ['bbq','game','Summer barbecue','The Professor wears the apron.',()=>S.q.bbqHad],
 ['feasting','game','Hamburger feast','Mine is as tall as my head.',()=>q4().van&&q4().van.feasts],
 ['owls','sight','Owl choir','Four voices, and no instruments at all.',()=>S.q.owlsHeard],
 ['aurora','sight','Northern lights','Green curtains, hung over the sea.',()=>S.q.stars&&S.q.stars.a],
 ['glowworm','sight','Glow-worm','A very small lamp in the grass.',()=>S.q.bugs&&S.q.bugs.g],
 ['gurp','sight','A gurp','A burp, but backwards.',()=>S.q.gurped],
 ['twizzle','sight','A hair knot','Twizzled until it stuck.',()=>S.q.twirled],
 ['fish:black-shubunkin','fish','Black shubunkin','A goldfish who would rather be a reef fish.',()=>S.q.sea&&S.q.sea['black-shubunkin']],
 ['lamb','friend','Stuck lamb','Muddy to the knees, and gone in a hurry.',()=>q4().lambFreed],
 ['pricketts','friend','Ralf and Mabel','They park on the lawn when the leaves fall.',()=>q4().van&&q4().van.met],
 ['redtin','secret','The red tin','Cake is for winter.',()=>q4().van&&q4().van.opened],
 ['vineyard','secret','Sue’s garden','Every last weed, pulled.',()=>S.q.vine&&S.q.vine.w===255]);

{const{G,pose,copy,ball,cyl,box,add,tube}=ARTKIT,art=(id,make,light=1)=>{ART[id]=[make,light]};
/* several models side by side */
const row=(list,rx=.25,ry=-.4)=>{const g=G();list.forEach(([o,x,y=0,z=0,s=1,a=0])=>{const h=G();h.add(o);h.position.set(x,y,z);h.scale.setScalar(s);h.rotation.y=a;g.add(h)});return pose(g,rx,ry)};
art('hamster',()=>pose(copy(hamG),.2,-.5));
art('lop',()=>{const c=copy(buns[2].g);/* without the soft shadow it stands on */c.children.filter(o=>o.isMesh).forEach(o=>c.remove(o));return pose(c,.18,-.5)},.95);
art('lamb',()=>pose(copy(FIND_LAMB),.2,-.75),.95);
art('pricketts',()=>row([[copy(FIND_ALF.g),-.42],[copy(FIND_MABEL.g),.42]],.1,0),.95);
art('feasting',()=>{const g=G();cyl(g,.8,.72,.08,0xfbf8f2,0,.04,0,32);cyl(g,.56,.48,.2,0xd89248,0,.18,0,24);cyl(g,.64,.62,.07,0x76ac40,0,.31,0,10);cyl(g,.58,.58,.2,0x6a3a22,0,.44,0,24);box(g,.86,.06,.86,0xf6c232,0,.57,0).rotation.y=.6;cyl(g,.5,.5,.09,0xd8382a,0,.64,0,24);
 const top=add(g,new T.SphereGeometry(.56,24,12,0,Math.PI*2,0,Math.PI/2),L(0xd89248),0,.69,0);top.scale.y=.72;for(let i=0;i<9;i++){const a=i*2.4,r=.1+(i%3)*.11;ball(g,.04,0xfdf0c8,Math.cos(a)*r,.69+.403*Math.sqrt(1-r*r/.3136),Math.sin(a)*r,1,.6,1)}return pose(g,.3,-.3)},.95);
art('redtin',()=>pose(copy(FIND_TIN),.5,-.4),.95);
art('vineyard',()=>pose(copy(FIND_POT),.15,-.3),.95);
art('bday',()=>pose(mkSoaker(true,0x4a90e0),.2,-1.15),.95);
const torch=()=>{const t=mkTorch();const w=t.userData.glow;w.parent.remove(w);return t};
art('torchwalk',()=>row([[torch(),-.3,0,0,1],[torch(),.02,.18,-.2,1],[torch(),.34,-.02,0,1]],.15,0),.95);
art('owls',()=>row([[copy(mkBarnOwl().g),-.5],[copy(mkOwl().g),.08,0,.25,1.08],[copy(mkBarnOwl().g),.66,0,-.05,.92]],.1,-.1),.95);
art('glowworm',()=>{const m=FIND_BUG('glow');m.scale.setScalar(4);return pose(copy(m),.85,-1)});
art('hockey',()=>{const g=G();[[-.3,.5],[.3,-.5]].forEach(([x,lean],i)=>{const s=copy(hkSticks[i*2]);s.position.set(x,0,0);s.rotation.set(0,i?Math.PI:0,lean*(i?-1:1));g.add(s)});cyl(g,.2,.2,.12,0x26222a,0,.06,.35);return pose(g,.3,-.15)},.95);
art('tower',()=>{const g=G();[[.95,.2,0,0x9d948a],[.7,.22,.06,0xb88a5a],[.62,.2,-.05,0xf08a32],[.46,.24,.07,0x4f8a62],[.34,.2,-.02,0xb98ac0]].reduce((y,[w,h,x,c])=>{box(g,w,h,w*.6,c,x,y+h/2,0).rotation.y=x*2;return y+h},0);ball(g,.13,0xa85a28,.02,1.2,0);return pose(g,.2,-.5)},.95);
art('bbq',()=>{const g=G(),iron=0x33302e;add(g,new T.CylinderGeometry(.55,.55,1.2,20,1,true,Math.PI,Math.PI).rotateZ(Math.PI/2),L(iron,{side:T.DoubleSide}),0,.75,0);
 for(const x of[-.6,.6])add(g,new T.CircleGeometry(.55,16,Math.PI,Math.PI).rotateY(Math.PI/2),L(iron,{side:T.DoubleSide}),x,.75,0);for(const x of[-.5,.5])for(const z of[-.3,.3])cyl(g,.04,.04,.65,iron,x,.3,z,6);
 [-.36,-.14,.08].forEach(x=>cyl(g,.07,.07,.56,0xa8482c,x,.82,0,10).rotation.x=Math.PI/2);const b=ball(g,.1,0x241810,.36,.82,0,1,.9,2.8);b.rotation.y=.3;
 for(let i=0;i<7;i++)ball(g,.09,i%2?0xf0702a:0x5a2a1c,-.45+i*.15,.55,.1);return pose(g,.6,-.45)});
art('aurora',()=>{const g=G();cyl(g,1,1,.08,0x24365c,0,-.05,0,32);[[0x6cf0a8,-.3,.0],[0x70d8e0,.05,1.4],[0xb890f0,.38,2.7]].forEach(([c,z,p])=>{for(let i=0;i<22;i++){const x=-.8+i*.075,h=.55+.35*Math.sin(i*.5+p);
 add(g,new T.BoxGeometry(.085,h,.03),B(c,{transparent:true,opacity:.75}),x,.35+h/2+.12*Math.sin(i*.3+p),z+.12*Math.sin(i*.45+p))}});
 for(const[x,y]of[[-.7,1.35],[.5,1.5],[.85,1]])add(g,starGeo(.07,.03,4,.3),B(0xfff6d0),x,y,0);return pose(g,.15,-.2)},.9);
art('stargazer',()=>{const g=G();add(g,new T.CylinderGeometry(1,1,.12,40).rotateX(Math.PI/2),L(0x24365c),0,0,-.08);add(g,new T.TorusGeometry(1,.07,8,40),L(0xc89a62));
 const pts=[[-.6,-.25],[-.3,.2],[.05,.05],[.3,.45],[.62,.3],[.4,-.35],[.05,.05]];tube(g,pts.map(([x,y])=>[x,y,.02]),.018,0xfff0b0,60);pts.forEach(([x,y],i)=>add(g,starGeo(i%2?.1:.14,.05),B(0xffe27a),x,y,.06));return pose(g,.1,-.2)},.9);
/* the children's own heads, caught in the act */
art('gurp',()=>{const was=ERI.mouth.scale.clone(),eyes=ERI.eyes.scale.y;ERI.mouth.scale.set(1.15,2.3,was.z);ERI.eyes.scale.y=1.5;const h=copy(ERI.hd);ERI.mouth.scale.copy(was);ERI.eyes.scale.y=eyes;
 const g=G();g.add(h);for(const[x,y]of[[-.75,-.25],[-.9,.05],[-.72,.3]])ball(g,.06,0xffffff,x,y,.4);return pose(g,.1,-.25)},.95);
art('twizzle',()=>{const k=knots[1],was=k.g.visible,s=k.g.scale.x;k.g.visible=true;k.g.scale.setScalar(1.2);const h=copy(MAG.hd);k.g.visible=was;k.g.scale.setScalar(s);return pose(h,.1,-.7)},.95);}
