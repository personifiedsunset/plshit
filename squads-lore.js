const CLUBS = [
  {
    name: "Arsenal", manager: "Hermo Vitez", badge: "",
    finishes: { "22/23": "4th", "23/24": "1st 🏆", "24/25": "1st 🏆", "25/26": "6th" },
    players: [
      { name: "Vaelyn", age: "16 → 17", ovr: 87, prog: "90 → 87", gender: "Female", nat: "US", pos: "CM/CDM/CAM", note: "Promoted in October 2025 from academy, 2026 World Cup Winner" },
      { name: "Ribi", age: "18 → 19", ovr: 86, prog: "90 → 86", gender: "Female", nat: "Planeterian North", pos: "CAM/CM/ST", note: "Signed from Planet Team for £11M in 2025; Brother of Pleco & Sister to Piscla" },
      { name: "Josh", age: "22", ovr: 86, prog: "90 → 86", gender: "Male", nat: "US", pos: "GK", note: "" },
      { name: "Mark", age: "16 → 17", ovr: 84, prog: "89 → 84", gender: "Male", nat: "English", pos: "RW/ST/CM/RB", note: "Promoted from academy in 2023" },
      { name: "Végàn", age: "21 → 22", ovr: 84, prog: "88 → 84", gender: "Male", nat: "US", pos: "CB", note: "" },
      { name: "Enceladus", age: "16 → 17", ovr: 84, prog: "89 → 84", gender: "Female", nat: "Planeterian South", pos: "LW/ST", note: "Signed from Planet Team for £21M in 2023" },
      { name: "Mestoviski", age: "16 → 17", ovr: 84, prog: "87 → 88 → 84", gender: "Male", nat: "Polish", pos: "LB/LM/CM", note: "Promoted from academy in October 2025" },
      { name: "Kenzallia", age: "16 → 17", ovr: 84, prog: "83 → 87 → 84", gender: "Female", nat: "Australian", pos: "CM/CAM", note: "Signed for free in August 2026" },
      { name: "n7", age: "21", ovr: 83, prog: "87 → 83", gender: "Male", nat: "Robloxian", pos: "ST/RW", note: "Signed for free in October 2025" },
      { name: "Temi", age: "19", ovr: 82, prog: "86 → 82", gender: "Male", nat: "Nigerian", pos: "ST", note: "" },
      { name: "James", age: "21 → 22", ovr: 82, prog: "85 → 82", gender: "Male", nat: "US", pos: "RB/LB", note: "" },
      { name: "Isabella", age: "19", ovr: 80, prog: "85 → 80", gender: "Female", nat: "US", pos: "LM/LW", note: "Signed from Manchester United for £73M" },
      { name: "Cosmo", age: "19", ovr: 80, prog: "85 → 80", gender: "Female", nat: "US", pos: "CB", note: "" },
      { name: "Rania", age: "21", ovr: 79, prog: "83 → 85 → 79", gender: "Female", nat: "Spanish", pos: "CM/CAM", note: "Signed from Wolves in June 2026 for £32M" },
      { name: "Miloya", age: "17", ovr: 78, prog: "81 → 78", gender: "Female", nat: "Planeterian North", pos: "GK", note: "Signed from Planet Team for £11M in 2025" },
      { name: "Dizio", age: "17", ovr: 77, prog: "80 → 77", gender: "Male", nat: "Italian", pos: "CB", note: "Promoted from academy in 2025" },
      { name: "Diona", age: "17", ovr: 77, prog: "80 → 77", gender: "Female", nat: "US", pos: "ST", note: "Promoted from academy in 2024" },
      { name: "Nivia", age: "18", ovr: 77, prog: "80 → 77", gender: "Female", nat: "Planetarian North", pos: "RW", note: "Signed from Wolves in August 2026 for £30M" }
    ]
  },
  {
    name: "Brighton", manager: "Killwell Horgan", badge: "PROMOTED",
    finishes: { "22/23": "20th", "23/24": "N/A", "24/25": "N/A", "25/26": "N/A" },
    players: [
      { name: "Arviel", age: "18", ovr: 82, prog: "86 → 82", gender: "Male", nat: "French", pos: "GK", note: "" },
      { name: "Deki", age: "17", ovr: 81, prog: "86 → 81", gender: "Male", nat: "Japanese", pos: "LB", note: "" },
      { name: "Avira", age: "17", ovr: 80, prog: "85 → 80", gender: "Female", nat: "Japanese", pos: "RW/LW", note: "" },
      { name: "Nini", age: "17", ovr: 80, prog: "84 → 80", gender: "Female", nat: "Japanese", pos: "CM/CDM", note: "" },
      { name: "Madeleine", age: "17", ovr: 79, prog: "83 → 79", gender: "Female", nat: "US", pos: "LW/LM", note: "" },
      { name: "Giosi", age: "18", ovr: 78, prog: "83 → 78", gender: "Male", nat: "Italian", pos: "CM/CAM", note: "" },
      { name: "Levlyn", age: "17", ovr: 78, prog: "83 → 78", gender: "Female", nat: "US", pos: "CM", note: "" },
      { name: "Emmillia", age: "20", ovr: 78, prog: "83 → 78", gender: "Female", nat: "UK", pos: "ST", note: "" },
      { name: "Jianko", age: "18", ovr: 77, prog: "82 → 77", gender: "Male", nat: "Turkish", pos: "CB", note: "" },
      { name: "Renika", age: "16", ovr: 77, prog: "82 → 77", gender: "Female", nat: "Japanese", pos: "RB", note: "" },
      { name: "Verae", age: "18", ovr: 76, prog: "82 → 76", gender: "Female", nat: "Canada", pos: "CB/LB", note: "" }
    ]
  },
  {
    name: "Chelsea", manager: "Enzo Varcell", badge: "PROMOTED",
    finishes: { "22/23": "11th", "23/24": "18th", "24/25": "N/A", "25/26": "N/A" },
    players: [
      { name: "Jannie", age: "18", ovr: 82, prog: "84 → 82", gender: "Female", nat: "UK", pos: "CAM/CM", note: "" },
      { name: "Sakura", age: "18", ovr: 82, prog: "84 → 82", gender: "Female", nat: "Japanese", pos: "CM/CDM", note: "" },
      { name: "Evangeline", age: "18", ovr: 81, prog: "84 → 81", gender: "Female", nat: "US", pos: "CM", note: "" },
      { name: "Marco", age: "16", ovr: 80, prog: "84 → 80", gender: "Male", nat: "Norwegian", pos: "LW/LM", note: "" },
      { name: "Alissa", age: "18", ovr: 80, prog: "84 → 80", gender: "Female", nat: "Norwegian", pos: "ST", note: "" },
      { name: "Dahlia", age: "20", ovr: 80, prog: "83 → 80", gender: "Female", nat: "Swedish", pos: "GK", note: "" },
      { name: "Melianna", age: "18", ovr: 79, prog: "83 → 79", gender: "Female", nat: "UK", pos: "RW/RM", note: "Promoted from academy in August 2026" },
      { name: "Jessianna", age: "18", ovr: 78, prog: "83 → 78", gender: "Female", nat: "Canadian", pos: "LB", note: "" },
      { name: "Jadevrie", age: "16", ovr: 77, prog: "82 → 77", gender: "Female", nat: "US", pos: "RB", note: "" },
      { name: "Delhia", age: "19", ovr: 77, prog: "82 → 77", gender: "Female", nat: "Swedish", pos: "CB", note: "" },
      { name: "Umbriel", age: "16", ovr: 75, prog: "82 → 75", gender: "Female", nat: "Planeterian South", pos: "CB", note: "" },
      { name: "Jesliane", age: "18", ovr: 75, prog: "81 → 75", gender: "Female", nat: "German", pos: "LW", note: "" },
      { name: "Aurie", age: "18", ovr: 75, prog: "81 → 75", gender: "Female", nat: "US", pos: "RW", note: "" }
    ]
  },
  {
    name: "Clank Team", manager: "Ben Bolts", badge: "",
    finishes: { "22/23": "6th", "23/24": "19th", "24/25": "N/A", "25/26": "12th" },
    players: [
      { name: "Clank", age: "19", ovr: 84, prog: "86 → 88 → 84", gender: "Male", nat: "US", pos: "CM", note: "2026 World Cup Winner" },
      { name: "Rachet", age: "21", ovr: 83, prog: "86 → 88 → 83", gender: "Male", nat: "US", pos: "ST", note: "2026 World Cup Winner" },
      { name: "Sanmi", age: "19", ovr: 83, prog: "83 → 85 → 87 → 83", gender: "Female", nat: "US", pos: "LW", note: "" },
      { name: "Ranmo", age: "20", ovr: 80, prog: "83 → 85 → 80", gender: "Male", nat: "US", pos: "RW", note: "" },
      { name: "Klash", age: "21", ovr: 80, prog: "83 → 80", gender: "Male", nat: "US", pos: "CB", note: "" },
      { name: "Naze", age: "18", ovr: 80, prog: "80", gender: "Male", nat: "US", pos: "CB", note: "" },
      { name: "Nefari", age: "22", ovr: 80, prog: "80", gender: "Female", nat: "US", pos: "CM", note: "" },
      { name: "Quark", age: "23", ovr: 80, prog: "80", gender: "Male", nat: "US", pos: "GK", note: "" },
      { name: "Flanc", age: "20", ovr: 80, prog: "80", gender: "Male", nat: "US", pos: "RM", note: "" },
      { name: "Jaint", age: "19", ovr: 80, prog: "80", gender: "Male", nat: "US", pos: "LM", note: "" },
      { name: "Vask", age: "18", ovr: 80, prog: "80", gender: "Male", nat: "US", pos: "CB", note: "" }
    ]
  },
  {
    name: "Doors FC", manager: "Guidia Light", badge: "",
    finishes: { "22/23": "N/A", "23/24": "16th", "24/25": "17th", "25/26": "7th" },
    players: [
      { name: "Hornet", age: "20", ovr: 90, prog: "91 → 90", gender: "Female", nat: "Australian", pos: "LW/RW/CAM", note: "2025/26 Ballon d'Or Winner (61 G/A); Signed Aug 2025 for £19M" },
      { name: "Demilade", age: "22", ovr: 90, prog: "92 → 91 → 90", gender: "Male", nat: "Nigerian", pos: "CAM/CM/LW/LB", note: "Signed in July 2026 for £190M, 2023/24 Ballon d'Or winner" },
      { name: "Demeerah", age: "20", ovr: 85, prog: "86 → 89 → 85", gender: "Female", nat: "Nigerian", pos: "RW/CAM/CM", note: "Transferred in June 2026 from Chelsea for £70M" },
      { name: "Rebet", age: "19", ovr: 84, prog: "88 → 87 → 84", gender: "Male", nat: "Nigerian", pos: "CM/CAM", note: "Transferred Jan 2026 from Manchester City for £89M" },
      { name: "Callisto", age: "19", ovr: 84, prog: "85 → 87 → 84", gender: "Female", nat: "Planeterian South", pos: "CM/CAM", note: "Signed Aug 2025 from Planet Team for £12M" },
      { name: "Vonyela", age: "21", ovr: 83, prog: "86 → 83", gender: "Male", nat: "Italian", pos: "RB/LB", note: "Signed Aug 2025 for £22M" },
      { name: "Piscla", age: "21", ovr: 83, prog: "86 → 83", gender: "Female", nat: "Planeterian North", pos: "GK", note: "Signed Aug 2025 from Planet Team for £30M; Sister of Ribi & Pleco" },
      { name: "Cyan", age: "20", ovr: 83, prog: "85 → 83", gender: "Male", nat: "Stickmen", pos: "ST", note: "Signed Aug 2025 for £10M" },
      { name: "Rhea", age: "18", ovr: 83, prog: "85 → 83", gender: "Female", nat: "Planeterian South", pos: "CB", note: "Signed Aug 2025 from Planet Team for £12M" },
      { name: "Koa", age: "19", ovr: 83, prog: "85 → 83", gender: "Male", nat: "Robloxian", pos: "LB/RB", note: "Signed Aug 2025 from Robloxian league for £10M" },
      { name: "Europa", age: "18", ovr: 82, prog: "86 → 82", gender: "Male", nat: "Planeterian South", pos: "CM", note: "Signed Aug 2025 from Planet Team for £12M" },
      { name: "Mimas", age: "18", ovr: 82, prog: "85 → 82", gender: "Male", nat: "Planeterian South", pos: "CB", note: "Signed Aug 2025 from Planet Team for £12M" },
      { name: "White", age: "20", ovr: 81, prog: "85 → 81", gender: "Male", nat: "Stickmen", pos: "RW/RM", note: "Signed Aug 2025 for £10M" },
      { name: "Io", age: "18", ovr: 81, prog: "85 → 81", gender: "Male", nat: "Planeterian South", pos: "CM/CAM", note: "Signed Aug 2025 from Planet Team for £12M" }
    ]
  },
  {
    name: "J-Team", manager: "Jaesun", badge: "",
    finishes: { "22/23": "N/A", "23/24": "N/A", "24/25": "2nd", "25/26": "3rd" },
    players: [
      { name: "Tride", age: "20", ovr: 89, prog: "91 → 89", gender: "Male", nat: "Planeterian South", pos: "CM/CAM", note: "Brother of Uicanna" },
      { name: "Mimmia", age: "19 → 20", ovr: 87, prog: "91 → 87", gender: "Female", nat: "US", pos: "RW", note: "Transferred Jan 2026 from P & T Team for £105M" },
      { name: "Sprig", age: "21", ovr: 86, prog: "90 → 86", gender: "Male", nat: "Amphibian", pos: "ST", note: "Transferred Jan 2026 from Raptors for £115M" },
      { name: "Veeronica", age: "18", ovr: 85, prog: "88 → 89 → 85", gender: "Female", nat: "Robloxian", pos: "LM/LW/RM/RW", note: "Signed Jan 2026 for ~£56M" },
      { name: "Aliga", age: "22", ovr: 84, prog: "89 → 84", gender: "Female", nat: "Planeterian South", pos: "CM", note: "" },
      { name: "Gos", age: "22", ovr: 84, prog: "88 → 84", gender: "Male", nat: "Planeterian South", pos: "GK", note: "" },
      { name: "Uicanna", age: "16", ovr: 83, prog: "82 → 88 → 83", gender: "Female", nat: "Planeterian South", pos: "RW/LW/RM/LM/CAM", note: "Promoted April 2026 from academy; Sister of Tride" },
      { name: "Gaia", age: "20", ovr: 83, prog: "87 → 83", gender: "Female", nat: "Planeterian South", pos: "ST", note: "" },
      { name: "Mira", age: "20", ovr: 82, prog: "85 → 82", gender: "Female", nat: "Planeterian South", pos: "RB/CM/CB/RWB", note: "" },
      { name: "Nyx", age: "22", ovr: 82, prog: "85 → 82", gender: "Male", nat: "Planeterian South", pos: "CB", note: "" },
      { name: "Juno", age: "21", ovr: 82, prog: "85 → 82", gender: "Female", nat: "Planeterian South", pos: "CB", note: "" },
      { name: "Glitch", age: "20", ovr: 82, prog: "84 → 82", gender: "Male", nat: "Minecraftian", pos: "CAM/CM", note: "Transferred to J-Team in August 2026" },
      { name: "Mock", age: "18", ovr: 80, prog: "85 → 80", gender: "Male", nat: "Planeterian South", pos: "ST", note: "" },
      { name: "Quila", age: "20", ovr: 80, prog: "80", gender: "Female", nat: "Planeterian North", pos: "CB", note: "Transferred Jan 2026 from Tigers for £40M" },
      { name: "Aello", age: "17", ovr: 79, prog: "84 → 79", gender: "Male", nat: "Planeterian South", pos: "LB", note: "" }
    ]
  },
  {
    name: "Liverpool", manager: "Nivo Mekil", badge: "",
    finishes: { "22/23": "12th", "23/24": "2nd", "24/25": "6th", "25/26": "10th" },
    players: [
      { name: "Madia", age: "20", ovr: 86, prog: "88 → 89 → 86", gender: "Female", nat: "Ghanaian", pos: "CM/CAM", note: "" },
      { name: "Selenia", age: "22", ovr: 84, prog: "88 → 84", gender: "Female", nat: "US", pos: "RB", note: "" },
      { name: "MrNugget", age: "19", ovr: 84, prog: "87 → 84", gender: "Male", nat: "Robloxian", pos: "RW/ST", note: "Signed in 2025/26 for £50M" },
      { name: "Norasuta", age: "21", ovr: 83, prog: "83 → 87 → 83", gender: "Male", nat: "Japanese", pos: "CM", note: "" },
      { name: "Yikuyuki", age: "17 → 18", ovr: 83, prog: "86 → 83", gender: "Female", nat: "Japanese", pos: "CM/CAM", note: "Loaned from Barcelona (Oct 2026 – Jan 2027)" },
      { name: "Gashparada", age: "18 → 19", ovr: 82, prog: "85 → 82", gender: "Male", nat: "Robloxian", pos: "ST", note: "Signed from Robloxian team in 2025/26 for £40M" },
      { name: "Loskoto", age: "22", ovr: 80, prog: "85 → 80", gender: "Male", nat: "Italian", pos: "GK", note: "" },
      { name: "Kerëm", age: "18", ovr: 80, prog: "85 → 80", gender: "Male", nat: "Turkish", pos: "LW/CAM", note: "Signed in 2025/26 for £68M" },
      { name: "Lunaria", age: "21", ovr: 80, prog: "85 → 80", gender: "Female", nat: "Planeterian North", pos: "CB", note: "" },
      { name: "Garret", age: "21", ovr: 80, prog: "84 → 80", gender: "Male", nat: "English", pos: "CB", note: "" },
      { name: "Watowski", age: "22", ovr: 79, prog: "84 → 79", gender: "Female", nat: "Polish", pos: "LB", note: "" },
      { name: "Richards", age: "20", ovr: 79, prog: "84 → 79", gender: "Male", nat: "US", pos: "CM", note: "" }
    ]
  },
  {
    name: "Lona FC", manager: "Lovina Metchell", badge: "",
    finishes: { "22/23": "3rd", "23/24": "4th", "24/25": "N/A", "25/26": "16th" },
    players: [
      { name: "Zenis", age: "23", ovr: 80, prog: "86 → 80", gender: "Male", nat: "Brazilian", pos: "CM/CAM", note: "" },
      { name: "Pavo", age: "22", ovr: 79, prog: "85 → 79", gender: "Male", nat: "Spanish", pos: "ST", note: "" },
      { name: "Mirek", age: "23", ovr: 76, prog: "84 → 76", gender: "Male", nat: "Czech", pos: "CB", note: "" },
      { name: "Kess", age: "20", ovr: 76, prog: "84 → 76", gender: "Female", nat: "US", pos: "RW", note: "" },
      { name: "Arven", age: "22", ovr: 75, prog: "83 → 75", gender: "Male", nat: "Croatian", pos: "GK", note: "" },
      { name: "Ivara", age: "21", ovr: 75, prog: "83 → 75", gender: "Female", nat: "Planeterian North", pos: "LB", note: "" },
      { name: "Kairo", age: "21", ovr: 75, prog: "82 → 75", gender: "Male", nat: "Japanese", pos: "RB", note: "" },
      { name: "Lunie", age: "18", ovr: 75, prog: "81 → 75", gender: "Female", nat: "Planeterian North", pos: "LW", note: "" },
      { name: "Tolv", age: "20", ovr: 75, prog: "81 → 75", gender: "Male", nat: "Norwegian", pos: "CB", note: "" },
      { name: "Rollo", age: "19", ovr: 75, prog: "80 → 75", gender: "Male", nat: "English", pos: "CM", note: "" },
      { name: "Nyara", age: "19", ovr: 75, prog: "80 → 75", gender: "Female", nat: "Ghanaian", pos: "LB", note: "" }
    ]
  },
  {
    name: "Magic Team", manager: "Lonia Boni", badge: "UCL CHAMPS",
    finishes: { "22/23": "5th", "23/24": "17th", "24/25": "10th", "25/26": "9th" },
    players: [
      { name: "Vena", age: "17", ovr: 87, prog: "90 → 87", gender: "Female", nat: "Planeterian North", pos: "CAM/CM", note: "" },
      { name: "Wizardi", age: "23", ovr: 86, prog: "89 → 90 → 86", gender: "Male", nat: "Stickmen", pos: "LW/RW/RM", note: "" },
      { name: "Dasko", age: "21", ovr: 85, prog: "88 → 85", gender: "Male", nat: "Spanish", pos: "CDM/CM", note: "Signed from Manchester City in July 2026 for £70M" },
      { name: "Voliz", age: "22", ovr: 84, prog: "87 → 84", gender: "Male", nat: "Italian", pos: "RB", note: "" },
      { name: "Magico", age: "20", ovr: 83, prog: "86 → 83", gender: "Male", nat: "Stickmen", pos: "ST", note: "" },
      { name: "Mars", age: "19", ovr: 83, prog: "86 → 83", gender: "Male", nat: "Planeterian South", pos: "LW/RW", note: "Signed July 2026 from Planet Team for £60M" },
      { name: "Glassia", age: "22", ovr: 82, prog: "85 → 82", gender: "Female", nat: "Planeterian North", pos: "GK", note: "" },
      { name: "Malissa", age: "21", ovr: 82, prog: "85 → 82", gender: "Female", nat: "US", pos: "CM/CAM", note: "" },
      { name: "Salia", age: "18", ovr: 80, prog: "85 → 80", gender: "Female", nat: "Planeterian North", pos: "RW", note: "" },
      { name: "Milaria", age: "19", ovr: 80, prog: "85 → 80", gender: "Female", nat: "Planeterian North", pos: "CM", note: "" },
      { name: "Silell", age: "22", ovr: 80, prog: "84 → 80", gender: "Female", nat: "Planeterian North", pos: "CB", note: "" },
      { name: "Lovia", age: "22", ovr: 80, prog: "84 → 80", gender: "Female", nat: "Planeterian North", pos: "LB", note: "" },
      { name: "Mollic", age: "22", ovr: 80, prog: "84 → 80", gender: "Male", nat: "Planeterian North", pos: "CB", note: "" },
      { name: "Yttrina", age: "22", ovr: 80, prog: "84 → 80", gender: "Female", nat: "Swedish", pos: "CAM/CM", note: "Signed from Brighton for £75M in August 2026" },
      { name: "Nia", age: "17", ovr: 80, prog: "80", gender: "Female", nat: "US", pos: "CB", note: "" },
      { name: "Rubbia", age: "17", ovr: 79, prog: "84 → 79", gender: "Female", nat: "US", pos: "LW/LM", note: "Signed from Brighton for £55M in August 2026" }
    ]
  },
  {
    name: "Manchester City", manager: "Dep Volia", badge: "",
    finishes: { "22/23": "8th", "23/24": "11th", "24/25": "14th", "25/26": "17th" },
    players: [
      { name: "Arjin", age: "16", ovr: 84, prog: "83 → 85 → 84", gender: "Male", nat: "Indian", pos: "LB", note: "Signed from Sassuolo for £29M in August 2026" },
      { name: "Elliane", age: "16 → 17", ovr: 83, prog: "83 → 84 → 85 → 83", gender: "Female", nat: "French", pos: "RB/RM", note: "Loaned in from Rosaceae till January 2027" },
      { name: "Nastya", age: "17", ovr: 83, prog: "83 → 85 → 83", gender: "Female", nat: "Russian", pos: "CAM/CM", note: "Signed from Roma for £35M in August 2026" },
      { name: "Salamiya", age: "17", ovr: 83, prog: "82 → 85 → 83", gender: "Female", nat: "Ukrainian", pos: "ST", note: "Signed for free in August 2026" },
      { name: "Kayte", age: "18", ovr: 82, prog: "83 → 84 → 85 → 82", gender: "Female", nat: "US", pos: "CM", note: "Signed from Napoli for £34M in August 2026" },
      { name: "Sure", age: "18", ovr: 81, prog: "82 → 84 → 81", gender: "Female", nat: "US", pos: "CM/CDM", note: "Signed from Seadogs for £27M (Twin of Liora) in Aug 2026" },
      { name: "Liora", age: "18", ovr: 80, prog: "82 → 84 → 80", gender: "Female", nat: "US", pos: "CM/CAM", note: "Signed from Seadogs for £27M (Twin of Sure) in Aug 2026" },
      { name: "Vonia", age: "21", ovr: 80, prog: "81 → 83 → 80", gender: "Female", nat: "Planeterian South", pos: "GK", note: "" },
      { name: "Mina", age: "19", ovr: 80, prog: "80 → 83 → 80", gender: "Female", nat: "Planeterian South", pos: "CB", note: "" },
      { name: "Vaze", age: "19", ovr: 80, prog: "80 → 83 → 80", gender: "Male", nat: "Robloxian", pos: "LB/CDM", note: "" },
      { name: "Sali", age: "19", ovr: 79, prog: "80 → 83 → 79", gender: "Female", nat: "Planeterian North", pos: "CB", note: "" },
      { name: "Saria", age: "18", ovr: 77, prog: "82 → 77", gender: "Female", nat: "US", pos: "LW", note: "Promoted from academy in August 2026" },
      { name: "Holliane", age: "16", ovr: 76, prog: "82 → 76", gender: "Female", nat: "UK", pos: "RW/RM/RB", note: "Promoted from academy in August 2026" },
      { name: "Giona", age: "19", ovr: 75, prog: "80 → 75", gender: "Female", nat: "US", pos: "RB", note: "" }
    ]
  },
  {
    name: "Mewna FC", manager: "Mewna", badge: "",
    finishes: { "22/23": "7th", "23/24": "8th", "24/25": "13th", "25/26": "8th" },
    players: [
      { name: "Mewra", age: "20 → 21", ovr: 86, prog: "90 → 86", gender: "Female", nat: "Planeterian North", pos: "CM/CAM", note: "" },
      { name: "Sky", age: "19", ovr: 84, prog: "88 → 84", gender: "Female", nat: "US", pos: "CDM/CM", note: "" },
      { name: "Röcky", age: "19", ovr: 83, prog: "88 → 83", gender: "Male", nat: "US", pos: "GK", note: "" },
      { name: "Rüble", age: "19", ovr: 82, prog: "86 → 82", gender: "Male", nat: "US", pos: "RM", note: "" },
      { name: "Chase", age: "19", ovr: 82, prog: "86 → 82", gender: "Male", nat: "US", pos: "LM", note: "" },
      { name: "Mewni", age: "19", ovr: 81, prog: "84 → 81", gender: "Female", nat: "Planeterian North", pos: "ST", note: "" },
      { name: "Lemion", age: "19", ovr: 80, prog: "84 → 80", gender: "Male", nat: "Planeterian North", pos: "CM", note: "Promoted from academy in August 2026" },
      { name: "Nariu", age: "19", ovr: 80, prog: "82 → 80", gender: "Male", nat: "Planeterian North", pos: "CB", note: "" },
      { name: "Züma", age: "19", ovr: 80, prog: "82 → 80", gender: "Male", nat: "US", pos: "CB", note: "" },
      { name: "Urina", age: "22", ovr: 80, prog: "81 → 80", gender: "Female", nat: "Planeterian North", pos: "LB", note: "" },
      { name: "Nerima", age: "19", ovr: 80, prog: "80", gender: "Female", nat: "Planeterian North", pos: "RB", note: "" },
      { name: "Macti", age: "16", ovr: 80, prog: "79 → 80", gender: "Male", nat: "Planeterian North", pos: "CM", note: "" },
      { name: "Merina", age: "22", ovr: 79, prog: "79", gender: "Female", nat: "Planeterian North", pos: "RB", note: "" },
    ]
  },
  {
    name: "Miniso FC", manager: "Flynn Hetcher", badge: "CHAMPS",
    finishes: { "22/23": "N/A", "23/24": "15th", "24/25": "15th", "25/26": "1st 🏆" },
    players: [
      { name: "Zaedra", age: "19", ovr: 87, prog: "89 → 90 → 87", gender: "Female", nat: "US", pos: "LW", note: "Formerly P & T Team" },
      { name: "Fer", age: "20", ovr: 85, prog: "88 → 85", gender: "Male", nat: "US", pos: "CAM", note: "" },
      { name: "Buford", age: "21", ovr: 84, prog: "87 → 84", gender: "Male", nat: "US", pos: "GK", note: "" },
      { name: "Velina", age: "18", ovr: 84, prog: "86 → 87 → 84", gender: "Female", nat: "US", pos: "CM", note: "" },
      { name: "Lora", age: "20", ovr: 83, prog: "86 → 83", gender: "Female", nat: "Spanish", pos: "CDM/CM", note: "Loaned in from Arsenal till August 2027" },
      { name: "Velvyra", age: "17", ovr: 82, prog: "85 → 82", gender: "Female", nat: "US", pos: "CM", note: "" },
      { name: "Gallie", age: "18", ovr: 81, prog: "85 → 81", gender: "Male", nat: "Planeterian South", pos: "RM/RW", note: "Signed Jan 2026 from J-Team for £63M" },
      { name: "Divon", age: "19", ovr: 80, prog: "85 → 80", gender: "Male", nat: "Planeterian South", pos: "LM", note: "Signed Jan 2026 from J-Team for £56M" },
      { name: "Peter", age: "21", ovr: 80, prog: "85 → 80", gender: "Male", nat: "English", pos: "LB/RB", note: "Signed Jan 2026 from Arsenal for £52M" },
      { name: "Nitsi", age: "18", ovr: 80, prog: "85 → 80", gender: "Female", nat: "Planeterian South", pos: "RB", note: "" },
      { name: "Candice", age: "22 → 23", ovr: 80, prog: "84 → 80", gender: "Female", nat: "US", pos: "CB", note: "" },
      { name: "Phin", age: "20", ovr: 79, prog: "84 → 79", gender: "Male", nat: "US", pos: "ST", note: "" },
      { name: "Ariav", age: "22", ovr: 79, prog: "84 → 79", gender: "Female", nat: "Planeterian South", pos: "CB", note: "" },
      { name: "Varia", age: "17", ovr: 77, prog: "83 → 77", gender: "Female", nat: "Planeterian North", pos: "LB", note: "" }
    ]
  },
  {
    name: "Noaks", manager: "Darran Edds", badge: "",
    finishes: { "22/23": "13th", "23/24": "14th", "24/25": "4th", "25/26": "5th" },
    players: [
      { name: "Raze", age: "20", ovr: 89, prog: "91 → 89", gender: "Male", nat: "Robloxian", pos: "LW/RW/ST", note: "Signed in 2025/26 from Robloxian team for £50M" },
      { name: "Ash", age: "20", ovr: 86, prog: "90 → 86", gender: "Female", nat: "Robloxian", pos: "CDM/CM", note: "Signed from Arsenal in July 2026 for £115M" },
      { name: "Pleco", age: "18 → 19", ovr: 85, prog: "88 → 89 → 85", gender: "Male", nat: "Planeterian North", pos: "CM/CAM", note: "Signed in 2025/26 from Planet Team for £40M" },
      { name: "Neptri", age: "21 → 22", ovr: 84, prog: "88 → 89 → 84", gender: "Female", nat: "US", pos: "CM/CDM/CAM", note: "Signed in 2025/26 from Planet Team for £5M" },
      { name: "Prixa", age: "22", ovr: 84, prog: "87 → 84", gender: "Male", nat: "Spanish", pos: "CB/LB/RB/CM/CAM/CDM/LM/RM/LW/RW/ST", note: "Ultimate utility player (plays every outfield role)" },
      { name: "Dark", age: "19", ovr: 83, prog: "87 → 83", gender: "Male", nat: "Robloxian", pos: "LW/RW/ST", note: "Signed in 2025/26 for £40M (Same team as Raze)" },
      { name: "Harvey", age: "20", ovr: 83, prog: "86 → 83", gender: "Male", nat: "English", pos: "GK", note: "" },
      { name: "Canvas", age: "20", ovr: 83, prog: "85 → 83", gender: "Female", nat: "Spanish", pos: "RB", note: "" },
      { name: "Joris", age: "22", ovr: 82, prog: "86 → 82", gender: "Male", nat: "Icelander", pos: "CB", note: "" },
      { name: "Harmonéa", age: "21 → 22", ovr: 82, prog: "85 → 82", gender: "Female", nat: "US", pos: "RW/ST", note: "Signed from Manchester City in Aug 2026 for £60M" },
      { name: "Elliot", age: "21", ovr: 81, prog: "85 → 81", gender: "Male", nat: "English", pos: "LB", note: "Signed from Liverpool in 2024/25 for £32M" },
      { name: "Neptro", age: "21 → 22", ovr: 80, prog: "85 → 80", gender: "Male", nat: "US", pos: "ST", note: "" },
      { name: "Weslam", age: "21", ovr: 79, prog: "85 → 79", gender: "Male", nat: "Icelander", pos: "CAM", note: "" },
      { name: "Razia", age: "17", ovr: 79, prog: "85 → 79", gender: "Female", nat: "Robloxian", pos: "RB/RW/CAM/CM", note: "Signed from Robloxian league in July 2026 for £39M" },
      { name: "Viriane", age: "17", ovr: 79, prog: "80 → 85 → 79", gender: "Female", nat: "Planeterian North", pos: "CAM/CM", note: "" },
      { name: "Lyfe", age: "21", ovr: 78, prog: "84 → 78", gender: "Male", nat: "US", pos: "LW", note: "Signed from Manchester City in August 2026 for £55M" }
    ]
  },
  {
    name: "Planet Team", manager: "The Sun", badge: "",
    finishes: { "22/23": "1st 🏆", "23/24": "3rd", "24/25": "5th", "25/26": "4th" },
    players: [
      { name: "Venus", age: "21", ovr: 89, prog: "92 → 91 → 89", gender: "Female", nat: "Planeterian South", pos: "CDM/CM", note: "2024/25 Ballon d'Or Winner" },
      { name: "Earth", age: "21", ovr: 88, prog: "91 → 88", gender: "Male", nat: "Planeterian South", pos: "ST", note: "" },
      { name: "Jupiter", age: "22", ovr: 87, prog: "90 → 91 → 87", gender: "Male", nat: "Planeterian South", pos: "GK", note: "Only conceded 5 free kicks in his entire career" },
      { name: "Ganymede", age: "16", ovr: 86, prog: "89 → 86", gender: "Male", nat: "Planeterian South", pos: "CM/CAM", note: "" },
      { name: "Mercury", age: "19", ovr: 85, prog: "88 → 85", gender: "Male", nat: "Planeterian South", pos: "CAM/CM", note: "" },
      { name: "Neptune", age: "22 → 23", ovr: 84, prog: "88 → 84", gender: "Male", nat: "Planeterian South", pos: "RW/LW/ST", note: "" },
      { name: "Oddo", age: "20", ovr: 83, prog: "88 → 83", gender: "Male", nat: "Amphibian", pos: "LW", note: "Signed from Raptors in June 2026 for £120M" },
      { name: "Uranus", age: "22 → 23", ovr: 82, prog: "85 → 82", gender: "Female", nat: "Planetarian South", pos: "CB", note: "" },
      { name: "Crystia", age: "19", ovr: 81, prog: "84 → 81", gender: "Female", nat: "Planeterian South", pos: "RB", note: "" },
      { name: "Titan", age: "18", ovr: 81, prog: "84 → 81", gender: "Male", nat: "Planeterian South", pos: "CB", note: "" },
      { name: "Theia", age: "19", ovr: 80, prog: "84 → 80", gender: "Female", nat: "Planeterian South", pos: "LB", note: "" }
    ]
  },
  {
    name: "Raptors", manager: "Mervil White", badge: "",
    finishes: { "22/23": "2nd", "23/24": "7th", "24/25": "3rd", "25/26": "11th" },
    players: [
      { name: "Escana", age: "21", ovr: 85, prog: "88 → 85", gender: "Female", nat: "English", pos: "CB", note: "" },
      { name: "Gordon", age: "21", ovr: 84, prog: "87 → 84", gender: "Male", nat: "English", pos: "ST", note: "Signed from Manchester City for £82M" },
      { name: "Kifo", age: "18", ovr: 83, prog: "85 → 83", gender: "Female", nat: "Planeterian South", pos: "ST", note: "Signed in Jan 2026 for £60M" },
      { name: "Jarone", age: "17", ovr: 82, prog: "82", gender: "Male", nat: "Belgium", pos: "LW/CAM", note: "Signed from Club Brugge for £32M in August 2026" },
      { name: "Dusk", age: "19", ovr: 81, prog: "84 → 81", gender: "Male", nat: "Italian", pos: "RW", note: "" },
      { name: "Undesse", age: "17", ovr: 81, prog: "84 → 81", gender: "Male", nat: "Planeterian South", pos: "CM", note: "" },
      { name: "Lonia", age: "22", ovr: 79, prog: "84 → 79", gender: "Female", nat: "Planeterian South", pos: "GK", note: "" },
      { name: "Kypi", age: "18", ovr: 79, prog: "83 → 79", gender: "Male", nat: "Planeterian South", pos: "CM", note: "" },
      { name: "Moki", age: "19", ovr: 78, prog: "82 → 78", gender: "Male", nat: "Planeterian South", pos: "ST", note: "" },
      { name: "Vesta", age: "17", ovr: 77, prog: "82 → 77", gender: "Female", nat: "Planeterian South", pos: "LB", note: "On loan from Planet Team till January 2027" },
      { name: "Kass", age: "22", ovr: 77, prog: "81 → 77", gender: "Male", nat: "Planeterian South", pos: "CB", note: "" },
      { name: "Ykto", age: "20", ovr: 76, prog: "80 → 76", gender: "Male", nat: "Japanese", pos: "RB", note: "" }
    ]
  },
  {
    name: "Rosaceae FC", manager: "Rhodia Jasmine", badge: "PROMOTED",
    finishes: { "22/23": "N/A", "23/24": "N/A", "24/25": "N/A", "25/26": "N/A" },
    players: [
      { name: "Vivaynia", age: "16 → 17", ovr: 86, prog: "86 → 89 → 90 → 86", gender: "Female", nat: "US", pos: "CM/CAM", note: "" },
      { name: "Miriadus", age: "18 → 19", ovr: 85, prog: "86 → 89 → 85", gender: "Female", nat: "Icelander", pos: "CM/CDM", note: "" },
      { name: "Ruvianna", age: "16 → 17", ovr: 84, prog: "84 → 85 → 84", gender: "Female", nat: "UK/US", pos: "LB/CM", note: "" },
      { name: "Sorael", age: "17", ovr: 83, prog: "85 → 83", gender: "Female", nat: "US", pos: "GK", note: "" },
      { name: "Jodia", age: "17 → 18", ovr: 80, prog: "84 → 80", gender: "Female", nat: "Canadian", pos: "LW/LM", note: "" },
      { name: "Aimmia", age: "16", ovr: 80, prog: "84 → 80", gender: "Female", nat: "US", pos: "RW/CAM", note: "" },
      { name: "Rhenia", age: "17 → 18", ovr: 79, prog: "84 → 79", gender: "Female", nat: "Canadian", pos: "CM/CAM/CDM", note: "" },
      { name: "Polonia", age: "18", ovr: 79, prog: "83 → 79", gender: "Female", nat: "Polish", pos: "CB", note: "" },
      { name: "Melvie", age: "18", ovr: 79, prog: "83 → 79", gender: "Female", nat: "UK", pos: "RB/RM", note: "" },
      { name: "Sarah", age: "18", ovr: 79, prog: "83 → 79", gender: "Female", nat: "Russian", pos: "CB", note: "" },
      { name: "Gulianna", age: "19", ovr: 79, prog: "83 → 79", gender: "Female", nat: "US", pos: "ST/LW/RW", note: "" },
      { name: "Lillia", age: "16 → 17", ovr: 77, prog: "82 → 77", gender: "Female", nat: "US", pos: "CM", note: "" },
      { name: "Vaeliane", age: "16", ovr: 77, prog: "81 → 77", gender: "Female", nat: "US", pos: "CM", note: "" }
    ]
  },
  {
    name: "Sondico", manager: "Marco Suarez", badge: "UEL CHAMPS",
    finishes: { "22/23": "9th", "23/24": "10th", "24/25": "9th", "25/26": "2nd" },
    players: [
      { name: "Ykoma", age: "21", ovr: 87, prog: "91 → 87", gender: "Female", nat: "Japanese", pos: "CM/CAM/RW", note: "Signed from Liverpool in January 2026 for £180M" },
      { name: "Urissa", age: "20 → 21", ovr: 87, prog: "90 → 87", gender: "Female", nat: "Planeterian South", pos: "CM", note: "Scored 2 FKs & a hat-trick vs Jupiter in 2025/26" },
      { name: "Saturn", age: "23 → 24", ovr: 86, prog: "90 → 86", gender: "Female", nat: "Planeterian South", pos: "CDM/CM/CB", note: "Permanent deal agreed worth £80M–£100M" },
      { name: "Varissa", age: "19 → 20", ovr: 86, prog: "90 → 86", gender: "Female", nat: "Japanese/American", pos: "ST", note: "" },
      { name: "Satomi", age: "20 → 21", ovr: 86, prog: "86", gender: "Female", nat: "Japanese/American", pos: "LW/ST", note: "" },
      { name: "Sanarata", age: "18 → 19", ovr: 84, prog: "88 → 84", gender: "Female", nat: "Robloxian", pos: "CM/CAM", note: "Scored fastest goal vs Jupiter (20 seconds)" },
      { name: "Kravashki", age: "20", ovr: 83, prog: "87 → 83", gender: "Male", nat: "Polish", pos: "RW", note: "" },
      { name: "Retro", age: "19", ovr: 83, prog: "87 → 83", gender: "Male", nat: "Robloxian", pos: "GK", note: "" },
      { name: "Rowan", age: "20 → 21", ovr: 83, prog: "87 → 83", gender: "Male", nat: "US", pos: "RB", note: "" },
      { name: "Vila", age: "16", ovr: 83, prog: "87 → 83", gender: "Female", nat: "US", pos: "LB/LW", note: "" },
      { name: "Craz", age: "19", ovr: 82, prog: "86 → 82", gender: "Male", nat: "Robloxian", pos: "CB", note: "" },
      { name: "VebVec", age: "19", ovr: 82, prog: "86 → 82", gender: "Male", nat: "Robloxian", pos: "CB", note: "" },
      { name: "Julic", age: "19 → 20", ovr: 80, prog: "86 → 80", gender: "Male", nat: "US", pos: "CAM", note: "" },
      { name: "Sorianna", age: "17", ovr: 79, prog: "85 → 79", gender: "Female", nat: "UK", pos: "ST", note: "" },
      { name: "Hamila", age: "17", ovr: 78, prog: "84 → 78", gender: "Female", nat: "Australian", pos: "RW/RM", note: "" }
    ]
  },
  {
    name: "Tottenham Hotspur", manager: "Devmil Nosil", badge: "",
    finishes: { "22/23": "N/A", "23/24": "N/A", "24/25": "12th", "25/26": "14th" },
    players: [
      { name: "Xíama", age: "15 → 16", ovr: 82, prog: "82", gender: "Female", nat: "English/Chinese", pos: "CAM/CM/CDM", note: "Promoted from academy in September 2026" },
      { name: "Strotto", age: "22", ovr: 80, prog: "85 → 80", gender: "Male", nat: "Italy", pos: "ST", note: "" },
      { name: "Sienna", age: "21", ovr: 80, prog: "83 → 80", gender: "Female", nat: "US", pos: "ST", note: "" },
      { name: "Gary", age: "22", ovr: 79, prog: "83 → 79", gender: "Male", nat: "English", pos: "CAM/CM", note: "Signed from Aston Villa for £34M in August 2026" },
      { name: "Slipp", age: "19", ovr: 79, prog: "80 → 82 → 79", gender: "Male", nat: "English", pos: "CM/CDM", note: "" },
      { name: "Sunev", age: "19", ovr: 79, prog: "79 → 80 → 79", gender: "Male", nat: "Planeterian North", pos: "CM/CDM/CAM", note: "" },
      { name: "Jarie", age: "23", ovr: 78, prog: "80 → 78", gender: "Male", nat: "US", pos: "CB", note: "" },
      { name: "Valso", age: "22", ovr: 78, prog: "79 → 80 → 78", gender: "Male", nat: "US", pos: "RWB", note: "" },
      { name: "Richard", age: "23", ovr: 78, prog: "79 → 80 → 78", gender: "Male", nat: "US", pos: "GK", note: "" },
      { name: "Threa", age: "17", ovr: 77, prog: "78 → 80 → 77", gender: "Female", nat: "US", pos: "LWB", note: "" },
      { name: "Anev", age: "17", ovr: 77, prog: "77 → 80 → 77", gender: "Male", nat: "Planeterian North", pos: "CB", note: "" },
      { name: "Siess", age: "22", ovr: 77, prog: "76 → 80 → 77", gender: "Female", nat: "Planeterian North", pos: "CB", note: "" }
    ]
  },
  {
    name: "Wheelavil City", manager: "Petra Vance", badge: "",
    finishes: { "22/23": "10th", "23/24": "5th", "24/25": "11th", "25/26": "15th" },
    players: [
      { name: "Axel", age: "23", ovr: 79, prog: "85 → 82 → 79", gender: "Male", nat: "German", pos: "ST", note: "" },
      { name: "Lyra", age: "21", ovr: 79, prog: "84 → 81 → 79", gender: "Female", nat: "Planetarian", pos: "CM/CAM", note: "" },
      { name: "Grayson", age: "22", ovr: 76, prog: "83 → 80 → 76", gender: "Male", nat: "English", pos: "GK", note: "" },
      { name: "Vera", age: "20", ovr: 76, prog: "82 → 80 → 76", gender: "Female", nat: "Russian", pos: "CB", note: "" },
      { name: "Diesel", age: "24", ovr: 76, prog: "82 → 80 → 76", gender: "Male", nat: "US", pos: "CDM", note: "" },
      { name: "Mika", age: "19", ovr: 76, prog: "81 → 80 → 76", gender: "Female", nat: "Finnish", pos: "RW", note: "" },
      { name: "Davies", age: "21", ovr: 76, prog: "81 → 80 → 76", gender: "Male", nat: "Canada", pos: "LW", note: "" },
      { name: "Jade", age: "20", ovr: 76, prog: "80 → 76", gender: "Female", nat: "Planetarian", pos: "LB", note: "" },
      { name: "Scott", age: "22", ovr: 76, prog: "80 → 76", gender: "Male", nat: "Scottish", pos: "CB", note: "" },
      { name: "Marina", age: "18", ovr: 76, prog: "79 → 76", gender: "Female", nat: "Portuguese", pos: "RB", note: "" },
      { name: "Rivette", age: "19", ovr: 76, prog: "78 → 76", gender: "Female", nat: "Canadian", pos: "CM", note: "" }
    ]
  },
  {
    name: "Tigers", manager: "Terry Nollins", badge: "",
    finishes: { "22/23": "14th", "23/24": "12th", "24/25": "16th", "25/26": "13th" },
    players: [
      { name: "Vyra", age: "19", ovr: 85, prog: "88 → 85", gender: "Female", nat: "Planeterian North", pos: "ST", note: "" },
      { name: "Quivana", age: "20", ovr: 82, prog: "84 → 82", gender: "Female", nat: "Planeterian", pos: "CDM", note: "" },
      { name: "Webit", age: "19", ovr: 81, prog: "84 → 81", gender: "Male", nat: "Nigerian", pos: "CM/CAM", note: "Loaned in from Manchester City till August 2027" },
      { name: "Lomira", age: "22", ovr: 80, prog: "83 → 80", gender: "Female", nat: "US", pos: "ST", note: "" },
      { name: "Vymel", age: "19", ovr: 78, prog: "80 → 78", gender: "Male", nat: "Danish", pos: "CAM", note: "" },
      { name: "Navia", age: "20", ovr: 78, prog: "80 → 78", gender: "Female", nat: "Norwegian", pos: "CB", note: "" },
      { name: "Quiven", age: "19", ovr: 78, prog: "79 → 78", gender: "Male", nat: "US", pos: "GK", note: "" },
      { name: "Pimora", age: "18", ovr: 78, prog: "79 → 78", gender: "Male", nat: "Spanish", pos: "LB", note: "" },
      { name: "Quorra", age: "20", ovr: 78, prog: "79 → 78", gender: "Male", nat: "US", pos: "CAM", note: "" },
      { name: "Taviel", age: "18", ovr: 78, prog: "78", gender: "Male", nat: "Spanish", pos: "CB", note: "" },
      { name: "Mevian", age: "20", ovr: 77, prog: "77", gender: "Male", nat: "US", pos: "RB", note: "" },
      { name: "Vaylo", age: "17", ovr: 77, prog: "76 → 77", gender: "Female", nat: "US", pos: "CDM", note: "" }
    ]
  }
];


