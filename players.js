const PLAYERS = [
  { id: 1,  name: "Virat Kohli",        role: "Batsman",       base: 200, nationality: "India",       stats: "Avg 52.1 | 8000+ ODI Runs" },
  { id: 2,  name: "Rohit Sharma",       role: "Batsman",       base: 200, nationality: "India",       stats: "Avg 47.3 | 5 IPL Titles" },
  { id: 3,  name: "MS Dhoni",           role: "Wicketkeeper",  base: 200, nationality: "India",       stats: "Avg 38.4 | 4 IPL Titles" },
  { id: 4,  name: "Jasprit Bumrah",     role: "Bowler",        base: 200, nationality: "India",       stats: "Eco 7.4 | 145+ IPL Wkts" },
  { id: 5,  name: "Hardik Pandya",      role: "All-rounder",   base: 150, nationality: "India",       stats: "SR 145 | 75+ IPL Wkts" },
  { id: 6,  name: "KL Rahul",           role: "Wicketkeeper",  base: 150, nationality: "India",       stats: "Avg 47.1 | 4000+ IPL Runs" },
  { id: 7,  name: "Ravindra Jadeja",    role: "All-rounder",   base: 150, nationality: "India",       stats: "Eco 7.6 | 3000+ IPL Runs" },
  { id: 8,  name: "Pat Cummins",        role: "Bowler",        base: 200, nationality: "Australia",   stats: "Eco 8.1 | Test Captain" },
  { id: 9,  name: "Jos Buttler",        role: "Wicketkeeper",  base: 150, nationality: "England",     stats: "SR 149 | 4 IPL Centuries" },
  { id: 10, name: "Suryakumar Yadav",   role: "Batsman",       base: 150, nationality: "India",       stats: "SR 182 | T20 WC Winner" },
  { id: 11, name: "Rashid Khan",        role: "Bowler",        base: 150, nationality: "Afghanistan", stats: "Eco 6.5 | Wrist Spinner" },
  { id: 12, name: "David Warner",       role: "Batsman",       base: 150, nationality: "Australia",   stats: "Avg 42.6 | 5000+ IPL Runs" },
  { id: 13, name: "Rishabh Pant",       role: "Wicketkeeper",  base: 200, nationality: "India",       stats: "SR 147 | Comeback King" },
  { id: 14, name: "Faf du Plessis",     role: "Batsman",       base: 100, nationality: "S. Africa",   stats: "Avg 41.2 | RCB Captain" },
  { id: 15, name: "Glenn Maxwell",      role: "All-rounder",   base: 150, nationality: "Australia",   stats: "SR 162 | 201* vs Afg" },
  { id: 16, name: "Shubman Gill",       role: "Batsman",       base: 150, nationality: "India",       stats: "Avg 44.8 | GT Title Win" },
  { id: 17, name: "Mohammed Shami",     role: "Bowler",        base: 100, nationality: "India",       stats: "Eco 8.0 | WC Spearhead" },
  { id: 18, name: "Yuzvendra Chahal",   role: "Bowler",        base: 100, nationality: "India",       stats: "Eco 7.6 | 200+ IPL Wkts" },
  { id: 19, name: "Andre Russell",      role: "All-rounder",   base: 150, nationality: "West Indies",  stats: "SR 177 | KKR Legend" },
  { id: 20, name: "Quinton de Kock",    role: "Wicketkeeper",  base: 100, nationality: "S. Africa",   stats: "Avg 39.3 | WC Winner" },
  { id: 21, name: "Mitchell Starc",     role: "Bowler",        base: 200, nationality: "Australia",   stats: "Eco 8.4 | Most Exp. Bought" },
  { id: 22, name: "Ishan Kishan",       role: "Wicketkeeper",  base: 100, nationality: "India",       stats: "SR 136 | Fastest ODI 200" },
  { id: 23, name: "Axar Patel",         role: "All-rounder",   base: 100, nationality: "India",       stats: "Eco 7.8 | WC Winner" },
  { id: 24, name: "Nicholas Pooran",    role: "Wicketkeeper",  base: 100, nationality: "West Indies",  stats: "SR 158 | WI Captain" },
  { id: 25, name: "Trent Boult",        role: "Bowler",        base: 150, nationality: "New Zealand",  stats: "Eco 8.2 | Death Specialist" },
  { id: 26, name: "Yashasvi Jaiswal",   role: "Batsman",       base: 150, nationality: "India",       stats: "SR 163 | Rising Star" },
  { id: 27, name: "Arshdeep Singh",     role: "Bowler",        base: 100, nationality: "India",       stats: "Eco 8.6 | WC Winner" },
  { id: 28, name: "Tim David",          role: "Batsman",       base: 100, nationality: "Singapore",   stats: "SR 175 | Finisher" },
  { id: 29, name: "Liam Livingstone",   role: "All-rounder",   base: 100, nationality: "England",     stats: "SR 171 | Power Hitter" },
  { id: 30, name: "Tilak Varma",        role: "Batsman",       base: 100, nationality: "India",       stats: "SR 143 | Young Gun" },
];

