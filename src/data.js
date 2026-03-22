const DAILY_DATA = [
  {
    "date": "2025-01-01",
    "calories": 5434,
    "burned": 2263,
    "net": 3171,
    "weight": 60.03,
    "workout": true,
    "sick": false,
    "sleep": 5.3,
    "energy": 1.0
  },
  {
    "date": "2025-01-02",
    "calories": 4670,
    "burned": 2441,
    "net": 2229,
    "weight": 60.07,
    "workout": true,
    "sick": false,
    "sleep": 6.0,
    "energy": 2.0
  },
  {
    "date": "2025-01-03",
    "calories": 4134,
    "burned": 2031,
    "net": 2103,
    "weight": 60.08,
    "workout": false,
    "sick": false,
    "sleep": 6.5,
    "energy": 2.0
  },
  {
    "date": "2025-01-04",
    "calories": 4178,
    "burned": 2013,
    "net": 2165,
    "weight": 60.12,
    "workout": false,
    "sick": false,
    "sleep": 5.8,
    "energy": 1.0
  },
  {
    "date": "2025-01-05",
    "calories": 3250,
    "burned": 2370,
    "net": 880,
    "weight": 60.15,
    "workout": true,
    "sick": false,
    "sleep": 5.3,
    "energy": 2.0
  },
  {
    "date": "2025-01-06",
    "calories": 4605,
    "burned": 2267,
    "net": 2338,
    "weight": 60.16,
    "workout": true,
    "sick": false,
    "sleep": 5.9,
    "energy": 2.0
  },
  {
    "date": "2025-01-07",
    "calories": 4645,
    "burned": 2393,
    "net": 2252,
    "weight": 60.2,
    "workout": true,
    "sick": false,
    "sleep": 5.6,
    "energy": 2.0
  },
  {
    "date": "2025-01-08",
    "calories": 5136,
    "burned": 2259,
    "net": 2877,
    "weight": 60.21,
    "workout": true,
    "sick": false,
    "sleep": 5.8,
    "energy": 2.0
  },
  {
    "date": "2025-01-09",
    "calories": 3868,
    "burned": 2023,
    "net": 1845,
    "weight": 60.23,
    "workout": false,
    "sick": false,
    "sleep": 6.5,
    "energy": 2.0
  },
  {
    "date": "2025-01-10",
    "calories": 4703,
    "burned": 2223,
    "net": 2480,
    "weight": 60.24,
    "workout": true,
    "sick": false,
    "sleep": 5.7,
    "energy": 2.0
  },
  {
    "date": "2025-01-11",
    "calories": 3526,
    "burned": 2015,
    "net": 1511,
    "weight": 60.25,
    "workout": false,
    "sick": false,
    "sleep": 5.0,
    "energy": 1.0
  },
  {
    "date": "2025-01-12",
    "calories": 6095,
    "burned": 2365,
    "net": 3730,
    "weight": 60.26,
    "workout": true,
    "sick": false,
    "sleep": 5.0,
    "energy": 1.0
  },
  {
    "date": "2025-01-13",
    "calories": 4077,
    "burned": 2434,
    "net": 1643,
    "weight": 60.27,
    "workout": true,
    "sick": false,
    "sleep": 5.6,
    "energy": 2.0
  },
  {
    "date": "2025-01-14",
    "calories": 4404,
    "burned": 2057,
    "net": 2347,
    "weight": 60.28,
    "workout": false,
    "sick": false,
    "sleep": 5.8,
    "energy": 1.0
  },
  {
    "date": "2025-01-15",
    "calories": 4010,
    "burned": 2218,
    "net": 1792,
    "weight": 60.29,
    "workout": true,
    "sick": false,
    "sleep": 5.5,
    "energy": 2.0
  },
  {
    "date": "2025-01-16",
    "calories": 5053,
    "burned": 2255,
    "net": 2798,
    "weight": 60.31,
    "workout": true,
    "sick": false,
    "sleep": 5.7,
    "energy": 1.0
  },
  {
    "date": "2025-01-17",
    "calories": 4376,
    "burned": 2339,
    "net": 2037,
    "weight": 60.34,
    "workout": true,
    "sick": false,
    "sleep": 5.8,
    "energy": 2.0
  },
  {
    "date": "2025-01-18",
    "calories": 4219,
    "burned": 2207,
    "net": 2012,
    "weight": 60.38,
    "workout": true,
    "sick": false,
    "sleep": 6.8,
    "energy": 3.0
  },
  {
    "date": "2025-01-19",
    "calories": 4956,
    "burned": 2413,
    "net": 2543,
    "weight": 60.39,
    "workout": true,
    "sick": false,
    "sleep": 6.2,
    "energy": 3.0
  },
  {
    "date": "2025-01-20",
    "calories": 5312,
    "burned": 1954,
    "net": 3358,
    "weight": 60.41,
    "workout": false,
    "sick": false,
    "sleep": 5.3,
    "energy": 1.0
  },
  {
    "date": "2025-01-21",
    "calories": 3961,
    "burned": 2222,
    "net": 1739,
    "weight": 60.45,
    "workout": true,
    "sick": false,
    "sleep": 5.4,
    "energy": 2.0
  },
  {
    "date": "2025-01-22",
    "calories": 1106,
    "burned": 1918,
    "net": -812,
    "weight": 60.44,
    "workout": false,
    "sick": true,
    "sleep": 5.2,
    "energy": 2.0
  },
  {
    "date": "2025-01-23",
    "calories": 3838,
    "burned": 2202,
    "net": 1636,
    "weight": 60.46,
    "workout": true,
    "sick": false,
    "sleep": 5.8,
    "energy": 2.0
  },
  {
    "date": "2025-01-24",
    "calories": 4155,
    "burned": 2242,
    "net": 1913,
    "weight": 60.49,
    "workout": true,
    "sick": false,
    "sleep": 6.2,
    "energy": 2.0
  },
  {
    "date": "2025-01-25",
    "calories": 4124,
    "burned": 1970,
    "net": 2154,
    "weight": 60.52,
    "workout": false,
    "sick": false,
    "sleep": 5.2,
    "energy": 1.0
  },
  {
    "date": "2025-01-26",
    "calories": 5372,
    "burned": 2280,
    "net": 3092,
    "weight": 60.53,
    "workout": true,
    "sick": false,
    "sleep": 6.9,
    "energy": 3.0
  },
  {
    "date": "2025-01-27",
    "calories": 5335,
    "burned": 2263,
    "net": 3072,
    "weight": 60.56,
    "workout": true,
    "sick": false,
    "sleep": 5.2,
    "energy": 1.0
  },
  {
    "date": "2025-01-28",
    "calories": 4174,
    "burned": 1996,
    "net": 2178,
    "weight": 60.58,
    "workout": false,
    "sick": false,
    "sleep": 5.4,
    "energy": 1.0
  },
  {
    "date": "2025-01-29",
    "calories": 4331,
    "burned": 2274,
    "net": 2057,
    "weight": 60.59,
    "workout": true,
    "sick": false,
    "sleep": 6.6,
    "energy": 3.0
  },
  {
    "date": "2025-01-30",
    "calories": 4123,
    "burned": 2392,
    "net": 1731,
    "weight": 60.63,
    "workout": true,
    "sick": false,
    "sleep": 5.3,
    "energy": 1.0
  },
  {
    "date": "2025-01-31",
    "calories": 5165,
    "burned": 2344,
    "net": 2821,
    "weight": 60.65,
    "workout": true,
    "sick": false,
    "sleep": 6.7,
    "energy": 3.0
  },
  {
    "date": "2025-02-01",
    "calories": 5272,
    "burned": 2304,
    "net": 2968,
    "weight": 60.67,
    "workout": true,
    "sick": false,
    "sleep": 6.7,
    "energy": 3.0
  },
  {
    "date": "2025-02-02",
    "calories": 5652,
    "burned": 2234,
    "net": 3418,
    "weight": 60.69,
    "workout": true,
    "sick": false,
    "sleep": 6.0,
    "energy": 2.0
  },
  {
    "date": "2025-02-03",
    "calories": 1277,
    "burned": 1839,
    "net": -562,
    "weight": 60.68,
    "workout": false,
    "sick": true,
    "sleep": 5.2,
    "energy": 2.0
  },
  {
    "date": "2025-02-04",
    "calories": 1404,
    "burned": 1839,
    "net": -435,
    "weight": 60.67,
    "workout": false,
    "sick": true,
    "sleep": 5.4,
    "energy": 1.0
  },
  {
    "date": "2025-02-05",
    "calories": 4432,
    "burned": 2345,
    "net": 2087,
    "weight": 60.68,
    "workout": true,
    "sick": false,
    "sleep": 7.3,
    "energy": 4.0
  },
  {
    "date": "2025-02-06",
    "calories": 5245,
    "burned": 2336,
    "net": 2909,
    "weight": 60.7,
    "workout": true,
    "sick": false,
    "sleep": 6.1,
    "energy": 3.0
  },
  {
    "date": "2025-02-07",
    "calories": 4526,
    "burned": 1981,
    "net": 2545,
    "weight": 60.74,
    "workout": false,
    "sick": false,
    "sleep": 6.0,
    "energy": 1.0
  },
  {
    "date": "2025-02-08",
    "calories": 4149,
    "burned": 2286,
    "net": 1863,
    "weight": 60.76,
    "workout": true,
    "sick": false,
    "sleep": 7.4,
    "energy": 4.0
  },
  {
    "date": "2025-02-09",
    "calories": 3853,
    "burned": 2291,
    "net": 1562,
    "weight": 60.78,
    "workout": true,
    "sick": false,
    "sleep": 6.3,
    "energy": 2.0
  },
  {
    "date": "2025-02-10",
    "calories": 4697,
    "burned": 2244,
    "net": 2453,
    "weight": 60.8,
    "workout": true,
    "sick": false,
    "sleep": 7.3,
    "energy": 4.0
  },
  {
    "date": "2025-02-11",
    "calories": 4598,
    "burned": 2323,
    "net": 2275,
    "weight": 60.83,
    "workout": true,
    "sick": false,
    "sleep": 6.7,
    "energy": 3.0
  },
  {
    "date": "2025-02-12",
    "calories": 4975,
    "burned": 2209,
    "net": 2766,
    "weight": 60.85,
    "workout": true,
    "sick": false,
    "sleep": 7.5,
    "energy": 4.0
  },
  {
    "date": "2025-02-13",
    "calories": 4320,
    "burned": 2214,
    "net": 2106,
    "weight": 60.87,
    "workout": true,
    "sick": false,
    "sleep": 7.4,
    "energy": 4.0
  },
  {
    "date": "2025-02-14",
    "calories": 4292,
    "burned": 2375,
    "net": 1917,
    "weight": 60.91,
    "workout": true,
    "sick": false,
    "sleep": 6.1,
    "energy": 2.0
  },
  {
    "date": "2025-02-15",
    "calories": 4663,
    "burned": 2324,
    "net": 2339,
    "weight": 60.94,
    "workout": true,
    "sick": false,
    "sleep": 6.5,
    "energy": 3.0
  },
  {
    "date": "2025-02-16",
    "calories": 5116,
    "burned": 2386,
    "net": 2730,
    "weight": 60.97,
    "workout": true,
    "sick": false,
    "sleep": 7.0,
    "energy": 4.0
  },
  {
    "date": "2025-02-17",
    "calories": 4468,
    "burned": 2380,
    "net": 2088,
    "weight": 60.98,
    "workout": true,
    "sick": false,
    "sleep": 6.1,
    "energy": 2.0
  },
  {
    "date": "2025-02-18",
    "calories": 3395,
    "burned": 1987,
    "net": 1408,
    "weight": 61.02,
    "workout": false,
    "sick": false,
    "sleep": 7.5,
    "energy": 3.0
  },
  {
    "date": "2025-02-19",
    "calories": 4164,
    "burned": 2025,
    "net": 2139,
    "weight": 61.03,
    "workout": false,
    "sick": false,
    "sleep": 7.0,
    "energy": 3.0
  }
];