const LORE_CARDS = [
  {
    tag: "Ballon d'Or & World Cup", style: "gold",
    title: "Hornet's Historic 2025/26 Campaign & WC Final Heartbreak",
    body: "Hornet won the 2025/26 Ballon d’Or following an absurd 61 G/A season with Doors FC (including 41 league goals), carrying them to a 7th-placed finish—their highest in club history. She then carried Australia to the World Cup Final against the US, scoring a hat-trick and having a goal controversially ruled out for offside to leave the score at 3–3 after extra time, before losing on penalties 7–6."
  },
  {
    tag: "Ballon d'Or Winners", style: "gold",
    title: "Previous Ballon d'Or Winners (2023/24 – 2024/25)",
    items: [
      "2023/24 — Demilade: Won following his starring role in Arsenal's Premier League and first-ever Champions League double.",
      "2024/25 — Venus: Won after leading Planet Team to a 3–2 League Cup final win over Arsenal and knocking Arsenal out of the UCL semi-finals (1–0 agg via a controversial 89' Ganymede penalty) before falling 2–1 to Real Madrid in the final."
    ]
  },
  {
    tag: "League History", style: "red",
    title: "Arsenal's 2024/25 Late Collapse & Survival",
    body: "Arsenal won back-to-back Premier League titles in 2023/24 and 2024/25, but nearly threw away 2024/25 in historic fashion. Sitting on 70 points with 8 games left (while J-Team trailed on 56), Arsenal collapsed to just 6–7 points in their final 8 matches—surviving by 3 points (77 to 74) solely thanks to a 3–2 win over Planet Team and a 5–0 demolition of banter-era Magic Team."
  },
  {
    tag: "European Miracle", style: "purple",
    title: "Magic Team & Noaks' Debut UCL Final (2025/26)",
    body: "Magic Team and Noaks became the first debutants in UEFA Champions League history to reach the final in their very first season (2025/26). Magic Team lifted the trophy on penalties (4–3) after a 1–1 draw across 120 minutes, while Sondico claimed the 2025/26 Europa League crown (beating Lyon 3–0)."
  },
  {
    tag: "Goalkeeping Lore", style: "",
    title: "Jupiter's Free-Kick Curse (Only 5 Conceded Ever)",
    items: [
      "Demilade (25 yds): 2023/24 — 2–0 win over Planet Team.",
      "Enceladus (27 yds): 2024/25 — 5–5 draw vs. Planet Team.",
      "Hornet (31 yds): 2025/26 — 3–2 win over Planet Team (her first-ever career free kick taken).",
      "Urissa (Twice in one match): 2025/26 — 4–4 draw vs. Planet Team, becoming the first player ever to score a hat-trick and two free kicks against Jupiter in a single game (Sanarata also scored after just 20 seconds in that match)."
    ]
  },
  {
    tag: "Club Milestones", style: "",
    title: "Dynasties, Streaks & Promotions",
    items: [
      "Clank Team's Back-to-Back UEL Loop: Won the 2023/24 UEL despite getting relegated, got relegated to the UEL again from the Championship, and won it a second straight time to earn promotion back to the top flight.",
      "Noaks' 13-Game Win Streak: Won 13 of their final 15 games in 2024/25 (beating Arsenal, Planet Team, J-Team, Liverpool, Raptors, United, and Magic Team) to secure top 4.",
      "Past Champions: Raptors (2020/21), Liverpool (2021/22), Planet Team (2022/23 League & UCL double over Chelsea), Arsenal (2023/24 & 2024/25), P & T Team / Miniso (2025/26).",
      "Format & Realism Updates: Switched from 8v8 to 11v11 prior to 2025/26 (explaining thin benches), followed by a league-wide rating scale adjustment for 2026/27."
    ]
  }
];


