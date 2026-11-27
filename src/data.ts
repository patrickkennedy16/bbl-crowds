export type Season = { season: string; number: number; matches: number; announced: number; total: number; average: number; covid: boolean };
export const seasons: Season[] = [
{season:"BBL|01",number:1,matches:31,announced:31,total:550258,average:17750.26,covid:false},
{season:"BBL|02",number:2,matches:35,announced:35,total:496845,average:14195.57,covid:false},
{season:"BBL|03",number:3,matches:35,announced:35,total:653059,average:18658.83,covid:false},
{season:"BBL|04",number:4,matches:35,announced:35,total:824917,average:23569.06,covid:false},
{season:"BBL|05",number:5,matches:35,announced:35,total:1030495,average:29442.71,covid:false},
{season:"BBL|06",number:6,matches:35,announced:35,total:1053997,average:30114.20,covid:false},
{season:"BBL|07",number:7,matches:43,announced:43,total:1140835,average:26531.05,covid:false},
{season:"BBL|08",number:8,matches:59,announced:59,total:1212696,average:20554.17,covid:false},
{season:"BBL|09",number:9,matches:61,announced:61,total:1129665,average:18519.10,covid:false},
{season:"BBL|10",number:10,matches:61,announced:61,total:540231,average:8856.25,covid:true},
{season:"BBL|11",number:11,matches:61,announced:61,total:443274,average:7266.79,covid:true},
{season:"BBL|12",number:12,matches:61,announced:61,total:1019892,average:16719.54,covid:false},
{season:"BBL|13",number:13,matches:44,announced:41,total:881701,average:21504.90,covid:false},
{season:"BBL|14",number:14,matches:44,announced:42,total:958664,average:22825.33,covid:false},
{season:"BBL|15",number:15,matches:44,announced:44,total:1088094,average:24729.41,covid:false}
];
export const venues = [
{name:"Perth Stadium",matches:48,average:31743.10,total:1523669},
{name:"Adelaide Oval",matches:83,average:25476.11,total:2114517},
{name:"MCG",matches:79,average:24520.11,total:1937089},
{name:"Gabba",matches:70,average:23962.69,total:1677388},
{name:"SCG",matches:71,average:21578.69,total:1532087},
{name:"WACA",matches:36,average:18208.06,total:655490},
{name:"Docklands",matches:73,average:18109.36,total:1321983},
{name:"Stadium Australia",matches:14,average:15237.50,total:213325},
{name:"Sydney Showground",matches:43,average:13983.93,total:601309},
{name:"Geelong",matches:14,average:10944.64,total:153225},
{name:"Albury",matches:2,average:10142,total:20284},
{name:"Bellerive Oval",matches:75,average:9928.65,total:744649},
{name:"Carrara",matches:18,average:8750.33,total:157506},
{name:"Coffs Harbour",matches:6,average:8520.83,total:51125},
{name:"North Sydney",matches:1,average:8384,total:8384},
{name:"Launceston",matches:11,average:7576.45,total:83341},
{name:"Manuka Oval",matches:28,average:7083.54,total:198339},
{name:"Cairns",matches:1,average:6708,total:6708},
{name:"Moe",matches:2,average:6136.50,total:12273},
{name:"Junction Oval",matches:2,average:3484.50,total:6969},
{name:"Alice Springs",matches:2,average:2481.50,total:4963}
];
export const teams = [
{name:"Melbourne Stars",appearances:171,total:3801879,average:22233.21},
{name:"Adelaide Strikers",appearances:166,total:3462483,average:20858.33},
{name:"Perth Scorchers",appearances:178,total:3632908,average:20409.60},
{name:"Melbourne Renegades",appearances:161,total:3217506,average:19984.51},
{name:"Sydney Sixers",appearances:179,total:3482271,average:19454.03},
{name:"Brisbane Heat",appearances:167,total:3219495,average:19278.41},
{name:"Sydney Thunder",appearances:167,total:2728043,average:16335.59},
{name:"Hobart Hurricanes",appearances:168,total:2492824,average:14838.24}
];
export const audit = { records:684, seasons:15, venues:21, announced:679, recordedPositive:677, abandoned:5, closedDoors:2, total:13024623, averageAll:19182.07 };
export const recordCrowd = { attendance:80883,season:"BBL|05",date:"2 Jan 2016",home:"Melbourne Stars",away:"Melbourne Renegades",venue:"MCG" };
