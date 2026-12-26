const test=require("node:test"),assert=require("node:assert/strict"),{bounds,crop,mmPixels}=require("./core");
test("fit preserves aspect",()=>assert.deepEqual(bounds(4000,2000,1000,1000),{width:1000,height:500}));
test("fit does not upscale",()=>assert.deepEqual(bounds(100,80,1000,1000),{width:100,height:80}));
test("center crop",()=>{const r=crop(1000,1000,350,450);assert(Math.abs(r.width/r.height-350/450)<1e-9);assert(Math.abs(r.x*2+r.width-1000)<1e-9);assert(Math.abs(r.y)<1e-9);});
test("passport pixel dimensions",()=>assert.deepEqual([mmPixels(35,300),mmPixels(45,300)],[413,531]));
test("invalid dimensions",()=>assert.throws(()=>bounds(0,10,10,10)));