const WEEKLY_DATA = [
  {
    "week": "1",
    "range": "2025-01-01 to 2025-01-07",
    "avgCal": 4417,
    "avgBurned": 2254,
    "avgNet": 2163,
    "workout": 5,
    "rest": 2,
    "sick": 0,
    "avgSleep": 5.8,
    "startW": 60.03,
    "endW": 60.2,
    "avgEnergy": 1.7
  },
  {
    "week": "2",
    "range": "2025-01-08 to 2025-01-14",
    "avgCal": 4544,
    "avgBurned": 2197,
    "avgNet": 2348,
    "workout": 4,
    "rest": 3,
    "sick": 0,
    "avgSleep": 5.6,
    "startW": 60.21,
    "endW": 60.28,
    "avgEnergy": 1.6
  },
  {
    "week": "3",
    "range": "2025-01-15 to 2025-01-21",
    "avgCal": 4555,
    "avgBurned": 2230,
    "avgNet": 2326,
    "workout": 6,
    "rest": 1,
    "sick": 0,
    "avgSleep": 5.8,
    "startW": 60.29,
    "endW": 60.45,
    "avgEnergy": 2.0
  },
  {
    "week": "4",
    "range": "2025-01-22 to 2025-01-28",
    "avgCal": 4015,
    "avgBurned": 2124,
    "avgNet": 1890,
    "workout": 4,
    "rest": 3,
    "sick": 1,
    "avgSleep": 5.7,
    "startW": 60.44,
    "endW": 60.58,
    "avgEnergy": 1.7
  },
  {
    "week": "5",
    "range": "2025-01-29 to 2025-02-04",
    "avgCal": 3889,
    "avgBurned": 2175,
    "avgNet": 1714,
    "workout": 5,
    "rest": 2,
    "sick": 2,
    "avgSleep": 6.0,
    "startW": 60.59,
    "endW": 60.67,
    "avgEnergy": 2.1
  },
  {
    "week": "6",
    "range": "2025-02-05 to 2025-02-11",
    "avgCal": 4500,
    "avgBurned": 2258,
    "avgNet": 2242,
    "workout": 6,
    "rest": 1,
    "sick": 0,
    "avgSleep": 6.7,
    "startW": 60.68,
    "endW": 60.83,
    "avgEnergy": 3.0
  },
  {
    "week": "7",
    "range": "2025-02-12 to 2025-02-18",
    "avgCal": 4461,
    "avgBurned": 2268,
    "avgNet": 2193,
    "workout": 6,
    "rest": 1,
    "sick": 0,
    "avgSleep": 6.9,
    "startW": 60.85,
    "endW": 61.02,
    "avgEnergy": 3.1
  }
];

