from PIL import Image,ImageDraw
from pathlib import Path
out=Path("resource_pack/textures/items");out.mkdir(parents=True,exist_ok=True)
for i,id in enumerate(["phone","passport","card","city_map","work_badge","wallet","chair","table","lamp","sofa"]):
 im=Image.new("RGBA",(32,32));d=ImageDraw.Draw(im)
 d.rounded_rectangle((5,3,26,28),radius=3,fill=["#334155","#991b1b","#2563eb","#16a34a","#eab308","#92400e","#b45309","#a16207","#facc15","#0891b2"][i],outline="#172033",width=2)
 if i==0:
  d.rectangle((8,7,23,23),fill="#8dd9ff");d.rectangle((13,25,18,26),fill="white")
 elif i==3:
  d.rectangle((8,7,23,24),fill="#b7e4a0");d.line((8,15,23,15),fill="white",width=3);d.line((15,7,15,24),fill="white",width=3)
 elif i<6:
  d.rectangle((9,9,15,15),fill="#f8e0b0");d.line((9,19,22,19),fill="white",width=2)
 else:
  d.rectangle((8,10,23,18),outline="white");d.line((9,18,9,25),fill="white",width=2);d.line((22,18,22,25),fill="white",width=2)
 im.save(out/("rlx_"+id+".png"))

for i,id in enumerate(["key","ticket","parcel","watch","tablet","radio"]):
 im=Image.new("RGBA",(32,32));d=ImageDraw.Draw(im)
 d.rounded_rectangle((5,5,26,26),radius=3,fill=["#d9a520","#f4e3b2","#ad7848","#40536b","#2563eb","#334155"][i],outline="#171717",width=2)
 d.rectangle((9,9,22,17),fill="#d8efff");d.line((10,21,21,21),fill="#ffffff",width=2)
 im.save(out/("rlx_"+id+".png"))
