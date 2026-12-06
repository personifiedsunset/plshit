/* ============================================================
   2026/27 CUSTOM PREMIER LEAGUE — MATCH CENTER V3 (MERGED)
   ============================================================ */

"use strict";

const TEAMS = [
  "Arsenal", "Brighton", "Chelsea", "Clank Team", "Doors FC",
  "J-Team", "Liverpool", "Lona FC", "Magic Team", "Manchester City",
  "Mewna FC", "Miniso FC", "Noaks", "Planet Team", "Raptors",
  "Rosaceae FC", "Sondico", "Tigers", "Tottenham Hotspur", "Wheelavil City"
];

const TEAM_ALIASES = {
  "ARSENAL": "Arsenal", "BRIGHTON": "Brighton", "CHELSEA": "Chelsea",
  "CLANK TEAM": "Clank Team", "CLANK": "Clank Team", "DOORS FC": "Doors FC", "DOORS": "Doors FC",
  "J-TEAM": "J-Team", "LIVERPOOL": "Liverpool", "LONA FC": "Lona FC", "LONA": "Lona FC",
  "MAGIC TEAM": "Magic Team", "MANCHESTER CITY": "Manchester City", "MAN CITY": "Manchester City",
  "MEWNA FC": "Mewna FC", "MEWNA": "Mewna FC", "MINISO FC": "Miniso FC", "MINISO": "Miniso FC",
  "NOAKS": "Noaks", "PLANET TEAM": "Planet Team", "RAPTORS": "Raptors",
  "ROSACEAE FC": "Rosaceae FC", "ROSACEAE": "Rosaceae FC", "SONDICO": "Sondico",
  "TIGERS": "Tigers", "TOTTENHAM HOTSPUR": "Tottenham Hotspur", "TOTTENHAM": "Tottenham Hotspur", "SPURS": "Tottenham Hotspur",
  "WHEELAVIL CITY": "Wheelavil City", "WHEELAVIL": "Wheelavil City"
};

const BASE_THROUGH_GW = 11;
const PLAYER_STATS_BASELINE_GW = 11;
const REVIEW_STORAGE_KEY = "pl_2026_27_goal_reviews_v1";
const STORAGE_KEY = "pl_2026_27_gw12_plus_v2";

const BASE_STANDINGS = {
  "Rosaceae FC":       { p: 11, w: 6, d: 2, l: 3, gf: 22, ga: 16, pts: 20, form: ["d", "w", "l", "w", "w"] },
  "Tottenham Hotspur": { p: 11, w: 6, d: 2, l: 3, gf: 18, ga: 13, pts: 20, form: ["w", "d", "d", "l", "w"] },
  "Mewna FC":          { p: 11, w: 6, d: 2, l: 3, gf: 14, ga: 10, pts: 20, form: ["w", "w", "w", "d", "d"] },
  "Clank Team":        { p: 11, w: 5, d: 4, l: 2, gf: 15, ga: 7, pts: 19, form: ["d", "d", "l", "d", "w"] },
  "J-Team":            { p: 11, w: 5, d: 2, l: 4, gf: 24, ga: 22, pts: 17, form: ["d", "l", "w", "l", "w"] },
  "Magic Team":        { p: 11, w: 5, d: 2, l: 4, gf: 15, ga: 13, pts: 17, form: ["d", "w", "l", "w", "w"] },
  "Chelsea":           { p: 11, w: 5, d: 2, l: 4, gf: 13, ga: 12, pts: 17, form: ["w", "l", "w", "w", "d"] },
  "Tigers":            { p: 11, w: 4, d: 4, l: 3, gf: 13, ga: 9, pts: 16, form: ["d", "d", "d", "w", "l"] },
  "Liverpool":         { p: 11, w: 4, d: 4, l: 3, gf: 15, ga: 12, pts: 16, form: ["w", "d", "l", "l", "d"] },
  "Doors FC":          { p: 11, w: 4, d: 4, l: 3, gf: 18, ga: 18, pts: 16, form: ["d", "l", "w", "l", "d"] },
  "Miniso FC":         { p: 11, w: 5, d: 1, l: 5, gf: 13, ga: 13, pts: 16, form: ["l", "w", "l", "w", "l"] },
  "Planet Team":       { p: 11, w: 4, d: 3, l: 4, gf: 11, ga: 10, pts: 15, form: ["w", "d", "l", "w", "d"] },
  "Noaks":             { p: 11, w: 4, d: 2, l: 5, gf: 23, ga: 20, pts: 14, form: ["l", "w", "l", "l", "d"] },
  "Manchester City":   { p: 11, w: 3, d: 4, l: 4, gf: 16, ga: 18, pts: 13, form: ["l", "d", "l", "l", "d"] },
  "Brighton":          { p: 11, w: 3, d: 4, l: 4, gf: 14, ga: 17, pts: 13, form: ["l", "w", "w", "d", "d"] },
  "Lona FC":           { p: 11, w: 4, d: 0, l: 7, gf: 9, ga: 18, pts: 12, form: ["l", "w", "w", "w", "w"] },
  "Sondico":           { p: 11, w: 2, d: 5, l: 4, gf: 10, ga: 13, pts: 11, form: ["d", "l", "d", "l", "l"] },
  "Raptors":           { p: 11, w: 3, d: 2, l: 6, gf: 16, ga: 24, pts: 11, form: ["d", "l", "w", "d", "l"] },
  "Arsenal":           { p: 11, w: 1, d: 7, l: 3, gf: 14, ga: 17, pts: 10, form: ["d", "l", "d", "l", "l"] },
  "Wheelavil City":    { p: 11, w: 2, d: 2, l: 7, gf: 6, ga: 17, pts: 8, form: ["d", "l", "w", "w", "l"] }
};

