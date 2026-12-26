"use strict";
const $=id=>document.getElementById(id);let out=null,busy=false;
function reset(){out=null;$("save").disabled=true;$("preview").hidden=true;$("result").textContent="";$("status").textContent="";}
function sync(){$("dims").hidden=$("mode").value==="passport";$("quality").disabled=$("format").value==="image/png";$("q").textContent=$("quality").value+"%";reset();}
["file","mode","width","height","format","quality"].forEach(id=>$(id).addEventListener("change",sync));
$("quality").oninput=()=>{$("q").textContent=$("quality").value+"%";reset();};
$("run").onclick=async()=>{
 if(busy)return;reset();busy=true;const controls=["file","mode","width","height","format","quality","run"];controls.forEach(id=>$(id).disabled=true);let image=null;
 try{const f=$("file").files[0];if(!f)throw Error("Select an image.");if(!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>20*1024*1024)throw Error("Use JPEG, PNG or WebP, up to 20 MB.");
 image=await createImageBitmap(f);if(image.width*image.height>40e6)throw Error("Image exceeds 40 megapixels.");
 const c=$("preview"),ctx=c.getContext("2d"),passport=$("mode").value==="passport",format=$("format").value;let d;
 if(passport)d={width:ImageToolKit.mmPixels(35,300),height:ImageToolKit.mmPixels(45,300)};
 else{const w=Number($("width").value),h=Number($("height").value);if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>6000||h>6000)throw Error("Use dimensions between 1 and 6000 pixels.");d=ImageToolKit.bounds(image.width,image.height,w,h);}
 c.width=d.width;c.height=d.height;
 if(format==="image/jpeg"){ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);}
 if(passport){let r=ImageToolKit.crop(image.width,image.height,d.width,d.height);ctx.drawImage(image,r.x,r.y,r.width,r.height,0,0,d.width,d.height);}
 else ctx.drawImage(image,0,0,d.width,d.height);
 out=await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error("Could not encode image")),format,Number($("quality").value)/100));
 if(out.type!==format)throw Error("This browser cannot export the selected format.");
 c.hidden=false;$("save").disabled=false;$("result").textContent=d.width+" × "+d.height+" px · "+(out.size/1024).toFixed(1)+" KB";$("status").textContent="Original: "+(f.size/1024).toFixed(1)+" KB. Output may be larger depending on format and quality.";
 }catch(e){reset();$("status").textContent=e.message;}finally{image?.close();controls.forEach(id=>$(id).disabled=false);$("quality").disabled=$("format").value==="image/png";busy=false;}
};
$("save").onclick=()=>{if(!out)return;const u=URL.createObjectURL(out),a=document.createElement("a");a.href=u;a.download="processed."+({"image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[out.type]);a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};sync();
