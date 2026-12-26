'use strict';
const path=require('node:path');
const fs=require('node:fs');
const {build,Platform,Arch}=require('electron-builder');
const {WineVmManager}=require('app-builder-lib/out/vm/WineVm');
const {UninstallerReader}=require('app-builder-lib/out/targets/nsis/nsisUtil');

// The builder normally executes its tiny unsigned intermediate installer to
// obtain the uninstaller. Extract that same embedded NSIS block instead,
// using the builder's own reader. This also works on managed Windows PCs.
const originalExec=WineVmManager.prototype.exec;
const outputRoot=path.resolve(__dirname,'dist');
WineVmManager.prototype.exec=async function(file,args,options,...rest){
 const absolute=path.resolve(file);
 if(process.platform==='win32'&&absolute.startsWith(outputRoot+path.sep)&&/^CoursePocket-Setup-.*\.exe$/i.test(path.basename(file))&&(!args||args.length===0)&&fs.statSync(absolute).size<5*1024*1024){
  const uninstaller=path.join(path.dirname(absolute),`${path.basename(absolute,'exe')}__uninstaller.exe`);
  await UninstallerReader.exec(absolute,uninstaller);return '';
 }
 return originalExec.call(this,file,args,options,...rest);
};
async function main(){
 const requested=process.argv.slice(2).filter(s=>['x64','arm64'].includes(s));
 for(const arch of requested.length?requested:['x64','arm64']){
  const other=arch==='x64'?'arm64':'x64';
  const files=[...require('./package.json').build.files,`!**/node_modules/onnxruntime-node/bin/**/win32/${other}/**/*`];
  await build({projectDir:__dirname,targets:Platform.WINDOWS.createTarget(['nsis'],Arch[arch]),publish:'never',config:{files,directories:{output:`dist/${arch}`},publish:{provider:'generic',url:'https://github.com/looyeii/study-exe./releases/latest/download/'},nsis:{artifactName:`CoursePocket-Setup-\${version}-${arch}.\${ext}`,buildUniversalInstaller:false}}});
 }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
