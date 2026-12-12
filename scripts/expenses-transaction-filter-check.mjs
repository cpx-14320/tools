import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const source=fs.readFileSync('app/tools/expenses/(workspace)/transactions/transactions-view.tsx','utf8');
const ast=ts.createSourceFile('transactions-view.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
let callback;
function visit(node){if((ts.isJsxOpeningElement(node)||ts.isJsxSelfClosingElement(node))&&node.tagName.getText(ast)==='SegmentedControl'){
 const attrs=node.attributes.properties.filter(ts.isJsxAttribute);
 if(attrs.some(a=>a.name.getText(ast)==='value'&&a.initializer?.expression?.getText(ast)==='kind'))callback=attrs.find(a=>a.name.getText(ast)==='onChange').initializer.expression.getText(ast);
}ts.forEachChild(node,visit);}visit(ast);assert.ok(callback);
let passed=0;
for(const [current,next,selected,expected] of [['支出','收入',['expense'],[]],['收入','支出',['income'],[]],['收入','收入',['income'],['income']],['支出','收入',[],[]]]){
 const state={kind:current,filters:selected,query:'咖啡',minAmount:'50'};
 const context={kind:current,setKind:value=>{state.kind=value;},setCategoryFilters:value=>{state.filters=value;},exports:{}};
 const js=ts.transpileModule(`exports.onChange = ${callback}`,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 vm.runInNewContext(js,context);context.exports.onChange(next);
 assert.equal(state.kind,next);assert.equal(JSON.stringify(state.filters),JSON.stringify(expected));assert.equal(state.query,'咖啡');assert.equal(state.minAmount,'50');passed++;
}
console.log(`PASS: ${passed} transaction kind/category filter cases; executes the actual tab callback, no database access`);
