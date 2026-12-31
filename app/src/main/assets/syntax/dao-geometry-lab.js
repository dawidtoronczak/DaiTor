(function(root){
"use strict";
const PHI=(1+Math.sqrt(5))/2;
const clone=p=>p.slice();
const norm=p=>Math.hypot(...p);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
function rotate3(p,r){let [x,y,z]=p,c=Math.cos(r.x||0),s=Math.sin(r.x||0);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(r.y||0);s=Math.sin(r.y||0);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(r.z||0);s=Math.sin(r.z||0);[x,y]=[x*c-y*s,x*s+y*c];return[x,y,z];}
function rotate4(p,r){let q=p.slice();for(const [a,b,t] of [[0,3,r.x||0],[1,3,r.y||0],[2,3,r.z||0],[0,1,r.xy||0],[1,2,r.yz||0],[0,2,r.xz||0]]){const c=Math.cos(t),s=Math.sin(t),x=q[a],y=q[b];q[a]=x*c-y*s;q[b]=x*s+y*c;}return q;}
function project3(p,mode){if(mode==="perspective"){const k=3.8/Math.max(.15,4.2-p[2]);return[p[0]*k,p[1]*k];}if(mode==="stereographic"){const n=Math.max(1e-8,norm(p)),d=Math.max(.12,1-p[2]/n);return[p[0]/d,p[1]/d];}return[p[0]+.34*p[2],p[1]-.25*p[2]];}
function project4(p,mode,r){const q=rotate4(p,r||{}),k=3.2/Math.max(.18,4-q[3]);return project3([q[0]*k,q[1]*k,q[2]*k],mode==="stereographic"?"stereographic":"orthographic");}
function edgesFromVertices(v){let min=Infinity;for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)min=Math.min(min,norm(sub(v[i],v[j])));const e=[];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)if(Math.abs(norm(sub(v[i],v[j]))-min)<1e-5)e.push([i,j]);return e;}
function baseVertices(id){
 if(id==="tetrahedron")return [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
 if(id==="cube"||id==="hexahedron")return Array.from({length:8},(_,i)=>[i&1?1:-1,i&2?1:-1,i&4?1:-1]);
 if(id==="octahedron")return [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 if(id==="icosahedron"){const a=1,b=PHI;return [[0,a,b],[0,a,-b],[0,-a,b],[0,-a,-b],[a,b,0],[a,-b,0],[-a,b,0],[-a,-b,0],[b,0,a],[b,0,-a],[-b,0,a],[-b,0,-a]];}
 if(id==="dodecahedron"){const p=PHI,q=1/PHI,v=[];for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])v.push([x,y,z]);for(const a of [-1,1])for(const b of [-1,1])v.push([0,a*q,b*p],[a*q,b*p,0],[b*p,0,a*q]);return v;}
 if(id==="tesseract"||id==="hypercube-4")return Array.from({length:16},(_,i)=>[i&1?1:-1,i&2?1:-1,i&4?1:-1,i&8?1:-1]);
 if(id==="simplex-4")return [[1,1,1,-1/Math.sqrt(5)], [1,-1,-1,-1/Math.sqrt(5)],[-1,1,-1,-1/Math.sqrt(5)],[-1,-1,1,-1/Math.sqrt(5)],[0,0,0,4/Math.sqrt(5)]];
 if(id==="cross-polytope-4")return [[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
 if(id==="stella-octangula"||id==="merkaba")return [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1],[-1,-1,-1],[-1,1,1],[1,-1,1],[1,1,-1]];
 return null;
}
function truncateVertices(vertices,t){const edges=edgesFromVertices(vertices),out=[];for(const [a,b] of edges){out.push(vertices[a].map((x,i)=>x*(1-t)+vertices[b][i]*t));out.push(vertices[b].map((x,i)=>x*(1-t)+vertices[a][i]*t));}return out;}
function rectifyVertices(vertices){const edges=edgesFromVertices(vertices);return edges.map(([a,b])=>vertices[a].map((x,i)=>(x+vertices[b][i])/2));}
function convexFaces(v){const groups=new Map(),eps=1e-5;for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)for(let k=j+1;k<v.length;k++){const a=sub(v[j],v[i]),b=sub(v[k],v[i]),n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nn=norm(n);if(nn<eps)continue;const un=n.map(x=>x/nn),d=un[0]*v[i][0]+un[1]*v[i][1]+un[2]*v[i][2],sides=v.map(p=>un[0]*p[0]+un[1]*p[1]+un[2]*p[2]-d);if(sides.some(x=>x>eps)&&sides.some(x=>x< -eps))continue;const ids=[];for(let z=0;z<v.length;z++)if(Math.abs(sides[z])<eps)ids.push(z);if(ids.length<3)continue;const key=ids.join(",");groups.set(key,ids);}
 return Array.from(groups.values()).map(ids=>{const c=[0,0,0];ids.forEach(i=>c.forEach((_,a)=>c[a]+=v[i][a]/ids.length));const a=v[ids[0]],u=sub(a,c),un=u.map(x=>x/Math.max(eps,norm(u))),normal=[0,0,0];const b=sub(v[ids[1]],c);normal[0]=un[1]*b[2]-un[2]*b[1];normal[1]=un[2]*b[0]-un[0]*b[2];normal[2]=un[0]*b[1]-un[1]*b[0];const vn=[normal[1]*un[2]-normal[2]*un[1],normal[2]*un[0]-normal[0]*un[2],normal[0]*un[1]-normal[1]*un[0]];ids.sort((i,j)=>{const pi=sub(v[i],c),pj=sub(v[j],c);return Math.atan2(pi[0]*vn[0]+pi[1]*vn[1]+pi[2]*vn[2],pi[0]*un[0]+pi[1]*un[1]+pi[2]*un[2])-Math.atan2(pj[0]*vn[0]+pj[1]*vn[1]+pj[2]*vn[2],pj[0]*un[0]+pj[1]*un[1]+pj[2]*un[2]);});return ids;});
}
function shapeVertices(id){
 let v=baseVertices(id);if(v)return v;
 const trunc={"truncated-tetrahedron":["tetrahedron",1/3],"truncated-cube":["cube",1/(2+Math.SQRT2)],"truncated-octahedron":["octahedron",1/3],"truncated-dodecahedron":["dodecahedron",1/(2+Math.sqrt(3))],"truncated-icosahedron":["icosahedron",1/(2+PHI)]};
 if(trunc[id])return truncateVertices(baseVertices(trunc[id][0]),trunc[id][1]);
 const rect={"cuboctahedron":"cube","icosidodecahedron":"dodecahedron"};if(rect[id])return rectifyVertices(baseVertices(rect[id]));
 const dual={"triakis-tetrahedron":"truncated-tetrahedron","rhombic-dodecahedron":"cuboctahedron","triakis-octahedron":"truncated-cube","tetrakis-hexahedron":"truncated-octahedron","rhombic-triacontahedron":"icosidodecahedron","triakis-icosahedron":"truncated-dodecahedron","pentakis-dodecahedron":"truncated-icosahedron"};
 if(dual[id]){const parent=shapeVertices(dual[id]);return parent?convexFaces(parent).map(face=>{const a=parent[face[0]],u=sub(parent[face[1]],a),v=sub(parent[face[2]],a),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],length=norm(n);if(length<1e-9)return[0,0,0];const unit=n.map(x=>x/length),d=unit[0]*a[0]+unit[1]*a[1]+unit[2]*a[2],sign=d<0?-1:1,den=Math.max(1e-9,Math.abs(d));return unit.map(x=>sign*x/den);}):null;}
 return null;
}
function surfacePoint(id,u,v){if(id==="sphere")return[Math.cos(v)*Math.cos(u),Math.cos(v)*Math.sin(u),Math.sin(v)];if(id==="torus"){const R=1,r=.38;return[(R+r*Math.cos(v))*Math.cos(u),(R+r*Math.cos(v))*Math.sin(u),r*Math.sin(v)];}if(id==="mobius"){const a=.5*Math.cos(u/2),r=1+v*a;return[r*Math.cos(u),r*Math.sin(u),v*.5*Math.sin(u/2)];}if(id==="klein-bottle"){const r=2.2*(1-Math.cos(u)/2);return[u<Math.PI?6*Math.cos(u)*(1+Math.sin(u))+r*Math.cos(u)*Math.cos(v):6*Math.cos(u)*(1+Math.sin(u))+r*Math.cos(v+Math.PI),6*Math.sin(u)+r*Math.sin(u)*Math.cos(v),r*Math.sin(v)];}if(id==="saddle")return[u,v,(u*u-v*v)*.42];if(id==="cylinder")return[Math.cos(u),Math.sin(u),v];if(id==="cone")return[(1-v)*Math.cos(u),(1-v)*Math.sin(u),v*2-1];if(id==="column"){const radius=v>.78?1.12:v<-.78?1.08:.78;return[radius*Math.cos(u),radius*Math.sin(u),v];}return[0,0,0];}
function surfaceLines(id,rotation,mode,density){const n=Math.max(8,Math.min(64,Math.round(density||20))),lines=[];for(let j=0;j<=n;j++){const v=id==="sphere"||id==="saddle"?-Math.PI/2+Math.PI*j/n:-1+2*j/n,pts=[];for(let i=0;i<=n*2;i++){const u=2*Math.PI*i/(n*2);pts.push(rotate3(surfacePoint(id,u,v),rotation));}lines.push(pts);}for(let i=0;i<n*2;i+=Math.max(1,Math.floor(n/10))){const pts=[];for(let j=0;j<=n;j++){const v=id==="sphere"||id==="saddle"?-Math.PI/2+Math.PI*j/n:-1+2*j/n;pts.push(rotate3(surfacePoint(id,2*Math.PI*i/(n*2),v),rotation));}lines.push(pts);}return lines;}
function renderSvg(id,opts){opts=opts||{};const r=opts.rotation||{},mode=opts.projection||"orthographic",density=opts.density||22,section=opts.section||{enabled:false,level:0},raw=shapeVertices(id),is4=raw&&raw[0].length===4;
 if(["sphere","torus","klein-bottle","mobius","saddle","cylinder","cone","column"].includes(id)){const lines=surfaceLines(id,r,mode,density),all=lines.flat().map(p=>project3(p,mode)),scale=112/Math.max(1,...all.flat().map(Math.abs));return '<g class="dao-mesh">'+lines.map(line=>'<polyline points="'+line.map(p=>{const q=project3(p,mode);return(230+q[0]*scale)+','+(165-q[1]*scale);}).join(" ")+'"/>').join("")+'</g>';}
 if(id==="sierpinski-carpet"){let out="";function cell(x,y,z,d){if(d===0){out+='<rect x="'+x+'" y="'+y+'" width="'+z+'" height="'+z+'"/>';return;}const q=z/3;for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==1||b!==1)cell(x+a*q,y+b*q,q,d-1);}cell(115,50,230,Math.max(1,Math.min(5,Math.round(density/8))));return '<g class="dao-mesh">'+out+'</g>';}
 if(id==="metatrons-cube"){const pts=[[0,0]];for(let ring=1;ring<=2;ring++)for(let i=0;i<6;i++){const a=(i*60+(ring===2?30:0))*Math.PI/180;pts.push([ring*Math.cos(a),ring*Math.sin(a)]);}let out="";for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)out+='<line x1="'+(230+pts[i][0]*42)+'" y1="'+(165-pts[i][1]*42)+'" x2="'+(230+pts[j][0]*42)+'" y2="'+(165-pts[j][1]*42)+'"/>';return '<g class="dao-mesh">'+out+pts.map(p=>'<circle cx="'+(230+p[0]*42)+'" cy="'+(165-p[1]*42)+'" r="5"/>').join("")+'</g>';}
 if(!raw)return '<text x="230" y="170" fill="#ffb454" text-anchor="middle">Model wymaga jawnej definicji geometrii</text>';
 const v=raw.map(p=>is4?project4(p,mode,r):project3(rotate3(p,r),mode)),max=Math.max(1,...v.flat().map(Math.abs)),scale=112/max,xy=p=>[230+p[0]*scale,165-p[1]*scale],edges=edgesFromVertices(raw),faces=is4?[]:convexFaces(raw),polys=faces.map(face=>{const pts=face.map(i=>xy(v[i])),depth=face.reduce((a,i)=>a+(is4?raw[i][3]:rotate3(raw[i],r)[2]),0)/face.length;return{pts,depth};}).sort((a,b)=>a.depth-b.depth).map(f=>'<polygon points="'+f.pts.map(p=>p.join(",")).join(" ")+'" opacity=".14"/>').join("");
 let lines=edges.map(([a,b])=>{const p=xy(v[a]),q=xy(v[b]);return '<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'"/>';}).join("");
 let dots=v.map(p=>{const q=xy(p);return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.1"/>';}).join("");
 let cuts="";if(section.enabled&&!is4){const level=Number(section.level)||0;for(const [a,b] of edges){const pa=rotate3(raw[a],r),pb=rotate3(raw[b],r),da=pa[2]-level,db=pb[2]-level;if(da*db<0){const t=da/(da-db),hit=pa.map((x,i)=>x+(pb[i]-x)*t),q=xy(project3(hit,mode));cuts+='<circle class="dao-cut" cx="'+q[0]+'" cy="'+q[1]+'" r="5"/>';}}}
 return '<g class="dao-mesh">'+polys+lines+dots+cuts+'</g>';
}
function metrics(id){const v=shapeVertices(id);if(!v)return{vertices:null,edges:null,faces:null,dimension:null,euler:null};const edges=edgesFromVertices(v);if(v[0].length===4)return{vertices:v.length,edges:edges.length,faces:null,cells:null,dimension:4,euler:null,method:"projekcja 4D"};const faces=convexFaces(v);return{vertices:v.length,edges:edges.length,faces:faces.length,dimension:3,euler:v.length-edges.length+faces.length,method:"otoczka wypukła"};}
function transform(points,matrix){if(!Array.isArray(matrix)||matrix.length!==points[0].length)throw new Error("Macierz musi mieć tyle wierszy, ile wymiarów punktu.");return points.map(p=>matrix.map(row=>row.reduce((s,x,i)=>s+x*p[i],0)));}
function intersectSets(...sets){if(!sets.length)return[];return sets.slice(1).reduce((a,b)=>a.filter(x=>b.includes(x)),sets[0].slice());}
function parseStellariumPayload(text){
 const raw=String(text||"").trim(),out={objectName:null,dateUtc:null,latitudeDeg:null,longitudeDeg:null,elevationM:null,fieldOfViewDeg:null,raDeg:null,decDeg:null,altDeg:null,azDeg:null,sourceKind:"plain-text",parsedFields:[]};
 if(!raw)return out;
 try{const u=new URL(raw);if(u.hostname==="stellarium-web.org"||u.hostname.endsWith(".stellarium-web.org")){out.sourceKind="stellarium-web-url";const m=u.pathname.match(/\/skysource\/(.+)$/);if(m)out.objectName=decodeURIComponent(m[1].replace(/\+/g," "));out.dateUtc=u.searchParams.get("date");for(const [key,field] of [["lat","latitudeDeg"],["lng","longitudeDeg"],["elev","elevationM"],["fov","fieldOfViewDeg"]]){const n=Number(u.searchParams.get(key));if(u.searchParams.has(key)&&Number.isFinite(n))out[field]=n;}out.parsedFields=Object.keys(out).filter(k=>!["sourceKind","parsedFields"].includes(k)&&out[k]!==null);return out;}}catch(_){}
 const patterns=[["objectName",/(?:object|object name|name|obiekt)\s*[:=]\s*([^\r\n]+)/i],["dateUtc",/(?:date|datetime|utc|time)\s*[:=]\s*([^\r\n]+)/i],["latitudeDeg",/(?:latitude|lat|szerokość)\s*[:=]\s*(-?\d+(?:[.,]\d+)?)/i],["longitudeDeg",/(?:longitude|lon|lng|długość)\s*[:=]\s*(-?\d+(?:[.,]\d+)?)/i],["raDeg",/(?:right ascension|ra)\s*[:=]\s*(-?\d+(?:[.,]\d+)?)/i],["decDeg",/(?:declination|dec)\s*[:=]\s*(-?\d+(?:[.,]\d+)?)/i],["altDeg",/(?:altitude|alt)\s*[:=]\s*(-?\d+(?:[.,]\d+)?)/i],["azDeg",/(?:azimuth|az)\s*[:=]\s*(-?\d+(?:[.,]\d+)?)/i]];
 for(const [field,re] of patterns){const m=raw.match(re);if(m){const value=field.endsWith("Deg")||field==="latitudeDeg"||field==="longitudeDeg"?Number(m[1].replace(",",".")):m[1].trim();if(typeof value!=="number"||Number.isFinite(value)){out[field]=value;out.parsedFields.push(field);}}}
 return out;
}
const api={version:"0.3.0",baseVertices,shapeVertices,edgesFromVertices,convexFaces,truncateVertices,rectifyVertices,rotate3,rotate4,project3,project4,renderSvg,metrics,transform,intersectSets,parseStellariumPayload};
if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.DAOGeometryLab=api;
})(typeof window!=="undefined"?window:null);
