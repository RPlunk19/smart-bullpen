/* Visual-only imported skinned-character adapter. Source geometry is Quaternius CC0. */
import {T} from './graphics-platform.js';
import {createFittings} from './rigged-equipment.js';
import {GLTFLoader} from '../vendor/three-r180/loaders/GLTFLoader.js';
const loader=new GLTFLoader();
export async function loadCandidate(kind){
 if(!['male','female'].includes(kind))throw Error('Unknown candidate');
 const gltf=await loader.loadAsync(new URL('../assets/rigged-candidates/'+kind+'.gltf',import.meta.url).href);
 const model=gltf.scene,root=new T.Group();root.add(model);model.updateMatrixWorld(true);
 const bones=new Map(),meshes=[];model.traverse(o=>{if(o.isBone)bones.set(o.name,o);if(o.isSkinnedMesh){meshes.push(o);o.frustumCulled=false;o.castShadow=true;o.receiveShadow=true;}});
 const required=['Head','spine_03','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r','foot_l','foot_r'];if(required.some(n=>!bones.has(n))||!meshes.length)throw Error('Unsupported character rig');
 const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3());if(!Number.isFinite(size.y)||size.y<.5||size.y>4)throw Error('Unexpected model scale');
 model.position.y=-bounds.min.y;
 const rest=new Map([...bones].map(([n,b])=>[n,b.quaternion.clone()]));
 const base=2.75/size.y;
 const body=meshes.find(m=>m.material.name==='Training suit');if(!body)throw Error('Body material missing');
 const fittings=createFittings({root,model,bones,body,meshes,restore});
 let currentKind='idle',currentTime=0;
 function repaint(config){fittings.repaint(config);pose(currentKind,currentTime);}
 function scale(height,build){const h=.82+.0036*Math.max(0,Math.min(100,height)),w=.78+.0044*Math.max(0,Math.min(100,build));root.scale.set(base*w,base*h,base*Math.sqrt(w));}
 function restore(){for(const [n,b] of bones)b.quaternion.copy(rest.get(n));model.updateMatrixWorld(true);}
 // Rotate arm bone using actual rest geometry, converting desired direction to parent coordinates.
 function aim(name,childName,target){const b=bones.get(name),child=bones.get(childName);if(!b||!child)return;model.updateMatrixWorld(true);const from=child.position.clone().normalize().applyQuaternion(b.quaternion);const parentQ=b.parent.getWorldQuaternion(new T.Quaternion());const to=target.clone().applyQuaternion(parentQ.invert()).normalize();const delta=new T.Quaternion().setFromUnitVectors(from,to);b.quaternion.premultiply(delta);model.updateMatrixWorld(true);}
 function pose(kind,t){currentKind=kind;currentTime=t;restore();if(kind==='rest')return;const w=kind==='idle'?0.025*Math.sin(t*2):Math.sin(Math.PI*Math.min(1,Math.max(0,t)));for(const side of ['l','r']){const shoulder=bones.get('upperarm_'+side),elbow=bones.get('lowerarm_'+side);const sx=Math.sign(elbow.getWorldPosition(new T.Vector3()).x-shoulder.getWorldPosition(new T.Vector3()).x)||1;const lifted=kind==='win'||kind==='wave'&&side==='r';aim('upperarm_'+side,'lowerarm_'+side,new T.Vector3(sx*(lifted?.26+.55*w:.28),lifted?-1+1.85*w:-1,.10));aim('lowerarm_'+side,'hand_'+side,new T.Vector3(sx*(lifted?.23+.14*Math.sin(t*15):.18),lifted?-1+2.05*w:-1,.14+(lifted?.18*w:0)));}const head=bones.get('Head');head.rotateY(kind==='idle'?.055*Math.sin(t*1.6):0);}
 function battlePose(strike=0,impact=0){restore();const forward=new T.Vector3(0,0,1).applyQuaternion(root.getWorldQuaternion(new T.Quaternion()));for(const side of ['l','r']){const sh=bones.get('upperarm_'+side),el=bones.get('lowerarm_'+side),power=side==='r'?strike:strike*.16;const outward=el.getWorldPosition(new T.Vector3()).sub(sh.getWorldPosition(new T.Vector3()));outward.y=0;outward.normalize();aim('upperarm_'+side,'lowerarm_'+side,outward.multiplyScalar(.28).add(new T.Vector3(0,-1+power*.72,0)).addScaledVector(forward,.15+power*.85));aim('lowerarm_'+side,'hand_'+side,new T.Vector3(0,-.82+power*.66,0).addScaledVector(forward,.3+power*1.25));}bones.get('Head').rotateY(impact*.12);}
 function baseballPose(kind,t=0,side=1){restore();t=Math.max(0,Math.min(1,t));const world=v=>v.applyQuaternion(root.getWorldQuaternion(new T.Quaternion()));const wave=Math.sin(Math.PI*t),stride=Math.sin(Math.PI*Math.min(1,t*1.4));const spine=bones.get('spine_03');if(kind==='pitch'){spine?.rotateY(-.55*Math.sin(t*Math.PI*2));spine?.rotateX(.22*wave);aim('upperarm_r','lowerarm_r',world(new T.Vector3(.5*(1-t),.15+.8*stride,.25+1.0*t)));aim('lowerarm_r','hand_r',world(new T.Vector3(.2,.45+.6*stride,.3+1.3*t)));aim('upperarm_l','lowerarm_l',world(new T.Vector3(-.35,-.2,.9)));aim('lowerarm_l','hand_l',world(new T.Vector3(.1,.1,.9)));aim('thigh_l','calf_l',world(new T.Vector3(0,-1+.65*stride,.65*stride)));aim('calf_l','foot_l',world(new T.Vector3(0,-1,-.45*stride)));aim('thigh_r','calf_r',world(new T.Vector3(0,-1,-.32*wave)));}else{const power=kind==='swing'?t:0;spine?.rotateY(side*(-.35+1.15*power));for(const s of ['l','r']){aim('upperarm_'+s,'lowerarm_'+s,world(new T.Vector3(s==='l'?-.3:.3,-.16,.65)));aim('lowerarm_'+s,'hand_'+s,world(new T.Vector3(side*(.5-1.0*power),.35-.20*power,.8)));}aim('thigh_l','calf_l',world(new T.Vector3(-.10,-1,.1)));aim('thigh_r','calf_r',world(new T.Vector3(.10,-1,.1)));}model.updateMatrixWorld(true);}

