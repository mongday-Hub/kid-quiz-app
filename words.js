"use strict";

const RAW_CATEGORIES = [
  {
    id: "pets", name: "สัตว์เลี้ยง", icon: "🐶", sticker: "🐾",
    bg: "linear-gradient(145deg,#ffe1a3,#ffb3c7)", colors: ["#ffd79c","#ff91aa"],
    data: `
dog|สุนัข
cat|แมว
puppy|ลูกสุนัข
kitten|ลูกแมว
rabbit|กระต่าย
hamster|แฮมสเตอร์
guinea pig|หนูตะเภา
mouse|หนู
rat|หนูแรท
gerbil|หนูเจอร์บิล
ferret|เฟอร์เร็ต
hedgehog|เม่นแคระ
chinchilla|ชินชิลลา
sugar glider|ชูการ์ไกลเดอร์
parrot|นกแก้ว
budgie|นกหงส์หยก
cockatiel|นกค็อกคาเทล
canary|นกคีรีบูน
finch|นกฟินช์
lovebird|นกเลิฟเบิร์ด
macaw|นกมาคอว์
cockatoo|นกกระตั้ว
pigeon|นกพิราบ
dove|นกเขา
goldfish|ปลาทอง
betta fish|ปลากัด
guppy|ปลาหางนกยูง
koi|ปลาคาร์ป
angelfish|ปลาเทวดา
clownfish|ปลาการ์ตูน
turtle|เต่าน้ำ
tortoise|เต่าบก
gecko|ตุ๊กแก
lizard|กิ้งก่า
bearded dragon|กิ้งก่าหนวด
iguana|อีกัวนา
snake|งู
corn snake|งูคอร์น
frog|กบ
tree frog|กบต้นไม้
axolotl|แอกโซลอเติล
hermit crab|ปูเสฉวน
crab|ปู
shrimp|กุ้ง
snail|หอยทาก
tarantula|แมงมุมทารันทูลา
stick insect|แมลงกิ่งไม้
pony|ม้าแคระ
horse|ม้า
miniature pig|หมูแคระ
`
  },
  {
    id: "wild", name: "สัตว์ป่า", icon: "🦁", sticker: "🌿",
    bg: "linear-gradient(145deg,#c7f1a8,#79d69e)", colors: ["#c5ed98","#5fc588"],
    data: `
lion|สิงโต
tiger|เสือ
elephant|ช้าง
giraffe|ยีราฟ
zebra|ม้าลาย
monkey|ลิง
gorilla|กอริลลา
chimpanzee|ชิมแปนซี
orangutan|อุรังอุตัง
panda|แพนด้า
koala|โคอาลา
kangaroo|จิงโจ้
wolf|หมาป่า
fox|สุนัขจิ้งจอก
bear|หมี
polar bear|หมีขั้วโลก
panda bear|หมีแพนด้า
deer|กวาง
moose|มูส
reindeer|กวางเรนเดียร์
elk|เอลก์
rhinoceros|แรด
hippopotamus|ฮิปโปโปเตมัส
crocodile|จระเข้
alligator|แอลลิเกเตอร์
camel|อูฐ
dromedary|อูฐหนอกเดียว
leopard|เสือดาว
cheetah|เสือชีตาห์
jaguar|เสือจากัวร์
hyena|ไฮยีนา
meerkat|เมียร์แคต
squirrel|กระรอก
beaver|บีเวอร์
otter|นาก
badger|แบดเจอร์
skunk|สกังก์
raccoon|แรคคูน
sloth|สลอธ
armadillo|อาร์มาดิลโล
anteater|ตัวกินมด
porcupine|เม่น
bison|ไบซัน
buffalo|ควายป่า
wild boar|หมูป่า
lynx|ลิงซ์
cougar|คูการ์
puma|พูมา
bat|ค้างคาว
platypus|ตุ่นปากเป็ด
`
  },
  {
    id: "sea", name: "สัตว์น้ำ", icon: "🐬", sticker: "🫧",
    bg: "linear-gradient(145deg,#a9eaff,#68c9f1)", colors: ["#9deaff","#48b9e8"],
    data: `
dolphin|โลมา
whale|วาฬ
blue whale|วาฬสีน้ำเงิน
killer whale|วาฬเพชฌฆาต
shark|ฉลาม
great white shark|ฉลามขาว
hammerhead shark|ฉลามหัวค้อน
octopus|ปลาหมึกยักษ์
squid|ปลาหมึก
jellyfish|แมงกะพรุน
starfish|ปลาดาว
seahorse|ม้าน้ำ
sea turtle|เต่าทะเล
seal|แมวน้ำ
sea lion|สิงโตทะเล
walrus|วอลรัส
manatee|แมนนาที
dugong|พะยูน
stingray|ปลากระเบน
manta ray|ปลากระเบนราหู
eel|ปลาไหล
moray eel|ปลาไหลมอเรย์
sardine|ปลาซาร์ดีน
salmon|ปลาแซลมอน
tuna|ปลาทูน่า
swordfish|ปลากระโทงดาบ
pufferfish|ปลาปักเป้า
puffer fish|ปลาปักเป้า
swordfish|ปลาดาบ
anchovy|ปลาแอนโชวี
mackerel|ปลาทู
sea bass|ปลากะพง
cod|ปลาค็อด
herring|ปลาแฮร์ริง
flounder|ปลาลิ้นหมา
halibut|ปลาฮาลิบัต
parrotfish|ปลานกแก้ว
lionfish|ปลาสิงโต
prawn|กุ้งทะเล
lobster|กุ้งมังกร
crayfish|กุ้งเครย์ฟิช
oyster|หอยนางรม
clam|หอยกาบ
mussel|หอยแมลงภู่
scallop|หอยเชลล์
sea urchin|เม่นทะเล
coral|ปะการัง
sponge|ฟองน้ำทะเล
sea anemone|ดอกไม้ทะเล
plankton|แพลงก์ตอน
`
  },
  {
    id: "farm", name: "สัตว์ในฟาร์ม", icon: "🐮", sticker: "🌾",
    bg: "linear-gradient(145deg,#ffe6a4,#f8bc67)", colors: ["#ffe7a2","#ffae63"],
    data: `
cow|วัว
calf|ลูกวัว
bull|วัวตัวผู้
dairy cow|วัวนม
sheep|แกะ
lamb|ลูกแกะ
ram|แกะตัวผู้
goat|แพะ
kid goat|ลูกแพะ
pig|หมู
piglet|ลูกหมู
boar|หมูตัวผู้
horse|ม้า
foal|ลูกม้า
pony|ม้าแคระ
donkey|ลา
mule|ล่อ
chicken|ไก่
hen|แม่ไก่
rooster|ไก่ตัวผู้
chick|ลูกไก่
duck|เป็ด
duckling|ลูกเป็ด
goose|ห่าน
gosling|ลูกห่าน
turkey|ไก่งวง
turkey poult|ลูกไก่งวง
rabbit|กระต่าย
farm dog|สุนัขเฝ้าฟาร์ม
barn cat|แมวโรงนา
llama|ลามะ
alpaca|อัลปากา
water buffalo|ควาย
ox|วัวตัวผู้
yak|จามรี
camel|อูฐ
pigeon|นกพิราบ
quail|นกกระทา
guinea fowl|ไก่ต๊อก
peacock|นกยูง
pheasant|ไก่ฟ้า
bee|ผึ้ง
silkworm|หนอนไหม
earthworm|ไส้เดือน
barn owl|นกแสก
farm mouse|หนูนา
farm rat|หนูในฟาร์ม
shepherd dog|สุนัขเลี้ยงแกะ
farm cat|แมวฟาร์ม
farm horse|ม้าฟาร์ม
`
  },
  {
    id: "birds", name: "นก", icon: "🦜", sticker: "🪶",
    bg: "linear-gradient(145deg,#e7c7ff,#a8c8ff)", colors: ["#e2c2ff","#86b8f7"],
    data: `
eagle|นกอินทรี
bald eagle|อินทรีหัวขาว
owl|นกฮูก
barn owl|นกแสก
snowy owl|นกเค้าแมวหิมะ
parrot|นกแก้ว
macaw|นกมาคอว์
cockatoo|นกกระตั้ว
peacock|นกยูง
flamingo|นกฟลามิงโก
penguin|เพนกวิน
ostrich|นกกระจอกเทศ
emu|นกอีมู
kiwi|นกกีวี
swan|หงส์
duck|เป็ด
goose|ห่าน
chicken|ไก่
rooster|ไก่ตัวผู้
hen|แม่ไก่
pigeon|นกพิราบ
dove|นกเขา
crow|อีกา
raven|นกเรเวน
magpie|นกกางเขน
sparrow|นกกระจอก
robin|นกโรบิน
bluebird|นกบลูเบิร์ด
cardinal|นกคาร์ดินัล
canary|นกคีรีบูน
finch|นกฟินช์
hummingbird|นกฮัมมิงเบิร์ด
woodpecker|นกหัวขวาน
kingfisher|นกกระเต็น
toucan|นกทูแคน
pelican|นกกระทุง
seagull|นกนางนวล
albatross|นกอัลบาทรอส
heron|นกกระสา
stork|นกกระสาขาว
crane|นกกระเรียน
vulture|นกแร้ง
falcon|เหยี่ยวฟอลคอน
hawk|เหยี่ยว
partridge|นกกระทา
quail|นกคุ่ม
swallow|นกนางแอ่น
cuckoo|นกกาเหว่า
nightingale|นกไนติงเกล
bird|นก
`
  },
  {
    id: "bugs", name: "แมลงและสัตว์ตัวเล็ก", icon: "🦋", sticker: "🌼",
    bg: "linear-gradient(145deg,#ffd4ec,#c9b4ff)", colors: ["#ffd3ec","#a88afa"],
    data: `
butterfly|ผีเสื้อ
moth|ผีเสื้อกลางคืน
bee|ผึ้ง
honeybee|ผึ้งน้ำหวาน
bumblebee|ผึ้งภู่
wasp|ตัวต่อ
ant|มด
fire ant|มดคันไฟ
termite|ปลวก
beetle|ด้วง
ladybug|เต่าทอง
ladybird|เต่าทอง
firefly|หิ่งห้อย
dragonfly|แมลงปอ
damselfly|แมลงปอเข็ม
grasshopper|ตั๊กแตน
cricket|จิ้งหรีด
locust|ตั๊กแตนฝูง
cicada|จักจั่น
mosquito|ยุง
fly|แมลงวัน
housefly|แมลงวันบ้าน
fruit fly|แมลงหวี่
flea|หมัด
louse|เหา
cockroach|แมลงสาบ
praying mantis|ตั๊กแตนตำข้าว
stick insect|แมลงกิ่งไม้
leaf insect|แมลงใบไม้
caterpillar|หนอนผีเสื้อ
worm|หนอน
earthworm|ไส้เดือน
spider|แมงมุม
tarantula|แมงมุมทารันทูลา
scorpion|แมงป่อง
tick|เห็บ
mite|ไร
centipede|ตะขาบ
millipede|กิ้งกือ
snail|หอยทาก
slug|ทาก
crab|ปู
hermit crab|ปูเสฉวน
shrimp|กุ้ง
woodlouse|กุ้งบก
pill bug|กุ้งบกกลม
leech|ปลิง
silkworm|หนอนไหม
snail shell|เปลือกหอยทาก
ladybird beetle|ด้วงเต่าทอง
`
  },
  {
    id: "kitchen", name: "ของใช้ในครัว", icon: "🍳", sticker: "🥄",
    bg: "linear-gradient(145deg,#ffe5a8,#ffbd86)", colors: ["#ffe7a5","#ff9c75"],
    data: `
plate|จาน
bowl|ชาม
cup|ถ้วย
mug|แก้วมัค
glass|แก้วน้ำ
spoon|ช้อน
fork|ส้อม
knife|มีด
chopsticks|ตะเกียบ
ladle|ทัพพี
spatula|ตะหลิว
whisk|ตะกร้อมือ
pot|หม้อ
pan|กระทะ
frying pan|กระทะทอด
saucepan|หม้อด้าม
kettle|กาต้มน้ำ
teapot|กาน้ำชา
rice cooker|หม้อหุงข้าว
blender|เครื่องปั่น
toaster|เครื่องปิ้งขนมปัง
oven|เตาอบ
microwave|ไมโครเวฟ
stove|เตา
refrigerator|ตู้เย็น
freezer|ช่องแช่แข็ง
sink|อ่างล้างจาน
faucet|ก๊อกน้ำ
sponge|ฟองน้ำ
dish towel|ผ้าเช็ดจาน
apron|ผ้ากันเปื้อน
cutting board|เขียง
strainer|กระชอน
colander|ตะแกรงกรอง
measuring cup|ถ้วยตวง
measuring spoon|ช้อนตวง
can opener|ที่เปิดกระป๋อง
bottle opener|ที่เปิดขวด
lunch box|กล่องข้าว
kitchen scale|เครื่องชั่งครัว
`
  },
  {
    id: "bedroom", name: "สิ่งของในห้องนอน", icon: "🛏️", sticker: "🌙",
    bg: "linear-gradient(145deg,#d9ceff,#a9c5ff)", colors: ["#d9ccff","#88aaf8"],
    data: `
bed|เตียง
pillow|หมอน
blanket|ผ้าห่ม
sheet|ผ้าปูที่นอน
mattress|ที่นอน
bedside table|โต๊ะข้างเตียง
lamp|โคมไฟ
alarm clock|นาฬิกาปลุก
wardrobe|ตู้เสื้อผ้า
closet|ตู้เสื้อผ้า
drawer|ลิ้นชัก
dresser|โต๊ะเครื่องแป้ง
mirror|กระจก
curtain|ผ้าม่าน
window|หน้าต่าง
door|ประตู
rug|พรม
carpet|พรมผืนใหญ่
bookshelf|ชั้นหนังสือ
book|หนังสือ
toy|ของเล่น
teddy bear|ตุ๊กตาหมี
doll|ตุ๊กตา
pajamas|ชุดนอน
slippers|รองเท้าแตะ
hanger|ไม้แขวนเสื้อ
laundry basket|ตะกร้าผ้า
fan|พัดลม
air conditioner|เครื่องปรับอากาศ
night-light|ไฟกลางคืน
`
  },
  {
    id: "travel", name: "สิ่งของสำหรับเดินทาง", icon: "🧳", sticker: "✈️",
    bg: "linear-gradient(145deg,#b8f0dc,#75d9c8)", colors: ["#aef0dd","#57c5bb"],
    data: `
suitcase|กระเป๋าเดินทาง
backpack|กระเป๋าเป้
travel bag|กระเป๋าเดินทาง
passport|หนังสือเดินทาง
ticket|ตั๋ว
boarding pass|บัตรขึ้นเครื่อง
map|แผนที่
guidebook|หนังสือนำเที่ยว
camera|กล้องถ่ายรูป
phone|โทรศัพท์
charger|ที่ชาร์จ
power bank|แบตเตอรี่สำรอง
headphones|หูฟัง
sunglasses|แว่นกันแดด
hat|หมวก
cap|หมวกแก๊ป
water bottle|ขวดน้ำ
snack|ขนม
umbrella|ร่ม
raincoat|เสื้อกันฝน
jacket|เสื้อแจ็กเก็ต
walking shoes|รองเท้าเดิน
socks|ถุงเท้า
toothbrush|แปรงสีฟัน
toothpaste|ยาสีฟัน
soap|สบู่
towel|ผ้าเช็ดตัว
first-aid kit|ชุดปฐมพยาบาล
bandage|ผ้าพันแผล
hand sanitizer|เจลล้างมือ
sunscreen|ครีมกันแดด
neck pillow|หมอนรองคอ
sleeping mask|ผ้าปิดตานอน
travel pillow|หมอนเดินทาง
luggage tag|ป้ายติดกระเป๋า
wallet|กระเป๋าสตางค์
cash|เงินสด
key|กุญแจ
binoculars|กล้องส่องทางไกล
travel adapter|ปลั๊กแปลงไฟ
`
  },
  {
    id: "food", name: "อาหารและเครื่องดื่ม", icon: "🍓", sticker: "🍰",
    bg: "linear-gradient(145deg,#ffc9d6,#ff9c9b)", colors: ["#ffc5d7","#ff8b86"],
    data: `
bread|ขนมปัง
rice|ข้าว
noodles|ก๋วยเตี๋ยว
pasta|พาสต้า
pizza|พิซซ่า
hamburger|แฮมเบอร์เกอร์
sandwich|แซนด์วิช
salad|สลัด
soup|ซุป
egg|ไข่
cheese|ชีส
milk|นม
yogurt|โยเกิร์ต
butter|เนย
apple|แอปเปิล
banana|กล้วย
orange|ส้ม
grape|องุ่น
watermelon|แตงโม
strawberry|สตรอว์เบอร์รี
mango|มะม่วง
carrot|แครอต
potato|มันฝรั่ง
tomato|มะเขือเทศ
corn|ข้าวโพด
cookie|คุกกี้
cake|เค้ก
ice cream|ไอศกรีม
juice|น้ำผลไม้
water|น้ำ
`
  },
  {
    id: "school", name: "โรงเรียนและเครื่องเขียน", icon: "🎒", sticker: "✏️",
    bg: "linear-gradient(145deg,#b9e8ff,#8ab9ff)", colors: ["#b8e8ff","#789fff"],
    data: `
school|โรงเรียน
classroom|ห้องเรียน
teacher|ครู
student|นักเรียน
desk|โต๊ะเรียน
chair|เก้าอี้
blackboard|กระดานดำ
whiteboard|กระดานไวท์บอร์ด
book|หนังสือ
notebook|สมุด
textbook|หนังสือเรียน
pencil|ดินสอ
pen|ปากกา
eraser|ยางลบ
ruler|ไม้บรรทัด
marker|ปากกาเมจิก
crayon|สีเทียน
colored pencil|ดินสอสี
pencil case|กล่องดินสอ
school bag|กระเป๋านักเรียน
scissors|กรรไกร
glue|กาว
paper|กระดาษ
folder|แฟ้ม
calculator|เครื่องคิดเลข
globe|ลูกโลก
map|แผนที่
computer|คอมพิวเตอร์
tablet|แท็บเล็ต
lunch box|กล่องข้าว
`
  },
  {
    id: "clothes", name: "เสื้อผ้าและของใช้ส่วนตัว", icon: "👕", sticker: "🧢",
    bg: "linear-gradient(145deg,#ffc8ec,#c7adff)", colors: ["#ffc5e9","#ae8cf2"],
    data: `
shirt|เสื้อเชิ้ต
T-shirt|เสื้อยืด
blouse|เสื้อผู้หญิง
sweater|เสื้อกันหนาว
hoodie|เสื้อฮู้ด
jacket|เสื้อแจ็กเก็ต
coat|เสื้อโค้ต
dress|ชุดเดรส
skirt|กระโปรง
trousers|กางเกงขายาว
shorts|กางเกงขาสั้น
jeans|กางเกงยีนส์
socks|ถุงเท้า
shoes|รองเท้า
sneakers|รองเท้าผ้าใบ
boots|รองเท้าบูต
sandals|รองเท้าแตะ
hat|หมวก
cap|หมวกแก๊ป
scarf|ผ้าพันคอ
gloves|ถุงมือ
belt|เข็มขัด
tie|เนกไท
pajamas|ชุดนอน
uniform|เครื่องแบบ
raincoat|เสื้อกันฝน
swimsuit|ชุดว่ายน้ำ
watch|นาฬิกาข้อมือ
glasses|แว่นตา
backpack|กระเป๋าเป้
`
  }
];