const MACRO_DATA = [
  {
    "day": "2025-01-01",
    "protein": 177,
    "carbs": 842,
    "fat": 148
  },
  {
    "day": "2025-01-02",
    "protein": 137,
    "carbs": 710,
    "fat": 150
  },
  {
    "day": "2025-01-03",
    "protein": 140,
    "carbs": 510,
    "fat": 167
  },
  {
    "day": "2025-01-04",
    "protein": 144,
    "carbs": 590,
    "fat": 134
  },
  {
    "day": "2025-01-05",
    "protein": 127,
    "carbs": 486,
    "fat": 88
  },
  {
    "day": "2025-01-06",
    "protein": 196,
    "carbs": 590,
    "fat": 156
  },
  {
    "day": "2025-01-07",
    "protein": 155,
    "carbs": 596,
    "fat": 196
  },
  {
    "day": "2025-01-08",
    "protein": 195,
    "carbs": 684,
    "fat": 185
  },
  {
    "day": "2025-01-09",
    "protein": 156,
    "carbs": 488,
    "fat": 143
  },
  {
    "day": "2025-01-10",
    "protein": 142,
    "carbs": 722,
    "fat": 151
  },
  {
    "day": "2025-01-11",
    "protein": 115,
    "carbs": 517,
    "fat": 113
  },
  {
    "day": "2025-01-12",
    "protein": 181,
    "carbs": 948,
    "fat": 182
  },
  {
    "day": "2025-01-13",
    "protein": 147,
    "carbs": 571,
    "fat": 135
  },
  {
    "day": "2025-01-14",
    "protein": 130,
    "carbs": 594,
    "fat": 172
  },
  {
    "day": "2025-01-15",
    "protein": 167,
    "carbs": 582,
    "fat": 112
  },
  {
    "day": "2025-01-16",
    "protein": 196,
    "carbs": 633,
    "fat": 200
  },
  {
    "day": "2025-01-17",
    "protein": 147,
    "carbs": 612,
    "fat": 151
  },
  {
    "day": "2025-01-18",
    "protein": 138,
    "carbs": 604,
    "fat": 145
  },
  {
    "day": "2025-01-19",
    "protein": 220,
    "carbs": 625,
    "fat": 173
  },
  {
    "day": "2025-01-20",
    "protein": 162,
    "carbs": 796,
    "fat": 174
  },
  {
    "day": "2025-01-21",
    "protein": 158,
    "carbs": 452,
    "fat": 172
  },
  {
    "day": "2025-01-22",
    "protein": 44,
    "carbs": 182,
    "fat": 19
  },
  {
    "day": "2025-01-23",
    "protein": 173,
    "carbs": 426,
    "fat": 158
  },
  {
    "day": "2025-01-24",
    "protein": 164,
    "carbs": 509,
    "fat": 163
  },
  {
    "day": "2025-01-25",
    "protein": 131,
    "carbs": 607,
    "fat": 130
  },
  {
    "day": "2025-01-26",
    "protein": 228,
    "carbs": 690,
    "fat": 182
  },
  {
    "day": "2025-01-27",
    "protein": 211,
    "carbs": 730,
    "fat": 173
  },
  {
    "day": "2025-01-28",
    "protein": 129,
    "carbs": 661,
    "fat": 109
  },
  {
    "day": "2025-01-29",
    "protein": 156,
    "carbs": 476,
    "fat": 203
  },
  {
    "day": "2025-01-30",
    "protein": 125,
    "carbs": 658,
    "fat": 112
  },
  {
    "day": "2025-01-31",
    "protein": 187,
    "carbs": 718,
    "fat": 170
  },
  {
    "day": "2025-02-01",
    "protein": 190,
    "carbs": 733,
    "fat": 175
  },
  {
    "day": "2025-02-02",
    "protein": 205,
    "carbs": 751,
    "fat": 209
  },
  {
    "day": "2025-02-03",
    "protein": 47,
    "carbs": 228,
    "fat": 20
  },
  {
    "day": "2025-02-04",
    "protein": 49,
    "carbs": 254,
    "fat": 20
  },
  {
    "day": "2025-02-05",
    "protein": 179,
    "carbs": 593,
    "fat": 150
  },
  {
    "day": "2025-02-06",
    "protein": 208,
    "carbs": 784,
    "fat": 146
  },
  {
    "day": "2025-02-07",
    "protein": 126,
    "carbs": 707,
    "fat": 139
  },
  {
    "day": "2025-02-08",
    "protein": 148,
    "carbs": 590,
    "fat": 129
  },
  {
    "day": "2025-02-09",
    "protein": 149,
    "carbs": 529,
    "fat": 136
  },
  {
    "day": "2025-02-10",
    "protein": 170,
    "carbs": 587,
    "fat": 194
  },
  {
    "day": "2025-02-11",
    "protein": 175,
    "carbs": 635,
    "fat": 153
  },
  {
    "day": "2025-02-12",
    "protein": 195,
    "carbs": 679,
    "fat": 162
  },
  {
    "day": "2025-02-13",
    "protein": 164,
    "carbs": 636,
    "fat": 129
  },
  {
    "day": "2025-02-14",
    "protein": 158,
    "carbs": 574,
    "fat": 155
  },
  {
    "day": "2025-02-15",
    "protein": 170,
    "carbs": 657,
    "fat": 149
  },
  {
    "day": "2025-02-16",
    "protein": 193,
    "carbs": 680,
    "fat": 181
  },
  {
    "day": "2025-02-17",
    "protein": 166,
    "carbs": 671,
    "fat": 122
  },
  {
    "day": "2025-02-18",
    "protein": 128,
    "carbs": 464,
    "fat": 111
  },
  {
    "day": "2025-02-19",
    "protein": 132,
    "carbs": 542,
    "fat": 166
  }
];

export const KPI = {
  "totalDays": 50,
  "avgCalories": 4337,
  "startWeight": 60.03,
  "currentWeight": 61.03,
  "workoutDays": 36,
  "restDays": 14,
  "sickDays": 3,
  "avgSleep": 6.1
};

export const BODY_METRICS = {
  "height": 170,
  "weight": 61.03,
  "bmi": 21.1,
  "stepCount": 7166
};

export { DAILY_DATA, WEEKLY_DATA, MACRO_DATA };
