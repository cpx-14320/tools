// Build-time source inventory only; never reads environment values or a live database.
import fs from "node:fs";
import path from "node:path";
import cp from "node:child_process";
import ts from "typescript";
export function scanFreshwiseSpecification(root){
function walk(dir){return fs.readdirSync(root+'/'+dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(dir+'/'+e.name):/\.[cm]?tsx?$/.test(e.name)?[dir+'/'+e.name]:[]);}
const files=[...walk('lib/freshwise'),...walk('app/api/freshwise'),...walk('app/tools/freshwise'),...walk('components/freshwise'),'lib/auth.ts','lib/mongodb.ts'];
const cfg=ts.readConfigFile(root+'/tsconfig.json',ts.sys.readFile),opts=ts.parseJsonConfigFileContent(cfg.config,ts.sys,root).options;
const program=ts.createProgram(files.map(f=>root+'/'+f),{...opts,incremental:false}),checker=program.getTypeChecker();
const sfByFile=new Map(files.map(f=>[f,program.getSourceFile(root+'/'+f)]));
const schemas=new Map(),types=[],indexes=[],apis=[],pages=[],env=new Map();
const at=(sf,n)=>({file:path.relative(root,sf.fileName).replaceAll('\\','/'),line:sf.getLineAndCharacterOfPosition(n.getStart(sf)).line+1});
function doc(n){return (n.jsDoc||[]).map(d=>typeof d.comment==='string'?d.comment:ts.getTextOfJSDocComment(d.comment)||'').join('\n');}
for(const [file,sf] of sfByFile){
 const variables=new Map(),funcs=new Map(),interfaces=new Map();
 function declarations(n){if(ts.isVariableDeclaration(n)&&ts.isIdentifier(n.name)&&n.initializer)variables.set(n.name.text,n.initializer);if(ts.isFunctionDeclaration(n)&&n.name)funcs.set(n.name.text,n);if(ts.isInterfaceDeclaration(n))interfaces.set(n.name.text,n);ts.forEachChild(n,declarations);}declarations(sf);
 function unwrap(n){while(n&&(ts.isAwaitExpression(n)||ts.isParenthesizedExpression(n)||ts.isNonNullExpression(n)||ts.isAsExpression(n)))n=n.expression;return n;}
 function collection(n,seen=new Set()){
  n=unwrap(n);if(!n)return null;
  if(ts.isIdentifier(n)){if(seen.has(n.text))return null;seen.add(n.text);const decl=checker.getSymbolAtLocation(n)?.valueDeclaration; return collection(decl && ts.isVariableDeclaration(decl) ? decl.initializer : undefined,seen);}
  if(ts.isCallExpression(n)&&ts.isPropertyAccessExpression(n.expression)&&n.expression.name.text==='collection'&&ts.isStringLiteral(n.arguments[0]))return n.arguments[0].text;
  if(ts.isCallExpression(n)&&ts.isIdentifier(n.expression)&&funcs.has(n.expression.text)){
   const name=n.expression.text;if(seen.has(name))return null;seen.add(name);let found=null;function visit(t){if(found)return;if(ts.isCallExpression(t)&&ts.isPropertyAccessExpression(t.expression)&&t.expression.name.text==='collection'&&ts.isStringLiteral(t.arguments[0]))found=t.arguments[0].text;ts.forEachChild(t,visit);}visit(funcs.get(name));return found;
  }return null;
 }
 function schema(name){if(!schemas.has(name))schemas.set(name,{name,declarations:[],fields:[],observedWrites:[],sources:[]});return schemas.get(name);}
 function object(n){n=unwrap(n);if(n&&ts.isIdentifier(n))n=unwrap(checker.getSymbolAtLocation(n)?.valueDeclaration?.initializer);return n&&ts.isObjectLiteralExpression(n)?n:null;}
 function visit(n){
  if(ts.isInterfaceDeclaration(n)||ts.isTypeAliasDeclaration(n)){
   if(file.startsWith('lib/freshwise/')||['UserDoc','SessionDoc'].includes(n.name.text))types.push({name:n.name.text,code:n.getText(sf),...at(sf,n)});
  }
  if(ts.isCallExpression(n)&&ts.isPropertyAccessExpression(n.expression)&&n.expression.name.text==='collection'&&ts.isStringLiteral(n.arguments[0])){
   const name=n.arguments[0].text;if(name.startsWith('freshwise.')||['users','sessions'].includes(name)){
    const s=schema(name);s.sources.push(at(sf,n));
    for(const arg of n.typeArguments||[]){const decl=interfaces.get(arg.getText(sf));if(!decl||s.declarations.some(d=>d.name===decl.name.text&&d.file===file))continue;
     s.declarations.push({name:decl.name.text,...at(sf,decl)});
     for(const m of decl.members){if(!ts.isPropertySignature(m)||!m.name)continue;s.fields.push({name:m.name.getText(sf),type:m.type?.getText(sf)||'unknown',resolvedType:m.type?checker.typeToString(checker.getTypeFromTypeNode(m.type),undefined,ts.TypeFormatFlags.NoTruncation|ts.TypeFormatFlags.InTypeAlias):undefined,optional:!!m.questionToken,description:doc(m),...at(sf,m),origin:'declared'});}
    }
   }
  }
  if(ts.isCallExpression(n)&&ts.isPropertyAccessExpression(n.expression)){
   const name=collection(n.expression.expression),method=n.expression.name.text;
   if(name&&(name.startsWith('freshwise.')||['users','sessions'].includes(name))){
    if(method==='createIndex')indexes.push({collection:name,keys:n.arguments[0]?.getText(sf),options:n.arguments[1]?.getText(sf)||'{}',...at(sf,n)});
    if(['insertOne','updateOne','updateMany','findOneAndUpdate'].includes(method)){
     const s=schema(name),data=object(n.arguments[method==='insertOne'?0:1]);
     if(data){for(const p of data.properties){if(!ts.isPropertyAssignment(p)&&!ts.isShorthandPropertyAssignment(p))continue;const key=p.name.getText(sf).replace(/^['"]|['"]$/g,'');if(key.startsWith('$')){
       if(!['$set','$setOnInsert','$inc','$addToSet','$push','$unset'].includes(key)||!ts.isPropertyAssignment(p))continue;
       const obj=object(p.initializer);if(!obj)continue;
       for(const v of obj.properties){if(!ts.isPropertyAssignment(v)&&!ts.isShorthandPropertyAssignment(v))continue;const field=v.name.getText(sf).replace(/^['"]|['"]$/g,'');if(field.startsWith('['))continue;s.observedWrites.push({name:field,operation:key,type:key==='$unset'?'unknown':checker.typeToString(checker.getTypeAtLocation(ts.isPropertyAssignment(v)?v.initializer:v)),...at(sf,v)});}
      }else{s.observedWrites.push({name:key,operation:'insert',type:checker.typeToString(checker.getTypeAtLocation(ts.isPropertyAssignment(p)?p.initializer:p)),...at(sf,p)});}}
     }
    }
   }
  }
  if(ts.isPropertyAccessExpression(n)&&ts.isPropertyAccessExpression(n.expression)&&n.expression.getText(sf)==='process.env'){
   if(!env.has(n.name.text))env.set(n.name.text,[]);env.get(n.name.text).push(at(sf,n));
  }
  ts.forEachChild(n,visit);
 }visit(sf);
 if(file.startsWith('app/api/freshwise/')&&file.endsWith('/route.ts')){
  const methods=[],fields=new Set(),query=new Set(),actions=new Set();
  function apiVisit(n){if(ts.isFunctionDeclaration(n)&&n.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword)&&['GET','POST','PUT','PATCH','DELETE'].includes(n.name?.text))methods.push({method:n.name.text,...at(sf,n)});
   if(ts.isPropertyAccessExpression(n)&&['body','payload'].includes(n.expression.getText(sf)))fields.add(n.name.text);
   if(ts.isCallExpression(n)&&ts.isPropertyAccessExpression(n.expression)&&n.expression.name.text==='get'&&n.expression.expression.getText(sf).includes('searchParams')&&ts.isStringLiteral(n.arguments[0]))query.add(n.arguments[0].text);
   if(ts.isBinaryExpression(n)&&['===','!=='].includes(n.operatorToken.getText(sf))){for(const [left,right] of [[n.left,n.right],[n.right,n.left]])if(/(?:^|\.)action$/.test(left.getText(sf))&&ts.isStringLiteral(right))actions.add(right.text);}
   if(ts.isCaseClause(n)&&ts.isStringLiteral(n.expression))actions.add(n.expression.text);
   ts.forEachChild(n,apiVisit);
  }apiVisit(sf);apis.push({route:'/'+file.replace(/^app\//,'').replace(/\/route.ts$/,''),methods,fields:[...fields],query:[...query],actions:[...actions],auth:sf.text.includes('requireTool(')?'requireTool("freshwise")':sf.text.includes('getSessionUser(')?'getSessionUser + hasToolAccess':'需人工核對',idempotent:sf.text.includes('withExpenseMutation('),...at(sf,sf)});
 }
 if(file.startsWith('app/tools/freshwise/')&&file.endsWith('/page.tsx')){
  let title='';const match=sf.text.match(/title:\s*["']([^"']+)["']/);if(match)title=match[1];pages.push({route:'/'+file.replace(/^app\//,'').replace(/\(workspace\)\//,'').replace(/\/page.tsx$/,''),title,file});
 }
}
const data={date:'2026-12-13',sourceCommit:cp.execFileSync('git',['rev-parse','--short','HEAD'],{cwd:root,encoding:'utf8'}).trim(),database:'Tools',schemas:[...schemas.values()].sort((a,b)=>a.name.localeCompare(b.name)),types,indexes,apis:apis.sort((a,b)=>a.route.localeCompare(b.route)),pages,env:[...env].map(([name,sources])=>({name,sources})),package:JSON.parse(fs.readFileSync(root+'/package.json','utf8'))};
for(const s of data.schemas){s.fields=[...new Map(s.fields.map(f=>[f.name,f])).values()];s.observedWrites=[...new Map(s.observedWrites.map(f=>[f.name+'|'+f.operation+'|'+f.file,f])).values()];}

return data;
}
