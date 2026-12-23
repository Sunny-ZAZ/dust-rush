// Prepara le basi CC0: solo ciò che serve, una primitiva per materiale, texture leggere
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {prune,dedup,joinPrimitives,textureCompress,quantize,weld} from '@gltf-transform/functions';import sharp from 'sharp';import fs from 'fs';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const J={female:['HairSample_Female',/Face|Body/],male:['Sakurada_Fumiriya',/Body/],maleface:['HairSample_Male',/Face|Hair/],fc_shino:['Sendagaya_Shino',/Face/],fc_rubin:['Victoria_Rubin',/Face/],fc_vita:['Vita',/Face/],fc_shibu:['Sendagaya_Shibu',/Face/],fc_fumi:['Sakurada_Fumiriya',/Face/],h_long:['Sendagaya_Shino',/Hair/],h_twin:['HairSample_Female',/Hair/],h_side:['Victoria_Rubin',/Hair/],h_bob:['Sendagaya_Shibu',/Hair/],h_wolf:['Vita',/Hair/],h_soft:['Sakurada_Fumiriya',/Hair/]};
await Promise.all(Object.entries(J).map(async([out,[src,keep]])=>{const buf=fs.readFileSync('m/'+src+'.vrm'),n=buf.readUInt32LE(12),js=JSON.parse(buf.slice(20,20+n));const doc=await io.readBinary(new Uint8Array(buf));const R=doc.getRoot();
const groups=js.extensions.VRM.blendShapeMaster.blendShapeGroups,want=['blink','joy','angry','sorrow','a'].map(k=>groups.find(g=>g.presetName==k)?.binds[0]?.index);
for(const node of R.listNodes()){const m=node.getMesh();if(m&&!keep.test(m.getName())){node.setMesh(null);node.setSkin(null)}}
for(const m of R.listMeshes()){if(!keep.test(m.getName()))continue;const by=new Map();for(const p of m.listPrimitives()){const mt=p.getMaterial(),k=mt.getName();if(/EyeExtra/.test(k)||(/^h_/.test(out)&&/HAIR_02/.test(k)&&out!='h_side')){m.removePrimitive(p);continue}
if(/Face/.test(m.getName())){const t=p.listTargets();for(let i=t.length-1;i>=0;i--)if(!want.includes(i))p.removeTarget(t[i]);for(const q of p.listTargets()){q.setAttribute('NORMAL',null);q.setAttribute('TANGENT',null)}}
p.setAttribute('TANGENT',null);(by.get(k)||by.set(k,[]).get(k)).push(p)}
if(!/Face/.test(m.getName()))for(const a of by.values())if(a.length>1){const q=joinPrimitives(a);q.setMaterial(a[0].getMaterial());a.forEach(p=>m.removePrimitive(p));m.addPrimitive(q)}
if(/Face/.test(m.getName())){const e=m.getExtras();e.order=want.map(i=>[...want].sort((a,b)=>a-b).indexOf(i));m.setExtras({order:e.order});m.setWeights([0,0,0,0,0])}}
for(const m of R.listMaterials()){m.setNormalTexture(null);m.setEmissiveTexture(null);m.setMetallicRoughnessTexture(null);m.setOcclusionTexture(null)}
await doc.transform(prune({keepLeaves:true,keepAttributes:false}),dedup(),weld());
await doc.transform(textureCompress({encoder:sharp,targetFormat:'webp',quality:86,resize:[1024,1024],slots:/baseColor/}),quantize({pattern:/^(NORMAL|TEXCOORD|JOINTS|WEIGHTS)/,quantizeNormal:10,quantizeTexcoord:14,quantizeWeight:8}));
const b=await io.writeBinary(doc);fs.writeFileSync('pub/m/'+out+'.glb',b);console.log(out,(b.length/1e6).toFixed(2)+'MB',R.listMeshes().map(m=>m.getName()+':'+m.listPrimitives().length).join(' '),R.listMaterials().map(m=>m.getName().replace(/.*_00_/,'')).join())}));