const BASE_PLAYER_STATS = {
  "Arsenal": [
    ["Vaelyn", 11, 11, 0, 3, 3, 3, 0, 0, 7.94], ["Kenzallia", 11, 11, 0, 2, 1, 1, 0, 0, 7.73],
    ["Ribi", 11, 11, 0, 2, 4, 0, 0, 0, 7.64], ["n7", 11, 11, 0, 3, 1, 0, 0, 0, 7.35],
    ["Nivia", 6, 1, 5, 1, 1, 0, 0, 0, 7.44], ["Mestoviski", 11, 11, 0, 0, 1, 0, 0, 1, 7.18],
    ["Mark", 11, 10, 1, 1, 2, 0, 0, 0, 7.15], ["Enceladus", 11, 10, 1, 1, 1, 0, 0, 0, 7.13],
    ["Vegan", 11, 11, 0, 0, 0, 1, 0, 1, 7.04], ["Josh", 11, 11, 0, 0, 0, 0, 0, 1, 6.99],
    ["James", 11, 11, 0, 1, 0, 0, 0, 1, 6.97], ["Cosmo", 11, 11, 0, 0, 0, 0, 0, 1, 6.88],
    ["Miloya", 1, 0, 1, 0, 1, 0, 0, 0, 7.70], ["Isabella", 2, 0, 2, 0, 0, 0, 0, 0, 7.10],
    ["Rania", 3, 0, 3, 0, 0, 0, 0, 0, 6.55], ["Temi", 0, 0, 0, 0, 0, 0, 0, 0, null],
    ["Dizio", 0, 0, 0, 0, 0, 0, 0, 0, null], ["Diona", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Brighton": [
    ["Nini", 11, 11, 0, 2, 3, 0, 0, 0, 7.55], ["Emmillia", 11, 11, 0, 6, 0, 0, 0, 0, 7.45],
    ["Levlyn", 11, 11, 0, 2, 4, 0, 0, 0, 7.35], ["Madeleine", 11, 11, 0, 0, 2, 0, 0, 0, 7.27],
    ["Avira", 11, 11, 0, 3, 2, 0, 0, 0, 7.16], ["Renika", 11, 11, 0, 0, 1, 0, 0, 1, 7.05],
    ["Giosi", 11, 11, 0, 1, 1, 1, 0, 0, 7.04], ["Arviel", 11, 11, 0, 0, 0, 0, 0, 1, 6.97],
    ["Deki", 11, 11, 0, 0, 0, 0, 0, 1, 6.97], ["Verae", 11, 11, 0, 0, 0, 0, 0, 1, 6.83],
    ["Jianko", 11, 11, 0, 0, 0, 1, 0, 1, 6.79]
  ],
  "Chelsea": [
    ["Jannie", 11, 11, 0, 4, 5, 0, 0, 0, 7.86], ["Sakura", 11, 11, 0, 2, 0, 1, 0, 0, 7.64],
    ["Dahlia", 11, 11, 0, 0, 0, 0, 0, 3, 7.57], ["Alissa", 11, 11, 0, 2, 1, 0, 0, 0, 7.52],
    ["Evangeline", 11, 11, 0, 1, 2, 0, 0, 0, 7.50], ["Melianna", 11, 11, 0, 3, 3, 0, 0, 0, 7.36],
    ["Marco", 11, 11, 0, 1, 1, 0, 0, 0, 7.26], ["Jessianna", 11, 11, 0, 0, 0, 0, 0, 3, 7.20],
    ["Jadevrie", 11, 11, 0, 0, 0, 0, 0, 3, 7.06], ["Delhia", 11, 11, 0, 0, 0, 0, 0, 3, 6.98],
    ["Umbriel", 11, 11, 0, 0, 0, 0, 0, 3, 6.88], ["Jesliane", 0, 0, 0, 0, 0, 0, 0, 0, null],
    ["Aurie", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Clank Team": [
    ["Sanmi", 11, 11, 0, 9, 4, 0, 0, 0, 8.06], ["Clank", 11, 11, 0, 0, 3, 0, 0, 0, 7.76],
    ["Rachet", 11, 11, 0, 3, 3, 0, 0, 0, 7.57], ["Ranmo", 11, 11, 0, 1, 2, 0, 0, 0, 7.62],
    ["Quark", 11, 11, 0, 0, 0, 0, 0, 5, 7.60], ["Flanc", 11, 11, 0, 2, 2, 0, 0, 0, 7.45],
    ["Jaint", 11, 11, 0, 0, 1, 0, 0, 0, 7.30], ["Naze", 11, 11, 0, 0, 0, 0, 0, 5, 7.28],
    ["Nefari", 11, 11, 0, 0, 1, 0, 0, 0, 7.18], ["Klash", 11, 11, 0, 0, 0, 0, 0, 5, 7.18],
    ["Vask", 11, 11, 0, 0, 0, 0, 0, 5, 7.12]
  ],
  "Doors FC": [
    ["Demilade", 11, 11, 0, 4, 8, 0, 0, 0, 8.23], ["Hornet", 11, 11, 0, 7, 3, 2, 0, 0, 8.09],
    ["Demeerah", 11, 11, 0, 2, 3, 0, 0, 0, 7.73], ["Callisto", 11, 11, 0, 0, 3, 1, 0, 0, 7.62],
    ["Cyan", 11, 11, 0, 4, 1, 0, 0, 0, 7.53], ["Rebet", 11, 11, 0, 1, 0, 1, 0, 0, 7.25],
    ["Piscla", 11, 11, 0, 0, 0, 0, 0, 1, 7.15], ["Vonyela", 11, 11, 0, 0, 0, 0, 0, 1, 6.97],
    ["Koa", 11, 11, 0, 0, 0, 0, 0, 1, 6.88], ["White", 3, 0, 3, 0, 1, 0, 0, 0, 7.00],
    ["Mimas", 11, 11, 0, 0, 0, 0, 0, 1, 6.85], ["Rhea", 11, 11, 0, 0, 0, 0, 0, 1, 6.83],
    ["Europa", 3, 0, 3, 0, 1, 0, 0, 0, 6.63], ["Io", 1, 0, 1, 0, 0, 0, 0, 0, 6.00]
  ],
  "J-Team": [
    ["Tride", 9, 9, 0, 6, 8, 1, 1, 0, 8.37], ["Uicanna", 11, 11, 0, 4, 8, 0, 0, 0, 8.19],
    ["Mimmia", 11, 11, 0, 6, 3, 1, 0, 0, 7.86], ["Veeronica", 11, 11, 0, 2, 1, 0, 0, 0, 7.52],
    ["Sprig", 11, 11, 0, 3, 0, 0, 0, 0, 7.46], ["Aliga", 11, 11, 0, 0, 1, 0, 0, 0, 7.45],
    ["Gaia", 11, 11, 0, 2, 0, 0, 0, 0, 7.35], ["Mira", 11, 11, 0, 0, 1, 0, 0, 1, 7.25],
    ["Glitch", 3, 2, 1, 0, 1, 0, 0, 0, 7.33], ["Gos", 11, 11, 0, 0, 0, 0, 0, 1, 7.05],
    ["Juno", 11, 11, 0, 0, 0, 0, 0, 1, 6.95], ["Nyx", 11, 11, 0, 0, 0, 0, 0, 1, 6.91],
    ["Mock", 0, 0, 0, 0, 0, 0, 0, 0, null], ["Quila", 0, 0, 0, 0, 0, 0, 0, 0, null],
    ["Aello", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Liverpool": [
    ["Yikuyuki", 6, 6, 0, 3, 2, 0, 0, 0, 8.10], ["Madia", 11, 11, 0, 0, 5, 0, 0, 0, 7.83],
    ["Norasuta", 11, 11, 0, 3, 3, 1, 0, 0, 7.69], ["MrNugget", 11, 11, 0, 3, 1, 0, 0, 0, 7.51],
    ["Kerem", 11, 11, 0, 1, 2, 0, 0, 0, 7.49], ["Selenia", 11, 11, 0, 0, 0, 0, 0, 2, 7.31],
    ["Gashparada", 11, 11, 0, 4, 0, 0, 0, 0, 7.25], ["Richards", 5, 5, 0, 1, 0, 1, 0, 0, 7.20],
    ["Loskoto", 11, 11, 0, 0, 0, 0, 0, 2, 7.18], ["Watowski", 11, 11, 0, 0, 1, 0, 0, 2, 7.05],
    ["Garret", 11, 11, 0, 0, 0, 0, 0, 2, 7.04], ["Lunaria", 11, 11, 0, 0, 0, 0, 0, 2, 7.00]
  ],
  "Lona FC": [
    ["Pavo", 11, 11, 0, 4, 0, 0, 0, 0, 7.02], ["Zenis", 11, 11, 0, 3, 2, 0, 0, 0, 7.01],
    ["Kess", 11, 11, 0, 1, 2, 0, 0, 0, 6.90], ["Rollo", 11, 11, 0, 0, 3, 0, 0, 0, 6.88],
    ["Lunie", 11, 11, 0, 0, 1, 0, 0, 0, 6.81], ["Nyara", 11, 11, 0, 0, 1, 1, 0, 0, 6.72],
    ["Kairo", 11, 11, 0, 1, 0, 0, 0, 2, 6.72], ["Tolv", 11, 11, 0, 0, 0, 0, 0, 2, 6.59],
    ["Arven", 11, 11, 0, 0, 0, 0, 0, 2, 6.57], ["Mirek", 11, 11, 0, 0, 0, 0, 0, 2, 6.55],
    ["Ivara", 11, 11, 0, 0, 0, 0, 0, 2, 6.55]
  ],
  "Magic Team": [
    ["Vena", 11, 11, 0, 2, 6, 0, 0, 0, 7.86], ["Wizardi", 11, 11, 0, 4, 1, 0, 0, 0, 7.78],
    ["Mars", 11, 9, 2, 4, 2, 0, 0, 0, 7.70], ["Rubbia", 11, 9, 2, 2, 1, 0, 0, 0, 7.59],
    ["Dasko", 11, 11, 0, 0, 2, 0, 0, 0, 7.46], ["Magico", 11, 8, 3, 3, 0, 0, 0, 0, 7.40],
    ["Yttrina", 8, 7, 1, 0, 2, 0, 0, 0, 7.41], ["Glassia", 11, 11, 0, 0, 0, 0, 0, 1, 7.25],
    ["Voliz", 11, 11, 0, 0, 0, 0, 0, 1, 7.12], ["Malissa", 8, 4, 4, 0, 1, 0, 0, 0, 7.02],
    ["Mollic", 11, 11, 0, 0, 0, 0, 0, 1, 7.02], ["Silell", 11, 11, 0, 0, 0, 0, 0, 1, 6.97],
    ["Lovia", 11, 11, 0, 0, 0, 0, 0, 1, 6.95], ["Nia", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Manchester City": [
    ["Nastya", 11, 11, 0, 4, 4, 0, 0, 0, 7.94], ["Salamiya", 11, 11, 0, 8, 2, 0, 0, 0, 7.84],
    ["Kayte", 11, 11, 0, 2, 4, 0, 0, 0, 7.73], ["Arjin", 11, 11, 0, 1, 2, 1, 0, 2, 7.64],
    ["Elliane", 11, 11, 0, 0, 3, 0, 0, 2, 7.62], ["Liora", 11, 11, 0, 1, 1, 0, 0, 0, 7.35],
    ["Sure", 11, 11, 0, 0, 1, 0, 0, 0, 7.35], ["Vaze", 11, 11, 0, 0, 0, 1, 0, 0, 7.33],
    ["Vonia", 11, 11, 0, 0, 0, 0, 0, 2, 7.05], ["Mina", 11, 11, 0, 0, 0, 0, 0, 2, 6.88],
    ["Sali", 11, 11, 0, 0, 0, 0, 0, 2, 6.73], ["Holliane", 0, 0, 0, 0, 0, 0, 0, 0, null],
    ["Saria", 0, 0, 0, 0, 0, 0, 0, 0, null], ["Giona", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Mewna FC": [
    ["Mewra", 11, 11, 0, 7, 5, 0, 0, 0, 8.10], ["Mewni", 11, 11, 0, 4, 2, 1, 0, 0, 7.64],
    ["Sky", 11, 11, 0, 1, 0, 0, 0, 0, 7.51], ["Lemion", 11, 11, 0, 1, 2, 0, 0, 0, 7.51],
    ["Chase", 11, 11, 0, 1, 1, 0, 0, 0, 7.46], ["Rüble", 11, 11, 0, 0, 2, 0, 0, 0, 7.34],
    ["Röcky", 11, 11, 0, 0, 0, 0, 0, 3, 7.32], ["Nerima", 11, 11, 0, 0, 0, 0, 0, 3, 7.08],
    ["Urina", 11, 11, 0, 0, 0, 0, 0, 3, 7.02], ["Züma", 11, 11, 0, 0, 0, 0, 0, 3, 6.99],
    ["Nariu", 11, 11, 0, 0, 0, 0, 0, 3, 6.96], ["Macti", 0, 0, 0, 0, 0, 0, 0, 0, null],
    ["Merina", 2, 0, 2, 0, 0, 0, 0, 0, 6.80]
  ],
  "Miniso FC": [
    ["Zaedra", 11, 10, 1, 5, 2, 0, 0, 0, 7.86], ["Velina", 11, 11, 0, 1, 2, 0, 0, 0, 7.65],
    ["Fer", 11, 11, 0, 1, 3, 0, 0, 0, 7.55], ["Buford", 11, 11, 0, 0, 0, 0, 0, 1, 7.44],
    ["Velvyra", 9, 9, 0, 1, 1, 0, 0, 0, 7.41], ["Nitsi", 11, 11, 0, 1, 1, 1, 0, 1, 7.36],
    ["Phin", 11, 11, 0, 3, 1, 0, 0, 0, 7.30], ["Divon", 3, 2, 1, 1, 0, 0, 0, 0, 7.20],
    ["Gallie", 9, 9, 0, 0, 1, 0, 0, 0, 7.18], ["Ariav", 11, 11, 0, 0, 0, 0, 0, 1, 7.10],
    ["Candice", 11, 11, 0, 0, 0, 0, 0, 1, 7.00], ["Peter", 11, 11, 0, 0, 0, 0, 0, 1, 6.99],
    ["Lora", 5, 3, 2, 0, 0, 0, 0, 0, 6.84], ["Varia", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Noaks": [
    ["Raze", 11, 11, 0, 10, 5, 0, 0, 0, 8.17], ["Pleco", 11, 11, 0, 2, 5, 1, 0, 0, 7.84],
    ["Neptri", 11, 11, 0, 2, 5, 0, 0, 0, 7.73], ["Dark", 11, 10, 1, 2, 2, 0, 0, 0, 7.61],
    ["Ash", 11, 11, 0, 1, 0, 0, 0, 0, 7.51], ["Viriane", 4, 3, 1, 1, 2, 0, 0, 0, 7.60],
    ["Harmonéa", 5, 4, 1, 2, 0, 0, 0, 0, 7.32], ["Elliot", 11, 11, 0, 0, 0, 0, 0, 0, 7.16],
    ["Razia", 11, 11, 0, 0, 1, 0, 0, 0, 7.14], ["Neptro", 7, 6, 1, 1, 0, 0, 0, 0, 7.08],
    ["Prixa", 11, 11, 0, 0, 0, 0, 0, 0, 6.98], ["Joris", 11, 11, 0, 0, 0, 0, 0, 0, 6.95],
    ["Harvey", 11, 11, 0, 0, 0, 0, 0, 0, 6.91], ["Canvas", 1, 1, 0, 0, 1, 0, 0, 0, 7.40],
    ["Lyfe", 2, 0, 2, 1, 0, 0, 0, 0, 7.20], ["Weslam", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Planet Team": [
    ["Venus", 11, 11, 0, 2, 4, 0, 0, 0, 7.94], ["Jupiter", 11, 11, 0, 0, 0, 0, 0, 4, 7.75],
    ["Earth", 11, 11, 0, 6, 0, 0, 0, 0, 7.69], ["Ganymede", 11, 11, 0, 0, 3, 0, 0, 0, 7.61],
    ["Oddo", 11, 11, 0, 1, 1, 0, 0, 0, 7.45], ["Mercury", 11, 11, 0, 0, 2, 0, 0, 0, 7.37],
    ["Neptune", 11, 11, 0, 2, 0, 0, 0, 0, 7.24], ["Uranus", 11, 11, 0, 0, 0, 0, 0, 4, 7.17],
    ["Theia", 11, 11, 0, 0, 0, 0, 0, 4, 7.14], ["Titan", 11, 11, 0, 0, 0, 0, 0, 4, 7.05],
    ["Crystia", 11, 11, 0, 0, 0, 0, 0, 4, 7.12]
  ],
  "Raptors": [
    ["Kifo", 11, 11, 0, 8, 1, 0, 0, 0, 7.60], ["Gordon", 11, 11, 0, 6, 4, 0, 0, 0, 7.53],
    ["Dusk", 11, 11, 0, 0, 4, 0, 0, 0, 7.35], ["Undesse", 11, 11, 0, 0, 4, 0, 0, 0, 7.11],
    ["Jarone", 11, 11, 0, 1, 1, 0, 0, 0, 7.03], ["Kypi", 11, 11, 0, 0, 1, 0, 0, 0, 6.95],
    ["Ykto", 11, 11, 0, 1, 0, 0, 0, 3, 6.60], ["Escana", 11, 11, 0, 0, 0, 0, 0, 3, 6.59],
    ["Vesta", 11, 11, 0, 0, 0, 0, 0, 3, 6.60], ["Kass", 11, 11, 0, 0, 0, 0, 0, 3, 6.54],
    ["Lonia", 11, 11, 0, 0, 0, 0, 0, 3, 6.49], ["Moki", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Rosaceae FC": [
    ["Gulianna", 11, 11, 0, 6, 0, 0, 0, 0, 7.65], ["Ruvianna", 11, 11, 0, 6, 0, 0, 0, 3, 7.96],
    ["Vivaynia", 11, 11, 0, 2, 7, 1, 1, 0, 8.03], ["Miriadus", 11, 11, 0, 1, 6, 0, 0, 0, 7.75],
    ["Jodia", 11, 11, 0, 4, 4, 0, 0, 0, 7.59], ["Polonia", 11, 11, 0, 1, 0, 0, 0, 3, 7.56],
    ["Aimmia", 11, 11, 0, 0, 2, 0, 0, 0, 7.45], ["Rhenia", 11, 11, 0, 1, 0, 0, 0, 0, 7.41],
    ["Sarah", 11, 11, 0, 0, 1, 0, 0, 3, 7.31], ["Melvie", 11, 11, 0, 0, 1, 0, 0, 3, 7.17],
    ["Sorael", 11, 11, 0, 0, 0, 0, 0, 3, 7.44], ["Vaeliane", 3, 2, 1, 1, 0, 0, 0, 0, 7.33],
    ["Lillia", 2, 0, 2, 0, 0, 0, 0, 0, 7.00]
  ],
  "Sondico": [
    ["Varissa", 11, 10, 1, 6, 0, 0, 0, 0, 7.86], ["Ykoma", 11, 11, 0, 0, 1, 0, 0, 0, 7.73],
    ["Urissa", 11, 11, 0, 1, 2, 0, 0, 0, 7.59], ["Sanarata", 11, 11, 0, 1, 4, 1, 0, 0, 7.55],
    ["Kravashki", 11, 10, 1, 0, 1, 0, 0, 0, 7.38], ["Craz", 11, 11, 0, 0, 1, 0, 0, 3, 7.32],
    ["VebVec", 11, 11, 0, 0, 0, 0, 0, 3, 7.31], ["Vila", 11, 11, 0, 0, 0, 0, 0, 3, 7.25],
    ["Retro", 11, 11, 0, 0, 0, 0, 0, 3, 7.20], ["Saturn", 10, 9, 1, 0, 1, 1, 0, 0, 7.18],
    ["Rowan", 11, 11, 0, 0, 0, 0, 0, 3, 7.12], ["Satomi", 5, 4, 1, 1, 0, 0, 0, 0, 6.88],
    ["Julic", 2, 1, 1, 0, 0, 0, 0, 0, 6.90], ["Sorianna", 1, 1, 0, 0, 0, 0, 0, 0, 6.50],
    ["Hamila", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Tottenham Hotspur": [
    ["Xíama", 6, 5, 1, 4, 4, 1, 0, 0, 8.33], ["Sienna", 11, 11, 0, 8, 1, 0, 0, 0, 7.64],
    ["Gary", 11, 11, 0, 0, 2, 0, 0, 0, 7.36], ["Valso", 11, 11, 0, 1, 1, 0, 0, 3, 7.35],
    ["Sunev", 11, 11, 0, 0, 3, 1, 0, 0, 7.33], ["Richard", 11, 11, 0, 0, 0, 0, 0, 3, 7.25],
    ["Strotto", 11, 11, 0, 3, 2, 0, 0, 0, 7.24], ["Threa", 11, 11, 0, 0, 0, 0, 0, 3, 7.17],
    ["Slipp", 8, 5, 3, 1, 2, 1, 0, 0, 7.10], ["Jarie", 11, 11, 0, 0, 0, 0, 0, 3, 7.08],
    ["Anev", 11, 11, 0, 0, 0, 0, 0, 3, 7.06], ["Siess", 11, 11, 0, 0, 0, 0, 0, 3, 7.03],
    ["Glitch", 2, 2, 0, 1, 0, 0, 0, 0, 7.65]
  ],
  "Tigers": [
    ["Vyra", 11, 11, 0, 8, 0, 0, 0, 0, 7.75], ["Quiven", 11, 11, 0, 0, 0, 0, 0, 4, 7.63],
    ["Vaylo", 11, 11, 0, 1, 2, 0, 0, 0, 7.46], ["Webit", 11, 11, 0, 2, 1, 0, 0, 0, 7.39],
    ["Quivana", 11, 11, 0, 1, 5, 0, 0, 0, 7.39], ["Navia", 11, 11, 0, 0, 0, 0, 0, 4, 7.25],
    ["Taviel", 11, 11, 0, 0, 0, 0, 0, 4, 7.24], ["Quorra", 11, 11, 0, 0, 2, 1, 0, 0, 7.22],
    ["Pimora", 11, 11, 0, 1, 0, 1, 0, 4, 7.18], ["Vymel", 11, 11, 0, 0, 1, 0, 0, 0, 7.14],
    ["Mevian", 11, 11, 0, 0, 0, 0, 0, 4, 7.00], ["Lomira", 0, 0, 0, 0, 0, 0, 0, 0, null]
  ],
  "Wheelavil City": [
    ["Rivette", 11, 11, 0, 2, 0, 0, 0, 0, 7.04], ["Lyra", 11, 11, 0, 1, 2, 0, 0, 0, 6.97],
    ["Mika", 11, 11, 0, 1, 1, 0, 0, 0, 6.94], ["Davies", 11, 11, 0, 0, 0, 0, 0, 0, 6.86],
    ["Axel", 11, 11, 0, 1, 0, 0, 0, 0, 6.82], ["Marina", 11, 11, 0, 1, 0, 0, 0, 2, 6.76],
    ["Jade", 11, 11, 0, 0, 0, 0, 0, 2, 6.62], ["Scott", 11, 11, 0, 0, 0, 0, 0, 2, 6.61],
    ["Grayson", 11, 11, 0, 0, 0, 0, 0, 2, 6.54], ["Vera", 11, 11, 0, 0, 0, 0, 0, 2, 6.48],
    ["Diesel", 11, 11, 0, 0, 0, 0, 0, 2, 6.42]
  ]
};

function buildBaselineStatMap(statIndex) {
  const result = {};
  for (const [team, players] of Object.entries(BASE_PLAYER_STATS)) {
    for (const player of players) {
      const name = player[0];
      const value = player[statIndex];
      if (value > 0) result[`${name}|${team}`] = value;
    }
  }
  return result;
}

const BASE_GOALS = buildBaselineStatMap(4);
const BASE_ASSISTS = buildBaselineStatMap(5);
const DEFAULT_LOGS = "";

function normalizeTeam(raw) {
  const clean = String(raw || "").trim();
  return TEAM_ALIASES[clean.toUpperCase()] || clean;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function getSavedRawLogs() {
  try { return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_LOGS; } 
  catch (error) { return DEFAULT_LOGS; }
}

function saveRawLogs(raw) {
  try { localStorage.setItem(STORAGE_KEY, raw); return true; } 
  catch (error) { return false; }
}

function getSavedReviews() {
  try { return JSON.parse(localStorage.getItem(REVIEW_STORAGE_KEY) || "{}"); } 
  catch (error) { return {}; }
}

function saveReviews(reviews) {
  try { localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviews)); return true; } 
  catch (error) { return false; }
}

function parseRawLogs(rawText) {
  const lines = String(rawText || "").split(/\r?\n/);
  const matches = [];
  let currentGW = 12;
  let currentMatch = null;
  let mode = "none";

  const headerRegex =
    /^([A-Za-zÀ-ÿ0-9\s\-&'.]+?)\s+(\d+)\s*[-–]\s*(\d+)\s+([A-Za-zÀ-ÿ0-9\s\-&'.]+)$/;

  function finishCurrentMatch() {
    if (!currentMatch) return;
    currentMatch.goals.sort((a, b) => a.minuteValue - b.minuteValue);
    matches.push(currentMatch);
    currentMatch = null;
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const gwMatch = line.match(/^GW\s*(\d+)/i);

    if (gwMatch) {
      finishCurrentMatch();
      currentGW = Number.parseInt(gwMatch[1], 10);
      mode = "none";
      continue;
    }

    const headerMatch = line.match(headerRegex);

    if (headerMatch) {
      finishCurrentMatch();

      currentMatch = {
        id: `${currentGW}|${normalizeTeam(headerMatch[1])}|${normalizeTeam(headerMatch[4])}`,
        gw: currentGW,
        home: normalizeTeam(headerMatch[1]),
        homeScore: Number.parseInt(headerMatch[2], 10),
        awayScore: Number.parseInt(headerMatch[3], 10),
        away: normalizeTeam(headerMatch[4]),
        lineups: [],
        timeline: [],
        goals: [],
        cards: [],
        parseWarnings: []
      };

      mode = "none";
      continue;
    }

    if (!currentMatch) continue;

    if (/^Lineups:/i.test(line)) {
      mode = "lineups";
      continue;
    }

    if (/^Timeline:/i.test(line)) {
      mode = "timeline";
      continue;
    }

    if (/^\d+(?:\s*\+\s*\d+)?\s*[’']\s*[-–—]/.test(line)) {
      mode = "timeline";
    }

    if (mode === "lineups") {
      currentMatch.lineups.push(line);
    } else if (mode === "timeline") {
      currentMatch.timeline.push(line);

      const goal = extractGoalAndAssist(line, currentMatch);
      if (goal) currentMatch.goals.push(goal);

      // --- Parse Cards ---
      if (/yellow card|red card/i.test(line)) {
        const playersByTeam = getPlayersFromLineups(currentMatch);
        const homeRoster = playersByTeam[currentMatch.home] || [];
        const awayRoster = playersByTeam[currentMatch.away] || [];
        
        // Find the player mentioned in the line
        const allPlayers = [...homeRoster, ...awayRoster];
        const foundPlayer = allPlayers.find(p => line.toLowerCase().includes(p.toLowerCase()));

        if (foundPlayer) {
          const team = homeRoster.some(p => p.toLowerCase() === foundPlayer.toLowerCase()) ? currentMatch.home : currentMatch.away;
          if (/yellow card/i.test(line)) {
            currentMatch.cards.push({ player: foundPlayer, team, type: "yellow" });
          }
          if (/red card/i.test(line)) {
            currentMatch.cards.push({ player: foundPlayer, team, type: "red" });
          }
        }
      }
    }
  }

  finishCurrentMatch();
  return matches;
}

function minuteToNumber(minuteText) {
  const parts = String(minuteText).match(/(\d+)(?:\s*\+\s*(\d+))?/);
  if (!parts) return 0;
  return Number(parts[1]) + (Number(parts[2] || 0) / 100);
}

function extractGoalAndAssist(line, match) {
  const goalRegex = /^(\d+(?:\s*\+\s*\d+)?)\s*[’']\s*[-–—]?\s*(.+?)\s+(goal|own goal)\s+(\d+)\s*[-–—]\s*(\d+)(?:[.!:]?\s*(.*))?$/i;
  const found = line.match(goalRegex);
  if (!found) return null;

  const minute = found[1].replace(/\s+/g, " ");
  const scorer = found[2].trim();
  const goalType = found[3].toLowerCase();
  const newHomeScore = Number.parseInt(found[4], 10);
  const newAwayScore = Number.parseInt(found[5], 10);
  const description = String(found[6] || "").replace(/^[\s.!:]+/, "");

  const previousGoal = match.goals.length ? match.goals[match.goals.length - 1] : null;
  const previousHomeScore = previousGoal ? previousGoal.homeScore : 0;
  const previousAwayScore = previousGoal ? previousGoal.awayScore : 0;

  let scoringTeam = null;
  if (newHomeScore > previousHomeScore) scoringTeam = match.home;
  else if (newAwayScore > previousAwayScore) scoringTeam = match.away;

  if (!scoringTeam) return null;
  const ownGoal = goalType === "own goal";

  return {
    minute, minuteValue: minuteToNumber(minute), player: scorer, team: scoringTeam,
    assister: ownGoal ? "" : findAssister(description, scorer), ownGoal,
    homeScore: newHomeScore, awayScore: newAwayScore, description
  };
}

function findAssister(description, scorer) {
  if (!description) return "";
  const text = description.replace(/\s+/g, " ").trim();
  const explicit = text.match(/\b(?:assisted by|assist by)\s+([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*)/i);
  if (explicit && explicit[1].toLowerCase() !== scorer.toLowerCase()) return explicit[1];

  const patterns = [
    /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*)\s+(?:cut inside|glided|drove|ran|surged|dribbled|carried|raced|broke|won the ball back|intercepted|recovered|held up|controlled|laid it off|flicked it|threaded|slipped|played|sent|delivered|crossed|passed|squared|pulled back|picked out|found|set up|fed)\b/i,
    /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*)'s\s+(?:pass|cross|through ball|delivery|layoff|flick)\b/i
  ];
  for (const pattern of patterns) {
    const found = text.match(pattern);
    if (found && found[1].toLowerCase() !== scorer.toLowerCase()) return found[1];
  }
  return "";
}

function cloneBaseStandings() {
  const copy = {};
  for (const team of TEAMS) {
    const source = BASE_STANDINGS[team];
    copy[team] = { team, ...source, gd: source.gf - source.ga, form: [...source.form] };
  }
  return copy;
}

function addMatchToTable(table, match) {
  const home = table[match.home], away = table[match.away];
  if (!home || !away) return;
  home.p++; away.p++;
  home.gf += match.homeScore; home.ga += match.awayScore;
  away.gf += match.awayScore; away.ga += match.homeScore;
  if (match.homeScore > match.awayScore) {
    home.w++; away.l++; home.pts += 3; home.form.push("w"); away.form.push("l");
  } else if (match.homeScore < match.awayScore) {
    away.w++; home.l++; away.pts += 3; home.form.push("l"); away.form.push("w");
  } else {
    home.d++; away.d++; home.pts++; away.pts++; home.form.push("d"); away.form.push("d");
  }
  home.form = home.form.slice(-5); away.form = away.form.slice(-5);
  home.gd = home.gf - home.ga; away.gd = away.gf - away.ga;
}

function buildAllData() {
  const raw = getSavedRawLogs();
  const matches = parseRawLogs(raw);
  const table = cloneBaseStandings();
  const reviews = getSavedReviews();

  // 1. Calculate League Table (GW12+)
  const tableMatches = matches
    .filter(match => match.gw > BASE_THROUGH_GW)
    .sort((a, b) => a.gw - b.gw);

  for (const match of tableMatches) {
    addMatchToTable(table, match);
  }

  // 2. Calculate Player Stats (Baseline + GW12+)
  const dynamicStats = JSON.parse(JSON.stringify(BASE_PLAYER_STATS));

  // --- Initialize Rating Totals for Weighted Average ---
  const ratingTotals = {};
  for (const [team, players] of Object.entries(dynamicStats)) {
    ratingTotals[team] = {};
    for (const p of players) {
      const apps = p[1] || 0;
      const baseRating = p[9] ? parseFloat(p[9]) : 0;
      ratingTotals[team][p[0].toLowerCase()] = {
        sum: apps * baseRating,
        count: baseRating > 0 ? apps : 0
      };
    }
  }

  for (const match of tableMatches) {
    
    // --- Add Appearances and Ratings from Lineups ---
    let currentTeam = null;

    for (const rawLine of match.lineups) {
      const line = rawLine.trim().replace(/^#{1,6}\s*/, "").trim();
      if (!line) continue;

      // Detect team heading (e.g. "Tottenham Hotspur (5-3-2):" or "Arsenal")
      const heading = normalizeTeam(
        line.replace(/:\s*$/, "").replace(/\s*\([^)]*\)\s*$/, "").trim()
      );
      if (TEAMS.includes(heading)) {
        currentTeam = heading;
        continue;
      }

      if (!currentTeam || !dynamicStats[currentTeam]) continue;

      // Parse "SUB: Nivia - 6.9, Rania - 6.8"
      if (/^SUB:/i.test(line)) {
        const subNames = line.replace(/^SUB:\s*/i, "").split(",");
        for (const s of subNames) {
          const rMatch = s.match(/[-–]?\s*(\d+\.\d+)/);
          const rating = rMatch ? parseFloat(rMatch[1]) : null;

          const name = s
            .replace(/\s*\([^)]*\)\s*$/, "")
            .replace(/\s+-\s+\d+(?:\.\d+)?\s*$/, "")
            .trim();

          if (name) {
            const player = dynamicStats[currentTeam].find(
              p => p[0].toLowerCase() === name.toLowerCase()
            );
            if (player) {
              player[1] += 1; // Total Apps
              player[3] += 1; // Sub Apps
              
              if (rating && ratingTotals[currentTeam] && ratingTotals[currentTeam][name.toLowerCase()]) {
                ratingTotals[currentTeam][name.toLowerCase()].sum += rating;
                ratingTotals[currentTeam][name.toLowerCase()].count += 1;
              }

              // FIXED: Use 's' instead of 'rawEntry'
              const tagMatch = s.match(/\(([^)]+)\)\s*$/);
              if (tagMatch) {
                const tags = tagMatch[1].toUpperCase().split(",").map(t => t.trim());
                if (tags.includes("YC")) player[6] = (player[6] || 0) + 1;
                if (tags.includes("RC")) player[7] = (player[7] || 0) + 1;
              }
            }
          }
        }
        continue;
      }

      // Parse starters (e.g. "GK: Josh - 7.2")
      const posMatch = line.match(/^[A-Z][A-Z0-9-]*:\s*(.+)$/i);
      if (posMatch) {
        const entry = posMatch[1];
        const rMatch = entry.match(/[-–]?\s*(\d+\.\d+)/);
        const rating = rMatch ? parseFloat(rMatch[1]) : null;

        const name = entry
          .replace(/\s*\([^)]*\)\s*$/, "")
          .replace(/\s+-\s+\d+(?:\.\d+)?\s*$/, "")
          .trim();

        if (name) {
          const player = dynamicStats[currentTeam].find(
            p => p[0].toLowerCase() === name.toLowerCase()
          );
          if (player) {
            player[1] += 1; // Total Apps
            player[2] += 1; // Starts
            
            if (rating && ratingTotals[currentTeam] && ratingTotals[currentTeam][name.toLowerCase()]) {
              ratingTotals[currentTeam][name.toLowerCase()].sum += rating;
              ratingTotals[currentTeam][name.toLowerCase()].count += 1;
            }

            // FIXED: Use 'entry' instead of 'rawEntry'
            const tagMatch = entry.match(/\(([^)]+)\)\s*$/);
            if (tagMatch) {
              const tags = tagMatch[1].toUpperCase().split(",").map(t => t.trim());
              if (tags.includes("YC")) player[6] = (player[6] || 0) + 1;
              if (tags.includes("RC")) player[7] = (player[7] || 0) + 1;
            }
          }
        }
      }
    }

    // --- Add Goals and Assists ---
    const matchGoals = reviews[match.id]?.confirmed ? reviews[match.id].goals : match.goals;
    for (const goal of matchGoals) {
      if (goal.ownGoal) continue;
      const teamStats = dynamicStats[goal.team];
      if (teamStats) {
        const player = teamStats.find(p => p[0].toLowerCase() === goal.player.toLowerCase());
        if (player) player[4] += 1;
        
        if (goal.assister) {
          const assister = teamStats.find(p => p[0].toLowerCase() === goal.assister.toLowerCase());
          if (assister) assister[5] += 1;
        }
      }
    }
  }

  // --- Apply the New Calculated Averages ---
  for (const [team, players] of Object.entries(dynamicStats)) {
    for (const p of players) {
      const tracker = ratingTotals[team]?.[p[0].toLowerCase()];
      if (tracker && tracker.count > 0) {
        p[9] = Number((tracker.sum / tracker.count).toFixed(2));
      }
    }
  }

  window.CURRENT_PLAYER_STATS = dynamicStats;

  // Save to localStorage so the Squads & Lore page can read it
try {
  localStorage.setItem("pl_2026_27_live_stats", JSON.stringify(dynamicStats));
} catch (e) {
  console.warn("Could not save live stats to localStorage.");
}
  const sortedTable = Object.values(table).sort((a, b) =>
    b.pts - a.pts || b.gd - a.gd || b.gf - a.gf || a.team.localeCompare(b.team)
  );

  renderTable(sortedTable);
  populateFilters(matches);
  renderMatches(matches);
  renderNewStats();
}

function renderTable(rows) {
  const tbody = document.getElementById("live-table-body");
  if (!tbody) return;
  tbody.innerHTML = rows.map((row, index) => {
    const position = index + 1;
    let zoneClass = position <= 5 ? "zone-ucl" : position <= 7 ? "zone-uel" : position === 8 ? "zone-uecl" : position >= 18 ? "zone-rel" : "";
    const gd = row.gd > 0 ? `+${row.gd}` : String(row.gd);
    const form = row.form.map(r => `<span class="form-badge ${r}">${r.toUpperCase()}</span>`).join("");
    return `<tr class="${zoneClass}"><td><strong>${position}</strong></td><td><strong>${escapeHTML(row.team)}</strong></td><td>${row.p}</td><td>${row.w}</td><td>${row.d}</td><td>${row.l}</td><td>${row.gf}</td><td>${row.ga}</td><td>${gd}</td><td><strong>${row.pts}</strong></td><td>${form || "—"}</td></tr>`;
  }).join("");
}

function populateFilters(matches) {
  const gwSelect = document.getElementById("gw-filter");
  const teamSelect = document.getElementById("team-filter");
  if (!gwSelect || !teamSelect) return;
  const previousGW = gwSelect.value || "ALL";
  const previousTeam = teamSelect.value || "ALL";
  const gameweeks = [...new Set(matches.map(m => m.gw))].sort((a, b) => a - b);
  gwSelect.innerHTML = `<option value="ALL">All Gameweeks (${gameweeks.length})</option>` + gameweeks.map(gw => `<option value="${gw}">GW ${gw}</option>`).join("");
  teamSelect.innerHTML = `<option value="ALL">All Teams</option>` + TEAMS.map(t => `<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`).join("");
  gwSelect.value = gameweeks.includes(Number(previousGW)) ? previousGW : "ALL";
  teamSelect.value = TEAMS.includes(previousTeam) ? previousTeam : "ALL";
}

function renderMatches(cachedMatches) {
  const matches = cachedMatches || parseRawLogs(getSavedRawLogs());
  const reviews = getSavedReviews();
  const container = document.getElementById("matches-list");
  if (!container) return;

  const gwValue = document.getElementById("gw-filter")?.value || "ALL";
  const teamValue = document.getElementById("team-filter")?.value || "ALL";
  const query = document.getElementById("match-search")?.value.trim().toLowerCase() || "";

  const filtered = matches.filter(m => {
    if (gwValue !== "ALL" && String(m.gw) !== gwValue) return false;
    if (teamValue !== "ALL" && m.home !== teamValue && m.away !== teamValue) return false;
    if (query) {
      const searchable = [m.home, m.away, m.goals.map(g => `${g.player} ${g.assister}`).join(" "), m.lineups.join(" "), m.timeline.join(" ")].join(" ").toLowerCase();
      if (!searchable.includes(query)) return false;
    }
    return true;
  }).reverse();

  if (!filtered.length) {
    container.innerHTML = `<div class="match-card"><div class="match-header">No matches found for these filters.</div></div>`;
    return;
  }

  container.innerHTML = filtered.map((m, index) => {
    const reviewedGoals = reviews[m.id]?.confirmed ? reviews[m.id].goals : m.goals;
    const goalSummary = reviewedGoals.length ? reviewedGoals.map(g => `${escapeHTML(g.player)}${g.assister ? ` (${escapeHTML(g.assister)})` : ""}`).join(", ") : "No goals recorded";
    const lineups = m.lineups.length ? m.lineups.map(l => escapeHTML(l)).join("<br>") : "No lineup recorded.";
    const timeline = m.timeline.length ? m.timeline.map(e => `<li class="${/\bgoal\b|own goal/i.test(e) ? 'goal-event' : /yellow card|red card/i.test(e) ? 'card-event' : ''}">${escapeHTML(e)}</li>`).join("") : "<li>No timeline recorded.</li>";

    return `
      <article class="match-card" data-match-index="${index}">
        <div class="match-header" role="button" tabindex="0" aria-expanded="false">
          <span class="gw-pill">GW ${m.gw}</span>
          <span class="scoreline">${escapeHTML(m.home)} ${m.homeScore} – ${m.awayScore} ${escapeHTML(m.away)}</span>
          <span class="goals-summary">⚽ ${goalSummary} ▾</span>
        </div>
        <div class="match-details">
                   <div class="match-actions">
            <button type="button" class="edit-match-button" onclick="editMatch('${escapeHTML(m.id)}')">✏️ Edit Matchlog</button>
            <button type="button" class="delete-match-button" onclick="deleteMatch('${escapeHTML(m.id)}')">🗑 Delete Match</button>
          </div>
          <div class="details-grid">
            <div class="detail-col"><h4>Lineups &amp; Ratings</h4><div class="lineup-block">${lineups}</div></div>
            <div class="detail-col"><h4>Match Timeline</h4><ul class="timeline-list">${timeline}</ul></div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function importMatches(append) {
  const inputEl = document.getElementById("raw-match-input");
  const statusEl = document.getElementById("import-status");
  if (!inputEl || !statusEl) return;

  const incoming = inputEl.value.trim();
  if (!incoming) return statusEl.textContent = "Paste match text first.";

  const incomingMatches = parseRawLogs(incoming);
  if (!incomingMatches.length) return statusEl.textContent = "No fixtures recognised.";

  if (window.editingMatchId) {
    if (incomingMatches.length !== 1) return statusEl.textContent = "Edit mode accepts one match at a time.";
    const editingId = window.editingMatchId;
    const existingRaw = getSavedRawLogs();
    const lines = existingRaw.split(/\r?\n/);
    const headerRegex = /^([A-Za-zÀ-ÿ0-9\s\-&'.]+?)\s+(\d+)\s*[-–]\s*(\d+)\s+([A-Za-zÀ-ÿ0-9\s\-&'.]+)$/;
    let currentGW = 12, start = -1, end = lines.length;

    for (let i = 0; i < lines.length; i++) {
      const gwMatch = lines[i].trim().match(/^GW\s*(\d+)/i);
      if (gwMatch) { currentGW = Number.parseInt(gwMatch[1], 10); continue; }
      const header = lines[i].trim().match(headerRegex);
      if (header && `${currentGW}|${normalizeTeam(header[1])}|${normalizeTeam(header[4])}` === editingId) { start = i; break; }
    }
    if (start === -1) return statusEl.textContent = "Original match not found.";

    for (let i = start + 1; i < lines.length; i++) {
      if (/^GW\s*\d+/i.test(lines[i].trim()) || headerRegex.test(lines[i].trim())) { end = i; break; }
    }

    const replacementLines = incoming.split(/\r?\n/).filter(l => !/^GW\s*\d+/i.test(l.trim()));
    while (replacementLines.length && replacementLines[0].trim() === "") replacementLines.shift();
    
    const updatedRaw = [...lines.slice(0, start), ...replacementLines, ...lines.slice(end)].join("\n");
    
    if (saveRawLogs(updatedRaw)) {
      window.editingMatchId = null;
      inputEl.value = "";
      buildAllData();
      statusEl.textContent = "Matchlog updated successfully.";
    }
    return;
  }

  const existingRaw = getSavedRawLogs();
  const existingIds = new Set(parseRawLogs(existingRaw).map(m => m.id));
  const freshMatches = incomingMatches.filter(m => !existingIds.has(m.id));
  
  if (append && freshMatches.length === 0) return statusEl.textContent = "Nothing imported: fixtures already exist.";

  const updated = append ? `${existingRaw.trim()}\n\n${incoming}` : incoming;
  if (saveRawLogs(updated)) {
    inputEl.value = "";
    buildAllData();
    statusEl.textContent = `${freshMatches.length} new match(es) imported.`;
  }
}

function resetToDefault() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(REVIEW_STORAGE_KEY);
  document.getElementById("raw-match-input").value = "";
  buildAllData();
  document.getElementById("import-status").textContent = "Reset to sample data.";
}

function clearAllImportedLogs() {
  if (!confirm("Delete ALL imported logs?")) return;
  saveRawLogs("");
  saveReviews({});
  buildAllData();
  document.getElementById("import-status").textContent = "All logs cleared.";
}

function switchTab(tabId, button) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(`tab-${tabId}`)?.classList.add("active");
  document.querySelectorAll("header .nav-btn").forEach(b => b.classList.remove("active"));
  if (button) button.classList.add("active");
  
  if (tabId === "stats") renderNewStats(); // Automatically render stats when tab is clicked
}

function editMatch(matchId) {
  const raw = getSavedRawLogs();
  const lines = raw.split(/\r?\n/);
  const headerRegex = /^([A-Za-zÀ-ÿ0-9\s\-&'.]+?)\s+(\d+)\s*[-–]\s*(\d+)\s+([A-Za-zÀ-ÿ0-9\s\-&'.]+)$/;
  let currentGW = 12, start = -1, end = lines.length;

  for (let i = 0; i < lines.length; i++) {
    const gw = lines[i].trim().match(/^GW\s*(\d+)/i);
    if (gw) { currentGW = Number.parseInt(gw[1], 10); continue; }
    const header = lines[i].trim().match(headerRegex);
    if (header && `${currentGW}|${normalizeTeam(header[1])}|${normalizeTeam(header[4])}` === matchId) { start = i; break; }
  }
  if (start === -1) return alert("Match not found.");

  for (let i = start + 1; i < lines.length; i++) {
    if (/^GW\s*\d+/i.test(lines[i].trim()) || headerRegex.test(lines[i].trim())) { end = i; break; }
  }
  
  document.getElementById("raw-match-input").value = `GW ${currentGW}\n` + lines.slice(start, end).join("\n");
  window.editingMatchId = matchId;
  switchTab("import", document.querySelector('.nav-btn[onclick*="import"]'));
  document.getElementById("import-status").textContent = "Editing matchlog. Make changes, then click Append.";
}

function deleteMatch(matchId) {
  if (!confirm("Delete this match log?")) return;
  const raw = getSavedRawLogs();
  const lines = raw.split(/\r?\n/);
  const headerRegex = /^([A-Za-zÀ-ÿ0-9\s\-&'.]+?)\s+(\d+)\s*[-–]\s*(\d+)\s+([A-Za-zÀ-ÿ0-9\s\-&'.]+)$/;
  let currentGW = 12, start = -1;

  for (let i = 0; i < lines.length; i++) {
    const gw = lines[i].trim().match(/^GW\s*(\d+)/i);
    if (gw) { currentGW = Number.parseInt(gw[1], 10); continue; }
    const header = lines[i].trim().match(headerRegex);
    if (header && `${currentGW}|${normalizeTeam(header[1])}|${normalizeTeam(header[4])}` === matchId) { start = i; break; }
  }
  if (start === -1) return alert("Match not found.");
  
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^GW\s*\d+/i.test(lines[i].trim()) || headerRegex.test(lines[i].trim())) { end = i; break; }
  }

  const updatedRaw = [...lines.slice(0, start), ...lines.slice(end)].join("\n").trim();
  const reviews = getSavedReviews();
  delete reviews[matchId];
  
  saveReviews(reviews);
  saveRawLogs(updatedRaw);
  buildAllData();
  document.getElementById("import-status").textContent = "Match deleted.";
}

/* ============================================================
   PLAYER STATS LOGIC
   ============================================================ */

let currentStatsTab = "goals";

function switchStatsTab(tab, btn) {
  currentStatsTab = tab;
  document.querySelectorAll('.stats-nav .nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  
  const title = document.getElementById("stats-title");
  const valueHeader = document.getElementById("stats-value-header");
  
  if (title && valueHeader) {
    if (tab === 'goals') { title.textContent = "Golden Boot (Goals)"; valueHeader.textContent = "Goals"; }
    if (tab === 'assists') { title.textContent = "Playmaker Award (Assists)"; valueHeader.textContent = "Assists"; }
    if (tab === 'yellow') { title.textContent = "Discipline (Yellow Cards)"; valueHeader.textContent = "Yellows"; }
    if (tab === 'red') { title.textContent = "Discipline (Red Cards)"; valueHeader.textContent = "Reds"; }
    if (tab === 'cleansheets') { title.textContent = "Golden Glove (Clean Sheets)"; valueHeader.textContent = "Clean Sheets"; }
    if (tab === 'rating') { title.textContent = "Top Rated Players (Avg Rating)"; valueHeader.textContent = "Avg Rating"; }
  }

  renderNewStats();
}

function renderNewStats() {
  const tbody = document.getElementById("stats-body");
  if (!tbody) return;

  let allPlayers = [];
  
  const statsSource = window.CURRENT_PLAYER_STATS || BASE_PLAYER_STATS;

  for (const [team, players] of Object.entries(statsSource)) {
    for (const p of players) {
      const playerData = {
        name: p[0],
        apps: p[1] || 0, // Appearances
        starts: p[2] || 0, // Starts
        subApps: p[3] || 0, // Substitute Appearances
        team: team,
        goals: p[4] || 0,
        assists: p[5] || 0,
        yellow: p[6] || 0,
        red: p[7] || 0,
        cleansheets: p[8] || 0,
        rating: p[9] ? parseFloat(p[9]) : 0
      };
      
      if (playerData.rating > 0) {
        allPlayers.push(playerData);
      }
    }
  }

  allPlayers.sort((a, b) => {
    if (currentStatsTab === 'goals') return b.goals - a.goals || b.rating - a.rating;
    if (currentStatsTab === 'assists') return b.assists - a.assists || b.rating - a.rating;
    if (currentStatsTab === 'yellow') return b.yellow - a.yellow || b.rating - a.rating;
    if (currentStatsTab === 'red') return b.red - a.red || b.rating - a.rating;
    if (currentStatsTab === 'cleansheets') return b.cleansheets - a.cleansheets || b.rating - a.rating;
    if (currentStatsTab === 'rating') return b.rating - a.rating;
    return 0;
  });

  const filtered = allPlayers.filter(p => {
    if (currentStatsTab === 'goals') return p.goals > 0;
    if (currentStatsTab === 'assists') return p.assists > 0;
    if (currentStatsTab === 'yellow') return p.yellow > 0;
    if (currentStatsTab === 'red') return p.red > 0;
    if (currentStatsTab === 'cleansheets') return p.cleansheets > 0;
    if (currentStatsTab === 'rating') return p.rating > 0;
    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4">No data recorded yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.slice(0, 50).map((p, index) => {
    let value = 0;
    if (currentStatsTab === 'goals') value = p.goals;
    if (currentStatsTab === 'assists') value = p.assists;
    if (currentStatsTab === 'yellow') value = p.yellow;
    if (currentStatsTab === 'red') value = p.red;
    if (currentStatsTab === 'cleansheets') value = p.cleansheets;
    if (currentStatsTab === 'rating') value = p.rating.toFixed(2);

    // Format the appearances as (Starts|Subs)
    const appString = `(${p.starts}|${p.subApps})`;

    return `
      <tr>
        <td><strong>${index + 1}</strong></td>
        <td>
          <strong>${escapeHTML(p.name)}</strong> 
          <span style="color: #94a3b8; font-size: 0.85em;">${appString}</span>
        </td>
        <td>${escapeHTML(p.team)}</td>
        <td><strong>${value}</strong></td>
      </tr>
    `;
  }).join("");
}

/* ============================================================
   GOAL & ASSIST REVIEW SYSTEM
   ============================================================ */

let goalReviewDraft = null;

function getPlayersFromLineups(match) {
  const playersByTeam = { [match.home]: [], [match.away]: [] };
  let currentTeam = null;

  for (const rawLine of match.lineups) {
    const line = rawLine.trim().replace(/^#{1,6}\s*/, "").trim();
    if (!line) continue;
    const heading = normalizeTeam(line.replace(/:\s*$/, "").replace(/\s*\([^)]*\)\s*$/, "").trim());
    if (TEAMS.includes(heading) && playersByTeam[heading]) { currentTeam = heading; continue; }
    if (!currentTeam) continue;
    
    const position = line.match(/^[A-Z][A-Z0-9-]*:\s*(.+)$/i);
    if (position && !/^SUB$/i.test(position[0].split(":")[0])) {
      const player = position[1].replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+-\s+\d+(?:\.\d+)?\s*$/, "").trim();
      if (player) playersByTeam[currentTeam].push(player);
      continue;
    }
    const substitutes = line.match(/^SUB:\s*(.+)$/i);
    if (substitutes) {
      substitutes[1].split(",").forEach(entry => {
        const player = entry.replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+-\s+\d+(?:\.\d+)?\s*$/, "").trim();
        if (player) playersByTeam[currentTeam].push(player);
      });
    }
  }
  return playersByTeam;
}

function renderGoalReview() {
  const panel = document.getElementById("goal-review-results");
  if (!panel || !goalReviewDraft) return;
  const savedReviews = getSavedReviews();
  const totalGoals = goalReviewDraft.matches.reduce((total, match) => total + match.goals.length, 0);

  let html = `<div class="goal-review-heading"><h3>Goal &amp; Assist Review</h3><p>${goalReviewDraft.matches.length} match(es) found. ${totalGoals} goal(s) detected.</p></div>`;

  goalReviewDraft.matches.forEach((match, matchIndex) => {
    html += `<div class="goal-review-match"><h4>GW ${match.gw} — ${escapeHTML(match.home)} ${match.homeScore}–${match.awayScore} ${escapeHTML(match.away)}</h4>`;
    if (!match.goals.length) html += "<p>No goals detected in this match.</p>";

    match.goals.forEach((goal, goalIndex) => {
      const confirmedGoal = savedReviews[match.id]?.confirmed ? savedReviews[match.id].goals.find(saved => saved.minute === goal.minute && saved.player.toLowerCase() === goal.player.toLowerCase()) : null;
      const suggested = confirmedGoal ? confirmedGoal.assister : goal.assister;
      const options = goal.options.map(player => `<option value="${escapeHTML(player)}" ${player.toLowerCase() === (suggested || "").toLowerCase() ? "selected" : ""}>${escapeHTML(player)}</option>`).join("");

      html += `
        <div class="goal-review-item">
          <div class="goal-review-scorer"><strong>${escapeHTML(goal.minute)} — ${escapeHTML(goal.player)}</strong><span>${escapeHTML(goal.team)}</span>${goal.ownGoal ? '<span class="review-warning">Own goal</span>' : ""}</div>
          <label>Assister</label>
          <select class="goal-assister-select" data-match="${matchIndex}" data-goal="${goalIndex}">
            <option value="None" ${!suggested ? "selected" : ""}>No assist / Unassigned</option>
            ${options}
          </select>
        </div>
      `;
    });
    html += "</div>";
  });
  html += `<button type="button" id="confirm-goal-reviews">Confirm &amp; Import Matches</button>`;
  panel.innerHTML = html;
}

function confirmGoalReviews() {
  if (!goalReviewDraft) return;
  const editingId = window.editingMatchId;
  const isEditing = Boolean(editingId);
  const existingRaw = getSavedRawLogs();
  const savedReviews = { ...getSavedReviews() };
  if (isEditing) delete savedReviews[editingId];

  goalReviewDraft.matches.forEach((match, matchIndex) => {
    const goals = match.goals.map((goal, goalIndex) => {
      const select = document.querySelector(`.goal-assister-select[data-match="${matchIndex}"][data-goal="${goalIndex}"]`);
      return { minute: goal.minute, player: goal.player, team: goal.team, assister: select?.value === "None" ? "" : select?.value, ownGoal: goal.ownGoal };
    });
    savedReviews[match.id] = { gw: match.gw, home: match.home, away: match.away, goals, confirmed: true, confirmedAt: new Date().toISOString() };
  });

  let updatedRaw;
  if (isEditing) {
    const lines = existingRaw.split(/\r?\n/);
    const headerRegex = /^([A-Za-zÀ-ÿ0-9\s\-&'.]+?)\s+(\d+)\s*[-–]\s*(\d+)\s+([A-Za-zÀ-ÿ0-9\s\-&'.]+)$/;
    let currentGW = 12, start = -1, end = lines.length;

    for (let i = 0; i < lines.length; i++) {
      const gwMatch = lines[i].trim().match(/^GW\s*(\d+)/i);
      if (gwMatch) { currentGW = Number.parseInt(gwMatch[1], 10); continue; }
      const header = lines[i].trim().match(headerRegex);
      if (header && `${currentGW}|${normalizeTeam(header[1])}|${normalizeTeam(header[4])}` === editingId) { start = i; break; }
    }
    if (start === -1) return alert("Original match not found.");

    for (let i = start + 1; i < lines.length; i++) {
      if (/^GW\s*\d+/i.test(lines[i].trim()) || headerRegex.test(lines[i].trim())) { end = i; break; }
    }

    const replacementLines = goalReviewDraft.raw.split(/\r?\n/).filter(l => !/^GW\s*\d+/i.test(l.trim()));
    while (replacementLines.length && replacementLines[0].trim() === "") replacementLines.shift();
    
    updatedRaw = [...lines.slice(0, start), ...replacementLines, ...lines.slice(end)].join("\n");
  } else {
    updatedRaw = existingRaw.trim() ? `${existingRaw.trim()}\n\n${goalReviewDraft.raw}` : goalReviewDraft.raw;
  }

  saveReviews(savedReviews);
  saveRawLogs(updatedRaw);
  document.getElementById("goal-review-results").innerHTML = "<p>Matches and confirmed contributions saved successfully.</p>";
  document.getElementById("raw-match-input").value = "";
  goalReviewDraft = null;
  window.editingMatchId = null;
  buildAllData();
}

function analyseGoals() {
  const input = document.getElementById("raw-match-input");
  const raw = input.value.trim();
  if (!raw) return;
  const matches = parseRawLogs(raw);
  if (!matches.length) return;

  const existingIds = new Set(parseRawLogs(getSavedRawLogs()).map(m => m.id));
  const duplicates = matches.filter(m => existingIds.has(m.id) && m.id !== window.editingMatchId);
  if (duplicates.length) return;

  for (const match of matches) {
    const playersByTeam = getPlayersFromLineups(match);
    match.goals = match.goals.map(goal => {
      const options = (playersByTeam[goal.team] || []).filter(p => p.toLowerCase() !== goal.player.toLowerCase());
      if (goal.assister && !options.some(p => p.toLowerCase() === goal.assister.toLowerCase())) options.push(goal.assister);
      return { ...goal, options: goal.ownGoal ? [] : options };
    });
  }

  goalReviewDraft = { raw, matches };
  renderGoalReview();
}

function initialiseGoalReviewUI() {
  const importTab = document.getElementById("tab-import");
  if (!importTab || document.getElementById("goal-review-panel")) return;

  importTab.insertAdjacentHTML("beforeend", `
    <div id="goal-review-panel" class="goal-review-panel">
      <h3>Goal &amp; Assist Review</h3>
      <p>Analyse your pasted match logs and review the suggested scorers and assisters before importing.</p>
      <button type="button" id="analyse-goals-button">Analyse Goals</button>
      <div id="goal-review-results"></div>
    </div>
  `);

  document.getElementById("analyse-goals-button").addEventListener("click", analyseGoals);
  importTab.addEventListener("click", event => {
    if (event.target.id === "confirm-goal-reviews") confirmGoalReviews();
  });
}
// Expose functions to the global window object for HTML inline handlers
window.switchTab = switchTab;
window.renderMatches = renderMatches;
window.importMatches = importMatches;
window.resetToDefault = resetToDefault;
window.editMatch = editMatch;
window.deleteMatch = deleteMatch;
window.switchStatsTab = switchStatsTab;
window.analyseGoals = analyseGoals;
window.clearAllImportedLogs = clearAllImportedLogs;

document.addEventListener("DOMContentLoaded", () => {
  const matchesList = document.getElementById("matches-list");

  matchesList?.addEventListener("click", e => {
    const editBtn = e.target.closest(".edit-match-button");
    if (editBtn) return editMatch(editBtn.dataset.matchId);

    const deleteBtn = e.target.closest(".delete-match-button");
    if (deleteBtn) return deleteMatch(deleteBtn.dataset.matchId);

    const header = e.target.closest(".match-header");
    if (header) {
      const card = header.closest(".match-card");
      if (card) {
        const isOpen = card.classList.toggle("open");
        header.setAttribute("aria-expanded", String(isOpen));
      }
    }
  });

  document.getElementById("clear-all-logs-button")?.addEventListener("click", clearAllImportedLogs);

  initialiseGoalReviewUI();
  buildAllData();
  switchStatsTab("goals", document.querySelector(".stats-nav .nav-btn"));
});