// Procedural exercise clips; contact correction uses actual rig joint positions.
const exerciseKeys=new Set(["jog","highknee","march","shuffle","jack","lunge","split","side","hip","rotate","circle","swing","wall","w","squat","balance","throw","ankle","hips","half","rock","ham","cat","book","raise","rotation","scap","elbow","wrist","wristiso","bridge","bird","dead","push","ytw","iso","breath","band","bandrow","weights","plyo"]);

// Foot targets and pelvis translation share one timeline. All directions are world-space.
function stepEase(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);}
function shuffleFrame(phase){const u=((phase%1)+1)%1*4,i=Math.floor(u),f=u-i,e=stepEase(f),h=Math.sin(Math.PI*f); // use separate planted foot coordinates, not a sinusoidal body drift
const poses=[[-.50,-.16],[-.50,.52],[.18,.52],[-.50,.52],[-.50,-.16]],a=poses[i],b=poses[i+1];return {left:a[1]+(b[1]-a[1])*e,right:a[0]+(b[0]-a[0])*e,leftLift:i===0||i===3?.11*h:0,rightLift:i===1||i===2?.11*h:0};}
function reverseFrame(phase){const u=((phase%1)+1)%1*2,side=u<1?"l":"r",f=u%1;const step=f<.24?stepEase(f/.24):f<.76?1:1-stepEase((f-.76)/.24),depth=f<.24?0:f<.46?stepEase((f-.24)/.22):f<.54?1:f<.76?1-stepEase((f-.54)/.22):0;return {side,step,depth,twist:depth*(side==="l"?-1:1)};}
const V=(x,y,z)=>new T.Vector3(x,y,z);
const pos=n=>bones.get(n).getWorldPosition(new T.Vector3());
function exercisePose(kind,phase=0,hand="Right"){
 if(!exerciseKeys.has(kind)||!Number.isFinite(phase))return false;
 if(["thigh_l","thigh_r","calf_l","calf_r","foot_l","foot_r","pelvis"].some(n=>!bones.has(n)))return false;
 root.rotation.set(0,0,0);root.position.set(0,0,0);restore();root.updateMatrixWorld(true);
 const theta=phase*2*Math.PI,t=(1-Math.cos(theta))/2,alt=Math.sin(theta),side=alt>=0?"l":"r",other=side==="l"?"r":"l",q=Math.abs(alt),sx=s=>s==="l"?1:-1;
 const arm=(s,a,b)=>{aim("upperarm_"+s,"lowerarm_"+s,V(...a));aim("lowerarm_"+s,"hand_"+s,V(...b));};
 const leg=(s,a,b)=>{aim("thigh_"+s,"calf_"+s,V(...a));aim("calf_"+s,"foot_"+s,V(...b));};
 const torso=(x=0,y=0,z=0)=>{bones.get("spine_01")?.rotateX(x);bones.get("spine_03")?.rotateY(y);bones.get("spine_02")?.rotateZ(z);root.updateMatrixWorld(true);};
 const arms=(a,b)=>{for(const s of ["l","r"])arm(s,[sx(s)*a[0],a[1],a[2]],[sx(s)*b[0],b[1],b[2]]);};
 const legs=(a,b)=>{for(const s of ["l","r"])leg(s,[sx(s)*a[0],a[1],a[2]],[sx(s)*b[0],b[1],b[2]]);};
 const tilt=(x,z=0)=>{root.rotation.set(x,0,z);root.updateMatrixWorld(true);};
 // Two-bone reach uses measured segment lengths, then aims each joint at the desired endpoint.
 function reach(s,target,bend){const sh=pos("upperarm_"+s),el=pos("lowerarm_"+s),wr=pos("hand_"+s),a=sh.distanceTo(el),b=el.distanceTo(wr),dir=target.clone().sub(sh),d=Math.max(Math.abs(a-b)+.001,Math.min(a+b-.001,dir.length()));dir.normalize();const axis=bend.clone().addScaledVector(dir,-bend.dot(dir)).normalize();const along=(a*a-b*b+d*d)/(2*d),off=Math.sqrt(Math.max(0,a*a-along*along)),mid=sh.clone().addScaledVector(dir,along).addScaledVector(axis,off);aim("upperarm_"+s,"lowerarm_"+s,mid.sub(sh));aim("lowerarm_"+s,"hand_"+s,target.clone().sub(pos("lowerarm_"+s)));}
 const floorKinds=new Set(["hips","rock","ham","cat","book","bridge","bird","dead","push","ytw","half"]);let contact=["foot_l","foot_r"],lift=0;
 arms([.18,-1,0],[.12,-1,.05]);legs([.08,-1,0],[.02,-1,0]);
 const floorOffset=.10;
 // Solve the knee as the forward pole of a two-segment leg, with ankle pinned to its target.
 function legIK(s,target){const hip=pos("thigh_"+s),knee=pos("calf_"+s),ankle=pos("foot_"+s),a=hip.distanceTo(knee),b=knee.distanceTo(ankle),delta=target.clone().sub(hip),raw=delta.length();if(raw<1e-6)return;const dir=delta.normalize(),d=Math.max(Math.abs(a-b)+.001,Math.min(a+b-.001,raw)),pole=V(0,0,1).addScaledVector(dir,-dir.z);if(pole.lengthSq()<1e-6)pole.set(0,1,0).addScaledVector(dir,-dir.y);pole.normalize();const along=(a*a-b*b+d*d)/(2*d),height=Math.sqrt(Math.max(0,a*a-along*along)),mid=hip.clone().addScaledVector(dir,along).addScaledVector(pole,height),end=hip.clone().addScaledVector(dir,d);aim("thigh_"+s,"calf_"+s,mid.sub(hip));aim("calf_"+s,"foot_"+s,end.sub(pos("calf_"+s)));}
 function placeHips(y,x=0,z=0){root.position.set(x,y,z);root.updateMatrixWorld(true);}
 let pinned=false;
 switch(kind){
 case "jog":case "march":{
 const running=kind==="jog",a=running?.78:.4;
 for(const s of ["l","r"]){const f=alt*sx(s),forward=Math.max(0,f),back=Math.max(0,-f);leg(s,[sx(s)*.045,-1+.42*forward,a*f],[0,-1+.6*back,-.8*back]);arm(s,[sx(s)*.09,-.8,-a*f],[sx(s)*.07,.05,.9]);}
 contact=["foot_"+other];lift=running?.10*Math.pow(Math.abs(Math.sin(theta*2)),2):0;torso(.07);break;}
 case "highknee":{leg(side,[sx(side)*.05,-1+1.65*q,.85*q],[0,-1,-.25*q]);contact=["foot_"+other];const knee=pos("calf_"+side);for(const s of ["l","r"]){const neutral=pos("upperarm_"+s).add(V(sx(s)*.15,-.55,0));reach(s,neutral.lerp(knee.clone().add(V(sx(s)*.07,.04,.04)),q),V(sx(s),-.3,0));}break;}
 case "jack":{const open=t,flight=Math.pow(Math.sin(theta),2);arms([Math.sin(Math.PI*open),-Math.cos(Math.PI*open),.015],[Math.sin(Math.PI*open),-Math.cos(Math.PI*open),.015]);legs([.04+.42*open,-1+.08*flight,.08*flight],[.04+.42*open,-1,-.12*flight]);lift=.20*flight;break;}
 case "shuffle":{const f=shuffleFrame(phase),hips=(f.left+f.right)/2;const length=pos("thigh_l").distanceTo(pos("calf_l"))+pos("calf_l").distanceTo(pos("foot_l"));const y=pos("thigh_l").y;placeHips(floorOffset+.88*length-y,hips,0);legIK("l",V(f.left,floorOffset+f.leftLift,0));legIK("r",V(f.right,floorOffset+f.rightLift,0));arms([.24,-.65,.30],[.12,.15,.7]);pinned=true;break;}
 case "side":legs([.58,-1,0],[.36,-1,0]);leg(side,[sx(side)*.55,-.65,.55*q],[sx(side)*.16,-1,-.38*q]);torso(.16*q,0,-sx(side)*.12*q);root.position.x=.22*alt;break;
 case "hip":case "balance":leg(side,[sx(side)*(kind==="hip"?.8*q:.12*q),-1+.8*q,.65*q],[0,-1,-.3*q]);contact=["foot_"+other];if(kind==="balance")arms([.75,-.25,.35],[.75,-.15,.35]);break;
 case "lunge":{const f=reverseFrame(phase),back=f.side,front=back==="l"?"r":"l",sign=sx(front);const hip=pos("thigh_"+front),a=hip.distanceTo(pos("calf_"+front)),b=pos("calf_"+front).distanceTo(pos("foot_"+front)),length=a+b,halfWidth=Math.abs(pos("thigh_l").x-pos("thigh_r").x)/2;const stepLength=a+b,backZ=-stepLength*f.step,hipZ=-a*f.depth+(1-f.depth)*backZ*.5,standingHeight=Math.sqrt(Math.max(0,(length-.025)**2-(backZ*.5)**2)),hipHeight=standingHeight+(b-standingHeight)*f.depth;placeHips(floorOffset+hipHeight-hip.y,0,hipZ);legIK(front,V(sign*halfWidth,floorOffset,0));legIK(back,V(-sign*halfWidth,floorOffset+.04*f.step+.09*Math.sin(Math.PI*f.step)*(1-f.depth),backZ));torso(0,f.twist);for(const s of ["l","r"]){arm(s,V(sx(s)*.35,-.1,.8).applyAxisAngle(V(0,1,0),f.twist).toArray(),V(-sx(s)*.55,.1,.65).applyAxisAngle(V(0,1,0),f.twist).toArray());}pinned=true;break;}
 case "split":{const f=.8;leg(side,[sx(side)*.08,-1+.58*t,.68*f],[0,-1,-.4*t]);leg(other,[sx(other)*.08,-1,-.64*f],[0,-.8,.35*t]);torso(.07);arms([.35,-.5,.65],[.1,0,.8]);break;}
 case "half":leg(side,[sx(side)*.1,.02,.95],[0,-1,0]);leg(other,[sx(other)*.1,-1,0],[0,0,-1]);contact=["foot_"+side,"calf_"+other];torso(.09*t);root.position.z=.12*t;break;
 case "ankle":leg("l",[.09,-1,.36+.24*t],[0,-1,-.2]);leg("r",[-.09,-1,-.4],[0,-1,.2]);torso(.08*t);break;
 case "rotate":torso(0,1.0*alt);for(const s of ["l","r"]){const rot=V(sx(s)*.35,-.1,.8).applyAxisAngle(V(0,1,0),1.0*alt);arm(s,rot.toArray(),V(-sx(s)*.55,.1,.65).applyAxisAngle(V(0,1,0),1.0*alt).toArray());}break;
 case "circle":for(const s of ["l","r"])arm(s,[sx(s)*.85,.3*alt,.3*Math.cos(theta)],[sx(s)*.85,.3*alt,.3*Math.cos(theta)]);break;
 case "swing":for(const s of ["l","r"]){const f=(1+sx(s)*alt)/2,ang=f*3.35-.25;arm(s,[sx(s)*.09,-Math.cos(ang),Math.sin(ang)],[sx(s)*.09,-Math.cos(ang),Math.sin(ang)]);}break;
 case "raise":arms([.12,-Math.cos(Math.PI*t),Math.sin(Math.PI*t)],[.12,-Math.cos(Math.PI*t),Math.sin(Math.PI*t)]);break;
 case "wall":{for(const s of ["l","r"]){const sh=pos("upperarm_"+s),a=sh.distanceTo(pos("lowerarm_"+s)),b=pos("lowerarm_"+s).distanceTo(pos("hand_"+s));const reachZ=.55,available=Math.sqrt(Math.max(.04,(a+b-.04)**2-reachZ**2));reach(s,V(sh.x+sx(s)*.12,sh.y+available*(.12+.80*t),reachZ),V(sx(s),-1,0));}break;}
 case "w":arms([.42,-.8+.45*t,0],[.38,.8,.1]);break;
 case "squat":legs([.13,-1+.68*t,.8*t],[.08,-1,-.55*t]);arms([.15,-.4,.85],[.08,-.1,.9]);torso(.2*t);break;
 case "rotation":case "band":arms([.1,-1,0],[.12+.85*t,0,1-.8*t]);break;
 case "iso":case "wristiso":{arm(side,[sx(side)*.1,-1,0],[sx(side)*.08,0,1]);reach(other,pos("hand_"+side).add(V(0,.03,0)),V(sx(other),-.5,0));break;}
 case "scap":arms([.1,0,1],[.08,0,1]);torso(.12*t);break;
 case "bandrow":arms([.15,-.1,-.85*t+.8],[.1,0,1]);break;
 case "elbow":case "weights":arms([.12,-1,0],[.08,-Math.cos(Math.PI*t),Math.sin(Math.PI*t)]);break;
 case "wrist":arms([.12,-1,0],[.08,0,1]);for(const s of ["l","r"])bones.get("hand_"+s)?.rotateX(.25*alt);break;
 case "throw":case "plyo":{const throwing=hand==="Left"?"l":"r",free=throwing==="l"?"r":"l";torso(.18*t,sx(throwing)*.55*(1-2*t));arm(throwing,[sx(throwing)*(.75-.55*t),.35-.4*t,.15+.85*t],[sx(throwing)*.15,.85-1.4*t,.15+.85*t]);arm(free,[sx(free)*.2,-.35,.75],[sx(free)*.1,0,.75]);leg(free,[sx(free)*.08,-1+.18*t,.55*t],[0,-1,0]);break;}
 case "hips":{tilt(-.06);const roll=Math.cos(theta),drop=Math.abs(roll),center=Math.sqrt(Math.max(0,1-roll*roll));for(const s of ["l","r"]){const sign=sx(s);leg(s,[sign*.44+.58*roll,.12+.72*center,.68],[.78*roll-sign*.12,-.12-.85*center,-.48*drop+.10*center]);arm(s,[sign*.32,-.78,-.48],[sign*.12,-.92,-.30]);}contact=["pelvis","hand_l","hand_r","foot_l","foot_r"];break;}
 case "cat":case "push":case "rock":case "bird":{
 tilt(Math.PI/2);arms([.06,-1,0],[.05,-1,0]);legs([.05,-1,0],[.05,0,-1]);contact=["hand_l","hand_r","calf_l","calf_r"];
 if(kind==="cat")torso(.23*alt);
 if(kind==="push")torso(.08*t);
 if(kind==="rock"){leg("l",[.95,-.35,0],[.95,-.15,0]);torso(.15*t);root.position.z=-.22*t;contact=["hand_l","hand_r","calf_r","foot_l"];}
 if(kind==="bird"){arm(side,[sx(side)*.07,-1+q, q],[0,-1+q,q]);leg(other,[sx(other)*.07,-1+q,-q],[0,-q,-1]);contact=["hand_"+other,"calf_"+side];}
 break;}
 case "ham":case "bridge":case "dead":case "book":{
 tilt(-Math.PI/2,kind==="book"?Math.PI/2:0);arms([.16,0,-1],[.1,0,-1]);legs([.12,.85,.45],[.08,-1,.3]);contact=["spine_03","pelvis","foot_l","foot_r"];
 if(kind==="ham"){leg(side,[sx(side)*.08,1,.08],[0,-1+2*t,.7*(1-t)]);const thigh=pos("calf_"+side);for(const s of ["l","r"])reach(s,thigh.clone().add(V(sx(s)*.08,-.1,0)),V(sx(s),0,1));}
 if(kind==="bridge"){leg("l",[.08,.55-.3*t,.85],[0,-1,0]);leg("r",[-.08,.55-.3*t,.85],[0,-1,0]);tilt(-Math.PI/2+.28*t);contact=["spine_03","foot_l","foot_r"];}
 if(kind==="dead"){arms([.07,1,0],[.07,1,0]);legs([.07,1,0],[.05,0,1]);arm(side,[sx(side)*.06,1-q,-q],[0,1-q,-q]);leg(other,[sx(other)*.07,1-q,q],[0,-q,1]);contact=["spine_03","pelvis"];}
 if(kind==="book"){legs([.08,.2,.85],[.08,-.15,-.85]);arms([.08,0,1],[.08,0,1]);arm("l",[.05,Math.sin(Math.PI*t),Math.cos(Math.PI*t)],[.05,Math.sin(Math.PI*t),Math.cos(Math.PI*t)]);torso(0,.55*t);contact=["spine_03","pelvis","calf_r"];}
 break;}
 case "ytw":{tilt(Math.PI/2);legs([.08,0,-1],[.08,0,-1]);const shape=Math.floor(phase*3)%3,u=(1-Math.cos(phase*6*Math.PI))/2;arms(shape===0?[.65,.12*u,.8]:shape===1?[1,.12*u,0]:[.75,.12*u,.15],shape===2?[.15,.15*u,.9]:shape===0?[.65,.12*u,.8]:[1,.12*u,0]);contact=["spine_03","pelvis"];break;}
 case "breath":torso(.025*alt);break;
 default:return false;
 }
 root.updateMatrixWorld(true);
 // Use the posed skin, not just ankle/pelvis joint centers, to keep the visible body above turf.
 const min=Math.min(...contact.map(n=>pos(n).y));
 if(!pinned)root.position.y+=-min+floorOffset+lift;
 root.updateMatrixWorld(true);
 const vertex=new T.Vector3();let skinMin=Infinity;
 for(const mesh of meshes){if(!mesh.visible||!mesh.geometry?.attributes?.position)continue;const count=mesh.geometry.attributes.position.count;for(let i=0;i<count;i++){mesh.getVertexPosition(i,vertex);vertex.applyMatrix4(mesh.matrixWorld);skinMin=Math.min(skinMin,vertex.y);}}
 if(Number.isFinite(skinMin)){const clearance=.025+(!pinned?lift:0);if(!pinned||skinMin<.025)root.position.y+=clearance-skinMin;}
 root.updateMatrixWorld(true);return true;
}
 function exerciseJoint(name){return bones.has(name)?pos(name):null;}
 function gripPosition(){return bones.get('hand_r').getWorldPosition(new T.Vector3());}
 repaint({skin:'#d5a174',hairColor:'#382a28',number:7,gear:{jersey:{color:'#461d7c'}}});scale(50,50);pose('idle',0);return {root,bones:bones.size,meshes:meshes.length,repaint,scale,pose,battlePose,baseballPose,exercisePose,exerciseJoint,gripPosition};
}