const TEAMS = [
  { id: "CSK",  name: "Chennai Super Kings",      color: "#FFD700", accent: "#0a1628", emoji: "🦁",
    logo: "https://upload.wikimedia.org/wikipedia/en/2/2b/Chennai_Super_Kings_Logo.svg" },
  { id: "MI",   name: "Mumbai Indians",           color: "#004BA0", accent: "#d1ab3e", emoji: "🔵",
    logo: "https://upload.wikimedia.org/wikipedia/en/c/cd/Mumbai_Indians_Logo.svg" },
  { id: "RCB",  name: "Royal Challengers Bengaluru", color: "#EC1C24", accent: "#000", emoji: "👑",
    logo: "https://upload.wikimedia.org/wikipedia/en/2/2a/Royal_Challengers_Bangalore_2020.svg" },
  { id: "KKR",  name: "Kolkata Knight Riders",    color: "#8B5CF6", accent: "#F2D231", emoji: "⚔️",
    logo: "https://upload.wikimedia.org/wikipedia/en/4/4c/Kolkata_Knight_Riders_Logo.svg" },
  { id: "SRH",  name: "Sunrisers Hyderabad",      color: "#FF6B00", accent: "#111", emoji: "🌅",
    logo: "https://upload.wikimedia.org/wikipedia/en/8/81/Sunrisers_Hyderabad.svg" },
  { id: "RR",   name: "Rajasthan Royals",         color: "#2D4EDB", accent: "#FFB6C1", emoji: "👸",
    logo: "https://upload.wikimedia.org/wikipedia/en/6/60/Rajasthan_Royals_Logo.svg" },
  { id: "DC",   name: "Delhi Capitals",           color: "#0078BC", accent: "#EF1C25", emoji: "🦅",
    logo: "https://upload.wikimedia.org/wikipedia/en/f/f5/Delhi_Capitals_Logo.svg" },
  { id: "PBKS", name: "Punjab Kings",             color: "#ED1B24", accent: "#84C0E0", emoji: "🦁",
    logo: "https://upload.wikimedia.org/wikipedia/en/d/d4/Punjab_Kings_Logo.svg" },
  { id: "GT",   name: "Gujarat Titans",           color: "#ADB9C4", accent: "#1B2A4A", emoji: "⚡",
    logo: "https://upload.wikimedia.org/wikipedia/en/0/09/Gujarat_Titans_Logo.svg" },
  { id: "LSG",  name: "Lucknow Super Giants",     color: "#A7E8D2", accent: "#0B3D6E", emoji: "🟢",
    logo: "https://upload.wikimedia.org/wikipedia/en/1/1f/Lucknow_Super_Giants_Logo.svg" },
];

const ROLE_META = {
  "Batsman":      { color: "#38bdf8", icon: "🏏" },
  "Bowler":       { color: "#f87171", icon: "🎳" },
  "All-rounder":  { color: "#4ade80", icon: "⭐" },
  "Wicketkeeper": { color: "#c084fc", icon: "🧤" },
};

const PURSE_CRORES = 80; // each team gets ₹80 Crore = 8000 Lakhs
const PURSE_LAKHS  = PURSE_CRORES * 100;

function fmt(lakhs) {
  if (lakhs >= 100) return `₹${(lakhs / 100).toFixed(2)} Cr`;
  return `₹${lakhs} L`;
}
