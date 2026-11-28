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
export const audit = { records:684, seasons:15, venues:21, announced:679, recordedPositive:677, abandoned:5, closedDoors:2, total:13024623, averageAll:19182.07 };
export const recordCrowd = { attendance:80883,season:"BBL|05",date:"2 Jan 2016",home:"Melbourne Stars",away:"Melbourne Renegades",venue:"MCG" };
