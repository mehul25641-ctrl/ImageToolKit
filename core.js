(function(root){
"use strict";
function bounds(w,h,maxW,maxH){
 const v=[w,h,maxW,maxH];if(v.some(n=>!Number.isFinite(n)||n<=0))throw Error("Dimensions must be positive");
 const s=Math.min(maxW/w,maxH/h,1);return{width:Math.max(1,Math.round(w*s)),height:Math.max(1,Math.round(h*s))};
}
function crop(w,h,outW,outH){
 if([w,h,outW,outH].some(n=>!Number.isFinite(n)||n<=0))throw Error("Invalid crop size");
 const s=Math.min(w/outW,h/outH),sw=outW*s,sh=outH*s;return{x:(w-sw)/2,y:(h-sh)/2,width:sw,height:sh};
}
function mmPixels(mm,dpi){if(!Number.isFinite(mm)||!Number.isFinite(dpi)||mm<=0||dpi<=0)throw Error("Invalid physical dimensions");return Math.round(mm*dpi/25.4);}
const api={bounds,crop,mmPixels};if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ImageToolKit=api;
})(typeof window!=="undefined"?window:this);
