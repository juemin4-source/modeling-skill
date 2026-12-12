function experiment(){
const percentile=(a,p)=>{const s=a.slice().sort((a,b)=>a-b),i=(s.length-1)*p/100,j=Math.floor(i);return s[j]+(i-j)*(s[Math.min(j+1,s.length-1)]-s[j])};
const samples=10000;
const local=[1,3,5,10].map(p=>{const n=samples*p/100,a=Array(samples-n).fill(0).concat(Array(n).fill(2));return{affected_percent:p,depth_error_mm:2,p95:percentile(a,95),p99:percentile(a,99),max:Math.max(...a),rms:Math.sqrt(a.reduce((s,x)=>s+x*x,0)/samples)}});
const retention=[0,10,20,25,30].map(p=>{const a=Array(100-p).fill(1).concat(Array(p).fill(0));return{missing_percent:p,p25:percentile(a,25),min:Math.min(...a),passes_0_5:percentile(a,25)>=.5}});
const R=30,tol=.1,L=Math.sqrt(8*R*tol),exactL=2*Math.sqrt(2*R*tol-tol*tol),sag=R-Math.sqrt(R*R-L*L/4);
const cylinder={radius_mm:R,length_mm:120,tolerance_mm:tol,approx_chord_mm:L,exact_chord_mm:exactL,sag_at_approx_chord_mm:sag,circumference_segments:Math.ceil(Math.PI/Math.acos(1-tol/R)),directional:[0,30,60,90].map(deg=>{const c=Math.cos(deg*Math.PI/180),k=deg===90?0:c*c/R;return {angle_from_circumferential_deg:deg,normal_curvature_per_mm:k,approx_max_edge_mm:k?Math.sqrt(8*tol/k):null}})};
const n=cylinder.circumference_segments;const rings=[1,Math.ceil(120/L)].map(rows=>({rows,quads:n*rows,radial_sag_mm:R*(1-Math.cos(Math.PI/n))}));return{description:"Independent analytic synthetic tests, not upstream execution or actual anatomical mesh. Equal-weight error samples; cylinder axis straight, fixed circumferential segmentation, no animation or subdivision.",global_error:local,detail_retention:retention,cylinder,rings}}
console.log(JSON.stringify(experiment(), null, 2));
