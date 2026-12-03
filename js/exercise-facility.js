/* Static low-poly indoor baseball facility. Only instantiated by exercise scenes. */
export function createExerciseFacility(T){
 const root=new T.Group(), mats=[], textures=[];
 const mat=(color,extra={})=>{const m=new T.MeshStandardMaterial({color,roughness:1,...extra});mats.push(m);return m;};
 const box=(w,h,d,m,x,y,z)=>{const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);root.add(mesh);return mesh;};
 // Repeatable procedural turf: fine mottling and short directional fibers, no network assets.
 const size=128, data=new Uint8Array(size*size*4);let seed=731;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=(y*size+x)*4,n=random(),fiber=(x%3===0?6:0)+Math.sin(y*.8+x*.15)*3;data[i]=32+n*18+fiber;data[i+1]=80+n*29+fiber;data[i+2]=40+n*16;data[i+3]=255;}
 const turf=new T.DataTexture(data,size,size,T.RGBAFormat);turf.colorSpace=T.SRGBColorSpace;turf.wrapS=turf.wrapT=T.RepeatWrapping;turf.repeat.set(36,36);turf.magFilter=T.LinearFilter;turf.minFilter=T.LinearMipmapLinearFilter;turf.generateMipmaps=true;turf.needsUpdate=true;textures.push(turf);
 const ground=new T.Mesh(new T.PlaneGeometry(30,30),mat(0xffffff,{map:turf}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;root.add(ground);
 const line=mat(0xb8c7b8),pad=mat(0x233d50),steel=mat(0x526477),wall=mat(0x89949b),dark=mat(0x263644),light=mat(0xe0e9ee,{emissive:0xb0c3ce,emissiveIntensity:.6});
 // Clear central exercise area; perimeter markings remain outside the athlete's footprint.
 for(const x of [-3.5,3.5])box(.055,.009,22,line,x,.006,0);
 for(const z of [-7,7])box(7,.009,.045,line,0,.006,z);
 // Four-sided room remains recognizable when the camera rotates.
 for(let side=0;side<4;side++){const group=new T.Group();group.rotation.y=side*Math.PI/2;root.add(group);const start=root.children.length;
 box(26,5.8,.3,wall,0,2.9,-12);
 box(26,1.55,.35,pad,0,.775,-11.8);
 for(let i=-12;i<=12;i+=4){box(.14,5.8,.22,steel,i,2.9,-11.55);}
 box(26,.16,.23,steel,0,4.8,-11.5);
 // Sparse net geometry, combined into one line-segment draw call per side.
 const vertices=[];for(let x=-11;x<=11;x+=.55)vertices.push(x,1.6,-11.35,x,4.65,-11.35);
 for(let y=1.6;y<=4.7;y+=.55)vertices.push(-11,y,-11.35,11,y,-11.35);
 const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
 const net=new T.LineSegments(geo,new T.LineBasicMaterial({color:0x364b59,transparent:true,opacity:.55}));root.add(net);
 const pieces=root.children.slice(start);for(const p of pieces)group.add(p);
 }
 // High overhead trusses and light strips, clear of the camera path.
 for(const z of [-8,0,8]){box(24,.22,.22,steel,0,5.75,z);for(const x of [-7,0,7])box(2.8,.08,.24,light,x,5.58,z);}
 // Distant storage bench and ball bucket, outside the movement area.
 box(2.3,.12,.65,dark,-7,.7,-8);for(const x of [-7.9,-6.1])box(.13,.65,.5,steel,x,.35,-8);
 const bucket=new T.Mesh(new T.CylinderGeometry(.29,.24,.42,16),mat(0x9b9d98));bucket.position.set(7,.21,-8);root.add(bucket);
 const ballMat=mat(0xe6e4d7);for(let i=0;i<4;i++){const ball=new T.Mesh(new T.SphereGeometry(.075,8,6),ballMat);ball.position.set(7+(i%2-.5)*.15,.45,-8+(Math.floor(i/2)-.5)*.15);root.add(ball);}
 // Cheap soft contact shadow, independent of mobile shadow-map support.
 const shadowSize=64,shadowData=new Uint8Array(shadowSize*shadowSize*4);
 for(let y=0;y<shadowSize;y++)for(let x=0;x<shadowSize;x++){const i=(y*shadowSize+x)*4,d=Math.hypot((x+.5-32)/32,(y+.5-32)/32);shadowData[i]=8;shadowData[i+1]=15;shadowData[i+2]=10;shadowData[i+3]=Math.round(100*Math.max(0,1-d)**2);}
 const shadowMap=new T.DataTexture(shadowData,64,64,T.RGBAFormat);shadowMap.needsUpdate=true;shadowMap.magFilter=T.LinearFilter;textures.push(shadowMap);
 const shadow=new T.Mesh(new T.PlaneGeometry(3.5,3.5),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.014;root.add(shadow);
 const wallStation=box(3.2,3.5,.12,wall,0,1.75,11.28);wallStation.visible=false;
 function update(model,floorPose,wallPose=false){wallStation.visible=wallPose;shadow.position.x=model?.position.x||0;shadow.position.z=model?.position.z||0;shadow.scale.set(floorPose?1.35:.85,floorPose?1.35:.85,1);}
 return {root,update,dispose(){const geometries=new Set(),materials=new Set();root.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])materials.add(m);});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());root.removeFromParent();}};
}
