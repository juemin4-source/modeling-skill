function experiment(){
 const logRatio=(a,b)=>Math.log(Math.max(a,b)/Math.min(a,b))**2;
 const P=[0,4],sizes=[1,1,5],f=(sizes[0]+sizes[1])/(sizes[0]+2*sizes[1]+sizes[2]);
 const xTarget=P[0]+f*(P[1]-P[0]);const xEqual=(P[0]+P[1])/2;
 const spacing=[xTarget,xEqual].map(x=>({x,left:x-P[0],right:P[1]-x,ungraded_energy:logRatio(x-P[0],P[1]-x),graded_relative_energy:Math.log(((x-P[0])/((sizes[0]+sizes[1])/2))/((P[1]-x)/((sizes[1]+sizes[2])/2)))**2,proposed_spacing_move:xTarget-x}));
 const pinned={input:[0.00001,1,0],sym_axis:0,sym_value:0,sym_eps:0.0001,pinned:true};pinned.output=pinned.input.slice();if(Math.abs(pinned.input[0]-pinned.sym_value)<pinned.sym_eps)pinned.output[0]=pinned.sym_value;pinned.delta=Math.abs(pinned.output[0]-pinned.input[0]);
 const norm=p=>Math.hypot(...p),a=[1,0],b=[0,1],onCircle=[Math.SQRT1_2,Math.SQRT1_2],onChord=[0.5,0.5];
 const feature={segment:[a,b],projected_surface_point:onCircle,after_feature_snap:onChord,target_distance_before:Math.abs(norm(onCircle)-1),target_distance_after:Math.abs(norm(onChord)-1)};
 const Q=[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],minus=Q.slice().reverse();
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function sj(q){const nw=q.map((p,i)=>cross(p,q[(i+1)%4])).reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0,0]),N=nw.map(x=>x/norm(nw));return {face_normal:N,min:Math.min(...q.map((p,i)=>{const a=sub(q[(i+1)%4],p),b=sub(q[(i+3)%4],p);return dot(cross(a,b),N)/norm(a)/norm(b)})),target_normal_dot:dot(N,[0,0,1])}}
 const orientation={original:sj(Q),reversed:sj(minus)};
 const maxMove={h:1,max_move:.25,initial:[0,0,0],proposal:[.25,0,0],projector_result:[.25,0,2]};maxMove.final_displacement=norm(maxMove.projector_result);maxMove.proposal_displacement=norm(maxMove.proposal);
 return {description:"Independent formula-level counterexamples to selected upstream update rules, not execution of retopo_fair.optimize; projector example is a synthetic callable, not Blender SurfaceProjector.",spacing,feature,pinned,orientation,maxMove};
}
console.log(JSON.stringify(experiment(), null, 2));
