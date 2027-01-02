/* SYNTAX Discrete Transform Core 0.1.0 */
(function(root){
  "use strict";
  const GATE_NAMES=["FALSE","AND","A_AND_NOT_B","A","NOT_A_AND_B","B","XOR","OR","NOR","XNOR","NOT_B","A_OR_NOT_B","NOT_A","NOT_A_OR_B","NAND","TRUE"];
  const GATE_TABLES={
    FALSE:[0,0,0,0],AND:[0,0,0,1],"A_AND_NOT_B":[0,0,1,0],A:[0,0,1,1],
    "NOT_A_AND_B":[0,1,0,0],B:[0,1,0,1],XOR:[0,1,1,0],OR:[0,1,1,1],
    NOR:[1,0,0,0],XNOR:[1,0,0,1],"NOT_B":[1,0,1,0],"A_OR_NOT_B":[1,0,1,1],
    "NOT_A":[1,1,0,0],"NOT_A_OR_B":[1,1,0,1],NAND:[1,1,1,0],TRUE:[1,1,1,1]
  };
  const SQUARE_SYMMETRIES=[
    {id:"I",matrix:[[1,0],[0,1]],offset:[0,0]},
    {id:"R90",matrix:[[0,-1],[1,0]],offset:[1,0]},
    {id:"R180",matrix:[[-1,0],[0,-1]],offset:[1,1]},
    {id:"R270",matrix:[[0,1],[-1,0]],offset:[0,1]},
    {id:"REFLECT_X",matrix:[[1,0],[0,-1]],offset:[0,1]},
    {id:"REFLECT_Y",matrix:[[-1,0],[0,1]],offset:[1,0]},
    {id:"REFLECT_DIAGONAL",matrix:[[0,1],[1,0]],offset:[0,0]},
    {id:"REFLECT_ANTIDIAGONAL",matrix:[[0,-1],[-1,0]],offset:[1,1]}
  ];
  const validBit=x=>x===0||x===1;
  const validTernaryState=x=>x===-1||x===0||x===1;
  function encodePair(a,b){if(!validBit(a)||!validBit(b))throw new TypeError("Wejścia muszą być bitami 0 lub 1.");return (a<<1)|b;}
  function decodePair(index){if(!Number.isInteger(index)||index<0||index>3)throw new RangeError("Indeks stanu musi należeć do 0..3.");return [(index>>1)&1,index&1];}
  function evaluateGate(name,a,b){
    if(!Object.prototype.hasOwnProperty.call(GATE_TABLES,name))throw new Error("Nieznana bramka: "+name);
    return GATE_TABLES[name][encodePair(a,b)];
  }
  function truthTable(name){if(!GATE_TABLES[name])throw new Error("Nieznana bramka.");return [0,1,2,3].map(i=>({input:decodePair(i),output:GATE_TABLES[name][i]}));}
  function allGates(){return GATE_NAMES.map(name=>({name,table:truthTable(name)}));}
  function selectBinary(control,gate0,gate1){if(!validBit(control))throw new TypeError("Selektor binarny wymaga 0 lub 1.");return control===0?gate0:gate1;}
  function selectBalancedTernary(control,minus,zero,plus){if(![-1,0,1].includes(control))throw new TypeError("Selektor zrównoważony wymaga -1, 0 lub +1.");return control===-1?minus:control===0?zero:plus;}
  // Digits are returned most-significant first; only exact safe integers are supported.
  function encodeBalancedTernary(value){
    if(!Number.isSafeInteger(value))throw new TypeError("Kodowanie ternarne wymaga bezpiecznej liczby całkowitej JavaScript.");
    if(value===0)return [0];
    const digits=[];let n=value;
    while(n!==0){
      const remainder=n%3;
      if(remainder===2){digits.push(-1);n=(n+1)/3;}
      else if(remainder===-2){digits.push(1);n=(n-1)/3;}
      else{digits.push(remainder);n=(n-remainder)/3;}
    }
    return digits.reverse();
  }
  function decodeBalancedTernary(digits){
    if(!Array.isArray(digits)||digits.length===0)throw new TypeError("Zapis ternarny musi być niepustą tablicą cyfr.");
    let value=0;
    for(const digit of digits){
      if(!validTernaryState(digit))throw new TypeError("Cyfra ternarna musi należeć do {-1, 0, +1}.");
      value=value*3+digit;
      if(!Number.isSafeInteger(value))throw new RangeError("Wynik przekracza bezpieczny zakres liczb całkowitych JavaScript.");
    }
    return value;
  }
  function applyGateToPair(name,pair){if(!Array.isArray(pair)||pair.length!==2)return {valid:false,error:"Oczekiwano pary bitów."};return {valid:true,value:evaluateGate(name,pair[0],pair[1]),gate:name,input:pair.slice()};}
  function applySquareSymmetry(id,point){
    const s=SQUARE_SYMMETRIES.find(x=>x.id===id);
    if(!s)throw new Error("Nieznana symetria kwadratu.");
    if(!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite))throw new TypeError("Punkt musi mieć dwie współrzędne liczbowe.");
    const [x,y]=point,m=s.matrix,o=s.offset;
    return [m[0][0]*x+m[0][1]*y+o[0],m[1][0]*x+m[1][1]*y+o[1]];
  }
  function multiply2x2(a,b){
    const valid=m=>Array.isArray(m)&&m.length===2&&m.every(r=>Array.isArray(r)&&r.length===2&&r.every(Number.isFinite));
    if(!valid(a)||!valid(b))throw new TypeError("Obie macierze muszą mieć wymiar 2x2 i wartości liczbowe.");
    return [[a[0][0]*b[0][0]+a[0][1]*b[1][0],a[0][0]*b[0][1]+a[0][1]*b[1][1]],[a[1][0]*b[0][0]+a[1][1]*b[1][0],a[1][0]*b[0][1]+a[1][1]*b[1][1]]];
  }
  function determinant2x2(m){
    if(!Array.isArray(m)||m.length!==2||m.some(r=>!Array.isArray(r)||r.length!==2||r.some(x=>!Number.isFinite(x))))throw new TypeError("Macierz musi być liczbowa 2x2.");
    return m[0][0]*m[1][1]-m[0][1]*m[1][0];
  }
  function squareSymmetries(){return SQUARE_SYMMETRIES.map(s=>({id:s.id,matrix:s.matrix.map(r=>r.slice()),offset:s.offset.slice(),determinant:determinant2x2(s.matrix)}));}
  function correlationParity(a,b){if(!validBit(a)||!validBit(b))throw new TypeError("Parzystość wymaga dwóch bitów.");return a^b;}
  root.SyntaxDiscreteCore=Object.freeze({GATE_NAMES,GATE_TABLES,encodePair,decodePair,evaluateGate,truthTable,allGates,selectBinary,selectBalancedTernary,encodeBalancedTernary,decodeBalancedTernary,applyGateToPair,applySquareSymmetry,multiply2x2,determinant2x2,squareSymmetries,correlationParity});
})(typeof globalThis!=="undefined"?globalThis:this);
