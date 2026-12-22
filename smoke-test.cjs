const fs=require("node:fs");
const vm=require("node:vm");
const assert=require("node:assert/strict");
const elements=new Map();
const values={rps:"2",tokens:"300",throughput:"250",head:"25",gpus:"1",hours:"720",price:"200",qsearch:"",qtopic:"",gsearch:""};
function element(id){
 if(!elements.has(id))elements.set(id,{value:values[id]||"",innerHTML:"",textContent:""});
 return elements.get(id);
}
const context=vm.createContext({
 document:{getElementById:element,querySelector:()=>null,addEventListener:()=>{}},
 window:{addEventListener:()=>{},scrollTo:()=>{}},
 location:{hash:""},localStorage:{getItem:()=>null,setItem:()=>{}},console
});
for(const file of ["content.js","practice.js","deepdives.js","playbook.js","specialties.js","prerequisites.js","app.js"]){
 vm.runInContext(fs.readFileSync(file,"utf8"),context,{filename:file});
}
const run=s=>vm.runInContext(s,context);
assert.equal(run("lessons.length"),24);
assert.equal(run("allQuestions().length"),117);
assert.equal(run("prerequisites.every(p=>p.qa.length===3 && p.refs.every(k=>sources[k]) && p.check && p.flow)"),true);
assert.equal(run("lessons.every(l=>checks[l.id] && flows[l.id] && extra[l.id] && l.refs.every(k=>sources[k]))"),true);
for(const route of ["overview","prerequisites","diagnostic","lessons","questions","cases","quiz","mock","calculator","resources","plan","playbook",...run("lessons.map(l=>'lesson/'+l.id)"),...run("prerequisites.map(p=>'pre/'+p.id)")]){
 context.location.hash="#"+route;
 run("render()");
 assert.ok(element("app").innerHTML.includes("InfraAtlas"),"Missing shell: "+route);
 assert.ok(element("app").innerHTML.includes('aria-label="Go back"'),"Missing Back button: "+route);
}
context.location.hash="#lesson/example";
run("backToPrevious()");
assert.equal(context.location.hash,"overview");
context.location.hash="#calculator";
run("render()");
assert.ok(element("calcresult").innerHTML.includes("432,000")||element("calcresult").innerHTML.includes("4,32,000"));
element("throughput").value="0";
run("calculate()");
assert.ok(element("calcresult").innerHTML.includes("Enter nonnegative"));
console.log("Passed: 51 routes, curriculum references, and capacity calculations.");
