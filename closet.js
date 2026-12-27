// One entry per item. To add something: put its photo in img/, copy a line, change the values.
// slot: top | bottom | layer. A top with layer:1 can also be worn open over another top.
// loud: 0 plain, 1 stripes or checks, 2 big print. dress: 1 gym/home, 2 casual, 3 smart casual, 4 smart.
// warm: 1 light, 2 medium, 3 heavy. cut: cropped, slim, regular, relaxed. rise: high or mid.
window.SECTIONS = ["T-shirts", "Sleeveless", "Shirts and knits", "Kurtas", "Layers", "Trousers", "Shorts", "Shoes"];
window.CLOSET = [
  { id:"court-tee", name:"Court tee", section:"T-shirts", slot:"top", colour:"Green", loud:0, dress:2, warm:1, cut:"relaxed", img:8, back:9, note:"Tennis print on the back" },
  { id:"aisamd-tee", name:"AISaMD tee", section:"T-shirts", slot:"top", colour:"Black", loud:1, dress:2, warm:1, cut:"regular", img:10, back:11, note:"Workshop tee, print on the back" },
  { id:"black-tee", name:"Black tee", section:"T-shirts", slot:"top", colour:"Black", loud:0, dress:2, warm:1, cut:"regular", img:12 },
  { id:"charcoal-tee", name:"Charcoal tee", section:"T-shirts", slot:"top", colour:"Charcoal", loud:0, dress:2, warm:1, cut:"regular", img:16 },
  { id:"new-start-tee", name:"New start tee", section:"T-shirts", slot:"top", colour:"Black", loud:2, dress:2, warm:1, cut:"relaxed", img:20, note:"Japanese graphic in red and white" },
  { id:"cherry-tomato-tee", name:"Cherry tomato tee", section:"T-shirts", slot:"top", colour:"Cream", loud:2, dress:2, warm:1, cut:"relaxed", img:28 },
  { id:"mustang-tee", name:"Mustang tee", section:"T-shirts", slot:"top", colour:"Black", loud:2, dress:2, warm:1, cut:"regular", img:30 },
  { id:"white-tee", name:"White tee", section:"T-shirts", slot:"top", colour:"White", loud:0, dress:2, warm:1, cut:"regular", img:36 },
  { id:"true-religion-tee", name:"True Religion tee", section:"T-shirts", slot:"top", colour:"White", loud:2, dress:2, warm:1, cut:"regular", img:38 },
  { id:"dur-reh-tee", name:"Dur reh tee", section:"T-shirts", slot:"top", colour:"White", loud:1, dress:2, warm:1, cut:"relaxed", img:40 },
  { id:"vilab-tee", name:"ViLab tee", section:"T-shirts", slot:"top", colour:"Black", loud:2, dress:2, warm:1, cut:"relaxed", img:42, back:43, note:"Khon Kaen vision lab" },

  { id:"grey-cutoff", name:"Grey cut-off", section:"Sleeveless", slot:"top", colour:"Grey", loud:0, dress:1, warm:1, cut:"cropped", img:14, note:"Heavy cotton, raw hem" },
  { id:"twilight-tank", name:"Twilight Cars tank", section:"Sleeveless", slot:"top", colour:"Charcoal", loud:1, dress:1, warm:1, cut:"relaxed", img:34, back:35 },
  { id:"white-vest", name:"White vest", section:"Sleeveless", slot:"top", colour:"White", loud:0, dress:1, warm:1, cut:"slim", img:501 },
  { id:"black-vest", name:"Black vest", section:"Sleeveless", slot:"top", colour:"Black", loud:0, dress:1, warm:1, cut:"slim", img:502 },
  { id:"off-white-vest", name:"Off-white vest", section:"Sleeveless", slot:"top", colour:"White", loud:0, dress:1, warm:1, cut:"slim", img:503 },

  { id:"blue-stripe-crop", name:"Blue striped crop shirt", section:"Shirts and knits", slot:"top", layer:1, colour:"Blue", loud:1, dress:3, warm:1, cut:"cropped", img:22 },
  { id:"fine-stripe-shirt", name:"Fine striped shirt", section:"Shirts and knits", slot:"top", layer:1, colour:"Light blue", loud:1, dress:3, warm:1, cut:"regular", img:44 },
  { id:"gingham-shirt", name:"Gingham shirt", section:"Shirts and knits", slot:"top", layer:1, colour:"Black", loud:1, dress:3, warm:1, cut:"regular", img:46 },
  { id:"grey-stripe-shirt", name:"Grey striped shirt", section:"Shirts and knits", slot:"top", layer:1, colour:"Grey", loud:1, dress:3, warm:1, cut:"regular", img:51 },
  { id:"red-check-shirt", name:"Red checked shirt", section:"Shirts and knits", slot:"top", layer:1, colour:"Red", loud:1, dress:2, warm:1, cut:"regular", img:53 },
  { id:"black-shirt", name:"Black shirt", section:"Shirts and knits", slot:"top", layer:1, colour:"Black", loud:0, dress:4, warm:2, cut:"regular", img:32 },
  { id:"green-rib-knit", name:"Green ribbed knit", section:"Shirts and knits", slot:"top", colour:"Green", loud:0, dress:4, warm:3, cut:"slim", img:26 },

  { id:"om-kurta", name:"Om print kurta", section:"Kurtas", slot:"top", colour:"White", loud:2, dress:2, warm:1, cut:"relaxed", festive:1, img:18 },
  { id:"maroon-kurta", name:"Plum half kurta", section:"Kurtas", slot:"top", colour:"Plum", loud:0, dress:3, warm:1, cut:"regular", festive:1, img:24 },
  { id:"black-kurta", name:"Black half kurta", section:"Kurtas", slot:"top", colour:"Black", loud:0, dress:3, warm:1, cut:"regular", festive:1, img:55, note:"Printed cuffs and collar lining" },

  { id:"kimono", name:"Black kimono", section:"Layers", slot:"layer", colour:"Black", loud:0, dress:3, warm:1, cut:"relaxed", festive:1, img:59 },
  { id:"flannel", name:"Checked flannel", section:"Layers", slot:"layer", colour:"Black", loud:1, dress:2, warm:3, cut:"relaxed", img:61, note:"Raw edges, chest pockets" },
  { id:"brown-jacket", name:"Brown leather-look jacket", section:"Layers", slot:"layer", colour:"Brown", loud:0, dress:3, warm:3, cut:"cropped", img:63 },

  { id:"pleated-trousers", name:"Black pleated trousers", section:"Trousers", slot:"bottom", colour:"Black", loud:0, dress:4, warm:1, cut:"regular", rise:"high", img:57 },
  { id:"black-sweats", name:"Black wide sweatpants", section:"Trousers", slot:"bottom", colour:"Black", loud:0, dress:2, warm:2, cut:"relaxed", rise:"high", img:75 },
  { id:"light-jeans", name:"Light wash jeans", section:"Trousers", slot:"bottom", colour:"Light blue", loud:0, dress:2, warm:2, cut:"relaxed", rise:"mid", img:67, back:68 },
  { id:"indigo-jeans", name:"Indigo jeans", section:"Trousers", slot:"bottom", colour:"Indigo", loud:0, dress:3, warm:2, cut:"regular", rise:"mid", img:69 },
  { id:"grey-jeans", name:"Grey jeans", section:"Trousers", slot:"bottom", colour:"Grey", loud:0, dress:3, warm:2, cut:"regular", rise:"mid", img:72 },

  { id:"denim-shorts", name:"Long denim shorts", section:"Shorts", slot:"bottom", colour:"Blue", loud:0, dress:2, warm:1, cut:"relaxed", rise:"mid", img:65 },
  { id:"black-shorts", name:"Black shorts", section:"Shorts", slot:"bottom", colour:"Black", loud:0, dress:1, warm:1, cut:"regular", rise:"mid", img:48 }
];
