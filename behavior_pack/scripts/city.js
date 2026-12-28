import {system} from "@minecraft/server";
export const sites=[["Мэрия",8,8,"quartz_block"],["Банк",32,8,"stone_bricks"],["Магазин",8,32,"bricks"],["Почта",32,32,"sandstone"],["Парк",56,8,"grass_block"],["Жилой дом",56,32,"oak_planks"]];
const wait=()=>new Promise(resolve=>system.runTimeout(resolve,20));
export async function buildCity(p){const l=p.location,d=p.dimension;const X=Math.floor(l.x)+8,Z=Math.floor(l.z)+8,Y=Math.min(280,Math.max(100,Math.floor(l.y)+18));const run=s=>d.runCommand(s);
for(let dx=0;dx<76;dx+=16){for(let dz=0;dz<52;dz+=16){p.teleport({x:X+dx+0.5,y:Y+3,z:Z+dz+0.5});await wait();run(`fill ${X+dx} ${Y} ${Z+dz} ${X+Math.min(dx+15,75)} ${Y} ${Z+Math.min(dz+15,51)} smooth_stone`);}}
for(const [name,dx,dz,mat] of sites){const a=X+dx,b=Z+dz;p.teleport({x:a,y:Y+3,z:b});await wait();run(`fill ${a} ${Y+1} ${b} ${a+11} ${Y+6} ${b+11} ${mat} hollow`);run(`fill ${a+5} ${Y+1} ${b} ${a+6} ${Y+2} ${b} air`);run(`fill ${a+2} ${Y+3} ${b} ${a+3} ${Y+4} ${b} glass`);run(`setblock ${a+5} ${Y+5} ${b+5} sea_lantern`);try{d.spawnEntity("minecraft:villager_v2",{x:a+5.5,y:Y+1,z:b+6.5}).nameTag=name+" • Сотрудник";}catch{}}
return {x:X,y:Y+1,z:Z,dimension:d.id};}
