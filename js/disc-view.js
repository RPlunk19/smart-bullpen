import * as T from '../vendor/three-r180/three.module.min.js';
import {loadCandidate} from './rigged-character.js';
export async function createDiscView(canvas,profile,config){
 const renderer=new T.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene();scene.background=new T.Color(0x91c5eb);scene.fog=new T.Fog(0x91c5eb,160,330);const camera=new T.PerspectiveCamera(52,1,.1,450);
 scene.add(new T.HemisphereLight(0xfff8e8,0x486438,2.4));const sun=new T.DirectionalLight(0xffedc7,2.3);sun.position.set(-45,80,25);scene.add(sun);
 const terrain=new T.Group(),actor=new T.Group();scene.add(terrain,actor);
 const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.9,...extra});
 const fair=mat(0x76a84c),rough=mat(0x416c35),sand=mat(0xdcc396),water=mat(0x297faa,{roughness:.22,metalness:.25}),wood=mat(0x6e4730),leaf=mat(0x285b30),leaf2=mat(0x477b37),metal=mat(0xb7c7cf,{metalness:.6,roughness:.3}),gold=mat(0xeabb36),discMat=mat(0xffcb43);
 const materials=[fair,rough,sand,water,wood,leaf,leaf2,metal,gold,discMat];
 function mesh(parent,geo,m,x,y,z){const o=new T.Mesh(geo,m);o.position.set(x,y,z);parent.add(o);return o;}
 function cylinder(parent,r1,r2,h,m,x,y,z){return mesh(parent,new T.CylinderGeometry(r1,r2,h,12),m,x,y,z);}
 function patch(parent,x,z,r,m,y=.025){const o=mesh(parent,new T.CircleGeometry(r,48),m,x,y,z);o.rotation.x=-Math.PI/2;return o;}
 const disc=cylinder(scene,.7,.65,.15,discMat,0,1,0);disc.visible=false;
 let rig=null;try{rig=await loadCandidate(profile.avatarStyle==='female'?'female':'male');rig.repaint(config);rig.scale(config.avatarHeight,config.avatarBuild);actor.add(rig.root);rig.root.scale.multiplyScalar(1.65);}catch{}
 if(!rig){const jersey=mat(0x514589),skin=mat(0xc58c66);materials.push(jersey,skin);cylinder(actor,.65,.8,2.5,jersey,0,3,0);mesh(actor,new T.SphereGeometry(.58,16,12),skin,0,4.65,0);for(const x of [-.43,.43])cylinder(actor,.25,.23,1.8,metal,x,1,0);}
 const arrow=new T.ArrowHelper(new T.Vector3(0,0,1),new T.Vector3(),18,0xffe697,2.5,1.4);scene.add(arrow);
 let active=null,disposed=false;
 function clear(){for(const o of [...terrain.children]){o.traverse(n=>n.geometry?.dispose());terrain.remove(o);}}
 function tree(x,z,r){cylinder(terrain,.9,1.3,13,wood,x,6.5,z);for(const [dx,dy,dz,k] of [[0,13,0,1],[-.25,17,.15,.8],[.25,16,-.2,.8]])mesh(terrain,new T.IcosahedronGeometry(r*k,2),dy===13?leaf:leaf2,x+dx*r,dy,z+dz*r);}
 function basket(x,z){cylinder(terrain,.12,.12,5,metal,x,2.5,z);cylinder(terrain,2.1,2.1,.45,gold,x,5,z);const rim=mesh(terrain,new T.TorusGeometry(2.3,.15,8,32),metal,x,2.1,z);rim.rotation.x=Math.PI/2;cylinder(terrain,2.25,1.55,.32,metal,x,1.9,z);for(let i=0;i<20;i++){const a=i*Math.PI/10,chain=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(x+1.9*Math.cos(a),4.75,z+1.9*Math.sin(a)),new T.Vector3(x+.65*Math.cos(a),2.4,z+.65*Math.sin(a))]),new T.LineBasicMaterial({color:0xd5dde2}));terrain.add(chain);} }
 function build(h){clear();active=h;mesh(terrain,new T.PlaneGeometry(260,h.length+170),rough,0,-.04,h.length/2).rotation.x=-Math.PI/2;mesh(terrain,new T.PlaneGeometry(64,h.length+90),fair,0,0,h.length/2).rotation.x=-Math.PI/2;patch(terrain,h.basket.x,h.basket.y,15,fair,.01);
 for(const o of h.hazards){if(o.kind==='tree')tree(o.x,o.y,o.r);else if(o.kind==='rock')mesh(terrain,new T.IcosahedronGeometry(o.r,1),mat(0x8d8178),o.x,2,o.y).scale.y=.5;else patch(terrain,o.x,o.y,o.r,o.kind==='water'?water:sand);}
 for(let i=0;i<24;i++){const z=-15+i*(h.length+45)/24;tree((i%2?1:-1)*(46+(i*17)%35),z,5+(i%3));}
 // Instanced tufts make rough visibly taller while keeping mobile draw calls low.
 const tufts=new T.InstancedMesh(new T.ConeGeometry(.25,1.4,3),rough,600),dummy=new T.Object3D();for(let i=0;i<600;i++){dummy.position.set((i%2?1:-1)*(34+(i*37%48)),.65,-15+(i*19%1000)/1000*(h.length+50));dummy.rotation.y=i*.7;dummy.updateMatrix();tufts.setMatrixAt(i,dummy.matrix);}terrain.add(tufts);if(!h.range)basket(h.basket.x,h.basket.y);else for(let d=25;d<=200;d+=25){mesh(terrain,new T.BoxGeometry(20,.03,.25),gold,0,.04,d);}}
 function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 function flyby(h,progress){if(disposed)return;if(active!==h)build(h);resize();actor.visible=false;arrow.visible=false;disc.visible=false;const t=Math.max(0,Math.min(1,progress)),e=t*t*(3-2*t),x=h.basket.x*e,z=h.basket.y*e;camera.position.set(x+24*Math.sin(Math.PI*e),18+24*Math.sin(Math.PI*e),z-30*(1-e)-10);camera.lookAt(h.basket.x*Math.min(1,e+.2),2,h.basket.y*Math.min(1,e+.25));renderer.render(scene,camera);}
 function celebrate(h,progress){if(disposed)return;if(active!==h)build(h);resize();actor.visible=false;arrow.visible=false;disc.visible=true;disc.position.set(h.basket.x,2.35,h.basket.y);disc.rotation.set(0,0,0);const a=progress*2*Math.PI+.4;camera.position.set(h.basket.x+13*Math.sin(a),7,h.basket.y+13*Math.cos(a));camera.lookAt(h.basket.x,2.8,h.basket.y);renderer.render(scene,camera);}
 function draw(h,pos,aim,points=[],progress=1,holed=false){actor.visible=true;if(disposed)return;if(active!==h)build(h);resize();const theta=Math.atan2(h.basket.x-pos.x,h.basket.y-pos.y)+aim*Math.PI/180,dx=Math.sin(theta),dz=Math.cos(theta);actor.position.set(pos.x,0,pos.y);actor.rotation.y=theta;const flying=points.length>1,release=flying?Math.min(1,progress/.23):0;rig?.baseballPose('swing',release,profile.hand==='Left'?-1:1);arrow.visible=!flying;arrow.position.set(pos.x,1,pos.y);arrow.setDirection(new T.Vector3(dx,0,dz));disc.visible=true;
 if(!flying||progress<.23){disc.position.set(pos.x+Math.cos(theta)*1.4,3.3,pos.y+1);camera.position.set(pos.x-dx*17,9,pos.y-dz*17);camera.lookAt(pos.x+dx*25,3,pos.y+dz*25);}
 else{const u=Math.min(1,(progress-.23)/.77)*(points.length-1),i=Math.floor(u),a=points[i],b=points[Math.min(i+1,points.length-1)],t=u-i,q={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:(a.z||0)+((b.z||0)-(a.z||0))*t};disc.position.set(q.x,Math.max(.2,q.z),q.y);disc.rotation.z=Math.sin(progress*10)*.12;const vx=b.x-a.x,vz=b.y-a.y,l=Math.hypot(vx,vz)||1;camera.position.set(q.x-(vx/l||dx)*16+5,Math.max(9,q.z+8),q.y-(vz/l||dz)*16);camera.lookAt(q.x,q.z+1,q.y);if(holed&&progress>.96)camera.lookAt(h.basket.x,3,h.basket.y);}
 renderer.render(scene,camera);}
 return {draw,flyby,celebrate,dispose(){disposed=true;clear();scene.traverse(o=>o.geometry?.dispose());materials.forEach(m=>m.dispose());renderer.dispose();}};
}
