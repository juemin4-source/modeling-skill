function checkMesh(mesh){
 const errors=[],risks=[],info=[];const add=(a,code,ids=[],note="")=>a.push({code,ids,note});const finite=x=>typeof x==="number"&&Number.isFinite(x),idx=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
 if(!mesh||!Array.isArray(mesh.vertices)||!Array.isArray(mesh.faces)){add(errors,"invalid_schema");return {status:"invalid_input",errors,risks,info};}
 const V=mesh.vertices,F=mesh.faces,n=V.length;
 for(let i=0;i<n;i++)if(!Array.isArray(V[i])||V[i].length!==3||!V[i].every(finite))add(errors,"invalid_vertex",[i]);
 for(let i=0;i<F.length;i++){const f=F[i];if(!Array.isArray(f)||f.length<3||!f.every(x=>idx(x,n)))add(errors,"invalid_face",[i]);else if(new Set(f).size!==f.length)add(errors,"repeated_face_vertex",[i]);}
 if(mesh.edges!==undefined&&(!Array.isArray(mesh.edges)||mesh.edges.some(e=>!Array.isArray(e)||e.length!==2||!e.every(x=>idx(x,n))||e[0]===e[1])))add(errors,"invalid_explicit_edges");
 if(errors.length)return{status:"invalid_input",errors,risks,info};
 if(!n||!F.length){add(errors,"empty_surface");return{status:"invalid_input",errors,risks,info};}
 const ek=(a,b)=>a<b?`${a},${b}`:`${b},${a}`,edges=new Map(),adj=V.map(()=>new Set()),links=V.map(()=>new Map()),hist={},canonical=new Map(),unordered=new Map(),faceAdj=F.map(()=>new Set()),bdAdj=new Map();
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>Math.hypot(...a),canon=f=>{const a=f.indexOf(Math.min(...f)),r=f.slice(a).concat(f.slice(0,a)),s=[r[0],...r.slice(1).reverse()];return [r.join(","),s.join(",")].sort()[0]};
 for(let i=0;i<F.length;i++){const f=F[i],c=canon(f),u=f.slice().sort((a,b)=>a-b).join(",");hist[f.length]=(hist[f.length]||0)+1;if(canonical.has(c))add(errors,"duplicate_face",[canonical.get(c),i]);else canonical.set(c,i);if(unordered.has(u)&&unordered.get(u).c!==c)add(risks,"same_vertex_set_different_cycle",[unordered.get(u).i,i]);else unordered.set(u,{c,i});
 let area=[0,0,0],maxLen=0;const origin=V[f[0]];
 for(let j=0;j<f.length;j++){const a=f[j],b=f[(j+1)%f.length],p=f[(j+f.length-1)%f.length],k=ek(a,b);if(!edges.has(k))edges.set(k,[]);edges.get(k).push({face:i,a,b});adj[a].add(b);adj[b].add(a);
 for(const [x,y] of [[p,b],[b,p]]){if(!links[a].has(x))links[a].set(x,[]);links[a].get(x).push(y);}
 const z=cross(sub(V[a],origin),sub(V[b],origin));area=area.map((v,q)=>v+z[q]);maxLen=Math.max(maxLen,norm(sub(V[a],V[b])));}
 const ar=norm(area);if(!Number.isFinite(ar)||!Number.isFinite(maxLen))add(errors,"numeric_overflow",[i]);else if(ar===0)add(errors,"zero_newell_area",[i]);else if(ar/(maxLen*maxLen)<1e-10)add(risks,"small_relative_newell_area",[i],"threshold 1e-10; not a universal quality gate");
 }
 const comps=(nodes,neighbors)=>{const seen=new Set(),out=[];for(const a of nodes){if(seen.has(a))continue;let q=[a],group=[];seen.add(a);while(q.length){const x=q.pop();group.push(x);for(const y of neighbors(x))if(!seen.has(y)){seen.add(y);q.push(y)}}out.push(group)}return out};
 let zero=0;for(const [k,r] of edges){const [a,b]=k.split(",").map(Number);if(norm(sub(V[a],V[b]))===0){zero++;add(errors,"zero_length_edge",[a,b]);}if(r.length>2)add(errors,"nonmanifold_edge",[a,b]);if(r.length===2&&r[0].a===r[1].a)add(errors,"inconsistent_winding",[a,b]);if(r.length===1){for(const [x,y] of [[a,b],[b,a]]){if(!bdAdj.has(x))bdAdj.set(x,[]);bdAdj.get(x).push(y)}}for(let j=1;j<r.length;j++){faceAdj[r[0].face].add(r[j].face);faceAdj[r[j].face].add(r[0].face)}}
 const loose=[];for(let i=0;i<n;i++){if(!adj[i].size){loose.push(i);continue;}const l=links[i],parts=comps(l.keys(),x=>l.get(x)||[]),deg=[...l.values()].map(a=>a.length),boundary=bdAdj.has(i);if(parts.length!==1||(boundary?deg.filter(x=>x===1).length!==2||deg.some(x=>x!==1&&x!==2):deg.some(x=>x!==2)))add(errors,"invalid_vertex_link",[i]);}
 if(loose.length)add(risks,"vertices_without_faces",loose);if(mesh.edges){const e=mesh.edges.filter(([a,b])=>!edges.has(ek(a,b)));if(e.length)add(risks,"edges_without_faces",e);}
 const bdParts=comps(bdAdj.keys(),x=>bdAdj.get(x)||[]),loops=bdParts.filter(g=>g.every(x=>bdAdj.get(x).length===2));if(bdParts.length!==loops.length)add(errors,"noncycle_boundary",bdParts.filter(g=>g.some(x=>bdAdj.get(x).length!==2)).flat());
 const faceComps=comps(F.keys(),i=>faceAdj[i]),valence={interior:{},boundary:{}};for(let i=0;i<n;i++)if(adj[i].size){const h=bdAdj.has(i)?valence.boundary:valence.interior;h[adj[i].size]=(h[adj[i].size]||0)+1;}
 if(bdParts.length)add(info,"open_boundary",[],"may be intended; compare delivery contract");if(faceComps.length>1)add(info,"multiple_surface_components",[],"may be intended");if(Object.keys(hist).some(k=>k!=="4"))add(info,"mixed_or_nonquad_faces",[],"evaluate against asset intent");
 return{status:errors.length?"findings_require_review":"basic_checks_pass",errors,risks,info,metrics:{vertices:n,face_edges:edges.size,faces:F.length,face_arity:hist,face_components:faceComps.map(x=>x.length),boundary_edges:[...edges.values()].filter(r=>r.length===1).length,boundary_components:bdParts.length,simple_boundary_cycles:loops.length,boundary_cycle_lengths:loops.map(g=>g.length),surface_euler:n-loose.length-edges.size+F.length,valence,zero_length_edges:zero},not_checked:["global self-intersection","coincident distinct vertices (except zero-length connected edges)","target orientation or shape fidelity","actual triangulation/subdivision","UV/material/rig/animation","production suitability"]};
}
function selftest(){
const q={vertices:[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],faces:[[0,1,2,3]]};
const cases=[
["quad",q,"basic_checks_pass"],["negative",{...q,faces:[[-1,1,2,3]]},"invalid_face"],["float",{...q,faces:[[0,1.2,2,3]]},"invalid_face"],["outofrange",{...q,faces:[[0,1,2,4]]},"invalid_face"],["nan",{...q,vertices:[[NaN,0,0],...q.vertices.slice(1)]},"invalid_vertex"],["repeated",{...q,faces:[[0,1,1,3]]},"repeated_face_vertex"],["duplicate",{...q,faces:[q.faces[0],[3,2,1,0]]},"duplicate_face"],["zeroedge",{...q,vertices:[[0,0,0],[0,0,0],...q.vertices.slice(2)]},"zero_length_edge"],["bowtie",{...q,faces:[[0,2,1,3]]},"zero_newell_area"],["empty",{vertices:[],faces:[]},"empty_surface"],["loose",{...q,vertices:[...q.vertices,[4,4,4]]},"vertices_without_faces"],["splitfan",{vertices:[...q.vertices,[-1,0,0],[-1,-1,0],[0,-1,0]],faces:[[0,1,2,3],[0,4,5,6]]},"invalid_vertex_link"],["winding",{vertices:[...q.vertices,[2,0,0],[2,1,0]],faces:[[0,1,2,3],[1,2,5,4]]},"inconsistent_winding"],["nonmanifold",{vertices:[...q.vertices,[2,0,0],[2,1,0],[1.5,.5,1]],faces:[[0,1,2,3],[2,1,4,5],[1,2,6]]},"nonmanifold_edge"],["two_components",{vertices:[...q.vertices,...q.vertices.map(p=>[p[0]+3,p[1],p[2]])],faces:[[0,1,2,3],[4,5,6,7]]},"multiple_surface_components"],["cube",{vertices:[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],faces:[[3,2,1,0],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]},"basic_checks_pass"]];
 const result=cases.map(([name,m,want])=>{const r=checkMesh(m);const got=[r.status,...r.errors.map(x=>x.code),...r.risks.map(x=>x.code),...r.info.map(x=>x.code)];if(!got.includes(want))throw Error(name+" expected "+want+" got "+got);if(name==="cube"&&(r.metrics.surface_euler!==2||r.metrics.boundary_edges!==0))throw Error("cube metrics");if(name==="quad"&&(r.metrics.surface_euler!==1||r.metrics.simple_boundary_cycles!==1))throw Error("quad metrics");return{name,expected:want,status:r.status}});
 return result;
}
if (require.main === module) {
 const fs=require("node:fs");
 try {
   const arg=process.argv[2];
   if(arg==="--selftest"){console.log(JSON.stringify(selftest(),null,2));}
   else if(!arg){console.error("Usage: node mesh_check.js mesh.json | --selftest");process.exitCode=2;}
   else{const r=checkMesh(JSON.parse(fs.readFileSync(arg,"utf8")));console.log(JSON.stringify(r,null,2));process.exitCode=r.status==="invalid_input"?2:r.errors.length?1:0;}
 } catch(e){console.error(e.message);process.exitCode=2;}
}
module.exports={checkMesh,selftest};
