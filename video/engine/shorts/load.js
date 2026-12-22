// Loads a Short's vo_phr.js + spec.js in node. usage: const {S,dir,slug}=require('./load')(process.argv[2])
const path=require('path');
module.exports=d=>{const dir=path.resolve(d);global.window=global;require(path.join(dir,'vo_phr.js'));require('./chunks.js');require(path.join(dir,'spec.js'));
  return {S:window.SPEC,dir,slug:path.basename(dir),root:path.resolve(__dirname,'../../..')};};
