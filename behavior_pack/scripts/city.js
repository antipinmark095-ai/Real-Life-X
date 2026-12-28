export const sites=[["Мэрия",8,8,"quartz_block"],["Банк",32,8,"stone_bricks"],["Магазин",8,32,"bricks"],["Почта",32,32,"sandstone"],["Парк",56,8,"grass_block"],["Жилой дом",56,32,"planks"]];
export function buildCity(p){
const {x,y,z}=p.location;const X=Math.floor(x)+8,Y=Math.floor(y)-1,Z=Math.floor(z)+8;const d=p.dimension;
if(Y< -50||Y>280)throw Error("Высота");
const run=s=>d.runCommand(s);
run(`fill ${X} ${Y} ${Z} ${X+75} ${Y} ${Z+51} smooth_stone`);
for(const offset of [0,24,48,72])run(`fill ${X+offset} ${Y} ${Z} ${X+offset+3} ${Y} ${Z+51} black_concrete`);
for(const offset of [0,24,48])run(`fill ${X} ${Y} ${Z+offset} ${X+75} ${Y} ${Z+offset+3} black_concrete`);
for(const [name,dx,dz,mat] of sites){const a=X+dx,b=Z+dz;run(`fill ${a} ${Y+1} ${b} ${a+11} ${Y+6} ${b+11} ${mat==="planks"?"oak_planks":mat} hollow`);run(`fill ${a+5} ${Y+1} ${b} ${a+6} ${Y+2} ${b} air`);run(`fill ${a+2} ${Y+3} ${b} ${a+3} ${Y+4} ${b} glass`);run(`setblock ${a+3} ${Y+1} ${b+4} oak_stairs`);run(`setblock ${a+5} ${Y+1} ${b+4} oak_fence`);run(`setblock ${a+5} ${Y+2} ${b+4} oak_pressure_plate`);run(`setblock ${a+5} ${Y+5} ${b+5} sea_lantern`);const npc=d.spawnEntity("minecraft:villager_v2",{x:a+5.5,y:Y+1,z:b+6.5});npc.nameTag=name+" • Сотрудник";}
return {x:X,y:Y+1,z:Z,dimension:d.id};
}