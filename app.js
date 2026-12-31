const PRESETS={
ssc:{name:"SSC (CGL/CHSL/GD/MTS)",photo:[413,531,20,50],sign:[709,236,10,20]},
ibps:{name:"IBPS / SBI Bank",photo:[200,230,20,50],sign:[140,60,10,20]},
upsc:{name:"UPSC",photo:[550,550,20,300],sign:[550,250,20,300]},
neet:{name:"NEET",photo:[413,531,10,200],sign:[413,177,4,30]},
jee:{name:"JEE Main",photo:[413,531,10,200],sign:[413,177,4,30]},
railway:{name:"Railway RRB",photo:[413,531,20,50],sign:[709,236,10,20]},
uppolice:{name:"UP Police",photo:[413,531,20,50],sign:[709,236,10,20]},
pan:{name:"PAN Card",photo:[213,213,5,50],sign:[400,200,5,50]},
passport:{name:"Passport Seva",photo:[630,810,10,250],sign:[630,200,10,100]},
sscgd:{name:"SSC GD Constable",photo:[413,531,20,50],sign:[709,236,10,20]},
dsssb:{name:"DSSSB Delhi",photo:[413,531,20,50],sign:[709,236,10,20]},
biharpolice:{name:"Bihar Police",photo:[413,531,20,50],sign:[709,236,10,20]},
ctet:{name:"CTET",photo:[413,531,10,100],sign:[413,177,3,30]},
nda:{name:"NDA / CDS (UPSC)",photo:[550,550,20,300],sign:[550,250,20,300]},
agniveer:{name:"Agniveer Army",photo:[413,531,20,50],sign:[709,236,10,20]},
ssccgl:{name:"SSC CGL",photo:[413,531,20,50],sign:[709,236,10,20]},
sscchsl:{name:"SSC CHSL",photo:[413,531,20,50],sign:[709,236,10,20]},
sscmts:{name:"SSC MTS",photo:[413,531,20,50],sign:[709,236,10,20]},
ibpspo:{name:"IBPS PO",photo:[200,230,20,50],sign:[140,60,10,20]},
ibpsclerk:{name:"IBPS Clerk",photo:[200,230,20,50],sign:[140,60,10,20]},
sbipo:{name:"SBI PO",photo:[200,230,20,50],sign:[140,60,10,20]},
sbiclerk:{name:"SBI Clerk",photo:[200,230,20,50],sign:[140,60,10,20]},
rrbntpc:{name:"RRB NTPC",photo:[413,531,20,50],sign:[709,236,10,20]},
rrbgroupd:{name:"RRB Group D",photo:[413,531,20,50],sign:[709,236,10,20]},
rajasthanpolice:{name:"Rajasthan Police",photo:[413,531,20,50],sign:[709,236,10,20]},
mppolice:{name:"MP Police",photo:[413,531,20,50],sign:[709,236,10,20]},
haryanapolice:{name:"Haryana Police",photo:[413,531,20,50],sign:[709,236,10,20]},
delhipolice:{name:"Delhi Police",photo:[413,531,20,50],sign:[709,236,10,20]},
cds:{name:"CDS (UPSC)",photo:[550,550,20,300],sign:[550,250,20,300]},
afcat:{name:"AFCAT",photo:[413,531,10,50],sign:[413,177,10,50]},
gate:{name:"GATE",photo:[413,531,10,200],sign:[413,177,5,200]},
cat:{name:"CAT",photo:[413,531,10,80],sign:[413,177,10,80]},
cuet:{name:"CUET (NTA)",photo:[413,531,10,200],sign:[413,177,4,30]},
patwari:{name:"Patwari / Lekhpal",photo:[413,531,20,50],sign:[709,236,10,20]},
uptet:{name:"UPTET / Super TET",photo:[413,531,10,100],sign:[413,177,3,30]},
kvs:{name:"KVS / NVS",photo:[413,531,10,100],sign:[413,177,3,30]},
custom20:{name:"Photo 20KB",photo:[413,531,5,20],sign:[413,177,2,10]},
custom50:{name:"Photo 50KB",photo:[413,531,10,50],sign:[413,177,5,20]},
custom100:{name:"Photo 100KB",photo:[600,750,20,100],sign:[600,250,10,50]}
};
let state={photo:null,sign:null};
const $=id=>document.getElementById(id);
function preset(){return PRESETS[$("exam").value]}
function loadFile(input,key){const f=input.files[0];if(!f)return;const img=new Image();img.onload=()=>{state[key]=img;render(key)};img.src=URL.createObjectURL(f)}
function draw(key){
 const p=preset()[key];const c=$(key+"Canvas");c.width=p[0];c.height=p[1];const x=c.getContext("2d");
 x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);
 const img=state[key];if(!img){x.fillStyle="#8aa6e8";x.font="bold "+Math.max(16,c.width/12)+"px sans-serif";x.textAlign="center";x.fillText(key==="photo"?"PHOTO":"SIGNATURE",c.width/2,c.height/2);return}
 const zoom=parseFloat($(key+"Zoom").value||1);
 const strip=(key==="photo"&&$("strip").checked)?Math.round(c.height*0.16):0;
 const th=c.height-strip;
 const scale=Math.max(c.width/img.width,th/img.height)*zoom;
 const w=img.width*scale,h=img.height*scale;
 x.drawImage(img,(c.width-w)/2,(th-h)/2,w,h);
 if(strip){x.fillStyle="#fff";x.fillRect(0,th,c.width,strip);x.fillStyle="#111";x.textAlign="center";
  x.font="bold "+Math.round(strip*0.38)+"px sans-serif";x.fillText(($("candName").value||"YOUR NAME").toUpperCase(),c.width/2,th+strip*0.45);
  x.font=Math.round(strip*0.32)+"px sans-serif";x.fillText($("dop").value||"",c.width/2,th+strip*0.85);}
}
function blobAt(c,q){return new Promise(r=>c.toBlob(r,"image/jpeg",q))}
async function fitKB(c,minKB,maxKB){
 let lo=0.05,hi=0.98,best=null;
 for(let i=0;i<18;i++){const q=(lo+hi)/2;const b=await blobAt(c,q);const kb=b.size/1024;
  if(kb<=maxKB){best=b;lo=q}else hi=q}
 if(!best)best=await blobAt(c,0.05);
 if(best.size/1024<minKB){best=await padJPEG(best,minKB)}
 return best;
}
async function padJPEG(blob,minKB){
 const buf=new Uint8Array(await blob.arrayBuffer());
 const need=Math.ceil(minKB*1024)-buf.length;if(need<=4)return blob;
 const padLen=Math.min(need,65533);
 const seg=new Uint8Array(padLen);seg[0]=0xFF;seg[1]=0xFE;const len=padLen-2;seg[2]=(len>>8)&255;seg[3]=len&255;
 for(let i=4;i<padLen;i++)seg[i]=32;
 const out=new Uint8Array(buf.length+padLen);out.set(buf.slice(0,2),0);out.set(seg,2);out.set(buf.slice(2),2+padLen);
 return new Blob([out],{type:"image/jpeg"});
}
async function render(key){
 draw(key);const p=preset()[key];const info=$(key+"Info");const btn=$(key+"Download");
 info.textContent=p[0]+"×"+p[1]+" px • "+p[2]+"–"+p[3]+" KB";
 if(!state[key]){btn.disabled=true;return}
 const b=await fitKB($(key+"Canvas"),p[2],p[3]);
 const kb=(b.size/1024).toFixed(1);
 info.innerHTML=p[0]+"×"+p[1]+" px • <span class='ok'>"+kb+" KB ready ✓</span>";
 btn.disabled=false;btn.onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=$("exam").value+"-"+key+".jpg";a.click()};
}
function renderAll(){render("photo");render("sign")}
document.addEventListener("DOMContentLoaded",()=>{
 const sel=$("exam");Object.entries(PRESETS).forEach(([k,v])=>{const o=document.createElement("option");o.value=k;o.textContent=v.name;sel.appendChild(o)});
 const def=document.body.dataset.preset;if(def&&PRESETS[def])sel.value=def;
 $("dop").value=new Date().toLocaleDateString("en-GB");
 ["exam","strip","candName","dop"].forEach(id=>$(id).addEventListener("input",renderAll));
 ["photo","sign"].forEach(k=>{$(k+"File").addEventListener("change",e=>loadFile(e.target,k));$(k+"Zoom").addEventListener("input",()=>render(k))});
 renderAll();
});
