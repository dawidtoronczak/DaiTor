(function(root){
"use strict";
const SEPHIROT=[
{id:"KETER",label:"Keter",position:[0,1,0],direction:[0,1,0]},
{id:"CHOKMAH",label:"Chokmah",position:[1,.67,0],direction:[1,-.33,0]},
{id:"BINAH",label:"Binah",position:[-1,.67,0],direction:[-1,-.33,0]},
{id:"CHESED",label:"Chesed",position:[1,.15,0],direction:[0,-1,0]},
{id:"GEBURAH",label:"Geburah",position:[-1,.15,0],direction:[0,-1,0]},
{id:"TIFERET",label:"Tiferet",position:[0,0,0],direction:[0,-1,0]},
{id:"NETZACH",label:"Netzach",position:[1,-.55,0],direction:[-1,-.45,0]},
{id:"HOD",label:"Hod",position:[-1,-.55,0],direction:[1,-.45,0]},
{id:"YESOD",label:"Yesod",position:[0,-1.05,0],direction:[0,-1,0]},
{id:"MALKUTH",label:"Malkuth",position:[0,-1.6,0],direction:[0,-1,0]}
];
const PATHS=[["KETER","CHOKMAH"],["KETER","BINAH"],["CHOKMAH","BINAH"],["CHOKMAH","CHESED"],["BINAH","GEBURAH"],["CHESED","GEBURAH"],["CHESED","TIFERET"],["GEBURAH","TIFERET"],["TIFERET","NETZACH"],["TIFERET","HOD"],["NETZACH","HOD"],["NETZACH","YESOD"],["HOD","YESOD"],["YESOD","MALKUTH"]];
const finiteVector=(v)=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
function norm(v){return Math.hypot(...v);}
function subtract(a,b){return a.map((x,i)=>x-b[i]);}
function add(a,b){return a.map((x,i)=>x+b[i]);}
function scale(v,s){return v.map(x=>x*s);}
function transformPoint(point,matrix,translation){
 if(!finiteVector(point)||!Array.isArray(matrix)||matrix.length!==3||matrix.some(r=>!Array.isArray(r)||r.length!==3||r.some(x=>!Number.isFinite(x)))||!finiteVector(translation))throw new Error("INVALID_AFFINE_TRANSFORM");
 return matrix.map((row,i)=>row.reduce((sum,x,j)=>sum+x*point[j],0)+translation[i]);
}
function calculate(input){
 if(!input||!finiteVector(input.stellariumVector)||!finiteVector(input.keterAnchor))return {status:"NEEDS_INPUT",errors:["Podaj trzy współrzędne wektora Stellarium i odwzorowany punkt Keter."]};
 const opacity=Number(input.opacity);
 if(!Number.isFinite(opacity)||opacity<0||opacity>100)return {status:"INVALID_INPUT",errors:["Przezroczystość musi należeć do zakresu 0–100%."]};
 const matrix=input.transform?.matrix||[[1,0,0],[0,1,0],[0,0,1]];
 const translation=input.transform?.translation||[0,0,0];
 let mapped;
 try{mapped=transformPoint(input.keterAnchor,matrix,translation);}catch(e){return {status:"INVALID_INPUT",errors:[e.message]};}
 const delta=subtract(input.stellariumVector,mapped);
 const base=SEPHIROT.find(x=>x.id==="KETER");
 return {
 schema:"SYNTAX-DELTA-PROJECTION/1.0",status:"CALCULATED",
 projectionId:input.projectionId||"DELTA-KETER-STELLARIUM",
 layers:{base:"TREE_OF_LIFE",overlay:"STELLARIUM",opacityPercent:opacity},
 referenceNode:{...base,frame:"TREE_OF_LIFE_SYMBOLIC",epistemicStatus:"TRADITIONAL_MODEL"},
 coordinates:{stellariumFrame:input.stellariumFrame||"UNSPECIFIED",keterMappedFrame:input.keterMappedFrame||"UNSPECIFIED",stellariumVector:input.stellariumVector.slice(),keterAnchor:input.keterAnchor.slice(),mappedKeter:mapped,delta,deltaNorm:norm(delta),direction: norm(delta)===0?[0,0,0]:scale(delta,1/norm(delta))},
 calibration:{status:input.framesAligned===true?"USER_CONFIRMED_COMMON_FRAME":"UNVERIFIED_FRAME_ALIGNMENT",framesAligned:input.framesAligned===true,warning:input.framesAligned===true?null:"Δ jest obliczone algebraicznie, ale interpretacja geometryczna wymaga potwierdzenia wspólnego układu i jednostek."},
 provenance:{engine:"SYNTAX-DELTA-PROJECTION/1.0",layout:"SYNTAX_TREE_LAYOUT_1",method:"delta = stellariumVector - affineTransform(keterAnchor)",createdAt:input.createdAt||null}
 };
}
function getNode(id){return SEPHIROT.find(n=>n.id===String(id).toUpperCase())||null;}
root.SyntaxDeltaProjection={version:"1.0.0",sephirot:SEPHIROT,paths:PATHS,getNode,transformPoint,calculate,vector:{norm,subtract,add,scale}};
})(typeof window!=="undefined"?window:globalThis);