const VOCAB_CATEGORIES = RAW_CATEGORIES.map(category => ({
  ...category,
  entries: category.data
    .trim()
    .split(/\n+/)
    .map(line => {
      const [en, th] = line.trim().split("|");
      return { en: en.trim(), th: th.trim() };
    })
}));

const TOTAL_WORDS = VOCAB_CATEGORIES.reduce((sum, category) => sum + category.entries.length, 0);

if (TOTAL_WORDS !== 500) {
  console.error(`Vocabulary count is ${TOTAL_WORDS}; expected 500.`);
}


// Word Adventure V2: offline SVG art engine
const WORD_ICON_MAP = {
  dog:"🐶",cat:"🐱",puppy:"🐶",kitten:"🐱",rabbit:"🐰",hamster:"🐹",mouse:"🐭",rat:"🐭",horse:"🐴",pony:"🐴",pig:"🐷",cow:"🐮",sheep:"🐑",goat:"🐐",lion:"🦁",tiger:"🐯",elephant:"🐘",giraffe:"🦒",zebra:"🦓",monkey:"🐒",gorilla:"🦍",panda:"🐼",koala:"🐨",kangaroo:"🦘",wolf:"🐺",fox:"🦊",bear:"🐻",deer:"🦌",camel:"🐫",bat:"🦇",dolphin:"🐬",whale:"🐋",shark:"🦈",octopus:"🐙",squid:"🦑",jellyfish:"🪼",starfish:"⭐",seahorse:"🐠",seal:"🦭",fish:"🐟",lobster:"🦞",crab:"🦀",shrimp:"🦐",eagle:"🦅",owl:"🦉",parrot:"🦜",peacock:"🦚",flamingo:"🦩",penguin:"🐧",duck:"🦆",goose:"🪿",chicken:"🐔",rooster:"🐓",turkey:"🦃",bird:"🐦",butterfly:"🦋",bee:"🐝",ant:"🐜",beetle:"🪲",ladybug:"🐞",dragonfly:"🪰",mosquito:"🦟",fly:"🪰",cockroach:"🪳",caterpillar:"🐛",worm:"🪱",spider:"🕷️",scorpion:"🦂",snail:"🐌",plate:"🍽️",bowl:"🥣",cup:"☕",mug:"☕",glass:"🥛",spoon:"🥄",fork:"🍴",knife:"🔪",pot:"🍲",pan:"🍳",kettle:"🫖",teapot:"🫖",oven:"♨️",microwave:"📻",refrigerator:"🧊",sink:"🚰",apron:"🧑‍🍳",bed:"🛏️",pillow:"🛌",blanket:"🧶",lamp:"💡","alarm clock":"⏰",wardrobe:"🚪",mirror:"🪞",window:"🪟",door:"🚪",book:"📖",toy:"🧸","teddy bear":"🧸",doll:"🪆",fan:"🌀",suitcase:"🧳",backpack:"🎒",passport:"📘",ticket:"🎫",map:"🗺️",camera:"📷",phone:"📱",charger:"🔌","power bank":"🔋",headphones:"🎧",sunglasses:"🕶️",hat:"🎩",cap:"🧢","water bottle":"🧴",umbrella:"☂️",raincoat:"🧥",jacket:"🧥",socks:"🧦",toothbrush:"🪥",soap:"🧼",towel:"🧻",bandage:"🩹",wallet:"👛",cash:"💵",key:"🔑",binoculars:"🔭",bread:"🍞",rice:"🍚",noodles:"🍜",pasta:"🍝",pizza:"🍕",hamburger:"🍔",sandwich:"🥪",salad:"🥗",soup:"🥣",egg:"🥚",cheese:"🧀",milk:"🥛",yogurt:"🥣",butter:"🧈",apple:"🍎",banana:"🍌",orange:"🍊",grape:"🍇",watermelon:"🍉",strawberry:"🍓",mango:"🥭",carrot:"🥕",potato:"🥔",tomato:"🍅",corn:"🌽",cookie:"🍪",cake:"🎂","ice cream":"🍨",juice:"🧃",water:"💧",school:"🏫",classroom:"🏫",teacher:"🧑‍🏫",student:"🧑‍🎓",desk:"🪑",chair:"🪑",blackboard:"⬛",whiteboard:"⬜",notebook:"📓",pencil:"✏️",pen:"🖊️",eraser:"🧽",ruler:"📏",marker:"🖍️",crayon:"🖍️",scissors:"✂️",glue:"🧴",paper:"📄",folder:"📁",calculator:"🧮",globe:"🌍",computer:"💻",tablet:"📱",shirt:"👔","t-shirt":"👕",blouse:"👚",sweater:"🧶",hoodie:"🧥",coat:"🧥",dress:"👗",skirt:"👗",trousers:"👖",shorts:"🩳",jeans:"👖",shoes:"👟",sneakers:"👟",boots:"🥾",sandals:"🩴",scarf:"🧣",gloves:"🧤",belt:"🪢",tie:"👔",pajamas:"👘",uniform:"🥋",swimsuit:"🩱",watch:"⌚",glasses:"👓"
};
function makeWordSVG(entry, category) {
  const key = entry.en.toLowerCase();
  const icon = WORD_ICON_MAP[key] || category.icon;
  const label = entry.en.replace(/[&<>"']/g, "");
  const c1 = category.colors[0], c2 = category.colors[1];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 210" role="img" aria-label="${label}">
    <defs><linearGradient id="g-${category.id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-opacity=".18"/></filter></defs>
    <rect x="8" y="8" width="284" height="194" rx="34" fill="url(#g-${category.id})"/>
    <circle cx="48" cy="42" r="18" fill="#fff" opacity=".26"/><circle cx="260" cy="54" r="28" fill="#fff" opacity=".2"/>
    <g filter="url(#s)"><circle cx="150" cy="101" r="68" fill="#fff" opacity=".82"/><text x="150" y="127" text-anchor="middle" font-size="82" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">${icon}</text></g>
    <text x="150" y="190" text-anchor="middle" font-size="13" font-weight="800" fill="#332753" font-family="system-ui,sans-serif" opacity=".72">${label.toUpperCase()}</text>
  </svg>`;
}
VOCAB_CATEGORIES.forEach(category => category.entries.forEach(entry => {
  entry.icon = WORD_ICON_MAP[entry.en.toLowerCase()] || category.icon;
  entry.image = `${category.id}/${entry.en.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}.webp`;
  entry.svg = makeWordSVG(entry, category);
}));
