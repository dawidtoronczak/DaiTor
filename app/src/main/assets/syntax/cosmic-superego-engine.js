/* COSMIC SUPEREGO ENGINE 0.1.0
 * Deterministic symbolic geometry and provenance-aware correspondence layer.
 * No supernatural, medical, or physical-energy claims are made by this module.
 */
(function(root){
  "use strict";
  const VERSION = "0.1.0";
  const PLANETS = Object.freeze([
    {id:"SATURN",label:"Saturn",sephira:"BINAH",metal:"Ołów",function:"granice, czas, struktura",order:1},
    {id:"JUPITER",label:"Jowisz",sephira:"CHESED",metal:"Cyna",function:"rozwój, ekspansja, porządek",order:2},
    {id:"MARS",label:"Mars",sephira:"GEBURAH",metal:"Żelazo",function:"działanie, odwaga, konfrontacja",order:3},
    {id:"SUN",label:"Słońce",sephira:"TIPHARETH",metal:"Złoto",function:"centrum, integracja, tożsamość",order:4},
    {id:"VENUS",label:"Wenus",sephira:"NETZACH",metal:"Miedź",function:"relacja, harmonia, pragnienie",order:5},
    {id:"MERCURY",label:"Merkury",sephira:"HOD",metal:"Rtęć",function:"język, analiza, komunikacja",order:6},
    {id:"MOON",label:"Księżyc",sephira:"YESOD",metal:"Srebro",function:"pamięć, obraz, cykliczność",order:7}
  ]);
  const SEPHIROT = Object.freeze([
    "KETER","CHOKMAH","BINAH","CHESED","GEBURAH",
    "TIPHARETH","NETZACH","HOD","YESOD","MALKUTH"
  ]);
  const COSMIC_ROADS = Object.freeze([
    {id:"ANU",label:"Anu",number:60,road:"środkowa",domain:"niebo",role:"zwierzchnictwo i porządek",evidence:"HISTORICAL_DESCRIPTION"},
    {id:"ENLIL",label:"Enlil",number:50,road:"północna",domain:"powietrze",role:"władza, rozdzielenie i działanie",evidence:"HISTORICAL_DESCRIPTION"},
    {id:"ENKI",label:"Enki / Ea",number:40,road:"południowa",domain:"wody",role:"mądrość, rzemiosło i głębia",evidence:"HISTORICAL_DESCRIPTION"}
  ]);
  // Golden Dawn-style correspondence baseline. It is a selected hermetic convention,
  // not a universal or historically neutral "correction" of all tarot traditions.
  const TAROT_BASELINE = Object.freeze([
    ["FOOL","0","ALEPH","AIR",""],
    ["MAGICIAN","I","BETH","MERCURY",""],
    ["HIGH_PRIESTESS","II","GIMEL","MOON",""],
    ["EMPRESS","III","DALETH","VENUS",""],
    ["EMPEROR","IV","HEH","ARIES",""],
    ["HIEROPHANT","V","VAV","TAURUS",""],
    ["LOVERS","VI","ZAYIN","GEMINI",""],
    ["CHARIOT","VII","CHETH","CANCER",""],
    ["STRENGTH","VIII","TETH","LEO",""],
    ["HERMIT","IX","YOD","VIRGO",""],
    ["WHEEL_OF_FORTUNE","X","KAPH","JUPITER",""],
    ["JUSTICE","XI","LAMED","LIBRA",""],
    ["HANGED_MAN","XII","MEM","WATER",""],
    ["DEATH","XIII","NUN","SCORPIO",""],
    ["TEMPERANCE","XIV","SAMEKH","SAGITTARIUS",""],
    ["DEVIL","XV","AYIN","CAPRICORN",""],
    ["TOWER","XVI","PEH","MARS",""],
    ["STAR","XVII","TZADDI","AQUARIUS",""],
    ["MOON","XVIII","QOPH","PISCES",""],
    ["SUN","XIX","RESH","SUN",""],
    ["AEON","XX","SHIN","FIRE","Thoth title differs from older Judgement card"],
    ["UNIVERSE","XXI","TAV","SATURN","Thoth title differs from older World/Universe naming"]
  ].map(([id,number,letter,attribution,note])=>Object.freeze({id,number,letter,attribution,note,baseline:"GOLDEN_DAWN_STYLE",status:"TRADITIONAL_CLAIM"})));
  const ANCHORS = Object.freeze([
    {id:"ROAD_ANU",kind:"COSMIC_ROAD",ref:"ANU"},
    {id:"ROAD_ENLIL",kind:"COSMIC_ROAD",ref:"ENLIL"},
    {id:"ROAD_ENKI",kind:"COSMIC_ROAD",ref:"ENKI"},
    ...SEPHIROT.map((id)=>({id:"SEPHIRA_"+id,kind:"SEPHIRA",ref:id}))
  ]);
  const AXES = Object.freeze(["X","Y","Z"]);
  const clamp = (n,min,max)=>Math.max(min,Math.min(max,n));
  function assertFinite(n,label){if(!Number.isFinite(n))throw new TypeError(label+" musi być liczbą skończoną.");}
  function cubeVertices(size=1,center=[0,0,0]){
    assertFinite(size,"size");
    if(size<=0||!Array.isArray(center)||center.length!==3||!center.every(Number.isFinite))throw new TypeError("Nieprawidłowe parametry sześcianu.");
    return [-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>({x:center[0]+x*size/2,y:center[1]+y*size/2,z:center[2]+z*size/2,sign:[x,y,z]}))));
  }
  function helixPoints({radius=1,pitch=0.25,turns=2,samples=64,phase=0,direction=1}={}){
    [radius,pitch,turns,phase].forEach((v)=>assertFinite(v,"parametr"));
    if(radius<0||turns<=0||!Number.isInteger(samples)||samples<2||![1,-1].includes(direction))throw new RangeError("Nieprawidłowe parametry helisy.");
    return Array.from({length:samples},(_,i)=>{
      const t=(i/(samples-1))*turns*2*Math.PI;
      const a=direction*t+phase;
      return {t,x:radius*Math.cos(a),y:radius*Math.sin(a),z:pitch*t/(2*Math.PI)};
    });
  }
  function createHybridGeometry({cubeSize=2,helixRadius=0.72,helixPitch=0.3,turns=2,samples=64}={}){
    return {
      geometryId:"HYBRID_13_ANCHORS_DUAL_CUBE_DOUBLE_HELIX",
      status:"MATHEMATICAL_DEFINITION",
      anchors:ANCHORS.map((x,i)=>({...x,index:i})),
      anchorCount:ANCHORS.length,
      sephirot:SEPHIROT.slice(),
      planets:PLANETS.map(x=>x.id),
      cubes:{
        solar:{vertices:cubeVertices(cubeSize),orientation:"IDENTITY"},
        lunar:{vertices:cubeVertices(cubeSize,[0,0,0]),orientation:"ROTATION_Z_45_DEG"}
      },
      helices:{
        solar:helixPoints({radius:helixRadius,pitch:helixPitch,turns,samples,phase:0,direction:1}),
        lunar:helixPoints({radius:helixRadius,pitch:helixPitch,turns,samples,phase:Math.PI,direction:-1})
      },
      centralAxis:{from:[0,0,-helixPitch*turns],to:[0,0,helixPitch*turns],role:"BALANCE_REFERENCE"},
      note:"Współrzędne są parametryczną geometrią aplikacji, nie mapą fizycznych kanałów energetycznych."
    };
  }
  function compareCorpora(active,receptive){
    if(!Array.isArray(active)||!Array.isArray(receptive)||active.length!==receptive.length||active.length===0||!active.every(Number.isFinite)||!receptive.every(Number.isFinite))throw new TypeError("Korpusy muszą być niepustymi wektorami o równym wymiarze.");
    const delta=active.map((v,i)=>v-receptive[i]);
    const norm=Math.sqrt(delta.reduce((s,v)=>s+v*v,0));
    return {status:"COMPUTATIONALLY_VERIFIED",dimension:delta.length,delta,norm,relation:norm===0?"BALANCED_EQUALITY":"DIFFERENCE_REQUIRES_INTERPRETATION",rule:"delta[i] = active[i] - receptive[i]",caution:"Wynik jest różnicą wektorów w zadanej skali; nie jest miarą duchowej ani psychologicznej wartości."};
  }
  function invocation(triad="ANU_ENLIL_ENKI",tone="INTEGRATIVE"){
    const forms={
      ANU_ENLIL_ENKI:[
        "Rozpoznaję porządek i własne miejsce wśród jego relacji.",
        "Uznaję wolę, granice i konsekwencje działania.",
        "Dopuszczam wiedzę, która koryguje moje założenia."
      ],
      PLANETARY_BALANCE:[
        "Nazywam swoją intencję.",
        "Sprawdzam jej granice i skutki.",
        "Integruję wnioski przed działaniem."
      ]
    };
    if(!forms[triad])throw new Error("Nieznany zestaw inwokacji.");
    return {id:"INVOCATION_"+triad,tone,classification:"AUTHOR_CREATED_CONTEMPLATIVE_TEXT",steps:forms[triad].slice(),closing:"Wybieram świadome działanie, autonomię i odpowiedzialność.",safety:"Tekst kontemplacyjny; nie jest instrukcją przywoływania bytów ani obietnicą skutku nadnaturalnego."};
  }
  function tarotBaseline(){return TAROT_BASELINE.map(x=>({...x}));}
  function auditTarotOverride(cardId,override){
    const base=TAROT_BASELINE.find(x=>x.id===cardId);
    if(!base)throw new Error("Nieznana karta w bazowej tabeli.");
    if(!override||typeof override!=="object"||!override.sourceId||!override.attribution)throw new TypeError("Nadpisanie wymaga sourceId i attribution.");
    return {cardId,baseline:{attribution:base.attribution,letter:base.letter},proposed:{attribution:override.attribution,letter:override.letter||base.letter},sourceId:override.sourceId,reason:override.reason||"",status:"REVIEW_REQUIRED",changes:base.attribution===override.attribution&&(!override.letter||override.letter===base.letter)?[]:["attribution and/or letter"],rule:"Nie nadpisuj bazowej korespondencji; zapisuj wariant jako audytowalne rozszerzenie."};
  }
  function getManifest(){
    return {version:VERSION,configuration:{geometry:"HYBRID",dualCorpus:"ALL",tarot:"CORRECTED"},anchorCount:ANCHORS.length,planetCount:PLANETS.length,sephiraCount:SEPHIROT.length,cosmicRoadCount:COSMIC_ROADS.length,epistemicPolicy:["FACT","MATHEMATICAL_DEFINITION","HISTORICAL_DESCRIPTION","TRADITIONAL_CLAIM","HYPOTHESIS","INTERPRETATION","ANALOGY","UNVERIFIED"],modules:["geometry","dual-corpus","planetary","tarot-audit","invocation"],storage:"stateless-core; persistence owned by SYNTAX data layer"};
  }
  root.SyntaxCosmicSuperego=Object.freeze({
    VERSION,PLANETS,SEPHIROT,COSMIC_ROADS,ANCHORS,TAROT_BASELINE,
    cubeVertices,helixPoints,createHybridGeometry,compareCorpora,
    invocation,tarotBaseline,auditTarotOverride,getManifest
  });
})(typeof globalThis!=="undefined"?globalThis:this);
