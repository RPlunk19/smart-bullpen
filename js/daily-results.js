"use strict";
const DailyResults=(()=>{
const commandGames=["crate","robot","duel","sniper","atbats"];
function collect(C,T,p,coach,date,today=C.day()){
const plans=coach.plans.filter(a=>a.player===p.id&&a.date===date),rows=(p.coachSessions||[]).filter(s=>s.date===date),entry=p.development?.days?.[date]?.types||[],quiz=p.pitchingIQ?.days?.[date]||null;
const statuses=plans.map(a=>({plan:a,status:a.type==="training"?T.adherence(p,a,today).status:a.resolution==="excused"?"Excused":a.resolution==="rescheduled"?"Rescheduled":a.type==="rest"?quiz&&entry.includes("rest")?"Completed":quiz?"Quiz complete — rest unconfirmed":"Pending":a.type==="recovery"?entry.includes("recovery")?"Completed":"Pending":a.type==="away"?entry.includes("away")?"Completed":"Pending":"Not tracked"}));
const eligible=statuses.filter(x=>["training","rest","recovery"].includes(x.plan.type)&&!["Excused","Rescheduled"].includes(x.status));
const completed=eligible.length>0&&eligible.every(x=>x.status==="Completed");
const command=rows.filter(s=>commandGames.includes(s.game)),aggregate=C.aggregate(command),velocity=rows.flatMap(s=>s.game==="velo"?(s.velocityData?.throws||[]).map(t=>({game:s.game,ball:t.oz,mph:t.mph,drill:t.drill,surface:t.surface,effort:t.effort,provisional:s.provisional,assignmentId:s.assignmentId})):s.game==="disc"?(s.discData?.throws||[]).map(t=>({game:s.game,ball:t.implement,mph:t.mph,drill:t.protocol?.drill,surface:t.protocol?.surface,effort:"Controlled",provisional:s.provisional,assignmentId:s.assignmentId})):[]);
const arcadeIQ=(p.baseballIQ?.rounds||[]).filter(r=>r.date===date);
return {plans,statuses,eligible:eligible.length>0,completed,rows,command,aggregate,velocity,quiz,arcadeIQ,entry};
}
function summary(r,Q){const out=[],rate=(x)=>x.value===null?"—":Math.round(x.value*100)+"% ("+x.denominator+" pitches)";if(r.command.length)out.push("Command: "+rate(r.aggregate.exact)+" exact · "+rate(r.aggregate.strikes)+" strikes");const measured=r.velocity.filter(t=>Number.isFinite(t.mph));if(r.velocity.length)out.push("Velocity: "+measured.length+"/"+r.velocity.length+" measured"+(measured.length?" · top "+Math.max(...measured.map(t=>t.mph))+" mph":""));if(r.quiz)out.push("Pitching IQ: "+r.quiz.answers.filter(a=>a.correct).length+"/5"+(Q.timed(r.quiz)?" · "+Q.total(r.quiz)+" pts":""));if(r.arcadeIQ.length)out.push("Baseball IQ: "+r.arcadeIQ.length+" round(s)");if(r.entry.includes("recovery"))out.push("Recovery logged");if(r.entry.includes("rest"))out.push("Rest confirmed");if(r.rows.some(s=>s.provisional))out.push("Includes unfinished throw records");return out.length?out.join(" | "):"No saved result";}
return {collect,summary};
})();