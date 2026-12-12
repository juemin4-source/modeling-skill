function experiment(){
 const cases=[];const N=12,rows=8,R0=0.13,R1=0.29,H=0.32,A=0.025;
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>Math.hypot(...a);
 function shape(p){const t=p-Math.floor(p);return t<.25?1-8*t:t<.5?-1+8*(t-.25):t<.75?1-8*(t-.5):-1+8*(t-.75)}
 // asymmetric sawtooth-like single ridge/valley, distinct from alternating double waves
 function wave(p,mode){let t=p-Math.floor(p);if(mode==="soft")return Math.cos(2*Math.PI*t);return t<.25?1-8*t:-1+(t-.25)*2/.75}
 function mesh(mode,m,amp){const M=N*m;const pos=(s,t)=>{const a=2*Math.PI*t,r=R0+(R1-R0)*s+amp*s*s*wave(N*t,mode);return [r*Math.cos(a),r*Math.sin(a),-H*s]};const v=[],f=[];for(let i=0;i<=rows;i++)for(let j=0;j<M;j++)v.push(pos(i/rows,j/M));for(let i=0;i<rows;i++)for(let j=0;j<M;j++){const a=i*M+j,b=i*M+(j+1)%M;f.push([a,a+M,b+M,b])}
 const E=new Map();let minCross=Infinity,minSJ=Infinity,maxMid=0;for(const q of f){for(let k=0;k<4;k++){const a=q[k],b=q[(k+1)%4],c=q[(k+3)%4],key=[Math.min(a,b),Math.max(a,b)].join(",");if(!E.has(key))E.set(key,[]);E.get(key).push([a,b]);const p=v[a],u=sub(v[b],p),w=sub(v[c],p),nr=[p[0],p[1],0].map(x=>x/Math.hypot(p[0],p[1]));const z=dot(cross(u,w),nr);minCross=Math.min(minCross,z);minSJ=Math.min(minSJ,z/(norm(u)*norm(w)));}}
 let hem=0;for(let j=0;j<M;j++){hem+=norm(sub(v[rows*M+j],v[rows*M+(j+1)%M]));const a=v[rows*M+j],b=v[rows*M+(j+1)%M],p=pos(1,(j+.5)/M);maxMid=Math.max(maxMid,norm(sub(p,a.map((x,k)=>(x+b[k])/2))))}
 const bd=[...E.values()].filter(x=>x.length===1).length;const oriented=[...E.values()].every(x=>x.length===1||x.length===2&&x[0][0]===x[1][1]&&x[0][1]===x[1][0]);if(v.length-E.size+f.length!==0||bd!==2*M||!oriented||minCross<=0)throw Error("invalid");
 return{mode,samples_per_period:m,amplitude:amp,vertices:v.length,faces:f.length,edges:E.size,boundary_edges:bd,euler:0,hem_length:hem,hem_ratio:hem/(2*Math.PI*R1),max_hem_midpoint_error:maxMid,min_radial_corner_cross:minCross,min_radial_normalized_cross:minSJ,example:m===8&&amp===A?{vertices:v,faces:f}:undefined}}
 for(const mode of ["soft","angular"])for(const m of [4,8,16])cases.push(mesh(mode,m,A));cases.push(mesh("soft",8,0));return{description:"Analytic stylized skirt shell. Metres; positive radius, fixed z rows; not cloth simulation or actual Blender validation. Radial cross is reference-oriented local indicator, not conventional SJ. Hem midpoint error samples only circumferential edges, not full surface error.",parameters:{periods:N,rows,R0,R1,H,A},cases};
}
console.log(JSON.stringify(experiment(),null,2));