const RIVALRY_GROUPS = [
  {
    title: "Planetary Derbies",
    tag: "Regional / Cosmic",
    matches: [
      { fixture: "Planet Team vs. J-Team", label: "Planetary Derby" },
      { fixture: "Planet Team vs. Mewna FC", label: "Planetary Derby" },
      { fixture: "Mewna FC vs. J-Team", label: "Planetary Derby" }
    ]
  },
  {
    title: "Modern Title & European Rivalries",
    tag: "High Stakes",
    matches: [
      { fixture: "Magic Team vs. Noaks", label: "2026 UCL Final Rematch" },
      { fixture: "Arsenal vs. Planet Team", label: "Title & UCL Rivalry" },
      { fixture: "Planet Team vs. Liverpool", label: "Heavyweight Clash" },
      { fixture: "Wheelavil City vs. Doors FC", label: "Local Derby" }
    ]
  },
  {
    title: "London & Classic Derbies",
    tag: "Traditional",
    matches: [
      { fixture: "Tottenham Hotspur vs. Arsenal", label: "North London Derby" },
      { fixture: "Arsenal vs. Chelsea", label: "London Derby" },
      { fixture: "Chelsea vs. Tottenham Hotspur", label: "London Derby" },
      { fixture: "Rosaceae FC vs. Tigers", label: "Emerging Rivalry" },
      { fixture: "Raptors vs. Tigers", label: "Predator Derby" }
    ]
  }
];


