import { translate } from '../i18n/locale';
export const WIDTH = 320;
export const HEIGHT = 180;
export { LANDSCAPES } from './landscapes.mjs';
export const CHARACTERS = [
  { id: 'wizard', label: 'Wizard', emoji: '🧙' }, { id: 'witch', label: 'Witch', emoji: '🧹' },
  { id: 'king', label: 'King', emoji: '🤴' }, { id: 'queen', label: 'Queen', emoji: '👸' },
  { id: 'knight', label: 'Knight', emoji: '🛡️' }, { id: 'princess', label: 'Princess', emoji: '👑' },
  { id: 'fairy', label: 'Fairy', emoji: '🧚' }, { id: 'robot', label: 'Robot', emoji: '🤖' },
  { id: 'girl', label: 'Girl', emoji: '👧' }, { id: 'boy', label: 'Boy', emoji: '👦' },
  { id: 'infant', label: 'Infant', emoji: '👶' }, { id: 'baby-boy', label: 'Baby boy', emoji: '👶' }, { id: 'baby-girl', label: 'Baby girl', emoji: '👶' },
  { id: 'elder-woman', label: 'Grandma', emoji: '👵' }, { id: 'elder-man', label: 'Grandpa', emoji: '👴' },
  { id: 'astronaut', label: 'Astronaut', emoji: '🧑‍🚀' }, { id: 'businessman', label: 'Businessman', emoji: '👨‍💼' },
  { id: 'buzz', label: 'Buzz Lightyear', emoji: '🚀' },
  { id: 'gundam', label: 'Gundam', emoji: '🤖' },
  { id: 'goku', label: 'Goku', emoji: '🥋' },
];
export const VEHICLES = [
  { id: 'baby-trolley', label: 'Baby trolley', emoji: '👶' },
  { id: 'airplane', label: 'Airplane', emoji: '✈️' }, { id: 'helicopter', label: 'Helicopter', emoji: '🚁' }, { id: 'balloon', label: 'Hot air balloon', emoji: '🎈' },
  { id: 'ambulance', label: 'Ambulance', emoji: '🚑' }, { id: 'car', label: 'Car', emoji: '🚗' }, { id: 'bike', label: 'Bike', emoji: '🚲' },
  { id: 'scooter', label: 'Electric scooter', emoji: '🛴' }, { id: 'spaceship', label: 'Spaceship', emoji: '🛸' },
  { id: 'rocket', label: 'Rocket', emoji: '🚀' }, { id: 'station', label: 'Space station', emoji: '🛰️' },
  { id: 'ship', label: 'Ship', emoji: '🚢' }, { id: 'boat', label: 'Boat', emoji: '⛵' },
  { id: 'combine', label: 'Combine harvester', emoji: '🚜' },
];
export const ANIMALS = [
  { id: 'unicorn', label: 'Unicorn', emoji: '🦄' },
  { id: 'dragon', label: 'Dragon', emoji: '🐉' }, { id: 'donkey', label: 'Donkey', emoji: '🫏' },
  { id: 'fox', label: 'Fox', emoji: '🦊' }, { id: 'rabbit', label: 'Rabbit', emoji: '🐇' }, { id: 'dolphin', label: 'Dolphin', emoji: '🐬' },
  { id: 'dinosaur', label: 'Dinosaur (T. rex)', emoji: '🦖' }, { id: 'bird', label: 'Bird', emoji: '🐦' },
  { id: 'dog', label: 'Dog', emoji: '🐕' }, { id: 'cat', label: 'Cat', emoji: '🐈' },
  { id: 'sheep', label: 'Sheep', emoji: '🐑' }, { id: 'cow', label: 'Cow', emoji: '🐄' }, { id: 'turtle', label: 'Turtle', emoji: '🐢' },
  { id: 'godzilla', label: 'Godzilla', emoji: '🦖' }, { id: 'kong', label: 'King Kong', emoji: '🦍' },
];
export const PLANTS = [
  { id: 'palm', label: 'Coconut palm', emoji: '🌴' }, { id: 'tree', label: 'Tree', emoji: '🌳' }, { id: 'grass', label: 'Grass', emoji: '🌱' }, { id: 'flower', label: 'Flower', emoji: '🌼' },
  { id: 'sunflower', label: 'Sunflower', emoji: '🌻' }, { id: 'cactus', label: 'Cactus', emoji: '🌵' },
];
export const TOOLS = [
  { id: 'lifesaver', label: 'Life ring', emoji: '🛟' }, { id: 'traffic-light', label: 'Traffic light', emoji: '🚦' },
];
export const CATEGORIES = [
  { id: 'characters', label: 'Characters', items: CHARACTERS },
  { id: 'vehicles', label: 'Vehicles', items: VEHICLES },
  { id: 'animals', label: 'Animals', items: ANIMALS },
  { id: 'plants', label: 'Plants', items: PLANTS },
  { id: 'tools', label: 'Tools', items: TOOLS },
];
const person = [
  '....HHHH....', '...HHHHHH...', '..HHSSSSHH..', '..HSSSSSSH..', '..HSSESESH..',
  '..HSSMSSSH..', '...SSSSSS...', '....SSSS....', '...OOOOOO...', '..OOOOOOOO..',
  '.SSOOOOOOSS.', '.SSOOOOOOSS.', '...OOOOOO...', '...PP..PP...', '...PP..PP...', '..DDD..DDD..',
];
const longHairDress = [
  '...HHHHHH...', '..HHHHHHHH..', '.HHHSSSSHHH.', '.HHSSSSSSHH.', '.HHSSESESHH.',
  '.HHSSMSSSHH.', '.HHHSSSSHHH.', '.HHHSSSSHHH.', '.HHHOOOOHHH.', '.HOOOOOOOOH.',
  '.SSOOOOOOSS.', '.SSOOOOOOSS.', '..OOOOOOOO..', '.OOOOOOOOOO.', '....PPPP....', '...DD..DD...',
];
// Small rounded faces and distinct outfits make the youngest characters easy to recognize.
const infant = [
  '....HHHH....','...HSSSSH...','..SSSSSSSS..','..SSESS ESS..'.replace(' ', ''),
  '..SSSMMSSS..','...SSSSSS...','....WWWW....','..WWWWWWWW..',
  '.WWWWWWWWWW.','..WWWWWWWW..','...WWWWWW...','....WWWW....',
];
const baby = [
  '....HHHH....','...HSSSSH...','..SSSSSSSS..','..SSESS ESS..'.replace(' ', ''),
  '..SSSMMSSS..','...SSSSSS...','..SSOOOOSS..','.SSOOOOOOSS.',
  '...OOWWOO...','...OOOOOO...','...SS..SS...','..DD....DD..',
];
const ambulance = [
  '........................', '....WWWWWWWWWWWW........', '....WWWWWWWWWWWWRR......',
  '....WWWWW RWWWWWWBBRR....'.replace(' ', ''), '....WWWWRRRWWWWWWBBBR...',
  '....WWWWW RWWWWWWBBBBR...'.replace(' ', ''), '..WWWWWWWWWWWWWWWWWWWR..',
  '..WWWWWRRRRRRRRRRRWWWR..', '..WWWWWWWWWWWWWWWWWWWR..',
  '....KKKK..........KKKK..', '....KHHK..........KHHK..', '....KKKK..........KKKK..',
];
const palm = [
  '....GGGG..GGGG......', '..GGGLLGGGGLLGGG....', '.GGGG..GGGG..GGGG...',
  'GGG....GGGG....GGG..', '......LDDDGG........', '.......DDD..........',
  '.......DDD..........', '........DDD.........', '........DDD.........',
  '.........DDD........', '.........DDD........', '..........DDD.......',
  '..........DDD.......', '.........DDDDD......',
];
// A friendly T. rex: a big head, little arms, sturdy legs, and a long tail.
const dinosaur = [
  '...............GGGGGGGG.....', '..............GGGGGGGGGG....',
  '..............GGGGWKKGGGG...', '..............GGGGGGGGGGGG..',
  '..............GGGGGGGGGGGGG.', '..............GGGGGGGGGGGGG.',
  '..............GGGGGWGWGWG..', '.............GGGGGGGGGGG....',
  '....GG......GGGGGGGG........', '...GGGG....GGGGGGB..GG......',
  '..GGGGGGGGGGGGGGGB..GGK.....', '.GGGGGHGGGGGGGGGBB..K.......',
  'GGGGGGGGGGGGGGGBBB..........', '.GGGGGGHGGGGGGGBBB..........',
  '..GGGGGGGGGGGGGBB...........', '....GGGGGGGGGGGGG...........',
  '.......GGGG..GGGG...........', '.......GGGG..GGGG...........',
  '......KKKKK..KKKKK..........', '............................',
];
const bird = [
  '................', '.......BBBB.....', '......BBBWWB....', '.....BBBBKWWY...',
  '....BBBBBBBBYY..', '..BBBBLBBBBB....', '.BBBBLLLBBB.....', '..BBBBBBBB......',
  '....BBBB........', '.....KK.KK......',
];
const airplane = [
  '............................', '...........RR...............', '..........RRRR..............',
  '..........WWWW..............', '..RR......WWWW..............', '..RRRRRRRRWWWWWWWWWWWW......',
  '...WWWWWWWWWWWWWWWWWWWWWW...', '....WWBBWWBBWWBBWWBBWWWWWR..',
  '......WWWWWWWWWWWWWWWWWWR...', '..........RRRRRR............',
  '...........RRRR.............', '............RR..............',
];
const helicopter = [
  '............................', '.....KKKKKKKKKKKKKKKKKK.....', '..............KK............',
  '...........RRRRRRRR.........', '..RR......RRBBBBBBRR........', '..RRRRRRRRRBBBBBBBBRR.......',
  '..RRRRRRRRRRRRRRRRRRRR......', '...RR......RRRRRRRRR........',
  '...........KK....KK.........', '.........KKKKKKKKKKKK.......',
];
const balloon = [
  '.......RRYYYYRR.......', '.....RRRYYYYYYRRR.....', '....RRRRYYYYYYRRRR....',
  '...RRRRRYYYYYYRRRRR...', '...RRRRRYYYYYYRRRRR...', '...RRRRRYYYYYYRRRRR...',
  '....RRRRYYYYYYRRRR....', '.....RRRRYYYYRRRR.....', '......RRRRYYRRRR......',
  '.......RRRRRRRR.......', '........K....K........', '........K....K........',
  '........DDDDDD........', '........DDDDDD........', '.........DDDD.........',
];
// A stroller with a curved canopy, blanket, handle, and two visible wheels.
const babyTrolley = [
  '......................', '...BBBBBBBB...........', '..BBBBBBBBBBB.........',
  '.BBBBBBBBBBBBB........', '.BBBBBBBBBBBBB........', '.BBBBBBBBBBBBB........',
  '.BBBBBBBBBBBBB..KK....', '.BBBBBBSSSSWW...KK....', '.BBBBBSESESSWW.KK.....',
  '.BBBBBSSMSSSWWKK......', '.BBBBBBSSSSSWWKK......', '..BBBBWWWWWWWWK.......',
  '..BBBBBBBBBBBBB.......', '...BBBBBBBBBBB........', '....KKKKKKKKK.........',
  '...KKKK....KKKK.......', '...KHHK....KHHK.......', '...KKKK....KKKK.......',
];
// Distinct ears, muzzles, wool and markings make the animals legible at small sizes.
const dog = [
  '..EE....EE..', '.EEEDDDDEEE.', '.EEEDDDDEEE.', '..DDDDDDDD..',
  '..DKDDDDKD..', '..DDWWWWDD..', '..DWWKKWWD..', '...WWMMWW...',
  '....DDDD....', '...DDDDDD...', '..DDDDDDDD..', '...KK..KK...',
];
const cat = [
  '..C......C..', '.CCC....CCC.', '.CPC....CPC.', '..CCCCCCCC..',
  '..CKCCCCKC..', '..CCCCCCCC..', '...CWKKWC...', '...CCMMCC...',
  '....CCCC....', '...CCCCCC...', '..CCLLCCCC..', '...KK..KK...',
];
const sheep = [
  '...WWWWWW...', '..WWLWWLWW..', '.WWWWWWWWWW.', '.WWWWFFFWWW.',
  '.WWWFFEFWWW.', '.WWWFFMFFFF.', '.WWWWFFFWWW.', '.WWLWWWWLWW.',
  '..WWWWWWWW..', '...FF...FF..', '...KK...KK..', '............',
];
const cow = [
  '................', '..K........KK...', '..WWWWWWW..WW...', '.WWKKKWWWWWWWW..',
  '.WWKKKWWWWWWEW..', '.WWWWWWKKWWMMW..', '.WWWWWWKKWWMMW..', '.WWWWWWWWWWWW...',
  '..WWWWWWWWW.....', '..KKK...KKK.....', '..KKK...KKK.....', '................',
];
const car = [
  '....................', '.....RRRRRRRR.......', '....RRWWWWWWRR......', '...RRWWWWWWWWRR.....',
  '..RRRRRRRRRRRRRRRR..', '.RRRRRRRRRRRRRRRRRR.', '.RRRYRRRRRRRRRRRYRR.', '.RRRRRRRRRRRRRRRRRR.',
  '..KKK..........KKK..', '..KHK..........KHK..', '..KKK..........KKK..', '....................',
];
const bike = [
  '....................', '............DD......', '.......DD...DD......', '.......DDD..D.......',
  '......D...DDD.......', '.....D....D.D.......', '..KKKD....D..DKKK...', '.KK.HKDDD.DDDKK.HK..',
  '.K.H.K..DDD..K.H.K..', '.KK.HK.......KK.HK..', '..KKK.........KKK...', '....................',
];
const spaceship = [
  '....................', '........WWWW........', '......WWBBBBWW......', '.....WWBBBBBBWW.....',
  '....WWWWWWWWWWWW....', '..SSSSSSSSSSSSSSSS..', '.SSSYSSYSSYSSYSSYSS.', '..SSSSSSSSSSSSSSSS..',
  '.....SSSSSSSSSS.....', '.......FF..FF.......', '.......F....F.......', '....................',
];
const rocket = [
  '....RRRR....', '...RRWWRR...', '..RRWWWWRR..', '..RWWWWWWR..', '..RWWBBWWR..', '..RWWBBWWR..',
  '..RWWWWWWR..', '..RWWWWWWR..', '..RWWWWWWR..', '.RRWWWWWWRR.', '.RRWWWWWWRR.', '.RRWWWWWWRR.',
  '.RRRRRRRRRR.', '.RR......RR.', '...FF..FF...', '...FF..FF...', '....F..F....', '............',
];
const turtle = [
  '................', '....GGGGGG......', '..GGGGGGGGGG....', '.GGGHHGGHHGGG...', '.GGGGGGGGGGGGTT.',
  '.GGHHGGHHGGGGTE.', '..GGGGGGGGGGGTT.', '...GGGGGGGGG....', '..TTT.....TTT...', '..TTT.....TTT...', '................',
];
const businessman = [
  '.....HHHHHH.....','....HHHHHHHH....','...HHSSSSSSHH...','...HSSESS ESH...'.replace(' ', ''),
  '...HSSSMSSSHH...','....SSSSSSSS....','.....SSSSSS.....','....OOOWWOOO....',
  '...OOOWRRWOOO...','..SSOOWRRWOOSS..','..SSOOOOOOOOSS..','..SSOOORROOOSX..',
  '....OOORROOO.XXX','....PPPPPPPP.XXX','....PPP..PPP.XXX','...DDD....DDD...',
];
const astronaut = [
  '....WWWWWWWW....','...WWBBBBBBWW...','..WWBBBBBBBBWW..','.WWBBSSSSSSBBWW.',
  '.WWBBSESS ESBBWW.'.replace(' ', ''),'.WWBBSSMMSSBBWW.','..WWBBBBBBBBWW..','...WWWWWWWWWW...',
  '..GGWWWWWWWWGG..','.GGWWRRWWRRWWGG.','.GGWWWWBBWWWWGG.','..GWWWWWWWWWWG..',
  '...WWWWWWWWWW...','...WWWW..WWWW...','...WWWW..WWWW...','..KKKK....KKKK..',
];
const buzz = [
  '.....PPPPPP.....','....PPSSSSPP....','...PPSSSSSSPP...','...PSSESS ESP...'.replace(' ', ''),
  '...PSSSMSSSP....','....PSSSSSP.....','...WWGGGGGGWW...', '..WWGGWWWWGGWW..',
  '.WWWWWWPPWWWWWW.','.WWGWGWWWWGWGWW.','..WWWWWWWWWWWW..','...WWWWWWWWWW...',
  '....WWWWWWWW....','....GGG..GGG....','....WWW..WWW....','...KKKK..KKKK...',
];
const station = ['............................', '..BBBBB..............BBBBB..', '..BBBBB...WWWWWWWW...BBBBB..', '..BBBBB...WGGWWGGW...BBBBB..', '..BBBBB...WWWWWWWW...BBBBB..', '...SSSSSSSSSSSSSSSSSSSSSS...', '...........WWWWWW...........', '...........WWWWWW...........', '.........SS......SS.........', '............................'];
const scooter = ['....................', '..............D.....', '..............D.....', '.............DDD....', '.............D......', '....DDDDDDDDDD......', '...DDDDDDDDDDD......', '..KKK........KKK....', '..KHK........KHK....', '..KKK........KKK....', '....................'];
const ship = ['......................', '........WWWW..........', '........WBBWWW........', '....WWWWWWWWWWW.......', '....WBBWWBBWWBW.......', '....WWWWWWWWWWW.......', '.RRRRRRRRRRRRRRRRRRR..', '..RRRRRRRRRRRRRRRRR...', '...RRRRRRRRRRRRRRR....', '....SSSSSSSSSSSSS.....', '......................'];
const boat = ['....................', '.........D..........', '.........DWW........', '.........DWWW.......', '.........DWWWW......', '.........DWWWWW.....', '.........DWWWWWW....', '..RRRRRRRRRRRRRRRR..', '...RRRRRRRRRRRRRR...', '....RRRRRRRRRRRR....', '....................'];
const combine = ['..........................', '.........GGGGGGGG.........', '........GGWWWWWGG.........', '........GGWWWWWGG.........', '...GGGGGGGGGGGGGGGG.......', '..GGGGGGGGGGGGGGGGGG......', '..GGGGGGGGGGGGGGGGGGYYYYY.', '..GGGGGGGGGGGGGGGGGGYYYYY.', '...KKKK.........KKK.......', '..KKHHKK.......KKHKK......', '..KKHHKK.......KKHKK......', '...KKKK.........KKK.......', '..........................'];
// A taller monster silhouette with a long tail, distinct dorsal plates and snout.
const godzilla = [
  '...............GGGGG....', '..............GGGGGGG...', '.............GGGWGGKGG..',
  '..........P..GGGGGGGGGG.', '.........PPPPGGGGGGGGGGG', '..........PPPGGGGGGMMMM.',
  '.........PPPGGGGGGGG....', '........PPPPGGGGGGG.....', '.......PPPPGGGGGGGG.....',
  '........PPPGGGGGGGGG....', '......PPPPGGGGGGGGGGG...', '.....PPPPPGGGGGGGGGGGG..',
  '......PPPPGGGGGGGG..GGG.', '....PPPPPGGGGGGGG...GGG.', '.....PPPPGGGGGGGG...KK..',
  '...PPPPPGGGGGGGGG.......', '..PPPPPGGGGGGGGGG.......', '...PPGGGGGGGGGGGG.......',
  'GGGGGGGGGGGGGGGGG.......', '.GGGGGGGGGGGGGGGG.......', '..GGGGGGGGGGGGGG........',
  '.......GGGG.GGGG........', '.......GGGG.GGGG........', '......KKKKK.KKKKK.......',
];
// A friendly, colorful giant robot with a V-shaped crest and armored shoulders.
const gundam = [
  '..Y..............Y..', '...YY..........YY...', '....YY...RR...YY....',
  '.....YYWWWWWWYY.....', '......WWWWWWWW......', '.....WWKKKKKKWW.....',
  '.....WWKGGGGKWW.....', '.....WWWWRRWWWW.....', '......WWWWWWWW......',
  '..WWWWBBBBBBBBWWWW..', '.WWWWBBYYBBYYBBWWWW.', '.WWWWBBBBRRBBBBWWWW.',
  '..WWWBBBBBBBBBBWWW..', '..WW.BBBBBBBBBB.WW..', '..WW..WWWWWWWW..WW..',
  '..KK..WWWRRWWW..KK..', '......WWWKKWWW......', '......WWW..WWW......',
  '.....WWWW..WWWW.....', '.....WWWW..WWWW.....', '.....WWWW..WWWW.....',
  '.....KKKK..KKKK.....', '....RRRRR..RRRRR....', '....................',
];
// Spiky hair, orange gi and blue belt make this little martial artist recognizable.
const goku = [
  '...H...H...H........', '..HH..HH..HHH.......', '.HHHHHHHHHHHH.......',
  '..HHHHHHHHHH........', '...HHSSSSSHH........', '...HSSESS ESH........'.replace(' ', ''),
  '....SSSSSSSS........', '.....SSMSSS.........', '....BBOOOBB.........',
  '...BOOOOOOBB........', '..BBOOOOOOOSS.......', '..SSOOOOOOOSSS......',
  '...SOOOOOOBSSSS.....', '....BBBBBBBB........', '....OOOOOOOO........',
  '....OOOOOOOO........', '....OOOOOOOO........', '....OOO..OOO........',
  '....OOO..OOO........', '....BBB..BBB........', '...KKKK..KKKK.......',
];
const kong = [
  '.....HHHHHHHH.....','....HHHHHHHHHH....','...HHHHSSSSHHHH...', '..HHHHSSSSSSHHHH..',
  '..HHHSSESS ESSHHH..'.replace(' ', ''),'..HHHSSMMMMSSHHH..','...HHHSSSSSSHHH...', '..HHHHHHHHHHHHHH..',
  '.HHHHHHSSSSHHHHHH.','.HHHHHSSSSSSHHHHH.','.HHHSHSSSSSSHS HHH.'.replace(' ', ''),'.HHHHHHHHHHHHHHHH.',
  '..HHHHHHHHHHHHHH..','...HHHH..HHHH.....','...HHHH..HHHH.....','..KKKK....KKKK....',
];
const tree = ['......GGGG......', '....GGLGGGGG....', '...GGLLGGGGGG...', '..GGGLGGGLLGGG..', '.GGGGGGGGGLGGG..', '.GGLGGGGGGGGGG..', '..GGGGGGGGGLL...', '...GGGGGGGGG....', '......DDDD......', '......DDDD......', '......DDDD......', '.....DDDDDD.....'];
const grass = ['................', '...G....L....G..', '...G...GL...G...', '....G..GG..L....', '.G..GL.GG.GG..G.', '..GGGGGGGGGGGG..', '...GGGGGGGGGG...', '................'];
const flower = ['......PL........', '....PLYYPP......', '....PPYYLP......', '......PP........', '.......G........', '...GG..G........', '....GG.G........', '......GG........', '.......G........', '.......G........'];
const sunflower = ['.....YYLY.......', '...YLD DDDYY.....'.replace(' ', ''), '..YYDDDDDDYY....', '..YLDDDDDDYY....', '...YYDDDDLY.....', '.....YYYY.......', '.......G........', '...GG..G........', '....GG.G........', '......GG........', '.......G........', '.......G........'];
const cactus = ['......PPLP......', '.....GGGGGG.....', '.....GLGGGG..GG.', '..GG.GLGLGG..GG.', '..GG.GLGLGG..GG.', '..GGGGLGLGGGGGG.', '...GGGLGLGGGGG..', '.....GLGLGG.....', '.....GLGLGG.....', '.....GGGGGG.....', '......DDDD......', '.....DDDDDD.....'];
const lifesaver = ['................', '....WWRRWW......', '..WWWWRRWWWW....', '.RRRR....RRRR...', '.RRRR....RRRR...', '..WWWWRRWWWW....', '....WWRRWW......', '................'];
const trafficLight = ['....KKKKKK......', '....KRRRRK......', '....KRRRRK......', '....KYYYYK......', '....KYYYYK......', '....KGGGGK......', '....KGGGGK......', '....KKKKKK......', '......KK........', '......KK........', '......KK........', '.....KKKK.......'];
// Four original storybook friends, with clear silhouettes at the game's pixel scale.
const wizard = [
  '........B.............', '.......BBB............', '......BBBBB...........', '.....BBBYBBB..........',
  '....BBBBBBBBB.........', '...BBBBBBBBBBB........', '..BBBBBBBBBBBBB.......', '....HHSSSSSHH.........',
  '....HSESS ESH.........'.replace(' ', ''), '.....SSSMSS...........', '.....WWWWWW...........', '....WWWWWWWW..........',
  '....BBWWWWBB..........', '...BBBBBBBBBB.........', '..SSBBBBBBBBS S.......'.replace(' ', ''), '..SSBBBYBBBSS.........',
  '....BBBBBBBB..........', '...BBBBBBBBBB.........', '..BBBBBBBBBBBB........', '..DDDD....DDDD........',
];
const witch = [
  '.......P..............', '......PPP.............', '.....PPPPP............', '....PPPPPPP...........',
  '...PPPPPPPPP..........', '..PPPPYYYYPPP.........', '.PPPPPPPPPPPPP........', '...HHSSSSSHH..........',
  '...HSESS ESH..........'.replace(' ', ''), '...HSSSMSSHH..........', '...HHSSSSHHH..........', '...HHPFFPHHH..........',
  '..SSPPPPPPSS..........', '..SSPPPPPPSS..........', '....PPPPPP............', '...PPPPPPPP...........',
  '..PPPPPPPPPP..........', '..DDDD..DDDD..........',
];
const king = [
  '.....Y.Y.Y............', '.....YYYYY............', '....HHHHHHH...........', '...HHSSSSSHH..........',
  '...HSSESESHH..........', '...HSSSMSSHH..........', '...HHWWWWWHH..........', '....WWWWWWW...........',
  '...RRWWWWWRR..........', '..RRRRRRRRRRR.........', '..SSRRYYRRSSS.........', '..SSRRYYRRSSS.........',
  '....RRYYRR............', '....RRRRRR............', '...RRRRRRRR...........', '...RRRRRRRR...........',
  '....DD..DD............', '...DDD..DDD...........',
];
const queen = [
  '.....Y.Y.Y............', '.....YYYYY............', '....HHHHHHH...........', '...HHSSSSSHH..........',
  '...HSSESESHH..........', '...HSSSMSSHH..........', '...HHSSSSHHH..........', '...HHHSSHHHH..........',
  '...HHGYYGHHH..........', '..SSGGGGGGSS..........', '..SSGGGGGGSS..........', '....GGGGGG............',
  '...GGGGGGGG...........', '..GGGGGGGGGG..........', '.GGGGGGGGGGGG.........', '.GGGGYYYYYGGG.........',
  '......DDDD............', '.....DD..DD...........',
];
const unicorn = [
  '..................Y.......', '.................YY.......', '..............MMMWW.......',
  '.............MMWWWWW......', '............MMWWKWWW......', '...........MMWWWWWWWW.....',
  '...PP.....MMWWWWWWWWWW....', '..PPPPWWWWWWWWWWWWWWW.....', '.PPPPWWWWWWWWWWWWWWW......',
  '.PPWWWWWWWWWWWWWWWWW......', '..PWWWWWWWWWWWWWWWWW......', '...WWWWWWWWWWWWWWWW.......',
  '...WWWW....WWW..WWW.......', '...WWWW....WWW..WWW.......', '...KKKK....KKK..KKK.......',
];
const knight = [
  '......RRRR........', '.....RRRR.........', '.....AAAAAA.......', '....AAAAAAAA......',
  '....AASSSSAA......', '....ASESSESA......', '....ASSSMSSA......', '.....ASSSSA.......',
  '...AAAAAAAAAA.....', '..AABBBABBBBAA....', '.AAYBBBYBBBBAA....', '.AAYBBBYBBBBAA....',
  '.AAYBBBABBBBAA....', '..AABBBBBBBBAA....', '....AAAAAAAA......', '....AAA..AAA......',
  '....AAA..AAA......', '...BBBB..BBBB.....',
];
const princess = [
  '.....Y.Y.Y........', '.....YYYYY........', '....HHHHHHH.......', '...HHSSSSSHH......',
  '...HSSESESHH......', '...HSSSMSSHH......', '...HHSSSSHHH......', '...HHHSSHHHH......',
  '...HHPOOOHPH......', '..SSPOOOOOPSS.....', '..SSPOOOOOPSS.....', '....POOOOOOP......',
  '...PPOOOOOOPP.....', '..PPOOOOOOOOPP....', '.PPOOOOOOOOOOPP...', '.PPPPYYYYYPPPP....',
  '......DDDD........', '.....DD..DD.......',
];
const dragon = [
  '...............GGG......', '....WW........GGGGGG....', '...WWWW......GGYGGKGG...',
  '..WWWWWW....GGGGGGGGGG..', '.WWWWWWWW..GGGGGGGGGGGG.', 'WWWWWWWWWWGGGGGGGGGGGGG.',
  '.WWWWWWWGGGGGGGGGGGGGG..', '..WWWWGGGGGGGGGLLGLLG...', '...WGGGGGGGGGGLLLLLL....',
  '...GGGGGGGGGGGGLLLL.....', '..GGGGGGGGGGGGGGGG......', '.GGGGGGGGGGGGGGGGG......',
  'GGGG..GGGGGGGGGGGG......', '.G....GGGG..GGGG........', '......GGGG..GGGG........',
  '......KKKK..KKKK........',
];
const donkey = [
  '..............D...D.....', '..............DR.DR.....', '..............DD.DD.....',
  '..............DDDDD.....', '.............DDDDDDD....', '............DDDKDDDD....',
  '...........DDDDDDDDDD...', '..DDDDDDDDDDDDDLLLLL....', '.DDDDDDDDDDDDDDLLLLL....',
  'DDDDDDDDDDDDDDDDLLLL....', 'D.DDDDDDDDDDDDDDDD......', 'D.DDDDDDDDDDDDDDD.......',
  '..DDD...DDD..DDD........', '..DDD...DDD..DDD........', '..KKK...KKK..KKK........',
];
const fairy = ['...HHHH.....','..HSSSSH....','..SSESESH...','...SSMSS....','.WW.SSS.WW..','WWWWOOOWWWW.','.WWOOOOOWW..','..SSOOOSS...','...OOOOO....','..OOOOOOO...','....PPPP....','...DD..DD...'];
const robot = ['.....YY.....','.....YY.....','..KKKKKKKK..','.KWWWWWWWWK.','.KWBWWWBWWK.','.KWWKKKKWWK.','..KKKKKKKK..','.RRBBBBBBRR.','RRRBYBBYBRRR','RRRBBBBBBRRR','...BBBBBB...','...KK..KK...','..KKK..KKK..'];
const fox = ['..OO......OO....','.OOOW....WOOO...','.OOOOWWWWO OO...'.replace(' ',''),'..OOWKWWKWO.....','...OWWMMWWO.....','....OOOOOO......','...OOOOOOOO...OO','..OOOOOOOOOO.OOO','..OOOOOOOOOOOOOW','...OO....OO..WW.','...KK....KK.....'];
const rabbit = ['...WW...WW......','...W R..R W......'.replaceAll(' ',''),'...WW...WW......','...WWWWWWW......','..WWKWWWKW......','..WWWWMWWW......','...WWWWWW.......','..WWWWWWWWW.....','..WWWWWWWWWW....','...WW....WWW....','..KKK....KKK....'];
const dolphin = [
  '...........BBB..........', '...........BBBB.........',
  '..........BBBBBB........', '.BB......BBBBBBBBBB.....',
  '..BBB..BBBBBBBBBBBBB....', '...BBBBBBBBBBBBBBBKBBB..',
  '....BBBBBBBBBBBBBBBBBBBB', '...BBBBBBBWWWWWWWWWWBB..',
  '..BBB..BBBBBWWWWWWWB....', '.BB......BBB...BBB......',
  '..........BB....BB......',
];
const SPRITES = { wizard, witch, king, queen, unicorn, knight, princess, dragon, donkey, fairy, robot, fox, rabbit, dolphin, 'baby-trolley': babyTrolley, dinosaur, bird, airplane, helicopter, balloon, infant, 'baby-boy': baby, 'baby-girl': baby, ambulance, palm, girl: longHairDress, 'elder-woman': longHairDress, dog, cat, sheep, cow, grass, car, bike, spaceship, rocket, turtle, businessman, astronaut, buzz, gundam, goku, station, scooter, ship, boat, combine, godzilla, kong, tree, flower, sunflower, cactus, lifesaver, 'traffic-light': trafficLight };
export function spriteSize(type) {
  const rows = SPRITES[type] ?? person;
  return { width: Math.max(...rows.map((row) => row.length)) * 2, height: rows.length * 2 };
}
const PALETTES = {
  wizard: { B:'#688aba', Y:'#f6d47f', H:'#d4d4cb', S:'#e9bf9f', E:'#344550', M:'#ad6d69', W:'#efeee0', D:'#4c617a' },
  witch: { P:'#786594', Y:'#f2bb66', H:'#604b57', S:'#e7b994', E:'#344550', M:'#ae6768', F:'#bca5cf', D:'#554c62' },
  king: { Y:'#f0c55e', H:'#76615b', S:'#dfb18e', E:'#303c46', M:'#a96362', W:'#ded8c8', R:'#ba716e', D:'#5b4b58' },
  queen: { Y:'#efc65e', H:'#624957', S:'#e6bc9d', E:'#303c46', M:'#b16c6c', G:'#6b9f91', D:'#4e5963' },
  unicorn: { Y:'#efca6b', M:'#b28eb8', W:'#f3ede3', K:'#546278', P:'#dca9bb' },
  knight: { R:'#d8786d', A:'#b7cbd0', S:'#edbd9e', E:'#344550', M:'#b96d6c', B:'#607d8e', Y:'#f1ca6e' },
  princess: { Y:'#efc866', H:'#67475a', S:'#efc5a5', E:'#303746', M:'#b86670', P:'#ab80b5', O:'#dca6bb', D:'#604d68' },
  dragon: { G:'#70ab88', W:'#b2d8ab', Y:'#f1d083', K:'#36534e', L:'#d9e8bc' },
  donkey: { D:'#a78e7d', R:'#d3aa9a', K:'#514b4c', L:'#e9d8bd' },
  fairy: { H:'#8b5a56',S:'#edbd9e',E:'#303746',M:'#b45f68',W:'#c5e8ec',O:'#b27cc3',P:'#5a6485',D:'#56516b' },
  robot: { Y:'#f6c95d',K:'#394c60',W:'#e7f2e7',B:'#79aab5',R:'#de816f' },
  fox: { O:'#df8051',W:'#fff3df',K:'#34424b',M:'#9e6159' },
  rabbit: { W:'#f3ede1',R:'#d99da3',K:'#514855',M:'#bf797e' },
  dolphin: { B:'#79b5cb',W:'#f2f7ee',K:'#365368' },
  'baby-trolley': { B:'#79b5bc', W:'#f6edda', S:'#e8bb98', E:'#34404a', M:'#b16c6c', K:'#465966', H:'#e6e2d4' },
  dinosaur: { G:'#c1774f', H:'#94553b', B:'#efd1a0', W:'#fff4dc', K:'#604d40' },
  bird: { B:'#5795bd', L:'#a7d6df', W:'#fff7dd', K:'#314955', Y:'#efb968' },
  airplane: { W:'#f5f3e7', R:'#de766a', B:'#81b9cb' },
  helicopter: { R:'#df8c66', B:'#b5e1e2', K:'#415960' },
  balloon: { R:'#e5786c', Y:'#f8d77f', K:'#776453', D:'#a67958' },
  infant: { H:'#784d36', S:'#efbd98', E:'#303642', M:'#c77970', W:'#f3e7a9' },
  'baby-boy': { H:'#754b36', S:'#efbd98', E:'#303642', M:'#c77970', O:'#71b7d0', W:'#f7f1df', D:'#587c91' },
  'baby-girl': { H:'#754b36', S:'#efbd98', E:'#303642', M:'#c77970', O:'#d886a8', W:'#f7f1df', D:'#9b6583' },
  ambulance: { W:'#f8f5e8', R:'#de655e', B:'#91cbd8', K:'#394c59', H:'#c4d2d0' },
  palm: { G:'#4b9872', L:'#9bd19a', D:'#98704d' },
  girl: { H:'#57364a', S:'#f2c5a5', E:'#252c38', M:'#c46f74', O:'#d95c73', P:'#344b73', D:'#302e49' },
  businessman: { H:'#473630', S:'#dcae8c', E:'#252c38', M:'#a96a5e', O:'#394e70', P:'#303f5b', D:'#252f40', W:'#f5efe5', R:'#de766a', X:'#aa805a' },
  astronaut: { W:'#f2f4e9', B:'#91d9e8', S:'#e8bb98', E:'#293e48', R:'#e98672', G:'#8ac8a9', K:'#4c6170' },
  goku: { H:'#27323c', S:'#efc19e', E:'#26333a', M:'#a65f5a', O:'#ef9551', B:'#557fb3', K:'#394c6d' },
  gundam: { W:'#f2f3e8', B:'#638fbe', R:'#de7770', Y:'#d6ac48', K:'#465668', G:'#a3d8d4' },
  buzz: { P:'#7661a8', S:'#efc3a5', E:'#2a3448', M:'#b96d71', W:'#f6f7ed', G:'#8cbd64', K:'#48527b' },
  boy: { H:'#51372f', S:'#e9bb96', E:'#252c38', M:'#b76e67', O:'#3b89a0', P:'#3b5679', D:'#303449' },
  'elder-woman': { H:'#d9d4c9', S:'#edc4a4', E:'#3d4349', M:'#b06f76', O:'#8b75a5', P:'#555c7a', D:'#323649' },
  'elder-man': { H:'#ded8cd', S:'#d8a887', E:'#333c43', M:'#955f59', O:'#688a73', P:'#665e69', D:'#343946' },
  dog: { E:'#8c573f', D:'#c88b55', W:'#fff4d8', K:'#49362f', M:'#efc0a3' },
  cat: { C:'#b49a86', L:'#d9c6af', P:'#df9fa0', W:'#f9f0cf', K:'#493b39', M:'#e99ca5' },
  cow: { W:'#f5efdd', K:'#655b56', E:'#34413d', M:'#e9b5a0' },
  grass: { G:'#6b9f62', L:'#a7cf86' },
  sheep: { W:'#f4efd9', L:'#d9d4c2', F:'#7c6d63', E:'#343641', M:'#e4a5a1', K:'#4e4b50' },
  car: { R:'#e9635f', W:'#b8e4ed', Y:'#ffe6a1', K:'#334450', H:'#c7d1ca' },
  bike: { D:'#c44f65', K:'#34474d', H:'#d4e4db' },
  spaceship: { W:'#e4f2e8', B:'#72d4dc', S:'#a5b7c8', Y:'#ffdf8a', F:'#f2a76e' },
  rocket: { R:'#ec746c', W:'#f5efdf', B:'#81cbdc', F:'#f5c46d' },
  turtle: { G:'#659d6e', H:'#4f7d5d', T:'#a1be7c', E:'#303c39' },
  station: { B:'#668ac0', W:'#e9ece6', G:'#92d4dd', S:'#95a9ba' },
  scooter: { D:'#75c6b7', K:'#34474d', H:'#d4e4db' },
  ship: { W:'#f1eee1', B:'#84bac9', R:'#dc7470', S:'#657b91' },
  boat: { D:'#806c60', W:'#f9f0d7', R:'#be8066' },
  combine: { G:'#83a65c', W:'#b8dfe0', Y:'#f1c96e', K:'#414c4a', H:'#ded7ba' },
  godzilla: { G:'#688b76', P:'#c7e4c6', W:'#f8f0db', M:'#dd8b80', K:'#3d544b' },
  kong: { H:'#876c5d', S:'#d0ae91', E:'#3d3635', M:'#a56f69', K:'#57443d' },
  tree: { G:'#78a574', L:'#a7c986', D:'#987453' },
  flower: { P:'#f4b4ac', L:'#fbe0ce', Y:'#f7d176', G:'#77a86d' },
  sunflower: { Y:'#f3cf68', L:'#ffe698', D:'#987453', G:'#77a86d' },
  cactus: { G:'#76a887', L:'#a9d2a2', P:'#f2b4a9', D:'#c99a76' },
  lifesaver: { W:'#f8f3e4', R:'#e67f77' },
  'traffic-light': { K:'#52605d', R:'#ee7671', Y:'#f4cd6d', G:'#87c891' },
};
function rect(ctx, color, x,y,w,h) { ctx.fillStyle=color; ctx.fillRect(Math.round(x),Math.round(y),w,h); }
function polygon(ctx,color,points) {ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));ctx.closePath();ctx.fill();}
function cloud(ctx,x,y,color='#fff9df') { rect(ctx,color,x,y,40,6);rect(ctx,color,x+6,y-5,24,7);rect(ctx,color,x+12,y-8,12,5); }
// Small background details remain behind all movable objects and loop every six seconds.
function distantBird(ctx, x, y, phase, color='#6f9290') {
  const wing = Math.round(Math.sin(phase) * 2);
  rect(ctx,color,x,y,3,1);rect(ctx,color,x-3,y-1-wing,3,1);rect(ctx,color,x+3,y-1-wing,3,1);
}
function cityscape(ctx, morning, phase) {
  const sky = morning ? '#b9dfe5' : '#9bacbf';
  rect(ctx, sky, 0, 0, 320, 180);
  rect(ctx, morning ? '#f8dfa7' : '#f7d8a0', 261, 15, 18, 18);
  cloud(ctx, 22 + Math.sin(phase) * 2, 27, morning ? '#f9f4e3' : '#d7e1e2');
  // Broad, taller facades and near-life-size doors keep the people in scale.
  const facades = morning ? ['#839e9d','#c3a89a','#91aab3','#a6aaa2','#c0a497','#8fa6a0'] : ['#647a90','#928b9a','#718e9b','#a59092','#68798d','#7e8897'];
  const heights = [118, 148, 127, 154, 132, 145];
  for (let i=0;i<6;i++) {
    const x=i*56-8, width=52, top=133-heights[i];
    rect(ctx,facades[i],x,top,width,133-top);
    rect(ctx,morning?'#d8c6b0':'#b8a49d',x+2,Math.max(1,top+5),width-4,3);
    // Upper stories have larger windows and visible sills.
    for (let y=Math.max(top+16,8);y<91;y+=19) for(let k=0;k<3;k++) {
      const wx=x+6+k*15;
      rect(ctx,'#70868a',wx-1,y-1,11,14);
      rect(ctx,morning?'#deece4':(i+k)%3?'#f2d89e':'#b6d2d7',wx,y,9,12);
      rect(ctx,morning?'#a1b6ad':'#8c9fa0',wx+4,y,1,12);
      rect(ctx,morning?'#d3d5c1':'#a6aaa2',wx-1,y+12,11,2);
    }
    // Ground-floor shop fronts are tall enough to match the foreground figures.
    rect(ctx,morning?'#e1d1b6':'#c5b7a7',x+2,91,width-4,6);
    rect(ctx,'#536f78',x+3,97,width-6,36);
    rect(ctx,morning?'#c2e0dc':'#e9d59e',x+6,101,17,20);
    rect(ctx,morning?'#c2e0dc':'#e9d59e',x+29,101,15,20);
    rect(ctx,'#415d66',x+24,104,5,29);
    rect(ctx,'#f1e4c9',x+25,115,1,2);
    // Striped awnings and signs make each shop easy to recognize.
    rect(ctx,i%2?'#e9cda6':'#c4d9ce',x+3,96,width-6,5);
    for (let stripe=0;stripe<6;stripe++) rect(ctx,stripe%2?'#f5e4ce':(i%2?'#ce8e7d':'#80aaa5'),x+4+stripe*7,96,6,4);
    rect(ctx,i%2?'#8a6e66':'#608984',x+8,92,17,2);
  }
  // Lamp posts stand at a believable height beside the shop doors.
  if (morning) { distantBird(ctx,87+Math.round(Math.sin(phase)*5),20,phase,'#709a9c'); distantBird(ctx,105+Math.round(Math.sin(phase+0.6)*4),29,phase+0.8,'#709a9c'); }
  for (const x of [57,249]) {
    rect(ctx,'#526e72',x,99,3,34);rect(ctx,'#526e72',x-4,98,11,3);
    rect(ctx,morning?'#e6e4cc':'#f4dda1',x-3,101,5,5);
    rect(ctx,'#526e72',x-2,130,7,3);
  }
  // Sidewalks and two roads meet in a simple downtown intersection.
  rect(ctx,'#d9d3c4',0,133,320,7);
  rect(ctx,'#75878c',0,140,320,40);
  polygon(ctx,'#6b7d83',[[130,133],[190,133],[217,180],[103,180]]);
  rect(ctx,'#eee5ca',0,140,320,2);
  for(let i=0;i<6;i++) { rect(ctx,'#f8f2de',6+i*9,151,5,13); rect(ctx,'#f8f2de',264+i*9,151,5,13); }
  for(let i=0;i<4;i++){ const y=136+i*10, width=3+i; rect(ctx,'#f8e6a8',158-width/2,y,width,5+i); }
  for(let i=0;i<4;i++){rect(ctx,'#f2e9d3',72+i*12,169,6,3);rect(ctx,'#f2e9d3',210+i*12,169,6,3);}
  // Slow, looping cross traffic behind the foreground characters.
  const travel = (phase / (2 * Math.PI) * 380) % 380;
  const carX = (travel + 90) % 380 - 30;
  rect(ctx,'#e69b80',carX,133,28,8);rect(ctx,'#e69b80',carX+5,129,16,6);
  rect(ctx,'#bde0dc',carX+7,130,6,4);rect(ctx,'#bde0dc',carX+15,130,5,4);
  rect(ctx,'#455c62',carX+4,139,5,4);rect(ctx,'#455c62',carX+20,139,5,4);
  const avenueY = 138 + Math.round((0.5 + 0.5 * Math.sin(phase)) * 28);
  rect(ctx,'#7eafb6',153,avenueY,14,12);rect(ctx,'#d4ebdd',155,avenueY+2,10,4);
  rect(ctx,'#536e78',151,avenueY+8,3,4);rect(ctx,'#536e78',167,avenueY+8,3,4);
}
function background(ctx, type, phase) {
  const wave = Math.sin(phase);
  if(type==='cozy-home') {
    // Warm room with a window onto a little garden; the clear rug is the play space.
    rect(ctx,'#f8e6c6',0,0,320,180);rect(ctx,'#d7ad87',0,128,320,52);
    for(let i=0;i<8;i++){rect(ctx,'#c89a78',0,132+i*7,320,1);}
    rect(ctx,'#b7826d',20,24,80,67);rect(ctx,'#f5f0d7',25,29,70,57);rect(ctx,'#add9db',30,34,60,47);
    rect(ctx,'#a9cfac',30,68,60,13);rect(ctx,'#f8f3dc',58,34,4,47);rect(ctx,'#f8f3dc',30,56,60,4);
    rect(ctx,'#eaa382',20,24,9,71);rect(ctx,'#eaa382',91,24,9,71);rect(ctx,'#f8d791',75,39,9,9);
    rect(ctx,'#a76f5a',229,34,72,61);rect(ctx,'#e7c39a',234,39,62,20);rect(ctx,'#e7c39a',234,64,62,25);
    for(let i=0;i<6;i++){rect(ctx,['#86a99c','#c87970','#e9b65f'][i%3],239+i*9,45+(i%2)*2,6,14-(i%2)*2);}
    rect(ctx,'#d38676',239,72,18,14);rect(ctx,'#f2d89e',265,70,18,16);
    rect(ctx,'#7ca49a',8,102,62,28);rect(ctx,'#67958c',5,119,68,14);rect(ctx,'#b5d2b2',13,99,23,16);
    polygon(ctx,'#e9c89f',[[102,139],[218,139],[253,180],[68,180]]);rect(ctx,'#f3d9b4',113,147,94,2);
    rect(ctx,'#edc16f',190,105+Math.round(wave),3,3);
  } else if(type==='school') {
    // Blackboard and small desks frame an open classroom floor.
    rect(ctx,'#f7e9ca',0,0,320,180);rect(ctx,'#d5af8d',0,130,320,50);
    rect(ctx,'#c28f65',65,24,190,75);rect(ctx,'#477d6c',70,29,180,65);rect(ctx,'#e8dbc1',76,84,168,4);
    rect(ctx,'#e5f1ce',92,43,32,3);rect(ctx,'#e5f1ce',92,51,43,3);rect(ctx,'#e5f1ce',92,59,25,3);
    rect(ctx,'#f3d078',194,40,16,16);rect(ctx,'#e5f1ce',218,42,18,3);rect(ctx,'#e5f1ce',218,49,12,3);
    rect(ctx,'#d69f75',9,98,50,12);rect(ctx,'#a8775e',13,109,6,24);rect(ctx,'#a8775e',49,109,6,24);
    rect(ctx,'#d69f75',261,98,50,12);rect(ctx,'#a8775e',265,109,6,24);rect(ctx,'#a8775e',301,109,6,24);
    rect(ctx,'#80b7bd',18,91,16,7);rect(ctx,'#dc8976',273,91,15,7);
    for(let i=0;i<6;i++)rect(ctx,'#c69a7c',0,137+i*8,320,1);
  } else if(type==='village') {
    rect(ctx,'#b9dfe4',0,0,320,180);cloud(ctx,28+Math.round(wave*2),25);cloud(ctx,213,20);
    polygon(ctx,'#a6cba3',[[0,103],[55,73],[110,101],[165,72],[215,102],[270,70],[320,94],[320,180],[0,180]]);
    for(let i=0;i<3;i++){const x=14+i*108;rect(ctx,'#f3d5ad',x,73,76,58);polygon(ctx,['#cf8678','#ae8eb1','#dba26c'][i],[[x-5,75],[x+38,44],[x+81,75]]);rect(ctx,'#8dc1c1',x+9,84,16,17);rect(ctx,'#f8eacc',x+16,84,2,17);rect(ctx,'#997565',x+47,98,15,33);rect(ctx,'#f3d796',x+58,112,2,2);}
    rect(ctx,'#a6c990',0,126,320,54);polygon(ctx,'#dfc99e',[[110,126],[212,126],[290,180],[29,180]]);
    for(let i=0;i<10;i++){const x=(i*67)%320,y=144+(i*19)%34;rect(ctx,'#e8aaa0',x,y,4,3);rect(ctx,'#f9df98',x+2,y-2,2,2);}
  } else if(type==='garden') {
    rect(ctx,'#bce3dd',0,0,320,180);rect(ctx,'#f7dfa0',265,19,17,17);cloud(ctx,34+Math.round(wave*2),27);
    polygon(ctx,'#9ccda4',[[0,106],[58,79],[108,103],[174,75],[235,99],[282,77],[320,95],[320,180],[0,180]]);
    rect(ctx,'#c4dd9e',0,116,320,64);rect(ctx,'#e8d1a0',0,117,320,4);
    for(let i=0;i<11;i++){const x=i*33-4;rect(ctx,'#f1e4c6',x,91,5,32);rect(ctx,'#f1e4c6',x,96,35,3);rect(ctx,'#f1e4c6',x,109,35,3);}
    polygon(ctx,'#92cbd1',[[7,151],[20,139],[84,138],[98,150],[80,161],[20,162]]);rect(ctx,'#d9ece2',29+Math.round(wave*2),147,25,2);
    for(let i=0;i<24;i++){const x=(i*79)%320,y=127+(i*23)%49;rect(ctx,'#6aa574',x,y,2,6);rect(ctx,['#f8d673','#ec9a91','#dfabd0'][i%3],x-2+Math.round(Math.sin(phase+i)),y-2,6,4);}
  } else if(type==='snow') {
    rect(ctx,'#bddeec',0,0,320,180);rect(ctx,'#f9e9b9',265,18,15,15);cloud(ctx,20,28);
    polygon(ctx,'#a9cad5',[[0,110],[40,69],[82,108],[132,59],[177,106],[226,72],[276,109],[320,73],[320,180],[0,180]]);
    polygon(ctx,'#e9f4ed',[[0,129],[45,112],[102,125],[162,108],[225,124],[277,109],[320,123],[320,180],[0,180]]);
    for(let i=0;i<8;i++){const x=i*45-5,y=78+(i*13)%26;rect(ctx,'#896e5e',x+9,y+29,6,20);polygon(ctx,'#719e91',[[x,y+30],[x+12,y],[x+24,y+30]]);polygon(ctx,'#f0f7ea',[[x+5,y+18],[x+12,y],[x+19,y+18],[x+14,y+15],[x+10,y+19]]);}
    for(let i=0;i<15;i++){const x=(i*59)%320,y=(i*31)%120+Math.round(wave*3);rect(ctx,'#fffdf1',x,y,2,2);}
  } else if(type==='desert') {
    rect(ctx,'#f5d6a5',0,0,320,180);rect(ctx,'#f8e6ad',260,18,20,20);cloud(ctx,30+Math.round(wave*2),22,'#fff0d4');
    polygon(ctx,'#d99f79',[[0,113],[62,74],[127,112],[190,68],[258,112],[320,78],[320,180],[0,180]]);
    polygon(ctx,'#ecc480',[[0,136],[63,110],[124,130],[190,107],[253,127],[320,109],[320,180],[0,180]]);
    polygon(ctx,'#f3d99d',[[0,157],[54,135],[124,150],[197,130],[265,150],[320,137],[320,180],[0,180]]);
    for(const x of [25,272]){rect(ctx,'#6b9f7d',x,104,7,30);rect(ctx,'#6b9f7d',x-6,109,6,11);rect(ctx,'#6b9f7d',x+7,105,6,12);rect(ctx,'#9cc196',x+2,106,2,24);}
    for(let i=0;i<7;i++)rect(ctx,'#d7ad7f',(i*57+30)%320,153+(i*13)%23,8,2);
  } else if(type==='cave') {
    rect(ctx,'#526e80',0,0,320,180);polygon(ctx,'#718f97',[[0,180],[0,58],[43,31],[95,42],[157,16],[223,38],[276,27],[320,61],[320,180]]);
    polygon(ctx,'#9fb5ad',[[27,149],[27,82],[64,59],[119,67],[162,42],[213,64],[263,56],[295,84],[295,149]]);
    polygon(ctx,'#6d8584',[[0,143],[54,125],[104,137],[160,119],[220,136],[274,122],[320,140],[320,180],[0,180]]);
    polygon(ctx,'#c3d6c7',[[110,137],[199,137],[265,180],[45,180]]);
    for(let i=0;i<10;i++){const x=i*37-4;polygon(ctx,'#405e70',[[x,0],[x+25,0],[x+12,26+(i%3)*7]]);}
    for(const [x,y] of [[22,137],[67,128],[244,129],[286,143]]){polygon(ctx,'#85c5c6',[[x,y],[x+5,y-23],[x+13,y],[x+9,y+4]]);polygon(ctx,'#c1e6db',[[x+5,y-23],[x+9,y],[x+6,y-2]]);}
    rect(ctx,'#f9e2a5',46+Math.round(wave*2),71,2,2);rect(ctx,'#f9e2a5',266-Math.round(wave*2),82,2,2);
  } else if(type==='pirate-island') {
    rect(ctx,'#b5dfe6',0,0,320,180);rect(ctx,'#f9dfa2',263,19,19,19);cloud(ctx,26+Math.round(wave*2),25);
    polygon(ctx,'#91c7c0',[[0,104],[42,83],[88,102],[139,76],[185,103],[240,81],[320,102],[320,180],[0,180]]);
    rect(ctx,'#7ec3cb',0,108,320,72);for(let i=0;i<8;i++)rect(ctx,'#b5e3dd',i*50+Math.round(wave*3),118+(i%3)*11,24,2);
    polygon(ctx,'#f2d79c',[[0,153],[39,133],[94,130],[141,137],[200,130],[254,139],[320,153],[320,180],[0,180]]);
    rect(ctx,'#927455',45,70,7,65);polygon(ctx,'#72a77a',[[48,71],[15,61],[35,80],[48,74],[70,80],[84,63],[54,70]]);
    rect(ctx,'#a06c4c',252,133,30,18);rect(ctx,'#d3a565',254,130,26,8);rect(ctx,'#e6c871',264,133,4,17);rect(ctx,'#edd78f',264,138,4,4);
  } else if(type==='forest') {
    rect(ctx,'#bfe4d2',0,0,320,180); rect(ctx,'#f8eab2',244,18,19,19);
    polygon(ctx,'#9bceb0',[[0,103],[45,65],[85,94],[130,61],[180,99],[228,67],[275,90],[320,65],[320,180],[0,180]]);
    for(let i=0;i<10;i++){ const x=i*36-10,y=43+(i*17)%24;rect(ctx,'#8e735a',x+13,y+25,9,65);rect(ctx,'#549570',x,y+8,35,30);rect(ctx,'#76b887',x+5,y,25,22); }
    for(let i=0;i<10;i++){ const x=i*36-10,y=43+(i*17)%24; rect(ctx,'#92c69a',x+8,y+5,9,3);rect(ctx,'#6aa881',x+22,y+17,8,4);rect(ctx,'#ad8d68',x+15,y+40,2,18); }
    polygon(ctx,'#a8d09a',[[0,127],[60,114],[116,126],[176,115],[240,126],[320,112],[320,180],[0,180]]);
    polygon(ctx,'#e1d6a8',[[130,119],[162,119],[239,180],[62,180]]);
    for(let i=0;i<12;i++){const x=(i*67)%320,y=136+(i*19)%39;rect(ctx,'#f7e9c5',x,y,3,5);rect(ctx,i%2?'#e68477':'#e9b957',x-3,y-3,9,4);}
    for(let i=0;i<16;i++){const x=(i*89)%320,y=132+(i*17)%44;rect(ctx,'#6ba87a',x,y,1,4);rect(ctx,'#f9e9ab',x-1+Math.round(Math.sin(phase+i)),y,3,2);}
    rect(ctx,'#ffec9e',45+Math.round(wave*2),49,3,3);rect(ctx,'#ffec9e',215-Math.round(wave*2),64,3,3);
  } else if(type==='castle') {
    rect(ctx,'#b9dfec',0,0,320,180);cloud(ctx,36,26);cloud(ctx,219,38);
    polygon(ctx,'#aed2a2',[[0,114],[56,81],[110,105],[160,78],[210,109],[271,82],[320,103],[320,180],[0,180]]);
    rect(ctx,'#e5dbc6',91,53,138,76);rect(ctx,'#d7c8b3',76,63,29,69);rect(ctx,'#d7c8b3',215,63,29,69);
    polygon(ctx,'#d78485',[[69,64],[91,35],[111,64]]);polygon(ctx,'#d78485',[[208,64],[229,35],[251,64]]);
    rect(ctx,'#886e8d',157,28,3,20);rect(ctx,'#f4b65f',160,28,20+Math.round(wave*2),9);
    // Tower windows, roof highlights, and pennants make the castle readable at small sizes.
    for (const x of [85,223]) { rect(ctx,'#82b3bb',x,78,11,18); rect(ctx,'#f1e4c9',x+5,78,1,18); rect(ctx,'#c7b9a2',x-4,106,18,2); }
    rect(ctx,'#f2aaaa',84,54,10,3);rect(ctx,'#f2aaaa',221,54,10,3);
    rect(ctx,'#876d83',90,25,2,12);rect(ctx,'#f2c46e',92,25,10,5);rect(ctx,'#876d83',228,25,2,12);rect(ctx,'#f2c46e',230,25,10,5);
    for(let x=112;x<211;x+=25){rect(ctx,'#82b3bb',x,71,10,14);rect(ctx,'#f1e4c9',x+4,71,2,14);}
    for(let i=0;i<6;i++){rect(ctx,'#f4e9d4',96+i*21,53,12,5);rect(ctx,'#c7b9a2',102+i*20,94,8,1);rect(ctx,'#c7b9a2',91+i*23,110,9,1);}
    rect(ctx,'#946f70',145,100,30,31);rect(ctx,'#ba8d82',149,104,22,27);rect(ctx,'#edc77b',165,115,2,2);polygon(ctx,'#cfbd9d',[[0,131],[320,131],[320,180],[0,180]]);polygon(ctx,'#ecdbba',[[145,130],[175,130],[225,180],[95,180]]);
  } else if(type==='underwater') {
    rect(ctx,'#7ec7dc',0,0,320,180);rect(ctx,'#a8e0e5',0,0,320,11);
    for(let i=0;i<7;i++){const x=i*53; polygon(ctx,'#98d6df',[[x,10],[x+10,10],[x+42,115],[x+23,115]]);}
    polygon(ctx,'#ecdba9',[[0,142],[49,129],[105,143],[160,128],[220,142],[275,129],[320,139],[320,180],[0,180]]);
    for(let i=0;i<9;i++){const x=i*40+7,y=142+(i*13)%18;rect(ctx,'#61a688',x,y-12,4,14);rect(ctx,'#79bb9b',x-4+Math.round(wave),y-17,12,6);rect(ctx,i%2?'#e99b86':'#d99ab2',x+13,y-5,10,8);}
    for(let i=0;i<5;i++){const x=25+i*57+Math.round(wave*3),y=51+(i*19)%49; rect(ctx,'#f6d79d',x,y,8,4);polygon(ctx,'#f6d79d',[[x+7,y+2],[x+11,y-1],[x+11,y+5]]);rect(ctx,'#476a77',x+1,y+1,1,1);}
    for(let i=0;i<7;i++){const x=20+i*46,y=24+(i*23)%80+Math.round(wave*3);rect(ctx,'#d6f1e9',x,y,3,3);rect(ctx,'#d6f1e9',x+5,y+9,2,2);}
  } else if(type==='tropical') {
    // Distant green ridges, layered trees, and an open clearing in front.
    rect(ctx,'#b1dcd0',0,0,320,180);rect(ctx,'#f8e6ab',254,14,18,18);
    polygon(ctx,'#91c3a9',[[0,103],[32,75],[66,91],[99,68],[132,91],[169,65],[210,88],[252,66],[290,87],[320,73],[320,140],[0,140]]);
    rect(ctx,'#80b796',0,95,320,48);
    for (let i=0;i<13;i++) { const x=i*27-10, y=54+(i*19)%39; rect(ctx,'#94765d',x+8,y+18,7,48); rect(ctx,i%2?'#5c9e78':'#6aa880',x,y+5,23,19);rect(ctx,'#86bd8b',x+5,y,14,10); }
    polygon(ctx,'#96c589',[[0,132],[47,118],[91,126],[140,116],[188,124],[235,115],[320,131],[320,180],[0,180]]);
    polygon(ctx,'#c6d99d',[[116,121],[187,121],[251,180],[47,180]]);
    // A rocky ledge, flowing waterfall, and little pool sit behind the characters.
    polygon(ctx,'#799a82',[[228,90],[233,68],[277,68],[283,101],[279,128],[226,130]]);
    polygon(ctx,'#a5bea0',[[228,90],[233,68],[247,68],[243,91],[240,117],[226,130]]);
    rect(ctx,'#649e9e',244,71,24,52);rect(ctx,'#a5d9d2',246,73,20,48);
    rect(ctx,'#d7f0dc',245,73,24,3);rect(ctx,'#e1f3df',248,116,17,5);
    const waterStep = (((phase / (2 * Math.PI)) % 1 + 1) % 1) * 11;
    ctx.save();ctx.beginPath();ctx.rect(246,77,20,38);ctx.clip();
    for (let col=0;col<4;col++) for (let row=-1;row<5;row++) {
      rect(ctx,col%2?'#e1f3df':'#8fcac8',248+col*5,77+row*11+waterStep+(col%2)*4,2,6);
    }
    ctx.restore();
    polygon(ctx,'#83bdaf',[[230,125],[239,117],[273,117],[288,128],[280,136],[238,136]]);
    rect(ctx,'#d0e9d4',241,123,20,2);rect(ctx,'#a9d8c8',263+Math.round(wave*2),129,12,2);
    for(let i=0;i<30;i++) { const x=(i*67)%320, y=132+(i*23)%45; const sway=Math.round(Math.sin(phase+i)*2); rect(ctx,'#578e67',x,y,2,7);rect(ctx,i%3?'#7db784':'#efd587',x-3+sway,y,7,2); }
    // Segmented vines are anchored at the canopy; their ends sway independently.
    for (let i=0;i<7;i++) {
      const x=12+i*48, length=25+i%3*6;
      for (let y=0;y<length;y+=4) {
        const offset=Math.round(Math.sin(phase+i*0.65)*(y/length)*5);
        rect(ctx,'#518e70',x+offset,y,2,5);
        if(y>8 && y%8===0) { const side=(y/8+i)%2?1:-1;rect(ctx,'#74ae79',x+offset+(side<0?-5:2),y,5,3); }
      }
    }
    rect(ctx,'#468e76',0,0,320,7);for(let i=0;i<18;i++) { const x=i*19-3;rect(ctx,i%2?'#68a878':'#559977',x,3,14,8+(i%3)*3); }
  } else if(type==='storm') {
    // Layered storm clouds and a rotating, tapered funnel without full-screen flashes.
    rect(ctx,'#a2b3bd',0,0,320,180);rect(ctx,'#8fa5af',0,65,320,65);
    polygon(ctx,'#7f989a',[[0,126],[42,110],[82,122],[123,108],[168,126],[216,112],[268,124],[320,110],[320,180],[0,180]]);
    rect(ctx,'#769994',0,136,320,44);polygon(ctx,'#96b1a3',[[0,158],[58,146],[123,157],[182,145],[253,153],[320,143],[320,180],[0,180]]);
    const sway=Math.sin(phase)*4;
    polygon(ctx,'#687f8c',[[126+sway,44],[231+sway,44],[226+sway,59],[213+sway,75],[209+sway,89],[198+sway,105],[192+sway,123],[179+sway,150],[175+sway,128],[167+sway,108],[156+sway,91],[151+sway,76],[139+sway,60]]);
    polygon(ctx,'#8197a0',[[142+sway,51],[212+sway,51],[206+sway,66],[199+sway,78],[193+sway,94],[185+sway,111],[179+sway,134],[175+sway,110],[167+sway,93],[160+sway,77],[151+sway,65]]);
    for(let i=0;i<7;i++) {
      const y=53+i*12, width=76-i*9, drift=Math.round(Math.sin(phase+i*0.65)*6);
      rect(ctx,i%2?'#a1b3b6':'#91a6aa',180+sway-width/2+drift,y,width,2+i%2);
      rect(ctx,'#718b96',181+sway-width/2+drift,y+3,Math.max(4,width-11),2);
    }
    // A small debris cloud marks where the funnel meets the ground.
    for (let i=0;i<5;i++) { const x=160+i*9+Math.round(Math.sin(phase+i)*3);rect(ctx,i%2?'#aab9a8':'#859b99',x,145+(i%2)*2,9,3); }
    cloud(ctx,12+wave*3,40,'#728894');cloud(ctx,70-wave*3,31,'#6d838f');cloud(ctx,143+wave*2,35,'#687f8c');cloud(ctx,224-wave*2,32,'#718894');cloud(ctx,272+wave*2,45,'#788d98');
    const cycle=((phase/(2*Math.PI))%1+1)%1;
    const pulse=Math.max(0,1-Math.abs(cycle-0.45)/0.12);
    const bolt=pulse*pulse*(3-2*pulse);
    if(bolt>0) {
      ctx.save();ctx.globalAlpha=bolt*0.85;
      polygon(ctx,'#fff0ad',[[86,38],[77,52],[81,52],[73,65],[78,65],[68,83],[84,64],[81,64],[91,50],[87,50],[96,38]]);
      polygon(ctx,'#e2e8c2',[[81,54],[70,57],[65,66],[72,59],[79,59]]);
      polygon(ctx,'#e2e8c2',[[79,65],[89,70],[92,79],[87,72],[75,69]]);
      ctx.restore();
    }
    for(let i=0;i<35;i++) { const x=(i*53+7)%320, y=47+((i*37+cycle*120)%120);rect(ctx,'#b2c9c9',x,y,1,5);rect(ctx,'#b2c9c9',x-1,y+4,1,2); }
  } else if(type==='wheat') {
    rect(ctx,'#b7dfe2',0,0,320,180);rect(ctx,'#f8e6a3',242,18,22,22);cloud(ctx,34+wave*3,35);cloud(ctx,172-wave*2,22);
    // Rounded, layered valley hills, with the wheat field in front.
    polygon(ctx,'#b4d2b2',[[0,103],[24,99],[48,96],[72,97],[96,101],[120,106],[144,110],[168,111],[192,109],[216,105],[240,102],[264,100],[288,101],[320,105],[320,130],[0,130]]);
    polygon(ctx,'#91b89a',[[0,113],[24,110],[48,109],[72,111],[96,115],[120,119],[144,122],[168,122],[192,119],[216,114],[240,111],[264,111],[288,113],[320,117],[320,135],[0,135]]);
    rect(ctx,'#e7c56e',0,122,320,58);
    polygon(ctx,'#efd38a',[[0,144],[48,134],[96,136],[144,147],[192,143],[242,130],[320,135],[320,180],[0,180]]);
    polygon(ctx,'#d7ad5b',[[0,161],[55,148],[112,156],[175,142],[232,151],[320,137],[320,180],[0,180]]);
    // A little windmill on the horizon. Its sails rotate over the same six-second loop.
    polygon(ctx,'#eee0bd',[[247,121],[252,83],[266,83],[271,121]]);
    polygon(ctx,'#af7865',[[249,84],[259,74],[269,84]]);
    rect(ctx,'#8e6f60',256,107,6,14);rect(ctx,'#9cc4c1',255,91,7,6);
    const angle = phase; const hubX=259, hubY=88;
    for (let i=0;i<4;i++) {
      const a=angle+i*Math.PI/2, bx=Math.cos(a), by=Math.sin(a), px=-by, py=bx;
      polygon(ctx,'#f9f0d7',[[hubX+bx*3+px,hubY+by*3+py],[hubX+bx*18+px*2,hubY+by*18+py*2],[hubX+bx*18-px*2,hubY+by*18-py*2],[hubX+bx*3-px,hubY+by*3-py]]);
    }
    rect(ctx,'#8e6f60',hubX-1,hubY-1,3,3);
    for(let i=0;i<86;i++){const x=(i*47)%320,y=126+(i*29)%54; const sway=Math.round(Math.sin(phase+i)*1.5);rect(ctx,'#a68148',x,y,1,7);rect(ctx,i%2?'#f7dd82':'#bd8a45',x+sway,y-2,3,4);}
    distantBird(ctx,83+Math.round(wave*5),51,phase,'#759c98');distantBird(ctx,105+Math.round(wave*4),58,phase+0.8,'#759c98');
    // A few petals drift gently over the valley, returning to their start each loop.
    for(let i=0;i<5;i++){const x=42+i*34+Math.round(Math.sin(phase+i)*5), y=99+(i%2)*8+Math.round(Math.cos(phase+i)*3);rect(ctx,'#f8e9b3',x,y,2,2);}
  } else if(type==='beach') {
    rect(ctx,'#9bd8e2',0,0,320,180);rect(ctx,'#ffdea4',248,20,20,20);cloud(ctx,35+wave*3,32);cloud(ctx,178-wave*2,41);
    polygon(ctx,'#9acdc8',[[0,94],[48,80],[82,93],[135,78],[186,93],[244,83],[320,94],[320,101],[0,101]]);
    rect(ctx,'#61b6c1',0,94,320,39);rect(ctx,'#419da9',0,110,320,22);rect(ctx,'#f1d5a1',0,133,320,47);
    for(let i=0;i<13;i++){let x=(i*53+Math.round(wave*5))%320;rect(ctx,'#d4f1e4',x,104+(i%3)*10,20+(i%3)*8,2);}
    for(let i=0;i<24;i++) rect(ctx,'#d9b786',(i*79)%320,142+(i*17)%36,2,1);
    // Foam eases in and out at the shore; a tiny sailboat rocks on the horizon.
    for(let i=0;i<8;i++){const x=i*43+Math.round(Math.sin(phase+i)*3);rect(ctx,'#e7f2db',x,131+Math.round(wave*2),24,2);}
    const boatY=97+Math.round(wave);rect(ctx,'#a86d65',204,boatY+7,17,3);rect(ctx,'#756d67',211,boatY-3,1,10);polygon(ctx,'#fff2d6',[[212,boatY-3],[212,boatY+5],[220,boatY+5]]);
    distantBird(ctx,68+Math.round(wave*4),54,phase,'#f4f4dd');
    rect(ctx,'#eab3a0',26,157,5,2);rect(ctx,'#f8e6c5',28,155,2,2);
  } else if(type==='mountain') {
    rect(ctx,'#b9dbe5',0,0,320,180);rect(ctx,'#ffe5a7',254,23,19,19);cloud(ctx,45+wave*2,28);
    polygon(ctx,'#8ba9b4',[[0,123],[64,48],[117,117],[166,39],[248,121],[283,64],[320,111],[320,180],[0,180]]);
    polygon(ctx,'#edf0e3',[[45,70],[64,48],[81,72],[70,68],[64,73],[57,66]]);polygon(ctx,'#edf0e3',[[145,64],[166,39],[187,69],[176,63],[169,70],[161,61],[154,67]]);
    polygon(ctx,'#a4bfbd',[[0,120],[40,87],[90,122],[145,79],[205,123],[266,90],[320,120],[320,150],[0,150]]);
    polygon(ctx,'#5e8a7e',[[0,132],[55,105],[109,135],[165,108],[230,130],[279,101],[320,121],[320,180],[0,180]]);
    rect(ctx,'#a6c58e',0,140,320,40);polygon(ctx,'#c4d2a0',[[137,140],[149,140],[206,180],[101,180]]);for(let i=0;i<17;i++){let x=(i*43)%320,y=112+(i*17)%28;rect(ctx,'#416c61',x+5,y+9,3,10);polygon(ctx,'#477765',[[x,y+12],[x+7,y-4],[x+14,y+12]]);}
    // A distant cabin and gliding birds add a sense of scale to the mountains.
    rect(ctx,'#b59779',244,132,18,11);polygon(ctx,'#8a6e61',[[241,132],[253,123],[265,132]]);rect(ctx,'#f2dfaa',248,135,4,4);
    distantBird(ctx,70+Math.round(wave*6),35,phase,'#6b9299');distantBird(ctx,90+Math.round(wave*5),42,phase+1,'#6b9299');
    for(let i=0;i<8;i++){const x=(i*37+12)%320,y=149+(i*11)%27;rect(ctx,'#f4df9b',x+Math.round(Math.sin(phase+i)),y,2,2);}
  } else if(type==='office') {
    rect(ctx,'#d7e8e4',0,0,320,180);rect(ctx,'#c7ddd9',0,90,320,40);
    rect(ctx,'#edf5e9',25,20,105,68);rect(ctx,'#8dc6d2',30,25,95,58);rect(ctx,'#f8e6ac',103,31,11,11);
    for(let i=0;i<7;i++){const x=31+i*15,h=12+(i*17)%22;rect(ctx,'#a4bfbe',x,83-h,13,h);}
    // Clouds drift slowly past the window.
    ctx.save();ctx.beginPath();ctx.rect(30,25,95,58);ctx.clip();cloud(ctx,34+Math.sin(phase)*4,43,'#d7eae2');ctx.restore();
    rect(ctx,'#edf5e9',76,25,4,58);rect(ctx,'#edf5e9',30,52,95,4);
    rect(ctx,'#a6c4bd',194,27,84,54);rect(ctx,'#f1f4e7',198,31,76,46);
    rect(ctx,'#d8be9f',214,89,87,9);polygon(ctx,'#ba9f86',[[214,98],[301,98],[298,125],[217,125]]);
    rect(ctx,'#8d786b',224,117,6,24);rect(ctx,'#8d786b',290,117,6,24);rect(ctx,'#657c7a',242,73,30,18);rect(ctx,'#b5d5d2',245,76,24,12);
    rect(ctx,'#b88870',282,103,10,9);rect(ctx,'#7ba681',285,88,4,16);rect(ctx,'#8bb68b',280+wave*2,91,14,4);
    // A warm mug and a gently rising curl of steam make the workspace feel inhabited.
    rect(ctx,'#e5e1d1',221,83,9,7);rect(ctx,'#90a9a0',230,85,2,4);rect(ctx,'#b5cec8',224+Math.round(wave),78,1,4);rect(ctx,'#d9eae1',227+Math.round(wave),75,1,3);
    rect(ctx,'#9bafa2',208,41,20,2);rect(ctx,'#b9cbc0',208,46,15,2);rect(ctx,'#d1a593',208,54,10,7);
    polygon(ctx,'#b8c5b5',[[0,120],[320,120],[320,180],[0,180]]);for(let i=0;i<8;i++){const x=i*50-15;polygon(ctx,'#aabbb0',[[160,120],[x,180],[x+2,180]]);}rect(ctx,'#d5e0cb',0,137,320,2);
  } else if(type==='stage') {
    rect(ctx,'#233c55',0,0,320,180);rect(ctx,'#33546a',38,22,244,105);
    polygon(ctx,'#f0d99d33',[[78,14],[98,14],[150+wave*5,128],[20+wave*5,128]]);polygon(ctx,'#f0d99d33',[[222,14],[242,14],[300-wave*5,128],[170-wave*5,128]]);
    rect(ctx,'#8d5360',0,0,39,132);rect(ctx,'#8d5360',281,0,39,132);rect(ctx,'#a96a73',0,0,320,18);
    for(let x=5;x<37;x+=10)rect(ctx,'#a96a73',x,18,3,111);for(let x=287;x<320;x+=10)rect(ctx,'#a96a73',x,18,3,111);
    rect(ctx,'#efd5a2',32,125,256,4);polygon(ctx,'#a77b69',[[35,129],[285,129],[320,180],[0,180]]);
    for(let x=-80;x<400;x+=50)polygon(ctx,'#c99d81',[[160,129],[x,180],[x+2,180]]);for(let y=144;y<180;y+=12)rect(ctx,'#bd927c',0,y,320,1);
    // Footlights and a gently swaying pair of curtain tassels frame the stage.
    for(let i=0;i<9;i++){const x=48+i*28;rect(ctx,'#d6b98c',x,124,5,2);rect(ctx,'#f8dda0',x+1,122,3,2);}
    for(const x of [28,290]) {const sway=Math.round(wave*2);rect(ctx,'#e6c491',x+sway,91,2,13);rect(ctx,'#f2d6a1',x-2+sway,103,6,5);}
  } else if(type==='boxing') {
    rect(ctx,'#273d53',0,0,320,180);rect(ctx,'#40586a',0,30,320,85);
    // Fans in two rows raise and lower their arms as they cheer.
    const shirts=['#dc8d7c','#6fa9a9','#e1bf73','#a391ba','#a1b995'];
    const skin=['#f0c4a0','#d3a487','#b98268','#edd5b8'];
    for (let row=0;row<2;row++) for (let i=0;i<20;i++) {
      const x=i*17+(row%2)*8-2, y=32+row*25;
      const cheer=Math.round((1+Math.sin(phase+i*0.8+row))*3);
      rect(ctx,skin[(i+row)%skin.length],x+4,y,7,7);
      rect(ctx,shirts[(i+row*2)%shirts.length],x+2,y+7,11,10);
      rect(ctx,shirts[(i+row*2)%shirts.length],x,y+7-cheer,2,8);
      rect(ctx,shirts[(i+row*2)%shirts.length],x+13,y+7-cheer,2,8);
    }
    rect(ctx,'#596f7b',0,80,320,100);
    // The mat has equal width and height in the scene's pixel grid.
    rect(ctx,'#e5e9d8',108,62,104,104);rect(ctx,'#a9ccd1',112,66,96,96);
    rect(ctx,'#96bbc2',112,113,96,1);rect(ctx,'#96bbc2',112,137,96,1);
    for(const y of [76,88,100]) { rect(ctx,y===88?'#de8178':'#f3eddb',108,y,104,3); }
    rect(ctx,'#d26e68',105,58,7,108);rect(ctx,'#70a6b0',208,58,7,108);
    rect(ctx,'#f6e5c7',102,55,13,7);rect(ctx,'#f6e5c7',205,55,13,7);
    // Two commentators sit at a desk beside the ring.
    rect(ctx,'#e0c2a3',235,122,70,6);rect(ctx,'#6b7880',239,128,62,31);rect(ctx,'#92a7a5',244,132,52,15);
    for (let i=0;i<2;i++) {const x=247+i*24;rect(ctx,skin[i+1],x,108,10,10);rect(ctx,i?'#8a789b':'#6a9c92',x-2,118,14,9);rect(ctx,'#343f4d',x-1,107,12,2);rect(ctx,'#343f4d',x-2,109,2,6);rect(ctx,'#343f4d',x+10,109,2,6);rect(ctx,'#33434b',x+11,116,7,1);}
    rect(ctx,'#d76f69',260,137,18,5);
    // Overhead arena lights and a simple scoreboard stay behind the ring.
    rect(ctx,'#263b4d',130,5,60,14);rect(ctx,'#e4d7b6',137,9,13,5);rect(ctx,'#a9ccd1',155,9,10,5);rect(ctx,'#e4d7b6',171,9,13,5);
    for(const x of [26,76,220,270]) {rect(ctx,'#c8d1c5',x,8,12,3);rect(ctx,'#f4e3ba',x+2,11,8,3);}
  } else if(type==='city-morning' || type==='city') {
    cityscape(ctx,type==='city-morning',phase);
  } else if(type==='space') {
    rect(ctx,'#172a49',0,0,320,180);rect(ctx,'#203c60',0,120,320,60);
    for(let i=0;i<65;i++){const x=(i*83+11)%320,y=8+(i*53)%118;const glow=(1+Math.sin(phase+i*1.7))/2;const color=glow>0.67?'#f8eaca':glow>0.33?'#bec9c5':'#839db5';rect(ctx,color,x,y,i%9===0?2:1,i%9===0?2:1);}
    rect(ctx,'#dda889',225,19,37,29);rect(ctx,'#e8bb98',231,14,24,39);rect(ctx,'#c98e7d',230,36,8,4);rect(ctx,'#c98e7d',245,22,9,3);
    // A ringed planet and a slowly orbiting moon add depth behind the comet.
    rect(ctx,'#b1b8c5',35,51,18,3);rect(ctx,'#a5bac4',39,46,10,12);rect(ctx,'#e0d6bb',42,43,5,18);
    const moonX=271+Math.round(Math.cos(phase)*7), moonY=69+Math.round(Math.sin(phase)*3);rect(ctx,'#e6d8b5',moonX,moonY,5,5);rect(ctx,'#b2bccc',moonX+1,moonY+1,2,2);
    rect(ctx,'#cd9b88',219,38,47,2);rect(ctx,'#e6c2a6',222,35,44,2);
    // A comet crosses the sky; the alien craft fades in and out.
    const cycle = ((phase / (2 * Math.PI)) % 1 + 1) % 1;
    const cometX = 340 - cycle * 385, cometY = 25 + cycle * 50;
    rect(ctx,'#d59878',cometX+8,cometY-4,15,2);rect(ctx,'#f4c985',cometX+4,cometY-2,13,3);rect(ctx,'#fff0c7',cometX,cometY,6,4);
    const visible = Math.max(0, Math.sin(phase));
    if (visible > 0) {
      ctx.save();ctx.globalAlpha = visible * 0.9;
      rect(ctx,'#91c7c6',155,36,14,4);rect(ctx,'#bfe5d5',158,31,8,5);rect(ctx,'#72b398',152,40,20,4);
      rect(ctx,'#e9ebaa',156,41,2,2);rect(ctx,'#e9ebaa',166,41,2,2);ctx.restore();
    }
    polygon(ctx,'#566b80',[[0,147],[45,128],[93,145],[138,125],[197,144],[257,128],[320,145],[320,180],[0,180]]);
    polygon(ctx,'#8090a1',[[0,165],[52,149],[110,167],[173,147],[233,164],[279,149],[320,161],[320,180],[0,180]]);
    for(let i=0;i<12;i++) rect(ctx,'#a7acb4',(i*79+15)%320,151+(i*13)%26,6,2);
  }
}
// Small, deliberately placed clusters add material and identifying details without
// changing item dimensions, hit targets, or adding a ground shadow. Coordinates use
// the existing 2x scene grid and are rendered with the sprite's animated bounce.
const SPRITE_ACCENTS = {
  girl: [['#a4767e',8,3,6,2],['#f5d6be',10,16,4,2],['#f2a2a3',8,24,2,3]],
  boy: [['#94705d',8,3,6,2],['#b1ded6',10,17,4,2],['#72b1b8',8,23,2,3]],
  'elder-woman': [['#f7f3e8',8,3,6,2],['#e7d5e0',10,17,4,2],['#b9a2c8',8,24,2,3]],
  'elder-man': [['#f7f3e8',8,3,6,2],['#d7e5cd',10,17,4,2],['#a8c4a4',8,23,2,3]],
  infant: [['#ae7a57',8,2,4,2],['#fff7d9',8,16,6,2]],
  'baby-boy': [['#ae7a57',8,2,4,2],['#b8e4ed',8,15,7,2],['#f9f2df',10,19,4,2]],
  'baby-girl': [['#ae7a57',8,2,4,2],['#f3bfd0',8,15,7,2],['#f9f2df',10,19,4,2]],
  businessman: [['#8d6a52',11,3,7,2],['#d8e6e5',12,16,3,2],['#f3ce9d',27,25,2,2]],
  astronaut: [['#dceae6',9,2,12,2],['#e8c77d',12,19,3,2],['#84b6c0',14,22,4,2]],
  buzz: [['#a99bd3',12,2,8,2],['#d3e6ba',8,18,4,2],['#e9a29b',19,19,3,2]],
  gundam: [['#f9f8e9',13,8,11,2],['#a7c7df',10,21,5,2],['#f1d77d',17,24,5,2]],
  dog: [['#f0c897',7,8,3,2],['#e7ae94',10,15,3,1]],
  cat: [['#f4cfbd',5,5,2,2],['#f4cfbd',17,5,2,2],['#efe5d2',6,18,3,2]],
  sheep: [['#fff9e8',8,4,4,2],['#fff9e8',4,15,3,2]],
  cow: [['#fff9eb',8,7,4,2],['#f4cfbc',22,12,4,2]],
  bird: [['#a9dce6',14,4,4,2]],
  turtle: [['#a5c78b',8,5,6,2],['#a5c78b',18,9,4,2]],
  dinosaur: [['#e7b87d',32,3,7,2],['#e7b87d',22,20,5,2]],
  godzilla: [['#a6c4a8',30,3,5,2],['#84a890',24,23,4,2]],
  kong: [['#b6947d',12,3,8,2],['#e5c4a5',14,18,7,2]],
  'baby-trolley': [['#b7d9d5',9,5,10,2],['#4d8993',8,25,17,2]],
  airplane: [['#d7e7e2',18,11,16,2],['#f2d18a',44,16,3,2]],
  helicopter: [['#f2bc8f',27,7,9,2],['#dcefeb',28,11,7,2]],
  balloon: [['#ffe9a8',18,5,6,3],['#f7d8aa',17,26,8,2]],
  ambulance: [['#c8dfe0',12,18,20,2],['#f8e6bd',38,14,4,2]],
  car: [['#eeb3a4',8,11,24,2],['#fbe8b6',4,14,3,2]],
  bike: [['#f0c292',14,9,5,2]],
  scooter: [['#c4e7d7',25,9,2,4]],
  spaceship: [['#f2f7e8',14,5,8,2],['#f6df9e',15,13,3,2]],
  rocket: [['#fff9e4',8,7,3,8],['#d6f0ed',10,9,2,2]],
  station: [['#a3c4df',7,7,6,2],['#a3c4df',43,7,6,2]],
  ship: [['#d9ece5',18,5,5,2],['#f4cba3',6,15,26,2]],
  boat: [['#fff9e9',21,7,2,5],['#e3b196',8,16,20,2]],
  combine: [['#b6d59a',18,8,12,2],['#f8e1a0',42,13,7,2]],
  'traffic-light': [['#94a8a0',9,1,7,1]],
  lifesaver: [['#fffaf0',10,2,5,1]],
};
function drawSpriteAccents(ctx, type, x, y, bounce) {
  for (const [color, dx, dy, width, height] of SPRITE_ACCENTS[type] ?? []) {
    rect(ctx, color, x + dx, y + dy + bounce, width, height);
  }
}
// Positions are in canvas pixels so smiles stay crisp on every sprite and export.
const SMILING_FACES = {
  girl: [9, 10], boy: [9, 10], 'elder-woman': [9, 10], 'elder-man': [9, 10],
  infant: [9, 8], 'baby-boy': [9, 8], 'baby-girl': [9, 8],
  businessman: [13, 8], astronaut: [13, 10], buzz: [13, 8],
};
function sprite(ctx, item, phase, selected) {
  const isAnimal = ['dog','cat','sheep','cow','turtle','godzilla','kong','dinosaur','bird','fox','rabbit','dolphin','dragon','donkey','unicorn'].includes(item.type);
  const isPlant = ['tree','grass','flower','sunflower','cactus','palm'].includes(item.type);
  const pixels = SPRITES[item.type] ?? person;
  const pal=PALETTES[item.type]; const scale=2; const { width, height: h } = spriteSize(item.type);
  const x=Math.round(item.x-width/2), y=Math.round(item.y-h); const t=phase+item.seed;
  const bounce=isPlant || item.type === 'traffic-light' ? 0 : item.type === 'sheep' ? -Math.round(Math.max(0, Math.sin(t)) * 3) : Math.round(Math.sin(t * (isAnimal ? 2 : 1)) * 0.8);
  if (item.type === 'godzilla') {
    // Separate pointed dorsal plates sit behind the body, rather than a flat ridge.
    for (let i=0;i<5;i++) {
      const bx=x+22-i*4, by=y+8+i*5+bounce;
      polygon(ctx,'#c7e4c6',[[bx,by],[bx-8,by-4],[bx-3,by+5],[bx+3,by+6]]);
    }
  }
  pixels.forEach((row,py)=>[...row].forEach((ch,px)=>{
    if (!pal[ch]) return;
    // Goku's arms are drawn separately so his hands can charge and push forward.
    if (item.type === 'goku' && py >= 9 && py <= 12 && (px <= 3 || px >= 11)) return;
    let dx=px*scale; let dy=py*scale+bounce;
    if (isPlant && py < pixels.length - 4) dx += Math.round(Math.sin(t) * (item.type === 'palm' ? 2 : 1));
    if (['baby-boy','baby-girl'].includes(item.type) && py >= 10) dy += (px < 6 ? 1 : -1) * Math.round(Math.sin(t) * 1.5);
    if (item.type === 'infant' && py >= 6) dx += Math.round(Math.sin(t) * 1.5);
    if (item.type === 'traffic-light' && ['R','Y','G'].includes(ch)) {
      const active = item.lightOn && (ch === ['R','Y','G'][Math.floor(((phase % (2 * Math.PI)) / (2 * Math.PI)) * 3) % 3]);
      rect(ctx, active ? pal[ch] : '#384442', x+dx,y+dy,scale,scale); return;
    }
    // Their gestures use the same slow, loopable phase as the scene and GIF export.
    if (item.type === 'wizard' && py >= 13 && py <= 15 && px >= 12) dy -= Math.round((1 + Math.sin(t)) * 1.2);
    if (item.type === 'witch' && py >= 14 && py <= 16) dx += Math.round(Math.sin(t) * 0.8);
    if (item.type === 'king' && py >= 10 && py <= 11 && px >= 10) dy -= Math.round((1 + Math.sin(t)) * 1.2);
    if (item.type === 'queen' && py >= 12 && py <= 15) dx += Math.round(Math.sin(t) * 0.8);
    if (item.type === 'unicorn' && ch === 'P') dy += Math.round(Math.sin(t) * 1.5);
    if (item.type === 'unicorn' && py >= 12 && px >= 10) dy += (px < 16 ? 1 : -1) * Math.round(Math.sin(t) * 0.8);
    if (item.type === 'dragon' && ch === 'W') dy += Math.round(Math.sin(t) * 1.5);
    if (item.type === 'donkey' && py < 4) dx += Math.round(Math.sin(t) * 0.8);
    if (item.type === 'knight' && py >= 9 && py <= 13 && px <= 3) dy -= Math.round((1 + Math.sin(t)) * 0.8);
    if (item.type === 'princess' && py >= 9 && py <= 10 && px >= 11) dy -= Math.round((1 + Math.sin(t)) * 1.2);
    if (item.type === 'gundam' && py >= 10 && py <= 14 && px >= 16) dy -= Math.round((1 + Math.sin(t)) * 1.5);
    if (item.type === 'godzilla' && py >= 16 && px < 7) dy += Math.round(Math.sin(t) * 1.5);
    if (['astronaut','buzz','businessman'].includes(item.type) && py >= 8 && py <= 11 && px >= pixels[py].length - 4) dy -= Math.round((1 + Math.sin(t)) * 1.5);
    if (item.type === 'kong' && py >= 8 && py <= 11 && px <= 3) dy -= Math.round((1 + Math.sin(t)) * 2);
    if (item.type === 'bird' && ch === 'L') dy += Math.round(Math.sin(t * 2) * 2);
    if (item.type === 'dinosaur' && py >= 16) dy += (px < 12 ? 1 : -1) * Math.round(Math.sin(t) * 1.5);
    if (item.type === 'dinosaur' && py >= 8 && py <= 14 && px < 7) dy += Math.round(Math.sin(t) * 1.5);
    if (item.type === 'dinosaur' && py >= 9 && py <= 10 && px >= 20) dy += Math.round(Math.sin(t) * 1.5);
    if (item.type === 'balloon' && py < 10) dx += Math.round(Math.sin(t) * 1.5);
    if (item.type === 'boat' && ch === 'W') dx += Math.round(Math.sin(t) * 1.5);
    if (item.type === 'boy' && py >= 13 && Math.sin(t * 2) > 0) dy += px < 6 ? 1 : -1;
    if (item.type === 'girl' && py >= 9 && py <= 11 && px >= 9) dy -= Math.round((1 + Math.sin(t)) * 1.5);
    if (item.type === 'elder-woman' && py >= 9 && py <= 11 && px <= 2) dy -= Math.round((1 + Math.sin(t)));
    if (item.type === 'elder-man' && py >= 9 && py <= 11 && px >= 9) dy -= Math.round((1 + Math.sin(t)));
    if (item.type === 'sheep' && ch === 'W' && py <= 2) dy -= Math.sin(t) > 0.5 ? 1 : 0;
    rect(ctx,pal[ch],x+dx,y+dy,scale,scale);
  }));
  drawSpriteAccents(ctx, item.type, x, y, bounce);
  if (item.type === 'wizard') {
    // The star at the top of the staff drifts gently instead of flashing.
    const hand = Math.round((1 + Math.sin(t)) * 1.2);
    rect(ctx, '#a88160', x+35,y+18+bounce-hand,2,18);
    rect(ctx, '#f6d47f', x+33,y+16+bounce-hand,6,2);
    rect(ctx, '#f6d47f', x+35,y+14+bounce-hand,2,6);
  }
  if (item.type === 'witch') {
    // A little broom swings at her side.
    const sway = Math.round(Math.sin(t) * 2);
    rect(ctx, '#987358', x+34+sway,y+17+bounce,2,17);
    rect(ctx, '#e3b46d', x+31+sway,y+32+bounce,8,4);
    rect(ctx, '#bd8b5a', x+33+sway,y+35+bounce,1,2);
  }
  if (item.type === 'knight') {
    // A small heraldic shield makes the armor easy to recognize.
    const lift = Math.round((1 + Math.sin(t)) * 0.8);
    polygon(ctx, '#607d8e', [[x+1,y+18+bounce-lift],[x+11,y+18+bounce-lift],[x+10,y+29+bounce-lift],[x+6,y+33+bounce-lift],[x+2,y+29+bounce-lift]]);
    rect(ctx, '#f1ca6e', x+5,y+20+bounce-lift,2,9);rect(ctx, '#f1ca6e', x+3,y+23+bounce-lift,6,2);
  }
  if (SMILING_FACES[item.type]) {
    const [mouthX, mouthY] = SMILING_FACES[item.type];
    const faceX = x + mouthX, faceY = y + mouthY + bounce;
    // Replace the former single mouth pixel with a small upturned smile.
    rect(ctx, pal.S, faceX, faceY, 6, 3);
    rect(ctx, '#9a5c5a', faceX, faceY, 1, 1);
    rect(ctx, '#9a5c5a', faceX + 5, faceY, 1, 1);
    rect(ctx, '#9a5c5a', faceX + 1, faceY + 1, 4, 1);
  }
  if (item.type === 'spaceship' || item.type === 'rocket') {
    const flame = 3 + Math.round((1 + Math.sin(t*2)) * 2);
    rect(ctx,'#f3bf72',x+Math.round(width/2)-2,item.y-5,4,flame);
  }
  if (['car','ambulance','bike','scooter','combine'].includes(item.type)) {
    const spin = Math.sin(t*2) > 0;
    const wheelXs = item.type === 'car' ? [x+6,x+width-10] : item.type === 'ambulance' ? [x+10,x+width-10] : [x+4,x+width-8];
    wheelXs.forEach((wheelX) => rect(ctx, '#f4e3ba', wheelX+(spin?1:0), item.y-5,2,2));
  }
  if (item.type === 'baby-trolley') {
    // The small wheel hubs move gently as the trolley rocks in place.
    const wheelShift = Math.round(Math.sin(t * 2));
    for (const wheelX of [x + 9, x + 25]) rect(ctx,'#f4eee0',wheelX+wheelShift,y+30+bounce,2,2);
  }
  if (item.type === 'helicopter') {
    // Rotor changes length with a gentle rotation, inside the selectable bounds.
    rect(ctx,'#e6efdf',x+4,y+2+bounce,width-8,2);
    const blade = 8 + Math.round((1 + Math.cos(t * 2)) * 8);
    rect(ctx,'#415960',x+width/2-blade/2,y+2+bounce,blade,2);
  }
  if (item.type === 'airplane') rect(ctx,'#f2d18a',x+width-7,y+14+bounce,3,2);
  if (item.type === 'bird') rect(ctx,'#f3d288',x+width-5,y+7+bounce,3,2);
  // These small details give each object a readable identity without rapid flashing.
  if (item.type === 'infant') {
    rect(ctx,'#e5ad87',x+8,y+12+bounce,8,2); // swaddle fold
  }
  if (item.type === 'baby-girl') {
    rect(ctx,'#f3bf63',x+4,y+2+bounce,3,3);rect(ctx,'#f3bf63',x+8,y+2+bounce,3,3);
  }
  if (item.type === 'ambulance') {
    const light = (1 + Math.sin(t)) / 2;
    rect(ctx, light > 0.5 ? '#e87470' : '#9ebdce', x+14,y-2+bounce,5,3);
    rect(ctx, '#f5daa3',x+width-5,y+13+bounce,3,2);
  }
  if (item.type === 'palm') {
    const sway = Math.round(Math.sin(t)*2);
    rect(ctx,'#76563f',x+16+sway,y+8,4,4);rect(ctx,'#76563f',x+21+sway,y+8,4,4);
  }
  if (item.type === 'astronaut') {
    rect(ctx,'#d7f0ec',x+9,y+7+bounce,5,2); // visor glint
    rect(ctx,'#e98672',x+14,y+20+bounce,2,2);
  }
  if (item.type === 'gundam') {
    rect(ctx,'#e7f2d5',x+16,y+12+bounce,8,2); // gentle visor highlight
  }
  if (item.type === 'buzz') {
    rect(ctx,'#8cbd64',x+2,y+12+bounce,3,6);rect(ctx,'#8cbd64',x+width-5,y+12+bounce,3,6);
  }
  if (item.type === 'businessman') {
    rect(ctx,'#e7c894',x+width-5,y+24+bounce,3,2); // suitcase clasp
  }

  if (item.type === 'bike') {
    rect(ctx,'#34474d',x+12,y+3+bounce,7,2); // saddle
    rect(ctx,'#34474d',x+26,y+1+bounce,6,2); // handlebars
    const pedal = Math.round(Math.sin(t)*2);rect(ctx,'#e8c67b',x+19+pedal,y+15+bounce,3,2);
  }
  if (item.type === 'scooter') rect(ctx,'#f3dfaa',x+width-8,y+8+bounce,3,2);
  if (item.type === 'combine') {
    const reel=Math.round(Math.sin(t)*2);rect(ctx,'#f7dfa1',x+width-8,y+12+reel+bounce,6,2);
  }
  if (item.type === 'ship' || item.type === 'boat' || item.type === 'lifesaver') {
    rect(ctx,'#e4f2df',x+3,item.y+2,7+Math.round((1+Math.sin(t))*2),1);
    rect(ctx,'#e4f2df',x+width-10,item.y+3,7,1);
  }
  if (item.type === 'station') {
    rect(ctx,Math.sin(t)>0?'#f7da83':'#8cbac6',x+Math.round(width/2),y+5+bounce,2,2);
  }
  if (item.type === 'tree') {
    const sway=Math.round(Math.sin(t));rect(ctx,'#d7db90',x+8+sway,y+6,3,3);rect(ctx,'#b4d48a',x+21+sway,y+9,3,3);
  }
  if (item.type === 'grass') rect(ctx,'#a8cd83',x+12+Math.round(Math.sin(t)),y+5,2,4);
  if (item.type === 'cactus') { rect(ctx,'#d6e5ad',x+13,y+6,1,3);rect(ctx,'#d6e5ad',x+18,y+13,1,3); }
  if (item.type === 'goku') {
    // Bring both hands together, thrust forward, then relax before the loop repeats.
    const action = ((phase / (2 * Math.PI)) % 1 + 1) % 1;
    const ease = (value) => { const v = Math.max(0, Math.min(1, value)); return v * v * (3 - 2 * v); };
    const charge = ease((action - 0.08) / 0.12);
    const push = ease((action - 0.36) / 0.10);
    const relax = 1 - ease((action - 0.76) / 0.14);
    const handX = Math.round(x + 24 + 4 * charge + 10 * push * relax);
    const handY = Math.round(y + 23 + bounce - 2 * charge);
    // Orange sleeves, blue wristbands and two hands stay connected through each pose.
    rect(ctx, '#ef9551', x + 7, y + 19 + bounce, 8, 4);
    rect(ctx, '#ef9551', x + 19, y + 19 + bounce, Math.max(4, handX - x - 19), 4);
    rect(ctx, '#557fb3', handX - 4, handY - 5, 4, 4);
    rect(ctx, '#557fb3', handX - 4, handY + 3, 4, 4);
    rect(ctx, '#efc19e', handX, handY - 5, 4, 4);
    rect(ctx, '#efc19e', handX, handY + 3, 4, 4);
    if (action > 0.18 && action < 0.82) {
      const travel = ease((action - 0.38) / 0.38);
      const orbX = handX + 5 + Math.round(36 * travel);
      const alpha = Math.min(1, (action - 0.18) / 0.08, (0.82 - action) / 0.08);
      const radius = Math.round(5 + 6 * ease((action - 0.18) / 0.20));
      ctx.save();
      ctx.globalAlpha *= alpha;
      if (travel > 0) {
        const beamLength = Math.max(1, orbX - handX - 5);
        rect(ctx, '#75d7ec', handX + 4, handY - 6, beamLength, 12);
        rect(ctx, '#afeaf3', handX + 4, handY - 4, beamLength, 8);
        rect(ctx, '#e8fbf2', handX + 4, handY - 2, beamLength, 4);
      }
      rect(ctx, '#75d7ec', orbX - radius, handY - radius + 3, radius * 2, radius * 2 - 6);
      rect(ctx, '#75d7ec', orbX - radius + 3, handY - radius, radius * 2 - 6, radius * 2);
      rect(ctx, '#afeaf3', orbX - radius + 3, handY - radius + 3, radius * 2 - 6, radius * 2 - 6);
      rect(ctx, '#e8fbf2', orbX - radius + 6, handY - radius + 6, Math.max(2, radius * 2 - 12), Math.max(2, radius * 2 - 12));
      // A few steady pixel sparks suggest energy without a distracting flash.
      rect(ctx, '#75d7ec', orbX - 3, handY - radius - 4, 5, 2);
      rect(ctx, '#afeaf3', orbX + radius + 2, handY - 2, 4, 3);
      rect(ctx, '#75d7ec', orbX - 2, handY + radius + 2, 4, 2);
      ctx.restore();
    }
  }
  if (item.type === 'godzilla' && Math.sin(t) > 0.62) {
    // A soft, looping burst of fire comes from the snout.
    const flicker = Math.sin(t*5)>0 ? 2 : 0;
    rect(ctx,'#ec8a5e',x+width-3,y+9+bounce,12,7);
    rect(ctx,'#ec8a5e',x+width+8,y+7+bounce,8+flicker,8);
    rect(ctx,'#f6c873',x+width-2,y+11+bounce,16+flicker,3);
    rect(ctx,'#f6c873',x+width+16+flicker,y+8+bounce,3,3);
  }
  if (item.type === 'kong' && Math.sin(t)>0.25) rect(ctx, '#d0ae91', x+2,y+14+bounce,3,3);
  if (item.type === 'turtle') {
    rect(ctx,'#a1be7c',x+width-8,y+7+bounce,7,5);
    rect(ctx,'#303c39',x+width-4,y+8+bounce,2,2);
    rect(ctx,'#c2d993',x+9,y+7+bounce,5,3);
    rect(ctx,'#a1be7c',x+4+Math.round(Math.sin(t)*2),y+17+bounce,5,3);
  }
  if (item.type === 'dog') rect(ctx,'#8c573f',x-2,y+14+Math.round(3*Math.sin(t*2)),3,3);
  if (item.type === 'cat') { rect(ctx,'#9b806f',x-3,y+17+Math.round(2*Math.sin(t)),3,7); rect(ctx,'#9b806f',x-5,y+15+Math.round(2*Math.sin(t)),3,3); }
  if (item.type === 'elder-man') { rect(ctx,'#8b664a',x+23,y+18+bounce,2,13); rect(ctx,'#8b664a',x+21,y+17+bounce,4,2); }
  if (selected) { ctx.strokeStyle='#fff9d6'; ctx.lineWidth=1; ctx.setLineDash([2,2]); ctx.strokeRect(x-4,y-4,width+8,h+7); ctx.setLineDash([]); }
}
// Short, friendly thoughts keep each kind of character recognizable. The choice is
// stable for a loop, rather than randomizing every rendered animation frame.
const THOUGHTS = {
  wizard: ['Ready to explore!', 'Time for a story!'],
  witch: ['Hello, friend!', 'Let\'s explore!'],
  king: ['What a lovely day!', 'Hello, friend!'],
  queen: ['Time for a story!', 'Hello, friend!'],
  unicorn: ['Neigh!', 'Neigh neigh!'],
  knight: ['Ready for adventure!', 'Hello, friend!'],
  princess: ['Time for a story!', 'Let\'s explore!'],
  dragon: ['Roar!', 'Roar roar!'],
  donkey: ['Hee haw!', 'Hee haw!'],
  fairy: ['Let\'s explore!', 'Time for a story!'],
  robot: ['Hello, friend!', 'Ready to explore!'],
  fox: ['Yip yip!', 'Yip!'],
  rabbit: ['Sniff sniff!', 'Sniff!'],
  dolphin: ['Click click!', 'Click!'],
  girl: ['What a lovely day!', 'Let\'s explore!', 'I spy a butterfly!'],
  boy: ['Where to next?', 'Let\'s play!', 'What a cool place!'],
  infant: ['Goo goo!', 'So cozy!', 'Hello, world!'],
  'baby-boy': ['Peekaboo!', 'Tiny steps!', 'Hee hee!'],
  'baby-girl': ['Peekaboo!', 'Look at me!', 'Hee hee!'],
  'elder-woman': ['What a lovely day!', 'Time for a story!', 'Hello, dear!'],
  'elder-man': ['Off we go!', 'What a view!', 'Hello, friend!'],
  astronaut: ['Stars are amazing!', 'Ready to explore!', 'One giant hop!'],
  businessman: ['Time for a break!', 'Nice day for a walk!', 'Where\'s my lunch?'],
  buzz: ['Ready for adventure!', 'To the stars!', 'Mission: have fun!'],
  gundam: ['Ready to explore!', 'Hello, friend!', 'Time to fly!'],
  goku: ['Kame... Kame...', 'Kamehameha!'],
  dog: ['Woof woof!', 'Woof!', 'Arf arf!'],
  cat: ['Meow meow!', 'Meow!', 'Purr purr!'],
  sheep: ['Baa baa!', 'Baa!'],
  cow: ['Moo moo!', 'Moo!'],
  dinosaur: ['Roar!', 'Roar roar!'],
  bird: ['Tweet tweet!', 'Chirp chirp!'],
  turtle: ['Hiss!', 'Hiss hiss!'],
  godzilla: ['Rawr!', 'Roar roar!'],
  kong: ['Ooh ooh!', 'Roar!'],
};
// Integer-aligned bitmap letters avoid canvas font antialiasing in previews and GIFs.
const BUBBLE_FONT = {
  A:['01110','10001','10001','11111','10001','10001','10001'],
  B:['11110','10001','10001','11110','10001','10001','11110'],
  C:['01111','10000','10000','10000','10000','10000','01111'],
  D:['11110','10001','10001','10001','10001','10001','11110'],
  E:['11111','10000','10000','11110','10000','10000','11111'],
  F:['11111','10000','10000','11110','10000','10000','10000'],
  G:['01111','10000','10000','10111','10001','10001','01111'],
  H:['10001','10001','10001','11111','10001','10001','10001'],
  I:['11111','00100','00100','00100','00100','00100','11111'],
  J:['00111','00010','00010','00010','10010','10010','01100'],
  K:['10001','10010','10100','11000','10100','10010','10001'],
  L:['10000','10000','10000','10000','10000','10000','11111'],
  M:['10001','11011','10101','10101','10001','10001','10001'],
  N:['10001','11001','10101','10011','10001','10001','10001'],
  O:['01110','10001','10001','10001','10001','10001','01110'],
  P:['11110','10001','10001','11110','10000','10000','10000'],
  Q:['01110','10001','10001','10001','10101','10010','01101'],
  R:['11110','10001','10001','11110','10100','10010','10001'],
  S:['01111','10000','10000','01110','00001','00001','11110'],
  T:['11111','00100','00100','00100','00100','00100','00100'],
  U:['10001','10001','10001','10001','10001','10001','01110'],
  V:['10001','10001','10001','10001','10001','01010','00100'],
  W:['10001','10001','10001','10101','10101','10101','01010'],
  X:['10001','10001','01010','00100','01010','10001','10001'],
  Y:['10001','10001','01010','00100','00100','00100','00100'],
  Z:['11111','00001','00010','00100','01000','10000','11111'],
  '!':['00100','00100','00100','00100','00100','00000','00100'],
  '?':['01110','10001','00001','00010','00100','00000','00100'],
  '.':['00000','00000','00000','00000','00000','00110','00110'],
  ',':['00000','00000','00000','00000','00110','00110','00100'],
  "'":['00100','00100','01000','00000','00000','00000','00000'],
  ' ':['00000','00000','00000','00000','00000','00000','00000'],
};
function drawBubbleText(ctx, text, x, y) {
  for (const [index, letter] of [...text].entries()) {
    const decomposed = letter.normalize('NFD');
    const base = decomposed[0] === 'Đ' ? 'D' : decomposed[0];
    const glyph = BUBBLE_FONT[base] ?? BUBBLE_FONT['?'];
    const marks = decomposed.slice(1);
    if (marks) {
      // Draw diacritics separately above or below the seven-pixel letter.
      const cx = x + index * 6;
      if (marks.includes('\u0308')) { rect(ctx, '#29443e', cx+1, y-2, 1, 1); rect(ctx, '#29443e', cx+3, y-2, 1, 1); }
      if (marks.includes('\u0302')) { rect(ctx, '#29443e', cx+2, y-3, 1, 1); rect(ctx, '#29443e', cx+1, y-2, 1, 1); rect(ctx, '#29443e', cx+3, y-2, 1, 1); }
      if (marks.includes('\u0306')) { rect(ctx, '#29443e', cx+1, y-3, 1, 1); rect(ctx, '#29443e', cx+3, y-3, 1, 1); rect(ctx, '#29443e', cx+2, y-2, 1, 1); }
      if (marks.includes('\u031b')) rect(ctx, '#29443e', cx+4, y-2, 1, 2);
      if (marks.includes('\u0301')) rect(ctx, '#29443e', cx+3, y-3, 1, 1);
      if (marks.includes('\u0300')) rect(ctx, '#29443e', cx+1, y-3, 1, 1);
      if (marks.includes('\u0309')) { rect(ctx, '#29443e', cx+3, y-3, 1, 1); rect(ctx, '#29443e', cx+2, y-2, 1, 1); }
      if (marks.includes('\u0303')) { rect(ctx, '#29443e', cx+1, y-3, 2, 1); rect(ctx, '#29443e', cx+3, y-2, 1, 1); }
      if (marks.includes('\u0323')) rect(ctx, '#29443e', cx+2, y+7, 1, 1);
    }
    if (letter === 'Đ') rect(ctx, '#29443e', x + index * 6, y + 3, 3, 1);
    glyph.forEach((row, rowIndex) => [...row].forEach((pixel, column) => {
      if (pixel === '1') rect(ctx, '#29443e', x + index * 6 + column, y + rowIndex, 1, 1);
    }));
  }
}
export function thoughtSpeakerCount(characters) {
  return characters.filter((item) => THOUGHTS[item.type]).length;
}
function drawThought(ctx, characters, phase, thoughtSeed, thoughtLimit, locale) {
  const speakers = characters.filter((item) => THOUGHTS[item.type]);
  if (!speakers.length) return;
  const turn = Math.floor(phase / Math.PI);
  const progress = ((phase % Math.PI) + Math.PI) % Math.PI;
  // Leave a quiet pause between thoughts; the same schedule works in GIF loops.
  if (turn >= thoughtLimit || progress < 0.25 || progress > 2.85) return;
  const item = speakers[(turn + thoughtSeed) % speakers.length];
  const phrases = THOUGHTS[item.type];
  const action = ((phase / (2 * Math.PI)) % 1 + 1) % 1;
  const phrase = item.type === 'goku' ? phrases[action < 0.36 ? 0 : 1] : phrases[(Math.floor(turn / speakers.length) + item.seed + thoughtSeed) % phrases.length];
  const text = translate(locale, phrase).toUpperCase().replace(/’/g, "'");
  ctx.save();
  const width = text.length * 6 + 13;
  const height = 19;
  const left = Math.max(2, Math.min(WIDTH - width - 2, Math.round(item.x - width / 2)));
  const top = Math.max(2, Math.round(item.y - spriteSize(item.type).height - height - 8));
  // Stepped corners and a double border keep the frame crisp at pixel scale.
  const outline = '#2b3645', fill = '#fffdf0';
  rect(ctx, outline, left + 2, top, width - 4, height);
  rect(ctx, outline, left, top + 2, width, height - 4);
  rect(ctx, '#a7b5b3', left + 2, top + 2, width - 4, height - 4);
  rect(ctx, fill, left + 3, top + 3, width - 6, height - 6);
  const tailX = Math.max(left + 5, Math.min(left + width - 11, item.x - 3));
  rect(ctx, outline, tailX, top + height - 2, 8, 3);
  rect(ctx, outline, tailX + 2, top + height + 1, 4, 2);
  rect(ctx, fill, tailX + 2, top + height - 3, 4, 4);
  rect(ctx, fill, tailX + 3, top + height + 1, 2, 1);
  drawBubbleText(ctx, text, left + 7, top + 6);
  ctx.restore();
}
export function renderScene(ctx, landscape, characters, phase, selectedId = null, thoughts = false, thoughtSeed = 0, thoughtLimit = Infinity, locale = 'en') {
  ctx.clearRect(0,0,WIDTH,HEIGHT);ctx.imageSmoothingEnabled=false;background(ctx,landscape,phase);
  const ships = characters.filter((item) => item.type === 'spaceship');
  const cows = characters.filter((item) => item.type === 'cow');
  const beamed = new Set();
  for (const ship of ships) {
    const cow = cows.find((item) => !beamed.has(item.id) && Math.abs(item.x-ship.x) < 30 && item.y > ship.y + 12 && item.y - ship.y < 90);
    if (!cow) continue;
    beamed.add(cow.id);
    polygon(ctx, '#f8eb9c55', [[ship.x-6,ship.y-4],[ship.x+6,ship.y-4],[cow.x+16,cow.y],[cow.x-16,cow.y]]);
  }
  for (const item of characters) if (item.type === 'sheep') {
    rect(ctx, '#a7d7d1', item.x-13,item.y-1,26,3); rect(ctx,'#d2ece0',item.x-7,item.y-2,12,1);
  }
  [...characters].sort((a,b)=>a.y-b.y).forEach((item)=>{
    const float = beamed.has(item.id) ? Math.round((1-Math.cos(phase))*3) : 0;
    sprite(ctx, float ? { ...item, y: item.y-float } : item, phase, item.id===selectedId);
    if (item.type === 'flower' || item.type === 'sunflower') {
      const x=item.x+10+Math.round(7*Math.cos(phase+item.seed));
      const y=item.y-spriteSize(item.type).height-3+Math.round(3*Math.sin(phase+item.seed));
      rect(ctx,'#e9ad83',x,y,2,2);const wing=Math.sin(phase*2+item.seed)>0?3:2;
      rect(ctx,'#f6d880',x-wing,y-1,wing,2);rect(ctx,'#f6d880',x+2,y-1,wing,2);
    }
  });
  if (thoughts) drawThought(ctx, characters, phase, thoughtSeed, thoughtLimit, locale);
}
