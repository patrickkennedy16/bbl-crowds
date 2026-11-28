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
{name:"Perth Stadium",matches:48,announced:48,total:1523669,average:31743.10},
{name:"Adelaide Oval",matches:84,announced:83,total:2114517,average:25476.11},
{name:"MCG",matches:79,announced:79,total:1937089,average:24520.11},
{name:"Gabba",matches:71,announced:70,total:1677388,average:23962.69},
{name:"SCG",matches:71,announced:71,total:1532087,average:21578.69},
{name:"WACA",matches:36,announced:36,total:655490,average:18208.06},
{name:"Docklands",matches:73,announced:73,total:1321983,average:18109.36},
{name:"Stadium Australia",matches:14,announced:14,total:213325,average:15237.50},
{name:"Sydney Showground",matches:45,announced:43,total:601309,average:13983.93},
{name:"Geelong",matches:14,announced:14,total:153225,average:10944.64},
{name:"Albury",matches:2,announced:2,total:20284,average:10142.00},
{name:"Bellerive Oval",matches:75,announced:75,total:744649,average:9928.65},
{name:"Carrara",matches:18,announced:18,total:157506,average:8750.33},
{name:"Coffs Harbour",matches:7,announced:6,total:51125,average:8520.83},
{name:"North Sydney",matches:1,announced:1,total:8384,average:8384.00},
{name:"Launceston",matches:11,announced:11,total:83341,average:7576.45},
{name:"Manuka Oval",matches:28,announced:28,total:198339,average:7083.54},
{name:"Cairns",matches:1,announced:1,total:6708,average:6708.00},
{name:"Moe",matches:2,announced:2,total:12273,average:6136.50},
{name:"Junction Oval",matches:2,announced:2,total:6969,average:3484.50},
{name:"Alice Springs",matches:2,announced:2,total:4963,average:2481.50}
];
export const teams = [
{name:"Melbourne Stars",appearances:171,announced:171,total:3801879,average:22233.21},
{name:"Adelaide Strikers",appearances:167,announced:166,total:3462483,average:20858.33},
{name:"Perth Scorchers",appearances:179,announced:179,total:3644745,average:20361.70},
{name:"Melbourne Renegades",appearances:162,announced:161,total:3217506,average:19984.51},
{name:"Sydney Sixers",appearances:181,announced:179,total:3482271,average:19454.03},
{name:"Brisbane Heat",appearances:170,announced:167,total:3219495,average:19278.41},
{name:"Sydney Thunder",appearances:169,announced:167,total:2728043,average:16335.59},
{name:"Hobart Hurricanes",appearances:169,announced:168,total:2492824,average:14838.24}
];
export const audit = { records:684, seasons:15, venues:21, announced:679, recordedPositive:677, abandoned:5, closedDoors:2, total:13024623, averageAll:19182.07 };
export const recordCrowd = { attendance:80883,season:"BBL|05",date:"2 Jan 2016",home:"Melbourne Stars",away:"Melbourne Renegades",venue:"MCG" };