const PAST_TABLES = {
  "2025/26": [
    [1, "P & T Team (Miniso)", 38, 23, 11, 4, "75:46", "+29", 80],
    [2, "Sondico", 38, 24, 7, 7, "89:56", "+33", 79],
    [3, "J-Team", 38, 23, 10, 5, "82:49", "+33", 79],
    [4, "Planet Team", 38, 23, 9, 6, "84:52", "+32", 78],
    [5, "Noaks", 38, 23, 9, 6, "83:51", "+32", 78],
    [6, "Arsenal", 38, 23, 9, 6, "83:52", "+31", 78],
    [7, "Doors FC", 38, 22, 11, 5, "81:49", "+32", 77],
    [8, "Mewna FC", 38, 23, 7, 8, "81:51", "+30", 76],
    [9, "Magic Team", 38, 23, 6, 9, "76:43", "+33", 75],
    [10, "Liverpool", 38, 17, 5, 16, "65:56", "+9", 56],
    [11, "Raptors", 38, 13, 8, 17, "53:65", "-12", 47],
    [12, "Clank Team", 38, 14, 4, 20, "58:62", "-4", 46],
    [13, "Tigers", 38, 13, 7, 18, "34:42", "-8", 46],
    [14, "Tottenham Hotspur", 38, 10, 6, 22, "52:76", "-24", 36],
    [15, "Wheelavil City", 38, 8, 4, 26, "51:80", "-29", 28],
    [16, "Lona FC", 38, 9, 1, 28, "42:76", "-34", 28],
    [17, "Manchester City", 38, 6, 8, 24, "38:75", "-37", 26],
    [18, "Manchester United", 38, 8, 2, 28, "44:84", "-40", 26],
    [19, "Newcastle United", 38, 5, 5, 28, "39:86", "-47", 20],
    [20, "Wolves", 38, 4, 3, 31, "36:95", "-59", 15]
  ],
  "2024/25": [
    [1, "Arsenal", 38, 23, 8, 7, "82:43", "+39", 77],
    [2, "J-Team", 38, 22, 8, 8, "64:34", "+30", 74],
    [3, "Raptors", 38, 20, 8, 10, "72:46", "+26", 68],
    [4, "Noaks", 38, 20, 8, 10, "57:39", "+18", 68],
    [5, "Planet Team", 38, 19, 9, 10, "66:42", "+24", 66],
    [6, "Liverpool", 38, 19, 8, 11, "65:40", "+25", 65],
    [7, "Lona FC", 38, 18, 10, 10, "67:46", "+21", 64],
    [8, "Manchester United", 38, 16, 7, 15, "52:47", "+5", 55],
    [9, "Sondico", 38, 14, 13, 11, "62:61", "+1", 55],
    [10, "Magic Team", 38, 13, 12, 13, "49:54", "-5", 51],
    [11, "Wheelavil City", 38, 14, 7, 17, "55:63", "-8", 49],
    [12, "Tottenham Hotspur", 38, 10, 17, 11, "41:50", "-9", 47],
    [13, "Mewna FC", 38, 11, 11, 16, "56:57", "-1", 44],
    [14, "Manchester City", 38, 12, 6, 20, "40:57", "-17", 42],
    [15, "P & T Team", 38, 10, 12, 16, "52:72", "-20", 42],
    [16, "Tigers", 38, 9, 14, 15, "42:50", "-8", 41],
    [17, "Doors FC", 38, 11, 8, 19, "47:69", "-22", 41],
    [18, "Grace Team", 38, 10, 7, 21, "45:69", "-24", 37],
    [19, "Aston Villa", 38, 8, 7, 23, "39:75", "-36", 31],
    [20, "Supa Strikas", 38, 8, 6, 24, "36:75", "-39", 30]
  ],
  "2023/24": [
    [1, "Arsenal", 38, 23, 9, 6, "81:40", "+41", 78],
    [2, "Liverpool", 38, 22, 9, 7, "64:40", "+24", 75],
    [3, "Planet Team", 38, 20, 9, 9, "69:47", "+22", 69],
    [4, "Lona FC", 38, 18, 9, 11, "75:50", "+25", 63],
    [5, "Wheelavil City", 38, 17, 8, 13, "67:60", "+7", 59],
    [6, "Manchester United", 38, 16, 10, 12, "60:45", "+15", 58],
    [7, "Raptors", 38, 15, 11, 12, "60:56", "+4", 56],
    [8, "Mewna FC", 38, 15, 11, 12, "55:51", "+4", 56],
    [9, "Grace Team", 38, 14, 13, 11, "58:59", "-1", 55],
    [10, "Sondico", 38, 12, 11, 15, "50:55", "-5", 47],
    [11, "Manchester City", 38, 11, 13, 14, "52:58", "-6", 46],
    [12, "Tigers", 38, 13, 7, 18, "48:60", "-12", 46],
    [13, "Supa Strikas", 38, 10, 14, 14, "54:58", "-4", 44],
    [14, "Noaks", 38, 10, 14, 14, "40:52", "-12", 44],
    [15, "P & T Team", 38, 11, 10, 17, "49:54", "-5", 43],
    [16, "Doors FC", 38, 12, 7, 19, "60:69", "-9", 43],
    [17, "Magic Team", 38, 10, 12, 16, "44:56", "-12", 42],
    [18, "Chelsea", 38, 9, 13, 16, "50:64", "-14", 40],
    [19, "Clank Team", 38, 10, 8, 20, "38:63", "-25", 38],
    [20, "Sea Dogs", 38, 8, 10, 20, "39:76", "-37", 34]
  ],
  "2022/23": [
    [1, "Planet Team", 19, 12, 7, 0, "40:21", "+19", 43],
    [2, "Raptors", 19, 13, 4, 2, "36:19", "+17", 43],
    [3, "Lona FC", 19, 11, 7, 1, "38:24", "+14", 40],
    [4, "Arsenal", 19, 12, 4, 3, "40:29", "+11", 40],
    [5, "Magic Team", 19, 10, 9, 0, "42:28", "+14", 39],
    [6, "Clank Team", 19, 9, 7, 3, "34:27", "+7", 34],
    [7, "Mewna FC", 19, 9, 6, 4, "41:31", "+10", 33],
    [8, "Manchester City", 19, 8, 5, 6, "29:24", "+5", 29],
    [9, "Sondico", 19, 8, 5, 6, "29:26", "+3", 29],
    [10, "Wheelavil City", 19, 6, 8, 5, "32:27", "+5", 26],
    [11, "Chelsea", 19, 7, 5, 7, "30:28", "+2", 26],
    [12, "Liverpool", 19, 6, 6, 7, "33:31", "+2", 24],
    [13, "Noaks", 19, 5, 7, 7, "29:33", "-4", 22],
    [14, "Tigers", 19, 3, 8, 8, "21:31", "-10", 17],
    [15, "Manchester United", 19, 4, 3, 12, "21:28", "-7", 15],
    [16, "Sea Dogs", 19, 2, 6, 11, "20:34", "-14", 12],
    [17, "Supa Strikas", 19, 3, 3, 13, "23:38", "-15", 12],
    [18, "Wolves", 19, 3, 2, 14, "15:35", "-20", 11],
    [19, "West Ham", 19, 2, 4, 13, "20:37", "-17", 10],
    [20, "Brighton", 19, 2, 4, 13, "14:36", "-22", 10]
  ]
};


