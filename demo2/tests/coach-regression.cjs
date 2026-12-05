'use strict';
// Run: node demo2/tests/coach-regression.cjs
// Synthetic inputs only. Exercises and engine loaded from the actual demo. No browser, no clinical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const results=(function(html){

const script=html.slice(html.indexOf("<script>")+8,html.lastIndexOf("</script>"));
new Function(script);
const cat=script.slice(0,script.indexOf("function cardioChoice("));
const engine=script.slice(script.indexOf("const trainingMethods="),script.indexOf("function exerciseDose("));
const parser=script.slice(script.indexOf("function parseCoachGoals("),script.indexOf("function saveGoals("));
const feedback=script.slice(script.indexOf("function interpretFeedback("),script.indexOf("function commitFeedback("));
const harness=new Function(cat+"\nlet d={history:[],level:'regular'},gyms={test:{absent:[],present:[]}};function gymName(){return 'test'}function available(k){return (equipmentDeps[k]||[]).every(equipmentAvailable)&&!gyms.test.absent.includes(k)&&!(d.excluded||[]).includes(k)}\n"+engine+"\n"+parser+"\n"+feedback+"\nreturn {set(x,abs=[]){d=x;gyms.test.absent=abs},E,coachPrescription,cyclePhase,sportTemplate,sessionTemplate,sportType,weekKinds,parseCoachGoals,cardioProgress,coachScreenAllows,goalCap,muscleCredits,sessionKind,externalExposure,validExternalSport,safeAvailable,plannedSets,interpretFeedback,weeklyCounts,recentMuscles}");
const h=harness(),now=Date.UTC(2026,11,5,9),base={history:[],level:'regular'},p={focus:'sport',secondary:[],frequency:3,weeks:8,completed:0,id:'p',sports:'padel'};
let checks=0;function ok(x,m){if(!x)throw Error(m);checks++}
h.set(base);
ok(h.sportType(p)==='racket','racket');
ok(h.sportType({...p,sports:'padel et vtt'})==='general','multiple sports');
ok(h.sportType({...p,sports:'padel et vtt',sportPriority:'cycling'})==='cycling','manual discipline');
ok(h.cyclePhase(p).phase==='base','base');
ok(h.cyclePhase(p,9).phase==='build','mid');
ok(h.cyclePhase(p,21).phase==='review','review');
ok(h.weekKinds({...p,sportFrequency:3}).filter(x=>x==='fullA'||x==='fullB').length===2,'external frequency');
ok(h.parseCoachGoals('{"primary":"glutes","secondary":["legs","glutes"]}').join(',')==='glutes,legs','JSON');
ok(h.parseCoachGoals('fat,arms').length===0,'reject prose');
ok(h.parseCoachGoals('{"primary":"fat","secondary":["nonsense"]}').length===0,'reject invalid');
ok(!h.coachScreenAllows('review'),'screen');
h.set({...base,coachScreen:'review'});ok(!h.coachPrescription(60,p,now).valid,'blocked');
h.set(base);ok(h.sportTemplate(p,1,h.sessionTemplate(p,1)).includes('pal'),'racket exercise');
const x={id:1,type:'cycling',date:now-3600000,minutes:60,effort:'hard'};
h.set({...base,externalSports:[x]});let ex=h.externalExposure(now);
ok(ex.hard&&ex.muscles.has('quads')&&!ex.muscles.has('chest'),'cycling fatigue');
ok(!h.validExternalSport({...x,date:now+1},now),'future rejected');
ok(!h.validExternalSport({...x,minutes:0},now),'duration rejected');
ok(h.externalExposure(now+49*3600000).muscles.size===0,'expires');
ok(h.coachPrescription(60,{...p,completed:1},now).warnings.some(w=>w.includes('Activité sportive')),'warning');
h.set({...base,movementRestrictions:['knee']});ok(!h.safeAvailable('leg')&&!h.safeAvailable('bike')&&h.safeAvailable('press'),'knee restriction');
h.set({...base,movementRestrictions:['overhead']});ok(!h.safeAvailable('shoulder')&&!h.safeAvailable('lat')&&h.safeAvailable('leg'),'overhead restriction');
ok(!h.interpretFeedback('Aucune douleur, séance facile').pain,'negated pain');
ok(h.interpretFeedback('Pas de douleur au genou mais douleur épaule').pain,'mixed pain');
const log=(k,minutes,good=true,kind='endurance')=>({programId:'p',sessionKind:kind,end:now-72*3600000,start:now-73*3600000,logs:[{k,durationSeconds:minutes*60,feel:'normal'}],feedback:{difficulty:good?'normal':'hard',fatigue:good?'low':'high'}});
const q={...p,completed:12};
h.set({...base,history:[log('bike',40),log('walkmill',20),log('walkmill',20)]});
ok(h.cardioProgress(q,'walkmill',now,h.cyclePhase(q))===22,'modality progression');
ok(h.cardioProgress(q,'ergellip',now,h.cyclePhase(q))===20,'no transfer');
h.set({...base,history:[log('bike',40),log('bike',30,true,'recovery')]});
ok(h.cardioProgress(q,'bike',now,h.cyclePhase(q))===40,'recovery excluded');
h.set({...base,history:[log('bike',30,false)]});ok(h.cardioProgress(q,'bike',now,h.cyclePhase(q))===25,'reduce difficult');
h.set({...base,history:[log('bike',40),{...log('bike',50),partial:true}]});ok(h.cardioProgress(q,'bike',now,h.cyclePhase(q))===40,'partial ignored');
const strengthLog=(k,age,feel='easy')=>({programId:'p',end:now-age*3600000,start:now-age*3600000-600000,logs:[{k,reps:12,feel,date:now-age*3600000}],feedback:{difficulty:'easy',fatigue:'low'}});
h.set({...base,history:[strengthLog('hip',72),strengthLog('hip',96)]});
const gl={...p,focus:'glutes',sports:'',completed:12};
ok(h.plannedSets(gl,'hip',now)===3,'good sessions progress');
ok(h.plannedSets({...gl,completed:0},'hip',now)===2,'base conservative');
h.set({...base,history:[strengthLog('hip',5)]});ok(h.recentMuscles(now).has('glutes')&&h.weeklyCounts(now).glutes===1,'history exposure');
h.set(base);ok(h.weekKinds({...gl,frequency:3}).join(',')==='lowerA,upperA,lowerB','glute split');
ok(h.weekKinds({...gl,focus:'upper',frequency:3}).join(',')==='upperA,lowerA,upperB','upper split');
const conditions=[{},{history:[strengthLog('hip',5),strengthLog('press',12),strengthLog('row',80),strengthLog('leg',100)]},{movementRestrictions:['overhead'],painExcluded:['hip'],absent:['eq_treadmill','row','leg']},{externalSports:[x]}];
let cases=0,accepted=0,rejected=0;
const goals=['upper','balanced','glutes','sport','fat','muscle','strength','endurance','chest','back','arms','shoulders','core','legs','mobility','maintenance'];
for(const focus of goals)for(const secondary of [[],['endurance'],['glutes','upper'],['strength','fat'],['sport','core']])for(const frequency of [1,2,3,4,5,6,7])for(let slot=0;slot<frequency;slot++)for(const level of ['beginner','regular','advanced'])for(const mins of [20,45,90])for(const condition of conditions){
 const plan={focus,secondary:secondary.filter(k=>k!==focus),frequency,weeks:8,completed:4*frequency+slot,id:'p',sports:slot%2?'vélo':'padel',sportFrequency:slot%3};
 h.set({history:[],level,...condition},condition.absent||[]);
 const r=h.coachPrescription(mins,plan,now);cases++;
 if(h.weekKinds(plan).length!==frequency)throw Error('schedule length');
 if(r.valid){
 accepted++;if(!r.plan.length||new Set(r.plan).size!==r.plan.length||r.plan.some(k=>!h.E[k]||!h.safeAvailable(k)||r.details[k].sets<1)||Object.values(r.details).reduce((a,b)=>a+b.minutes,0)>mins)throw Error('invalid plan: '+JSON.stringify({plan,condition,r}));
 let sums={},counts=h.weeklyCounts(now);for(const k of r.plan)for(const [m,v] of Object.entries(h.muscleCredits(k)))sums[m]=(sums[m]||0)+v*r.details[k].sets;
 for(const [m,v] of Object.entries(sums))if(v>Math.max(0,h.goalCap(plan,m)-(counts[m]||0))+1e-8)throw Error('rolling cap');
 }else{rejected++;if(r.plan.length)throw Error('invalid with exercises')}
}
return {syntax:'OK',checks,cases,accepted,rejected};

})(html);
console.log(JSON.stringify(results,null,2));
