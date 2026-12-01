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

// Exercise poses use the same skinned mesh and joint aiming as the game avatar.
// Directions are in model/world space; root tilt and floor placement are reset each frame.
const exerciseKeys=new Set(["march","shuffle","jack","lunge","side","hip","rotate","circle","swing","wall","w","squat","balance","throw","ankle","hips","half","rock","ham","cat","book","raise","rotation","scap","elbow","wrist","bridge","bird","dead","push","ytw","iso","breath","band","bandrow","weights","plyo"]);
const V=(x,y,z)=>new T.Vector3(x,y,z);
function exercisePose(kind,phase=0,hand="Right"){
 if(!exerciseKeys.has(kind)||["hips","rock","ham","cat","book","bridge","bird","dead","push","ytw","half","wall","band","bandrow","weights","plyo","throw","iso","wrist","scap","ankle","lunge","side","shuffle","balance","hip","squat"].includes(kind))return false;
 root.rotation.set(0,0,0);root.position.set(0,.16,0);restore();
 const t=(1-Math.cos(phase*2*Math.PI))/2,alt=Math.sin(phase*2*Math.PI),side=alt>=0?"l":"r",other=side==="l"?"r":"l",q=Math.abs(alt),sx=s=>s==="l"?1:-1;
 const arm=(s,a,b)=>{aim("upperarm_"+s,"lowerarm_"+s,V(...a));aim("lowerarm_"+s,"hand_"+s,V(...b));};
 const leg=(s,a,b)=>{aim("thigh_"+s,"calf_"+s,V(...a));aim("calf_"+s,"foot_"+s,V(...b));};
 const torso=(x=0,y=0,z=0)=>{bones.get("spine_01")?.rotateX(x);bones.get("spine_03")?.rotateY(y);bones.get("spine_02")?.rotateZ(z);model.updateMatrixWorld(true);};
 const arms=(a,b)=>{for(const s of ["l","r"])arm(s,[sx(s)*a[0],a[1],a[2]],[sx(s)*b[0],b[1],b[2]]);};
 const legs=(a,b)=>{for(const s of ["l","r"])leg(s,[sx(s)*a[0],a[1],a[2]],[sx(s)*b[0],b[1],b[2]]);};
 const tilt=(x,z=0)=>{root.rotation.set(x,0,z);root.updateMatrixWorld(true);};
 arms([.18,-1,0],[.12,-1,.05]);legs([.08,-1,0],[.02,-1,0]);
 switch(kind){
 case "march":case "balance":case "hip":
 leg(side,[kind==="hip"?.65*q:.08,-1+q*.9,.85*q],[.06,-1,-.2*q]);arm(other,[sx(other)*.15,-.9,.65*q],[sx(other)*.1,-.45,.75*q]);if(kind==="balance")arms([.85,-.35,0],[.8,-.3,.1]);break;
 case "shuffle":case "side":legs([.22+.5*t,-1,.03],[.05,-1,0]);leg(side,[sx(side)*(.24+.4*q),-.85,.2*q],[-sx(side)*.15,-1,-.25*q]);root.position.x=.24*alt;break;
 case "jack":arms([.2+.8*Math.sin(Math.PI*t),-Math.cos(Math.PI*t),.03],[.15+.8*Math.sin(Math.PI*t),-Math.cos(Math.PI*t),.03]);legs([.08+.55*t,-1,0],[.08,-1,0]);break;
 case "lunge":case "half":leg("l",[.08,-1+.55*t,.7*t],[0,-1,-.3*t]);leg("r",[-.08,-1,-.65*t],[0,-.85,-.1]);torso(0,kind==="lunge"?.35*t:0);root.position.y-=.28*t;break;
 case "ankle":leg("l",[.12,-1,.28+.22*t],[0,-1,-.12]);leg("r",[-.12,-1,-.32],[0,-1,.12]);break;
 case "rotate":torso(0,.55*alt);arms([.5,-.2,.7],[.25,0,.8]);break;
 case "circle":for(const s of ["l","r"])arm(s,[sx(s)*.85,.25*alt,.25*Math.cos(phase*2*Math.PI)],[sx(s)*.9,.25*alt,.25*Math.cos(phase*2*Math.PI)]);break;
 case "swing":for(const s of ["l","r"])arm(s,[sx(s)*.12,-.8,sx(s)*alt*.7],[sx(s)*.08,-.9,sx(s)*alt*.6]);break;
 case "wall":case "raise":arms([.2,-Math.cos(Math.PI*t),.65*Math.sin(Math.PI*t)],[.12,-Math.cos(Math.PI*t),.65*Math.sin(Math.PI*t)]);break;
 case "w":arms([.45,-.7+.35*t,.05],[.35,.65,.12]);break;
 case "squat":legs([.12,-1+.55*t,.65*t],[.03,-1,-.45*t]);arms([.15,-.4,.65],[.08,-.1,.9]);torso(.18*t);root.position.y-=.3*t;break;
 case "rotation":case "band":case "iso":arms([.1,-1,0],[kind==="iso"?.12:.1+.8*t,0,1-.8*t]);break;
 case "scap":case "bandrow":arms([.12,-.15,kind==="bandrow"?1-.7*t:1],[.08,-.05,1]);torso(.07*t);break;
 case "elbow":case "weights":arms([.12,-1,0],[.08,-Math.cos(Math.PI*t),Math.sin(Math.PI*t)]);break;
 case "wrist":arms([.12,-1,0],[.08,0,1]);for(const s of ["l","r"])bones.get("hand_"+s)?.rotateX(.25*alt);break;
 case "throw":case "plyo":{const throwing=hand==="Left"?"l":"r",free=throwing==="l"?"r":"l";torso(.12*t,sx(throwing)*.4*(1-2*t));arm(throwing,[sx(throwing)*(.65-.4*t),.35,.15+.8*t],[sx(throwing)*.15,.7-.7*t,.35+.65*t]);arm(free,[sx(free)*.2,-.35,.75],[sx(free)*.1,0,.75]);leg(free,[sx(free)*.08,-1+.2*t,.5*t],[0,-1,0]);break;}
 case "breath":torso(.025*alt);break;
 // Floor movements require separately authored contact-aware poses. Do not display a misleading standing substitute.
 default:return false;
 }
 model.updateMatrixWorld(true);return true;
}
 function gripPosition(){return bones.get('hand_r').getWorldPosition(new T.Vector3());}
 repaint({skin:'#d5a174',hairColor:'#382a28',number:7,gear:{jersey:{color:'#461d7c'}}});scale(50,50);pose('idle',0);return {root,bones:bones.size,meshes:meshes.length,repaint,scale,pose,battlePose,baseballPose,exercisePose,gripPosition};
}