let selectedClubIndex = 0;
let posFilter = 'ALL';
let isAllView = false; // NEW: Tracks if we are in the "All" tab


function switchTab(tabId, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  document.querySelectorAll('header .nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}


function initTeamPills() {
  const wrap = document.getElementById('team-pills');
 
  // Create the "ALL" button first
  let html = `<button class="team-pill" onclick="selectAll(this)"><span>All Players</span></button>`;
 
  // Then add all the clubs
  html += CLUBS.map((c, idx) => `
    <button class="team-pill ${idx === 0 ? 'active' : ''}" onclick="selectClub(${idx}, this)">
      <span>${c.name}</span>
      ${c.badge ? `<span class="pill-badge">${c.badge}</span>` : ''}
    </button>
  `).join('');
 
  wrap.innerHTML = html;
}


function selectClub(idx, btn) {
  isAllView = false;
  selectedClubIndex = idx;
  document.querySelectorAll('.team-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderClubBanner();
  renderPlayers();
}


function selectAll(btn) {
  isAllView = true;
  document.querySelectorAll('.team-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
 
  // Change the banner for the All view
  document.getElementById('club-banner').innerHTML = `
    <div class="club-title">
      <h2>All Players</h2>
      <div class="club-meta">
        League Total: <strong>${CLUBS.reduce((sum, c) => sum + c.players.length, 0)} Players</strong>
      </div>
    </div>
  `;
  renderPlayers();
}


function setPosFilter(pos, btn) {
  posFilter = pos;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPlayers();
}


function getOvrClass(ovr) {
  if (ovr >= 90) return 'ovr-90';
  if (ovr >= 85) return 'ovr-85';
  if (ovr >= 80) return 'ovr-80';
  return 'ovr-75';
}


function matchesPos(posStr, filter) {
  if (filter === 'ALL') return true;
  const p = posStr.toUpperCase();
  if (filter === 'GK') return p.includes('GK');
  if (filter === 'DEF') return /\b(CB|LB|RB|LWB|RWB)\b/.test(p);
  if (filter === 'MID') return /\b(CM|CDM|CAM|LM|RM)\b/.test(p);
  if (filter === 'FWD') return /\b(ST|LW|RW|CF)\b/.test(p);
  return true;
}


function renderClubBanner() {
  const c = CLUBS[selectedClubIndex];
  const avgOvr = c.players.length
    ? (c.players.reduce((sum, p) => sum + p.ovr, 0) / c.players.length).toFixed(1)
    : '0.0';
  const finishesHtml = Object.entries(c.finishes).map(([yr, pos]) => `
    <div class="finish-box ${pos.includes('1st') ? 'champ' : ''}">
      <span class="yr">20${yr}</span>
      <span class="pos">${pos}</span>
    </div>
  `).join('');


  document.getElementById('club-banner').innerHTML = `
    <div class="club-title">
      <h2>${c.name}</h2>
      <div class="club-meta">
        Manager: <strong>${c.manager}</strong> •
        Squad Size: <strong>${c.players.length}</strong> •
        Avg OVR: <strong>${avgOvr}</strong>
      </div>
    </div>
    <div class="finishes-row">${finishesHtml}</div>
  `;
}


function renderPlayers() {
  const rawQuery = document.getElementById('player-search').value.trim().toLowerCase();
  const sortValue = document.getElementById('sort-select') ? document.getElementById('sort-select').value : 'default';

  let list = [];
  if (isAllView) {
    CLUBS.forEach(c => c.players.forEach(p => list.push({ ...p, club: c.name })));
  } else {
    list = CLUBS[selectedClubIndex].players.map(p => ({ ...p, club: CLUBS[selectedClubIndex].name }));
  }

  let filtered = list.filter(p => {
    const textMatch =
      !rawQuery ||
      p.name.toLowerCase().includes(rawQuery) ||
      p.nat.toLowerCase().includes(rawQuery) ||
      p.note.toLowerCase().includes(rawQuery) ||
      p.pos.toLowerCase().includes(rawQuery) ||
      (isAllView && p.club.toLowerCase().includes(rawQuery));
    return textMatch && matchesPos(p.pos, posFilter);
  });

  // --- SORTING LOGIC ---
  if (sortValue === 'ovr-desc') {
    filtered.sort((a, b) => b.ovr - a.ovr);
  } else if (sortValue === 'ovr-asc') {
    filtered.sort((a, b) => a.ovr - b.ovr);
  } else if (sortValue === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortValue === 'name-desc') {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortValue === 'team-asc') {
    filtered.sort((a, b) => a.club.localeCompare(b.club));
  }

  const tbody = document.getElementById('squad-tbody');
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8">No players match your filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td>
        <strong style="cursor: pointer; text-decoration: underline; text-decoration-color: #334155;" onclick="openPlayerModal('${escapeHTML(p.name)}', '${escapeHTML(p.club || CLUBS[selectedClubIndex].name)}')">${escapeHTML(p.name)}</strong>
        ${isAllView ? `<span class="note-text">(${escapeHTML(p.club)})</span>` : ''}
      </td>
      <td><span class="ovr-badge ${getOvrClass(p.ovr)}">${p.ovr}</span></td>
      <td>${p.prog}</td>
      <td>${p.pos}</td>
      <td>${p.age}</td>
      <td>${p.gender}</td>
      <td>${p.nat}</td>
      <td><span class="note-text">${p.note || '—'}</span></td>
    </tr>
  `).join('');
}


function renderLore() {
  document.getElementById('lore-grid').innerHTML = LORE_CARDS.map(card => `
    <div class="card">
      <span class="card-tag ${card.style}">${card.tag}</span>
      <h3>${card.title}</h3>
      ${card.body ? `<p>${card.body}</p>` : ''}
      ${card.items ? `<ul>${card.items.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
    </div>
  `).join('');
}


function renderRivalries() {
  document.getElementById('rivalries-grid').innerHTML = RIVALRY_GROUPS.map(g => `
    <div class="card">
      <span class="card-tag">${g.tag}</span>
      <h3>${g.title}</h3>
      <div class="rivalry-list">
        ${g.matches.map(m => `
          <div class="rivalry-item">
            <strong>${m.fixture}</strong>
            <span>${m.label}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}


function renderPastTable(season, btn) {
  if (btn) {
    document.querySelectorAll('.season-tabs .nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const rows = PAST_TABLES[season] || [];
  document.getElementById('past-table-tbody').innerHTML = rows.map(r => `
    <tr>
      <td>${r[0]}</td>
      <td><strong>${r[1]}</strong></td>
      <td>${r[2]}</td>
      <td>${r[3]}</td>
      <td>${r[4]}</td>
      <td>${r[5]}</td>
      <td>${r[6]}</td>
      <td>${r[7]}</td>
      <td><strong>${r[8]}</strong></td>
    </tr>
  `).join('');
}


document.addEventListener('DOMContentLoaded', () => {
  initTeamPills();
  renderClubBanner();
  renderPlayers();
  renderLore();
  renderRivalries();
  renderPastTable('2025/26');
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function normalizePlayerKey(name) {
  const clean = String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
  if (clean === "dahila") return "dahlia";
  return clean;
}

function closePlayerModal() {
  const modal = document.getElementById("player-modal");
  if (modal) modal.style.display = "none";
}

function openPlayerModal(playerName, teamName) {
  let statsSource = {};
  try {
    const liveStats = localStorage.getItem("pl_2026_27_live_stats");
    if (liveStats) statsSource = JSON.parse(liveStats);
  } catch (e) {
    console.warn("Could not load live stats.");
  }

  const targetKey = normalizePlayerKey(playerName);
  let playerData = null;

  if (statsSource[teamName]) {
    playerData = statsSource[teamName].find(
      p => normalizePlayerKey(p[0]) === targetKey
    );
  }

  const club = CLUBS.find(c => c.name === teamName);
  const lorePlayer = club?.players.find(
    p => normalizePlayerKey(p.name) === targetKey
  );

  if (!playerData && lorePlayer) {
    playerData = [lorePlayer.name, 0, 0, 0, 0, 0, 0, 0, 0, null];
  }

  if (!playerData) {
    alert("Could not find stats for " + playerName);
    return;
  }

  const [name, apps, starts, subApps, goals, assists, yellow, red, cleansheets, rating] = playerData;

  let ovrColor = "#10b981";
  if (rating >= 8.0) ovrColor = "#fbbf24";
  else if (rating && rating < 7.0) ovrColor = "#ef4444";

  const modal = document.getElementById("player-modal");
  document.getElementById("player-modal-body").innerHTML = `
    <div class="modal-header">
      <div class="modal-ovr" style="background: ${ovrColor}; color: #0f172a;">
        ${rating ? Number(rating).toFixed(2) : "—"}
      </div>
      <div class="modal-title">
        <h2>${escapeHTML(lorePlayer ? lorePlayer.name : name)}</h2>
        <p>${escapeHTML(teamName)}${lorePlayer ? ` • ${escapeHTML(lorePlayer.pos)} • ${lorePlayer.ovr} OVR` : ""}</p>
      </div>
    </div>
    <div class="modal-stats-grid">
      <div class="stat-box"><span>Appearances</span><strong>${apps} (${starts}|${subApps})</strong></div>
      <div class="stat-box"><span>Goals</span><strong>${goals}</strong></div>
      <div class="stat-box"><span>Assists</span><strong>${assists}</strong></div>
      <div class="stat-box"><span>Clean Sheets</span><strong>${cleansheets}</strong></div>
      <div class="stat-box"><span>Yellow Cards</span><strong>${yellow}</strong></div>
      <div class="stat-box"><span>Red Cards</span><strong>${red}</strong></div>
    </div>
  `;

  modal.style.display = "flex";
}

document.addEventListener("click", e => {
  const modal = document.getElementById("player-modal");
  if (modal && e.target === modal) closePlayerModal();
});
