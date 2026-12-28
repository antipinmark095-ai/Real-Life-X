import {world,system} from "@minecraft/server";
import {ActionFormData,ModalFormData} from "@minecraft/server-ui";
const jobs=["Строитель","Фермер","Курьер","Шахтёр","Повар","Садовник","Рыбак","Лесник","Пекарь","Продавец"];
const get=(p,k,d)=>p.getDynamicProperty("rlx:"+k)??d;
const set=(p,k,v)=>p.setDynamicProperty("rlx:"+k,v);
async function phone(p){
if(!get(p,"name","")){const a=await new ModalFormData().title("Регистрация").textField("Имя персонажа","Имя").show(p);if(a.canceled)return;const n=String(a.formValues[0]).trim().slice(0,40);if(!n)return;set(p,"name",n);set(p,"money",500);}
const a=await new ActionFormData().title("Real Life X • 1.0").body("Баланс: "+get(p,"money",0)+" ₽").button("Паспорт").button("Работа").button("Получить зарплату").button("Магазин").button("Банк").show(p);
if(a.canceled)return;
if(a.selection===0){await new ActionFormData().title("Паспорт").body(get(p,"name","")+"\nРабота: "+get(p,"job","Нет")).button("Закрыть").show(p);}
if(a.selection===1){const f=new ActionFormData().title("Профессии");jobs.forEach(j=>f.button(j));const b=await f.show(p);if(!b.canceled)set(p,"job",jobs[b.selection]);}
if(a.selection===2){if(!get(p,"job",""))return p.sendMessage("Выбери профессию.");if(Date.now()-get(p,"lastPay",0)<600000)return p.sendMessage("Зарплата доступна раз в 10 минут.");set(p,"lastPay",Date.now());set(p,"money",get(p,"money",0)+100);p.sendMessage("+100 ₽");}
if(a.selection===3){const goods=[["Хлеб","bread",20],["Яблоко","apple",15],["Кровать","white_bed",100],["Кожаная куртка","leather_chestplate",150]];const f=new ActionFormData().title("Магазин");goods.forEach(g=>f.button(g[0]+" — "+g[2]+" ₽"));const b=await f.show(p);if(b.canceled)return;const g=goods[b.selection];if(get(p,"money",0)<g[2])return p.sendMessage("Недостаточно денег.");try{p.runCommand("give @s "+g[1]+" 1");set(p,"money",get(p,"money",0)-g[2]);}catch{p.sendMessage("Не удалось выдать товар.");}}
if(a.selection===4){await new ActionFormData().title("Банк").body("Баланс: "+get(p,"money",0)+" ₽").button("Закрыть").show(p);}
}
world.afterEvents.itemUse.subscribe(e=>{if(e.itemStack.typeId==="minecraft:compass")system.run(()=>phone(e.source).catch(()=>e.source.sendMessage("Открой телефон ещё раз.")));});
world.afterEvents.playerSpawn.subscribe(e=>{if(e.initialSpawn&&!get(e.player,"welcome",false)){system.run(()=>{try{e.player.runCommand("give @s compass 1");set(e.player,"welcome",true);e.player.sendMessage("Real Life X: используй компас как телефон.");}catch{}});}});
