export type Season = { season: string; number: number; matches: number; announced: number; total: number; average: number; covid: boolean };
export const seasons: Season[] = [
{season:"BBL|01",number:1,matches:31,announced:31,total:550258,average:17750,covid:false},
{season:"BBL|02",number:2,matches:35,announced:35,total:496845,average:14196,covid:false},
{season:"BBL|03",number:3,matches:35,announced:35,total:653059,average:18659,covid:false},
{season:"BBL|04",number:4,matches:35,announced:35,total:824917,average:23569,covid:false},
{season:"BBL|05",number:5,matches:35,announced:35,total:1030495,average:29443,covid:false},
{season:"BBL|06",number:6,matches:35,announced:35,total:1053997,average:30114,covid:false},
{season:"BBL|07",number:7,matches:43,announced:43,total:1140835,average:26531,covid:false},
{season:"BBL|08",number:8,matches:59,announced:59,total:1212696,average:20554,covid:false},
{season:"BBL|09",number:9,matches:61,announced:61,total:1129665,average:18519,covid:false},
{season:"BBL|10",number:10,matches:61,announced:60,total:540231,average:9004,covid:true},
{season:"BBL|11",number:11,matches:61,announced:60,total:443274,average:7388,covid:true},
{season:"BBL|12",number:12,matches:61,announced:61,total:1019892,average:16720,covid:false},
{season:"BBL|13",number:13,matches:44,announced:41,total:881701,average:21505,covid:false},
{season:"BBL|14",number:14,matches:44,announced:42,total:958664,average:22825,covid:false},
{season:"BBL|15",number:15,matches:44,announced:44,total:1088094,average:24729,covid:false}
];
export const venues = [
{name:"Perth Stadium",matches:42,average:33494,total:1406737},
{name:"Adelaide Oval",matches:67,average:29472,total:1974610},
{name:"MCG",matches:62,average:28614,total:1774067},
{name:"Gabba",matches:59,average:25759,total:1519776},
{name:"SCG",matches:64,average:22419,total:1434794},
{name:"Docklands",matches:57,average:21612,total:1231908},
{name:"WACA",matches:36,average:18208,total:655490},
{name:"Stadium Australia",matches:14,average:15238,total:213325},
{name:"Sydney Showground",matches:39,average:14901,total:581150},
{name:"Carrara",matches:9,average:13212,total:118906},
{name:"Geelong",matches:11,average:12452,total:136972},
{name:"Bellerive Oval",matches:62,average:11173,total:692708},
{name:"Albury",matches:2,average:10142,total:20284},
{name:"Coffs Harbour",matches:4,average:9735,total:38939},
{name:"Manuka Oval",matches:14,average:9358,total:131012},
{name:"Launceston",matches:8,average:9302,total:74415},
{name:"North Sydney",matches:1,average:8384,total:8384},
{name:"Cairns",matches:1,average:6708,total:6708},
{name:"Moe",matches:2,average:6136,total:12273},
{name:"Junction Oval",matches:1,average:3697,total:3697},
{name:"Alice Springs",matches:2,average:2482,total:4963}
];
export const audit = { records:684, seasons:15, venues:21, recorded:677, abandoned:5, closedDoors:2, total:13024623, averageAll:19239 };
export const recordCrowd = { attendance:80883,season:"BBL|05",date:"2 Jan 2016",home:"Melbourne Stars",away:"Melbourne Renegades",venue:"MCG" };