
// Socks of Destiny - Full build (wheel + turns + dice + steal trivia)
// NOTE: This is a simplified "works-first" full version built on the stable wheel baseline.

const DEFAULT_PLAYERS = ["Mike", "Emma", "Charlotte", "Harriet", "Callum", "Ethan", "Alina", "Isobelle", "Ben", "Tyler", "Chloe", "Keira", "Dan", "Kelly", "Fiona", "Nick", "Joe", "Jamie", "Abby"];
const SOCK_PHRASES = ["Choose your socks like you\u2019re defusing a bomb.", "Select your socks. Regret will follow shortly.", "Pick a pair. Lie to everyone about how good they are.", "Choose wisely. Or don\u2019t. This is Christmas.", "Pick your socks. Pretend it was always your plan.", "Choose a pair and act confident. Nobody can tell.", "Grab your socks. Smile like you didn\u2019t just choose chaos.", "Pick a pair. You\u2019re one step closer to betrayal.", "Choose socks. Hide your emotions. Weaponise your face.", "Select your pair. The table is judging you already.", "Pick socks. Commit. And remember: no refunds.", "Choose a pair. Your dignity is on layaway.", "Pick your socks. Then act like they\u2019re designer.", "Choose a pair. This is the start of your villain arc.", "Pick socks. Christmas spirit, but make it feral.", "Choose your socks like you\u2019re auditioning for drama.", "Pick a pair. Whisper \u201cworth it\u201d to yourself.", "Choose socks. You\u2019re basically gambling with fabric.", "Pick a pair. Keep eye contact. Assert dominance.", "Choose socks. The fate of the spot prizes *may* be inside."];
const NEXT_CONTENDER = ["Tap to summon the next contender.", "Tap to unleash the next victim.", "Tap for the next brave soul.", "Tap to rotate the chaos.", "Tap to pick who suffers next.", "Tap to roll the next human into the arena.", "Tap to continue the nonsense.", "Tap to nominate the next legend.", "Tap to drag another name into the spotlight.", "Tap to feed the wheel another sacrifice.", "Tap to pick the next sock goblin.", "Tap for the next contestant. May the odds be rude.", "Tap to send someone else into the storm.", "Tap to proceed. Apologies in advance.", "Tap to continue. Christmas is cancelled anyway.", "Tap to call the next one up.", "Tap to pick who\u2019s about to get stitched up.", "Tap for the next turn. No whining.", "Tap to choose the next contender. Try not to laugh.", "Tap to continue. Somebody\u2019s about to get robbed."];
const TURN_PHRASES = ["The Dice Decides. Step up.", "Time to roll. Consequences pending.", "Roll the dice. Choose violence.", "Your turn. Try not to embarrass the family.", "Roll it. Let fate do the dirty work.", "Roll the dice. Pretend you\u2019re innocent.", "Your move. The socks are watching.", "Roll up. Betray someone politely.", "Roll the dice. No takesies-backsies.", "Your turn. May your poker face survive.", "Roll it. Christmas spirit is optional.", "Roll the dice. Chaos is mandatory.", "Step up. The dice wants drama.", "Roll. Then act shocked at the result.", "Your turn. The table demands entertainment.", "Roll the dice. Be someone\u2019s origin story.", "Roll it. Fabric-based warfare begins.", "Your turn. Don\u2019t be nice.", "Roll the dice. Make it iconic.", "Roll it. May your socks be\u2026 suspicious."];
const ADULT_TRIVIA = [{"q": "Which motorway circles London?", "choices": ["M25", "M1", "M6", "M4"], "a": 0}, {"q": "What do you call the day after Christmas Day in the UK?", "choices": ["Boxing Day", "Second Christmas", "Gift Day", "Leftovers Day"], "a": 0}, {"q": "In the UK, which side of the road do people drive on?", "choices": ["Left", "Right", "Either", "Middle"], "a": 0}, {"q": "Which band sang 'Wonderwall'?", "choices": ["Oasis", "Blur", "Pulp", "The Verve"], "a": 0}, {"q": "How many pounds are in a stone?", "choices": ["14", "12", "10", "16"], "a": 0}, {"q": "What does NHS stand for?", "choices": ["National Health Service", "Northern Health System", "National Help Scheme", "New Health Standards"], "a": 0}, {"q": "Which river runs through London?", "choices": ["Thames", "Seine", "Danube", "Rhine"], "a": 0}, {"q": "What is the capital of Scotland?", "choices": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee"], "a": 0}, {"q": "What is the capital of Wales?", "choices": ["Cardiff", "Swansea", "Newport", "Wrexham"], "a": 0}, {"q": "Which is the UK currency?", "choices": ["Pound sterling", "Euro", "Dollar", "Yen"], "a": 0}, {"q": "How many players on a football team on the pitch?", "choices": ["11", "10", "12", "9"], "a": 0}, {"q": "What temperature does water boil at (°C)?", "choices": ["100", "90", "80", "110"], "a": 0}, {"q": "Which planet is known as the Red Planet?", "choices": ["Mars", "Venus", "Jupiter", "Mercury"], "a": 0}, {"q": "Which element has the symbol Fe?", "choices": ["Iron", "Fluorine", "Lead", "Silver"], "a": 0}, {"q": "Who wrote '1984'?", "choices": ["George Orwell", "Aldous Huxley", "Ray Bradbury", "J.K. Rowling"], "a": 0}, {"q": "What is the capital of France?", "choices": ["Ankara", "Paris", "Wellington", "Canberra"], "a": 1}, {"q": "What is the capital of Germany?", "choices": ["Prague", "Dublin", "Amsterdam", "Berlin"], "a": 3}, {"q": "What is the capital of Spain?", "choices": ["Budapest", "Lisbon", "Berlin", "Madrid"], "a": 3}, {"q": "What is the capital of Italy?", "choices": ["Rome", "Vienna", "Athens", "Oslo"], "a": 0}, {"q": "What is the capital of Portugal?", "choices": ["Bern", "Lisbon", "Washington, D.C.", "Copenhagen"], "a": 1}, {"q": "What is the capital of Netherlands?", "choices": ["Prague", "Amsterdam", "Vienna", "Bern"], "a": 1}, {"q": "What is the capital of Belgium?", "choices": ["Prague", "Brussels", "Dublin", "Canberra"], "a": 1}, {"q": "What is the capital of Sweden?", "choices": ["Stockholm", "Oslo", "Vienna", "Canberra"], "a": 0}, {"q": "What is the capital of Norway?", "choices": ["Lisbon", "Oslo", "Copenhagen", "Vienna"], "a": 1}, {"q": "What is the capital of Denmark?", "choices": ["Paris", "Ottawa", "Copenhagen", "Amsterdam"], "a": 2}, {"q": "What is the capital of Greece?", "choices": ["Athens", "Ottawa", "Prague", "Berlin"], "a": 0}, {"q": "What is the capital of Poland?", "choices": ["Stockholm", "Warsaw", "Dublin", "Washington, D.C."], "a": 1}, {"q": "What is the capital of Austria?", "choices": ["Warsaw", "Vienna", "Amsterdam", "Stockholm"], "a": 1}, {"q": "What is the capital of Switzerland?", "choices": ["Bern", "Berlin", "Wellington", "Canberra"], "a": 0}, {"q": "What is the capital of Czechia?", "choices": ["Wellington", "Brussels", "Paris", "Prague"], "a": 3}, {"q": "What is the capital of Hungary?", "choices": ["Ottawa", "Copenhagen", "Canberra", "Budapest"], "a": 3}, {"q": "What is the capital of Turkey?", "choices": ["Madrid", "Washington, D.C.", "Ankara", "Copenhagen"], "a": 2}, {"q": "What is the capital of Ireland?", "choices": ["Oslo", "Ottawa", "Dublin", "Paris"], "a": 2}, {"q": "What is the capital of USA?", "choices": ["Canberra", "Washington, D.C.", "Wellington", "Ankara"], "a": 1}, {"q": "What is the capital of Canada?", "choices": ["Wellington", "Berlin", "Stockholm", "Ottawa"], "a": 3}, {"q": "What is the capital of Australia?", "choices": ["Athens", "Vienna", "Canberra", "Warsaw"], "a": 2}, {"q": "What is the capital of New Zealand?", "choices": ["Stockholm", "Prague", "Wellington", "Athens"], "a": 2}, {"q": "What is 16 × 6?", "choices": ["84", "106", "101", "96"], "a": 3}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 3 × 2?", "choices": ["-1", "8", "11", "6"], "a": 3}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 11 × 8?", "choices": ["90", "85", "88", "95"], "a": 2}, {"q": "What is 3 - 7?", "choices": ["6", "-6", "8", "-4"], "a": 3}, {"q": "What is 6 × 6?", "choices": ["26", "37", "36", "24"], "a": 2}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 15 × 10?", "choices": ["150", "153", "147", "160"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 7 × 10?", "choices": ["80", "65", "82", "70"], "a": 3}, {"q": "What is 7 - 17?", "choices": ["-5", "-11", "-13", "-10"], "a": 3}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 12 × 14?", "choices": ["175", "180", "156", "168"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 15 - 6?", "choices": ["4", "2", "21", "9"], "a": 3}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 15 - 18?", "choices": ["-3", "-5", "-6", "-13"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 4 - 11?", "choices": ["-7", "-19", "-12", "-6"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 15 - 15?", "choices": ["0", "2", "-10", "-5"], "a": 0}, {"q": "What is 3 - 15?", "choices": ["-12", "-19", "-15", "-17"], "a": 0}, {"q": "What is 15 + 6?", "choices": ["21", "14", "11", "23"], "a": 0}, {"q": "What is 8 + 14?", "choices": ["17", "10", "12", "22"], "a": 3}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 12 - 6?", "choices": ["8", "-1", "7", "6"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 16 + 6?", "choices": ["25", "17", "22", "24"], "a": 2}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 8 × 15?", "choices": ["108", "117", "110", "120"], "a": 3}, {"q": "What is 16 × 7?", "choices": ["122", "112", "110", "102"], "a": 1}, {"q": "What is 18 × 16?", "choices": ["295", "288", "283", "276"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 2 + 6?", "choices": ["-2", "13", "1", "8"], "a": 3}, {"q": "What is 3 × 3?", "choices": ["9", "21", "7", "12"], "a": 0}, {"q": "What is 16 + 10?", "choices": ["26", "31", "36", "19"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 8 + 14?", "choices": ["22", "20", "15", "19"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 17 + 17?", "choices": ["39", "34", "36", "32"], "a": 1}, {"q": "What is 4 - 18?", "choices": ["-14", "-2", "-11", "-4"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 18 + 13?", "choices": ["26", "28", "38", "31"], "a": 3}, {"q": "What is 5 × 7?", "choices": ["28", "36", "35", "33"], "a": 2}, {"q": "What is 4 × 3?", "choices": ["22", "12", "13", "15"], "a": 1}, {"q": "What is 18 - 15?", "choices": ["8", "-9", "5", "3"], "a": 3}, {"q": "What is 6 × 13?", "choices": ["81", "66", "79", "78"], "a": 3}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 3 - 18?", "choices": ["-22", "-20", "-10", "-15"], "a": 3}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 6 × 7?", "choices": ["40", "49", "42", "32"], "a": 2}, {"q": "What is 17 + 14?", "choices": ["31", "36", "21", "26"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 16 × 13?", "choices": ["220", "196", "208", "205"], "a": 2}, {"q": "What is 14 + 18?", "choices": ["44", "32", "20", "42"], "a": 1}, {"q": "What is 8 + 9?", "choices": ["29", "12", "10", "17"], "a": 3}, {"q": "What is 15 - 6?", "choices": ["21", "12", "6", "9"], "a": 3}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 13 + 12?", "choices": ["22", "37", "32", "25"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 12 - 6?", "choices": ["6", "8", "9", "11"], "a": 0}, {"q": "What is 4 + 6?", "choices": ["10", "-2", "0", "20"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 14 - 17?", "choices": ["4", "-3", "9", "-10"], "a": 1}, {"q": "What is 7 + 8?", "choices": ["25", "5", "27", "15"], "a": 3}, {"q": "What is 12 × 5?", "choices": ["70", "60", "67", "72"], "a": 1}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 4 - 9?", "choices": ["-5", "5", "-3", "2"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 13 × 13?", "choices": ["159", "181", "169", "166"], "a": 2}, {"q": "What is 4 - 17?", "choices": ["-13", "-10", "-8", "-23"], "a": 0}, {"q": "What is 6 - 17?", "choices": ["-1", "-11", "-10", "-8"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 16 + 5?", "choices": ["19", "9", "21", "26"], "a": 2}, {"q": "What is 3 × 9?", "choices": ["28", "39", "20", "27"], "a": 3}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 8 × 6?", "choices": ["58", "38", "36", "48"], "a": 3}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 10 - 12?", "choices": ["-2", "-14", "1", "-1"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 12 - 14?", "choices": ["-3", "-7", "0", "-2"], "a": 3}, {"q": "What is 15 + 2?", "choices": ["29", "17", "16", "7"], "a": 1}, {"q": "What is 11 + 15?", "choices": ["36", "26", "38", "29"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 18 + 13?", "choices": ["31", "33", "38", "43"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 16 × 4?", "choices": ["64", "65", "66", "54"], "a": 0}, {"q": "What is 2 × 5?", "choices": ["10", "9", "11", "20"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 10 × 18?", "choices": ["177", "173", "170", "180"], "a": 3}, {"q": "What is 4 × 13?", "choices": ["64", "52", "50", "45"], "a": 1}, {"q": "What is 6 - 15?", "choices": ["-4", "-9", "-6", "-21"], "a": 1}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 12 + 13?", "choices": ["13", "25", "23", "27"], "a": 1}, {"q": "What is 2 × 10?", "choices": ["20", "22", "25", "8"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 14 - 10?", "choices": ["4", "9", "14", "-1"], "a": 0}, {"q": "What is 2 - 3?", "choices": ["4", "-1", "11", "0"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 2 - 11?", "choices": ["-4", "-9", "-19", "-16"], "a": 1}, {"q": "What is 13 + 15?", "choices": ["21", "18", "28", "30"], "a": 2}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 3 - 15?", "choices": ["0", "-12", "-24", "-14"], "a": 1}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 7 × 14?", "choices": ["99", "98", "91", "88"], "a": 1}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 16 × 11?", "choices": ["171", "175", "176", "181"], "a": 2}, {"q": "What is 16 + 17?", "choices": ["23", "31", "33", "32"], "a": 2}, {"q": "What is 3 - 7?", "choices": ["-2", "-4", "-3", "-1"], "a": 1}, {"q": "What is 18 - 16?", "choices": ["3", "7", "5", "2"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 18 + 11?", "choices": ["36", "28", "31", "29"], "a": 3}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 7 + 18?", "choices": ["28", "15", "26", "25"], "a": 3}, {"q": "What is 3 × 13?", "choices": ["37", "49", "51", "39"], "a": 3}, {"q": "What is 16 + 5?", "choices": ["28", "16", "24", "21"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 6 × 13?", "choices": ["71", "78", "76", "73"], "a": 1}, {"q": "What is 4 + 17?", "choices": ["18", "21", "20", "9"], "a": 1}, {"q": "What is 13 × 2?", "choices": ["27", "26", "23", "16"], "a": 1}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 17 - 15?", "choices": ["5", "2", "1", "-3"], "a": 1}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 14 + 18?", "choices": ["25", "32", "42", "31"], "a": 1}, {"q": "What is 10 × 17?", "choices": ["169", "170", "171", "172"], "a": 1}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 14 × 13?", "choices": ["180", "175", "172", "182"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 3 + 3?", "choices": ["5", "9", "-4", "6"], "a": 3}, {"q": "What is 14 + 18?", "choices": ["32", "31", "33", "37"], "a": 0}, {"q": "What is 15 × 4?", "choices": ["60", "57", "72", "70"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 12 - 4?", "choices": ["1", "18", "8", "-2"], "a": 2}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 2 - 7?", "choices": ["7", "-6", "5", "-5"], "a": 3}, {"q": "What is 6 - 9?", "choices": ["-1", "-3", "2", "4"], "a": 1}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 15 × 14?", "choices": ["208", "209", "210", "205"], "a": 2}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 3 × 4?", "choices": ["22", "19", "12", "15"], "a": 2}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 16 - 5?", "choices": ["23", "11", "6", "18"], "a": 1}, {"q": "What is 11 + 3?", "choices": ["14", "26", "17", "7"], "a": 0}, {"q": "What is 18 × 2?", "choices": ["36", "24", "37", "48"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 11 - 6?", "choices": ["5", "-5", "3", "10"], "a": 0}, {"q": "What is 16 × 3?", "choices": ["47", "48", "46", "51"], "a": 1}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 12 - 8?", "choices": ["16", "4", "-8", "-6"], "a": 1}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 14 - 11?", "choices": ["15", "6", "3", "0"], "a": 2}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 10 - 14?", "choices": ["-1", "-5", "-4", "1"], "a": 2}, {"q": "What is 5 - 2?", "choices": ["3", "4", "5", "2"], "a": 0}, {"q": "What is 3 × 14?", "choices": ["42", "35", "41", "44"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 9 × 5?", "choices": ["33", "43", "35", "45"], "a": 3}, {"q": "What is 16 + 3?", "choices": ["19", "17", "24", "21"], "a": 0}, {"q": "What is 17 - 17?", "choices": ["0", "-1", "5", "1"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 5 × 13?", "choices": ["63", "75", "65", "62"], "a": 2}, {"q": "What is 12 × 4?", "choices": ["47", "48", "36", "41"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 14 + 7?", "choices": ["21", "22", "28", "18"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 2 + 18?", "choices": ["30", "25", "20", "15"], "a": 2}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 11 - 17?", "choices": ["-6", "6", "-11", "4"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 2 - 13?", "choices": ["-16", "-12", "-11", "-6"], "a": 2}, {"q": "What is 10 - 5?", "choices": ["3", "8", "6", "5"], "a": 3}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 18 - 2?", "choices": ["6", "16", "14", "19"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 14 + 16?", "choices": ["30", "27", "20", "33"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 7 - 8?", "choices": ["1", "-6", "-1", "-11"], "a": 2}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 18 + 18?", "choices": ["31", "24", "36", "41"], "a": 2}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 17 - 10?", "choices": ["14", "4", "8", "7"], "a": 3}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 7 - 11?", "choices": ["-16", "-11", "-1", "-4"], "a": 3}, {"q": "What is 6 - 6?", "choices": ["0", "-12", "1", "-5"], "a": 0}, {"q": "What is 5 - 12?", "choices": ["-2", "-7", "-17", "-19"], "a": 1}, {"q": "What is 10 × 8?", "choices": ["77", "83", "80", "81"], "a": 2}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 18 - 5?", "choices": ["25", "14", "13", "10"], "a": 2}, {"q": "What is 14 × 11?", "choices": ["161", "154", "156", "166"], "a": 1}, {"q": "What is 13 + 16?", "choices": ["26", "27", "22", "29"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 13 + 6?", "choices": ["14", "19", "18", "7"], "a": 1}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 2 × 5?", "choices": ["10", "17", "12", "5"], "a": 0}, {"q": "What is 11 + 13?", "choices": ["24", "17", "12", "14"], "a": 0}, {"q": "What is 11 + 17?", "choices": ["29", "40", "16", "28"], "a": 3}, {"q": "What is 13 × 14?", "choices": ["177", "180", "182", "183"], "a": 2}, {"q": "What is 9 × 7?", "choices": ["51", "60", "63", "58"], "a": 2}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 16 - 14?", "choices": ["-3", "9", "5", "2"], "a": 3}, {"q": "What is 7 × 7?", "choices": ["59", "54", "48", "49"], "a": 3}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 14 + 18?", "choices": ["20", "33", "30", "32"], "a": 3}, {"q": "What is 12 - 17?", "choices": ["-17", "-5", "7", "-6"], "a": 1}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 8 - 10?", "choices": ["3", "-2", "-4", "-3"], "a": 1}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 11 - 14?", "choices": ["-1", "7", "2", "-3"], "a": 3}, {"q": "What is 18 - 14?", "choices": ["4", "16", "11", "5"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 5 - 6?", "choices": ["6", "-1", "-2", "-4"], "a": 1}, {"q": "What is 7 + 11?", "choices": ["18", "28", "11", "30"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 8 × 16?", "choices": ["128", "135", "118", "130"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 8 + 11?", "choices": ["9", "24", "19", "16"], "a": 2}, {"q": "What is 4 - 13?", "choices": ["-9", "-14", "1", "-4"], "a": 0}, {"q": "What is 14 × 9?", "choices": ["128", "133", "116", "126"], "a": 3}, {"q": "What is 15 + 11?", "choices": ["23", "28", "16", "26"], "a": 3}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 6 + 2?", "choices": ["10", "-4", "15", "8"], "a": 3}, {"q": "What is 14 × 18?", "choices": ["255", "240", "252", "251"], "a": 2}, {"q": "What is 3 - 17?", "choices": ["-19", "-15", "-12", "-14"], "a": 3}, {"q": "What is 10 - 13?", "choices": ["-13", "-3", "2", "4"], "a": 1}, {"q": "What is 10 × 4?", "choices": ["39", "28", "40", "33"], "a": 2}, {"q": "What is 7 - 17?", "choices": ["-10", "-12", "0", "-15"], "a": 0}, {"q": "What is 8 - 14?", "choices": ["-7", "-6", "-13", "-9"], "a": 1}, {"q": "What is 3 + 2?", "choices": ["5", "4", "-5", "15"], "a": 0}, {"q": "What is 18 + 6?", "choices": ["24", "29", "27", "25"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 15 + 4?", "choices": ["18", "16", "22", "19"], "a": 3}, {"q": "What is 7 + 10?", "choices": ["27", "17", "12", "18"], "a": 1}, {"q": "What is 4 × 8?", "choices": ["31", "44", "30", "32"], "a": 3}, {"q": "What is 11 × 14?", "choices": ["154", "159", "144", "153"], "a": 0}, {"q": "What is 8 + 11?", "choices": ["17", "14", "26", "19"], "a": 3}, {"q": "What is 5 × 18?", "choices": ["100", "78", "90", "83"], "a": 2}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 11 + 9?", "choices": ["22", "21", "20", "30"], "a": 2}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 12 × 14?", "choices": ["168", "175", "180", "161"], "a": 0}, {"q": "What is 16 - 3?", "choices": ["13", "11", "15", "25"], "a": 0}, {"q": "What is 5 + 3?", "choices": ["13", "8", "15", "6"], "a": 1}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 5 × 10?", "choices": ["50", "49", "38", "45"], "a": 0}, {"q": "What is 7 × 16?", "choices": ["122", "111", "112", "124"], "a": 2}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 18 - 5?", "choices": ["8", "13", "6", "23"], "a": 1}, {"q": "What is 9 × 18?", "choices": ["174", "169", "162", "159"], "a": 2}, {"q": "What is 2 + 7?", "choices": ["9", "8", "-3", "12"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 8 + 15?", "choices": ["30", "26", "25", "23"], "a": 3}, {"q": "What is 3 × 7?", "choices": ["21", "18", "26", "14"], "a": 0}, {"q": "What is 18 - 14?", "choices": ["16", "4", "5", "1"], "a": 1}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 18 + 8?", "choices": ["36", "26", "19", "14"], "a": 1}, {"q": "What is 6 + 11?", "choices": ["19", "17", "12", "20"], "a": 1}, {"q": "What is 11 + 14?", "choices": ["15", "25", "37", "35"], "a": 1}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 9 × 3?", "choices": ["22", "27", "37", "20"], "a": 1}, {"q": "What is 14 + 18?", "choices": ["25", "44", "37", "32"], "a": 3}, {"q": "What is 5 + 10?", "choices": ["15", "3", "8", "16"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 14 + 13?", "choices": ["27", "24", "28", "29"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 14 + 17?", "choices": ["33", "36", "31", "43"], "a": 2}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 7 - 3?", "choices": ["6", "9", "5", "4"], "a": 3}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 4 - 3?", "choices": ["4", "2", "-6", "1"], "a": 3}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 11 + 14?", "choices": ["24", "25", "32", "23"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 16 - 9?", "choices": ["2", "7", "5", "17"], "a": 1}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 17 + 8?", "choices": ["25", "13", "37", "30"], "a": 0}, {"q": "What is 7 × 4?", "choices": ["27", "28", "33", "25"], "a": 1}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 5 × 7?", "choices": ["35", "47", "42", "38"], "a": 0}, {"q": "What is 14 × 3?", "choices": ["47", "42", "35", "41"], "a": 1}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 6 - 7?", "choices": ["-1", "11", "-2", "9"], "a": 0}, {"q": "What is 13 - 9?", "choices": ["4", "7", "6", "14"], "a": 0}, {"q": "What is 15 - 6?", "choices": ["12", "9", "10", "7"], "a": 1}, {"q": "What is 2 × 17?", "choices": ["44", "34", "29", "39"], "a": 1}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 10 - 9?", "choices": ["-11", "1", "2", "-4"], "a": 1}, {"q": "What is 7 + 8?", "choices": ["10", "12", "15", "25"], "a": 2}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 15 + 6?", "choices": ["21", "28", "24", "14"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 8 + 4?", "choices": ["12", "14", "15", "0"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 18 + 17?", "choices": ["36", "25", "40", "35"], "a": 3}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 15 - 10?", "choices": ["17", "3", "5", "0"], "a": 2}, {"q": "What is 7 + 10?", "choices": ["5", "29", "7", "17"], "a": 3}, {"q": "What is 17 × 17?", "choices": ["279", "289", "282", "288"], "a": 1}, {"q": "What is 8 + 12?", "choices": ["10", "20", "13", "21"], "a": 1}, {"q": "What is 14 - 4?", "choices": ["22", "11", "10", "15"], "a": 2}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 12 × 18?", "choices": ["226", "209", "211", "216"], "a": 3}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 12 - 3?", "choices": ["7", "9", "6", "4"], "a": 1}, {"q": "What is 5 + 5?", "choices": ["10", "5", "12", "3"], "a": 0}, {"q": "What is 16 + 17?", "choices": ["38", "33", "21", "28"], "a": 1}, {"q": "What is 14 + 10?", "choices": ["21", "36", "24", "29"], "a": 2}, {"q": "What is 7 - 5?", "choices": ["3", "9", "2", "14"], "a": 2}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 2 × 18?", "choices": ["36", "48", "26", "37"], "a": 0}, {"q": "What is 12 × 10?", "choices": ["127", "123", "117", "120"], "a": 3}, {"q": "What is 16 - 7?", "choices": ["14", "7", "9", "12"], "a": 2}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 5 × 18?", "choices": ["90", "87", "80", "91"], "a": 0}, {"q": "What is 18 × 5?", "choices": ["87", "90", "100", "80"], "a": 1}, {"q": "What is 16 - 3?", "choices": ["16", "23", "20", "13"], "a": 3}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 9 × 8?", "choices": ["71", "72", "79", "75"], "a": 1}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 11 - 11?", "choices": ["0", "5", "-10", "-12"], "a": 0}, {"q": "What is 8 - 17?", "choices": ["-21", "-8", "-4", "-9"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 3 - 9?", "choices": ["-16", "-6", "-1", "-4"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 2 + 5?", "choices": ["4", "7", "19", "10"], "a": 1}, {"q": "What is 16 - 11?", "choices": ["7", "5", "-2", "17"], "a": 1}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 4 + 10?", "choices": ["11", "16", "13", "14"], "a": 3}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 5 + 5?", "choices": ["5", "10", "15", "17"], "a": 1}, {"q": "What is 18 × 13?", "choices": ["235", "234", "246", "237"], "a": 1}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 6 × 2?", "choices": ["12", "22", "13", "10"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 2 + 13?", "choices": ["18", "15", "12", "27"], "a": 1}, {"q": "What is 2 × 9?", "choices": ["18", "11", "15", "20"], "a": 0}, {"q": "What is 7 × 13?", "choices": ["103", "91", "94", "81"], "a": 1}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 16 - 12?", "choices": ["4", "-6", "1", "2"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 16 × 10?", "choices": ["172", "157", "160", "162"], "a": 2}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 3 - 14?", "choices": ["-1", "-10", "-11", "-12"], "a": 2}, {"q": "What is 14 + 10?", "choices": ["21", "17", "31", "24"], "a": 3}, {"q": "What is 14 × 12?", "choices": ["170", "169", "158", "168"], "a": 3}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 7 × 17?", "choices": ["122", "116", "118", "119"], "a": 3}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 2 + 10?", "choices": ["12", "0", "14", "11"], "a": 0}, {"q": "What is 2 × 11?", "choices": ["27", "32", "22", "10"], "a": 2}, {"q": "What is 16 - 2?", "choices": ["14", "4", "17", "9"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 8 × 6?", "choices": ["48", "46", "47", "60"], "a": 0}, {"q": "What is 13 + 4?", "choices": ["7", "17", "18", "20"], "a": 1}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 10 + 9?", "choices": ["31", "19", "16", "24"], "a": 1}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 2 × 8?", "choices": ["16", "11", "9", "26"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 5 × 12?", "choices": ["60", "53", "63", "59"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is 18 - 16?", "choices": ["-5", "2", "7", "12"], "a": 1}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 13 + 11?", "choices": ["36", "24", "22", "25"], "a": 1}, {"q": "What is 2 - 12?", "choices": ["-12", "-9", "-10", "-5"], "a": 2}, {"q": "What is 5 - 18?", "choices": ["-1", "-11", "-12", "-13"], "a": 3}, {"q": "What is 18 - 18?", "choices": ["3", "10", "0", "-12"], "a": 2}, {"q": "What is 5 + 16?", "choices": ["16", "19", "21", "31"], "a": 2}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 11 + 8?", "choices": ["29", "31", "19", "26"], "a": 2}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 4 - 8?", "choices": ["-6", "-4", "-14", "6"], "a": 1}, {"q": "What is 9 - 4?", "choices": ["3", "5", "2", "0"], "a": 1}, {"q": "What is 6 + 7?", "choices": ["16", "25", "14", "13"], "a": 3}, {"q": "What is 9 + 10?", "choices": ["19", "17", "12", "26"], "a": 0}, {"q": "What is 17 + 12?", "choices": ["19", "36", "22", "29"], "a": 3}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 7 - 3?", "choices": ["9", "4", "1", "3"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 16 + 18?", "choices": ["34", "36", "35", "44"], "a": 0}, {"q": "What is 15 + 5?", "choices": ["20", "15", "18", "21"], "a": 0}, {"q": "What is 10 × 9?", "choices": ["93", "91", "102", "90"], "a": 3}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 17 × 7?", "choices": ["112", "122", "119", "107"], "a": 2}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 3 × 10?", "choices": ["32", "18", "30", "31"], "a": 2}, {"q": "What is 2 × 18?", "choices": ["24", "36", "48", "39"], "a": 1}, {"q": "What is 17 - 9?", "choices": ["1", "3", "8", "7"], "a": 2}, {"q": "What is 11 - 14?", "choices": ["-3", "4", "0", "-8"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 13 + 5?", "choices": ["13", "18", "17", "28"], "a": 1}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 9 - 16?", "choices": ["0", "-7", "-5", "5"], "a": 1}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 15 - 14?", "choices": ["1", "6", "-1", "11"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 5 - 2?", "choices": ["3", "5", "1", "0"], "a": 0}, {"q": "What is 5 × 8?", "choices": ["45", "35", "42", "40"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 10 - 3?", "choices": ["6", "10", "7", "9"], "a": 2}, {"q": "What is 15 - 11?", "choices": ["11", "4", "14", "-6"], "a": 1}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 3 - 4?", "choices": ["-6", "0", "-13", "-1"], "a": 3}, {"q": "What is 9 × 9?", "choices": ["82", "76", "81", "80"], "a": 2}, {"q": "What is 15 × 7?", "choices": ["105", "95", "102", "112"], "a": 0}, {"q": "What is 8 + 11?", "choices": ["19", "21", "14", "12"], "a": 0}, {"q": "What is 7 - 6?", "choices": ["1", "-11", "11", "4"], "a": 0}, {"q": "What is 13 × 4?", "choices": ["53", "51", "42", "52"], "a": 3}, {"q": "What is 12 - 11?", "choices": ["1", "4", "8", "0"], "a": 0}, {"q": "What is 5 × 6?", "choices": ["30", "40", "31", "25"], "a": 0}, {"q": "What is 6 + 12?", "choices": ["16", "30", "18", "20"], "a": 2}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 5 + 7?", "choices": ["15", "0", "14", "12"], "a": 3}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 8 × 11?", "choices": ["78", "98", "100", "88"], "a": 3}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 3 - 5?", "choices": ["-12", "-2", "-5", "0"], "a": 1}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 12 + 11?", "choices": ["16", "23", "20", "33"], "a": 1}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 14 + 13?", "choices": ["20", "27", "29", "34"], "a": 1}, {"q": "What is 9 - 10?", "choices": ["-1", "-3", "0", "-13"], "a": 0}, {"q": "What is 16 + 6?", "choices": ["15", "17", "12", "22"], "a": 3}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 9 × 3?", "choices": ["27", "15", "39", "22"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 6 × 7?", "choices": ["47", "30", "52", "42"], "a": 3}, {"q": "What is 9 - 3?", "choices": ["9", "5", "11", "6"], "a": 3}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 14 + 13?", "choices": ["17", "25", "27", "20"], "a": 2}, {"q": "What is 7 + 17?", "choices": ["34", "27", "24", "19"], "a": 2}, {"q": "What is 5 × 11?", "choices": ["57", "45", "58", "55"], "a": 3}, {"q": "What is 14 - 11?", "choices": ["1", "3", "15", "-2"], "a": 1}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 10 - 2?", "choices": ["3", "8", "-2", "15"], "a": 1}, {"q": "What is 11 × 17?", "choices": ["187", "194", "184", "186"], "a": 0}, {"q": "What is 11 - 11?", "choices": ["-7", "2", "0", "-1"], "a": 2}, {"q": "What is 6 - 12?", "choices": ["-6", "-16", "6", "-5"], "a": 0}, {"q": "What is 12 + 17?", "choices": ["39", "36", "41", "29"], "a": 3}, {"q": "What is 15 × 15?", "choices": ["213", "232", "225", "223"], "a": 2}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 15 - 13?", "choices": ["14", "0", "2", "1"], "a": 2}, {"q": "What is 13 - 15?", "choices": ["3", "-9", "-2", "1"], "a": 2}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 13 × 11?", "choices": ["136", "143", "148", "142"], "a": 1}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 10 + 10?", "choices": ["17", "18", "20", "23"], "a": 2}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 6 - 12?", "choices": ["-6", "-16", "-4", "-18"], "a": 0}, {"q": "What is 15 + 2?", "choices": ["17", "22", "18", "16"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 13 - 17?", "choices": ["-6", "-7", "-5", "-4"], "a": 3}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 3 + 9?", "choices": ["19", "22", "12", "14"], "a": 2}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 10 - 17?", "choices": ["0", "-7", "3", "-10"], "a": 1}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 3 × 9?", "choices": ["30", "25", "27", "26"], "a": 2}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 14 × 3?", "choices": ["40", "30", "42", "44"], "a": 2}, {"q": "What is 11 × 11?", "choices": ["121", "119", "126", "124"], "a": 0}, {"q": "How many continents are there?", "choices": ["7", "5", "6", "8"], "a": 0}, {"q": "What is 10 - 9?", "choices": ["-9", "6", "2", "1"], "a": 3}, {"q": "What is 10 - 5?", "choices": ["5", "4", "-7", "8"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 3 + 6?", "choices": ["-1", "9", "12", "8"], "a": 1}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 7 - 17?", "choices": ["-22", "-7", "-17", "-10"], "a": 3}, {"q": "What is 2 + 11?", "choices": ["14", "13", "6", "18"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is 18 - 2?", "choices": ["4", "16", "11", "23"], "a": 1}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is 15 × 3?", "choices": ["52", "45", "35", "33"], "a": 1}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 11 - 18?", "choices": ["5", "-7", "-5", "-9"], "a": 1}, {"q": "What is 13 × 10?", "choices": ["125", "137", "130", "133"], "a": 2}, {"q": "What is 13 + 11?", "choices": ["36", "24", "31", "19"], "a": 1}, {"q": "What is 13 × 3?", "choices": ["42", "37", "36", "39"], "a": 3}, {"q": "What is 13 + 2?", "choices": ["15", "8", "10", "22"], "a": 0}, {"q": "What is 9 + 17?", "choices": ["14", "38", "24", "26"], "a": 3}, {"q": "What is 14 + 8?", "choices": ["29", "10", "34", "22"], "a": 3}, {"q": "What is 3 × 10?", "choices": ["31", "40", "25", "30"], "a": 3}, {"q": "What is 14 × 16?", "choices": ["224", "223", "221", "214"], "a": 0}, {"q": "What is 2 × 3?", "choices": ["11", "4", "6", "18"], "a": 2}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "What is 9 + 10?", "choices": ["14", "19", "26", "7"], "a": 1}, {"q": "What is the largest planet in our solar system?", "choices": ["Jupiter", "Saturn", "Earth", "Neptune"], "a": 0}, {"q": "What is 2 + 18?", "choices": ["25", "20", "19", "30"], "a": 1}, {"q": "What is 17 - 8?", "choices": ["19", "14", "8", "9"], "a": 3}, {"q": "What is 12 + 14?", "choices": ["26", "23", "28", "21"], "a": 0}, {"q": "What is 16 + 4?", "choices": ["22", "20", "23", "13"], "a": 1}, {"q": "What is 10 - 2?", "choices": ["8", "15", "9", "1"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is 14 + 16?", "choices": ["32", "30", "29", "42"], "a": 1}, {"q": "What is 17 - 15?", "choices": ["-1", "9", "-5", "2"], "a": 3}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 14 × 9?", "choices": ["131", "126", "125", "124"], "a": 1}, {"q": "What is 3 + 3?", "choices": ["18", "-1", "6", "1"], "a": 2}, {"q": "What do you call a 5p coin in the UK?", "choices": ["A five pence", "A nickel", "A dime", "A fiver"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 12 + 4?", "choices": ["18", "13", "28", "16"], "a": 3}, {"q": "What is 10 × 18?", "choices": ["183", "180", "175", "182"], "a": 1}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 14 - 17?", "choices": ["2", "-6", "-3", "9"], "a": 2}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "Which city is nicknamed 'Brum'?", "choices": ["Birmingham", "Bristol", "Brighton", "Blackpool"], "a": 0}, {"q": "What is the square root of 144?", "choices": ["12", "14", "16", "10"], "a": 0}, {"q": "What is 8 + 7?", "choices": ["18", "12", "15", "14"], "a": 2}, {"q": "What is 3 × 4?", "choices": ["2", "9", "12", "13"], "a": 2}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 16 - 14?", "choices": ["1", "-5", "12", "2"], "a": 3}, {"q": "What is 5 + 3?", "choices": ["8", "11", "15", "20"], "a": 0}, {"q": "Which is a London airport?", "choices": ["Heathrow", "Gatwick", "Stansted", "All of these"], "a": 3}, {"q": "What is 12 × 12?", "choices": ["146", "137", "151", "144"], "a": 3}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}, {"q": "Which ocean is west of the UK?", "choices": ["Atlantic", "Pacific", "Indian", "Arctic"], "a": 0}, {"q": "What is the chemical symbol for water?", "choices": ["H2O", "CO2", "O2", "NaCl"], "a": 0}, {"q": "How many minutes are in an hour?", "choices": ["60", "100", "30", "90"], "a": 0}, {"q": "What is 2 + 4?", "choices": ["9", "4", "6", "8"], "a": 2}, {"q": "What is 11 - 8?", "choices": ["3", "6", "13", "10"], "a": 0}, {"q": "What is 2 - 16?", "choices": ["-14", "-11", "-26", "-17"], "a": 0}, {"q": "What is 2 - 6?", "choices": ["-4", "-11", "-14", "-3"], "a": 0}, {"q": "What is the BBC?", "choices": ["British Broadcasting Corporation", "British Baking Council", "Banking Business Centre", "Broadcasting Board of Counties"], "a": 0}];
const KIDS_TRIVIA = [{"q": "How many legs does a spider have?", "choices": ["8", "6", "10", "12"], "a": 0}, {"q": "Which planet do we live on?", "choices": ["Earth", "Mars", "Jupiter", "Venus"], "a": 0}, {"q": "Which animal says 'moo'?", "choices": ["Cow", "Sheep", "Dog", "Cat"], "a": 0}, {"q": "What do bees make?", "choices": ["Honey", "Milk", "Cheese", "Jam"], "a": 0}, {"q": "How many days are in a week?", "choices": ["7", "5", "10", "12"], "a": 0}, {"q": "What colour are most UK post boxes?", "choices": ["Red", "Blue", "Yellow", "Green"], "a": 0}, {"q": "Which shape has 3 sides?", "choices": ["Triangle", "Square", "Circle", "Rectangle"], "a": 0}, {"q": "What is 10 - 3?", "choices": ["7", "6", "8", "5"], "a": 0}, {"q": "Which is a fruit?", "choices": ["Apple", "Carrot", "Potato", "Onion"], "a": 0}, {"q": "What is 12 - 2?", "choices": ["13", "8", "10", "14"], "a": 2}, {"q": "What is 8 + 13?", "choices": ["24", "21", "26", "22"], "a": 1}, {"q": "What is 18 + 6?", "choices": ["29", "21", "24", "23"], "a": 2}, {"q": "What is 3 - 10?", "choices": ["-7", "-4", "-10", "-6"], "a": 0}, {"q": "What is 20 + 12?", "choices": ["32", "34", "36", "37"], "a": 0}, {"q": "What is 16 - 6?", "choices": ["14", "10", "13", "12"], "a": 1}, {"q": "What is 12 - 14?", "choices": ["-6", "0", "-2", "-5"], "a": 2}, {"q": "What is 2 - 5?", "choices": ["2", "-3", "-1", "-6"], "a": 1}, {"q": "What is 2 - 9?", "choices": ["-7", "-9", "-10", "-5"], "a": 0}, {"q": "What is 7 - 4?", "choices": ["5", "8", "3", "-1"], "a": 2}, {"q": "What is 20 + 20?", "choices": ["43", "40", "38", "36"], "a": 1}, {"q": "What is 17 - 20?", "choices": ["-3", "0", "-6", "-5"], "a": 0}, {"q": "What is 4 + 1?", "choices": ["5", "7", "2", "6"], "a": 0}, {"q": "What is 14 - 20?", "choices": ["-3", "-10", "-6", "-5"], "a": 2}, {"q": "What is 12 + 8?", "choices": ["16", "19", "20", "24"], "a": 2}, {"q": "What is 6 + 3?", "choices": ["11", "9", "10", "14"], "a": 1}, {"q": "What is 17 + 4?", "choices": ["17", "21", "19", "22"], "a": 1}, {"q": "What is 17 - 1?", "choices": ["19", "20", "16", "17"], "a": 2}, {"q": "What is 5 - 1?", "choices": ["9", "1", "8", "4"], "a": 3}, {"q": "What is 19 + 1?", "choices": ["18", "20", "23", "16"], "a": 1}, {"q": "What is 17 - 5?", "choices": ["11", "10", "9", "12"], "a": 3}, {"q": "What is 11 + 6?", "choices": ["16", "17", "18", "22"], "a": 1}, {"q": "What is 3 - 15?", "choices": ["-15", "-7", "-12", "-10"], "a": 2}, {"q": "What is 12 + 7?", "choices": ["16", "17", "21", "19"], "a": 3}, {"q": "What is 6 + 6?", "choices": ["13", "15", "8", "12"], "a": 3}, {"q": "What is 9 - 3?", "choices": ["5", "2", "9", "6"], "a": 3}, {"q": "What is 13 - 18?", "choices": ["-4", "-6", "-5", "-9"], "a": 2}, {"q": "What is 1 + 2?", "choices": ["0", "7", "3", "2"], "a": 2}, {"q": "What is 5 + 4?", "choices": ["7", "13", "9", "11"], "a": 2}, {"q": "What is 7 + 10?", "choices": ["19", "17", "13", "15"], "a": 1}, {"q": "What is 19 - 16?", "choices": ["3", "5", "2", "4"], "a": 0}, {"q": "What is 13 + 9?", "choices": ["22", "24", "18", "26"], "a": 0}, {"q": "What is 16 - 14?", "choices": ["0", "2", "6", "4"], "a": 1}, {"q": "What is 11 + 3?", "choices": ["15", "14", "11", "10"], "a": 1}, {"q": "What is 17 + 12?", "choices": ["25", "29", "27", "34"], "a": 1}, {"q": "What is 1 + 18?", "choices": ["21", "20", "16", "19"], "a": 3}, {"q": "What is 19 - 16?", "choices": ["5", "6", "3", "7"], "a": 2}, {"q": "What is 2 + 9?", "choices": ["8", "13", "15", "11"], "a": 3}, {"q": "What is 18 - 13?", "choices": ["9", "5", "10", "6"], "a": 1}, {"q": "What is 11 + 20?", "choices": ["36", "31", "29", "33"], "a": 1}, {"q": "What is 3 + 12?", "choices": ["20", "15", "16", "17"], "a": 1}, {"q": "What is 18 + 3?", "choices": ["21", "23", "22", "17"], "a": 0}, {"q": "What is 1 + 12?", "choices": ["13", "9", "12", "11"], "a": 0}, {"q": "What is 8 + 19?", "choices": ["26", "29", "27", "31"], "a": 2}, {"q": "What is 16 - 18?", "choices": ["3", "-2", "-6", "-5"], "a": 1}, {"q": "What is 9 + 4?", "choices": ["14", "16", "11", "13"], "a": 3}, {"q": "What is 18 + 19?", "choices": ["41", "39", "38", "37"], "a": 3}, {"q": "What is 15 + 5?", "choices": ["21", "16", "20", "22"], "a": 2}, {"q": "What is 20 - 9?", "choices": ["14", "9", "13", "11"], "a": 3}, {"q": "What is 2 - 15?", "choices": ["-17", "-10", "-8", "-13"], "a": 3}, {"q": "What is 5 - 19?", "choices": ["-14", "-17", "-11", "-13"], "a": 0}, {"q": "What is 4 + 4?", "choices": ["8", "6", "4", "11"], "a": 0}, {"q": "What is 19 - 10?", "choices": ["8", "12", "9", "6"], "a": 2}, {"q": "What is 16 + 8?", "choices": ["27", "21", "25", "24"], "a": 3}, {"q": "What is 11 - 1?", "choices": ["12", "10", "15", "7"], "a": 1}, {"q": "What is 18 + 12?", "choices": ["27", "28", "26", "30"], "a": 3}, {"q": "What is 11 - 19?", "choices": ["-11", "-12", "-3", "-8"], "a": 3}, {"q": "What is 18 + 16?", "choices": ["34", "38", "39", "32"], "a": 0}, {"q": "What is 14 - 7?", "choices": ["7", "10", "5", "9"], "a": 0}, {"q": "What is 13 + 9?", "choices": ["18", "22", "24", "27"], "a": 1}, {"q": "What is 18 + 16?", "choices": ["30", "38", "36", "34"], "a": 3}, {"q": "What is 14 + 7?", "choices": ["21", "18", "20", "23"], "a": 0}, {"q": "What is 18 + 3?", "choices": ["21", "17", "20", "19"], "a": 0}, {"q": "What is 20 + 18?", "choices": ["38", "41", "42", "43"], "a": 0}, {"q": "What is 5 + 4?", "choices": ["11", "5", "8", "9"], "a": 3}, {"q": "What is 1 - 14?", "choices": ["-8", "-10", "-13", "-12"], "a": 2}, {"q": "What is 8 + 8?", "choices": ["16", "18", "20", "14"], "a": 0}, {"q": "What is 7 + 17?", "choices": ["22", "21", "24", "29"], "a": 2}, {"q": "What is 2 - 7?", "choices": ["-5", "-2", "-8", "-7"], "a": 0}, {"q": "What is 3 - 7?", "choices": ["-1", "-4", "-5", "-3"], "a": 1}, {"q": "What is 5 + 18?", "choices": ["20", "28", "22", "23"], "a": 3}, {"q": "What is 3 - 18?", "choices": ["-14", "-16", "-19", "-15"], "a": 3}, {"q": "What is 14 + 8?", "choices": ["26", "24", "22", "27"], "a": 2}, {"q": "What is 7 + 18?", "choices": ["25", "29", "27", "28"], "a": 0}, {"q": "What is 2 + 17?", "choices": ["15", "20", "19", "24"], "a": 2}, {"q": "What is 9 - 7?", "choices": ["5", "1", "-1", "2"], "a": 3}, {"q": "What is 18 - 18?", "choices": ["1", "-2", "0", "-3"], "a": 2}, {"q": "What is 10 - 3?", "choices": ["3", "10", "11", "7"], "a": 3}, {"q": "What is 11 + 20?", "choices": ["31", "27", "36", "29"], "a": 0}, {"q": "What is 9 - 12?", "choices": ["2", "1", "-3", "-6"], "a": 2}, {"q": "What is 1 + 16?", "choices": ["17", "16", "14", "22"], "a": 0}, {"q": "What is 19 + 4?", "choices": ["24", "27", "23", "28"], "a": 2}, {"q": "What is 11 + 18?", "choices": ["31", "25", "29", "26"], "a": 2}, {"q": "What is 12 - 15?", "choices": ["-2", "-3", "2", "-7"], "a": 1}, {"q": "What is 15 - 9?", "choices": ["5", "2", "6", "11"], "a": 2}, {"q": "What is 14 - 9?", "choices": ["10", "8", "5", "1"], "a": 2}, {"q": "What is 16 + 5?", "choices": ["24", "20", "21", "26"], "a": 2}, {"q": "What is 7 + 18?", "choices": ["21", "27", "23", "25"], "a": 3}, {"q": "What is 3 - 13?", "choices": ["-8", "-7", "-10", "-13"], "a": 2}, {"q": "What is 5 + 2?", "choices": ["7", "9", "10", "5"], "a": 0}, {"q": "What is 13 + 9?", "choices": ["27", "22", "25", "19"], "a": 1}, {"q": "What is 7 + 14?", "choices": ["23", "22", "25", "21"], "a": 3}, {"q": "What is 17 + 3?", "choices": ["25", "20", "23", "16"], "a": 1}, {"q": "What is 1 + 5?", "choices": ["7", "6", "11", "8"], "a": 1}, {"q": "What is 15 + 11?", "choices": ["29", "24", "27", "26"], "a": 3}, {"q": "What is 17 - 1?", "choices": ["13", "12", "15", "16"], "a": 3}, {"q": "What is 17 + 15?", "choices": ["33", "35", "29", "32"], "a": 3}, {"q": "What is 6 - 15?", "choices": ["-12", "-4", "-8", "-9"], "a": 3}, {"q": "What is 14 + 17?", "choices": ["35", "29", "27", "31"], "a": 3}, {"q": "What is 14 - 2?", "choices": ["12", "14", "16", "17"], "a": 0}, {"q": "What is 17 + 14?", "choices": ["28", "32", "30", "31"], "a": 3}, {"q": "What is 4 - 10?", "choices": ["-7", "-4", "-1", "-6"], "a": 3}, {"q": "What is 2 + 14?", "choices": ["21", "16", "17", "14"], "a": 1}, {"q": "What is 6 + 7?", "choices": ["17", "11", "13", "16"], "a": 2}, {"q": "What is 13 + 10?", "choices": ["24", "28", "23", "25"], "a": 2}, {"q": "What is 6 - 2?", "choices": ["6", "4", "2", "3"], "a": 1}, {"q": "What is 20 - 1?", "choices": ["15", "24", "19", "16"], "a": 2}, {"q": "What is 2 + 1?", "choices": ["2", "0", "6", "3"], "a": 3}, {"q": "What is 16 + 9?", "choices": ["24", "25", "27", "30"], "a": 1}, {"q": "What is 10 + 7?", "choices": ["17", "13", "20", "16"], "a": 0}, {"q": "What is 1 + 13?", "choices": ["12", "15", "14", "19"], "a": 2}, {"q": "What is 4 - 3?", "choices": ["3", "1", "6", "0"], "a": 1}, {"q": "What is 17 - 20?", "choices": ["-3", "0", "1", "-4"], "a": 0}, {"q": "What is 6 + 3?", "choices": ["9", "11", "12", "13"], "a": 0}, {"q": "What is 18 - 16?", "choices": ["-1", "6", "3", "2"], "a": 3}, {"q": "What is 14 - 5?", "choices": ["9", "10", "7", "12"], "a": 0}, {"q": "What is 17 - 2?", "choices": ["16", "15", "20", "14"], "a": 1}, {"q": "What is 15 - 16?", "choices": ["0", "3", "4", "-1"], "a": 3}, {"q": "What is 3 + 13?", "choices": ["16", "17", "15", "20"], "a": 0}, {"q": "What is 5 + 16?", "choices": ["24", "26", "22", "21"], "a": 3}, {"q": "What is 3 + 20?", "choices": ["24", "23", "27", "21"], "a": 1}, {"q": "What is 19 + 14?", "choices": ["29", "37", "33", "36"], "a": 2}, {"q": "What is 5 - 10?", "choices": ["0", "-9", "-7", "-5"], "a": 3}, {"q": "What is 11 + 7?", "choices": ["22", "15", "14", "18"], "a": 3}, {"q": "What is 11 + 13?", "choices": ["27", "26", "24", "22"], "a": 2}, {"q": "What is 19 + 5?", "choices": ["22", "27", "26", "24"], "a": 3}, {"q": "What is 18 + 9?", "choices": ["30", "23", "27", "31"], "a": 2}, {"q": "What is 12 - 19?", "choices": ["-7", "-4", "-11", "-3"], "a": 0}, {"q": "What is 18 - 12?", "choices": ["10", "8", "9", "6"], "a": 3}, {"q": "What is 10 + 15?", "choices": ["28", "25", "27", "21"], "a": 1}, {"q": "What is 7 + 2?", "choices": ["13", "5", "14", "9"], "a": 3}, {"q": "What is 15 + 12?", "choices": ["28", "26", "27", "31"], "a": 2}, {"q": "What is 16 - 8?", "choices": ["7", "10", "8", "5"], "a": 2}, {"q": "What is 2 + 1?", "choices": ["-1", "4", "0", "3"], "a": 3}, {"q": "What is 1 + 6?", "choices": ["7", "4", "8", "12"], "a": 0}, {"q": "What is 17 + 20?", "choices": ["37", "36", "40", "41"], "a": 0}, {"q": "What is 4 + 9?", "choices": ["18", "13", "9", "10"], "a": 1}, {"q": "What is 7 - 2?", "choices": ["6", "5", "8", "7"], "a": 1}, {"q": "What is 3 + 6?", "choices": ["9", "12", "7", "13"], "a": 0}, {"q": "What is 15 + 14?", "choices": ["26", "28", "34", "29"], "a": 3}, {"q": "What is 19 + 9?", "choices": ["32", "26", "27", "28"], "a": 3}, {"q": "What is 5 + 13?", "choices": ["20", "22", "16", "18"], "a": 3}, {"q": "What is 17 - 4?", "choices": ["16", "13", "9", "10"], "a": 1}, {"q": "What is 4 - 17?", "choices": ["-9", "-17", "-13", "-8"], "a": 2}, {"q": "What is 19 - 8?", "choices": ["11", "14", "15", "9"], "a": 0}, {"q": "What is 18 - 4?", "choices": ["19", "16", "12", "14"], "a": 3}, {"q": "What is 16 - 9?", "choices": ["4", "10", "8", "7"], "a": 3}, {"q": "What is 1 + 11?", "choices": ["14", "8", "10", "12"], "a": 3}, {"q": "What is 20 - 7?", "choices": ["13", "15", "12", "14"], "a": 0}, {"q": "What is 1 - 7?", "choices": ["-2", "-3", "-6", "-4"], "a": 2}, {"q": "What is 10 + 7?", "choices": ["16", "17", "15", "14"], "a": 1}];
const SARCASM = ["Wow. A functioning brain cell. In THIS economy?", "Correct. Someone call Oxford \u2014 you\u2019ve arrived.", "Absolutely disgusting levels of competence.", "Look at you\u2026 using knowledge like a weapon.", "Correct. The bar was on the floor, but you still cleared it.", "Correct. Your GCSEs have finally paid off.", "That\u2019s correct. Enjoy this brief moment of power.", "Correct. You\u2019re legally allowed to be smug for 5 seconds.", "Correct. The sock gods are\u2026 mildly impressed.", "Right answer. You may now commit theft with confidence.", "Correct. Intelligence detected. Cancel Christmas.", "Correct. That was almost suspiciously competent.", "Correct. Congrats \u2014 you\u2019ve unlocked CHAOS.", "Correct. Your victim should be very, very afraid.", "Correct. Now go ruin someone\u2019s evening."];

const STATE_KEY = "sod_state_full_v27_trivia_score";

let state = loadState();
initScores();

// Elements
const splash = document.getElementById("splash");
const wheelScreen = document.getElementById("wheelScreen");
const turnScreen = document.getElementById("turnScreen");

const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");

const spinBtn = document.getElementById("spinBtn");
const toTurnsBtn = document.getElementById("toTurnsBtn");
const wheelStatus = document.getElementById("wheelStatus");
const wheelHint = document.getElementById("wheelHint");

const pickTurnBtn = document.getElementById("pickTurnBtn");
const resetTurnsBtn = document.getElementById("resetTurnsBtn");
const turnInfo = document.getElementById("turnInfo");
const turnRemaining = document.getElementById("turnRemaining");

const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlaySub = document.getElementById("overlaySub");
const overlayText = document.getElementById("overlayText");
const rollBtn = document.getElementById("rollBtn");
const endTurnBtn = document.getElementById("endTurnBtn");

const triviaBox = document.getElementById("triviaBox");
const triviaQ = document.getElementById("triviaQ");
const triviaTimer = document.getElementById("triviaTimer");
const triviaChoices = document.getElementById("triviaChoices");

const postTrivia = document.getElementById("postTrivia");
const postTriviaMsg = document.getElementById("postTriviaMsg");
const postTriviaContinue = document.getElementById("postTriviaContinue");

const drawer = document.getElementById("drawer");
const cogBtn = document.getElementById("cogBtn");
const playerInput = document.getElementById("playerInput");
const addPlayerBtn = document.getElementById("addPlayerBtn");
const playerTags = document.getElementById("playerTags");
const resetGameBtn = document.getElementById("resetGameBtn");

// Wheel animation state
let wheelAngle = 0;
let isSpinning = false;
let highlightIndex = -1;
let lastTickIndex = -1;

// Timers
let typeTimer = null;
let triviaInterval = null;

// ---------- State ----------
function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
    if (s && Array.isArray(s.players) && s.players.length) return normalize(s);
  } catch (e) {}
  return normalize({
    players: [...DEFAULT_PLAYERS],
    wheelPool: [...DEFAULT_PLAYERS],
    stage: "wheel",          // wheel | turns
    turnPool: [],
    currentPlayer: null,
    lastDice: null,
    stealUnlocked: false,
    triviaPassed: false,
    pendingRoll: null,
    pendingAction: null,
    scores: {},
    pools: {
      sock: [],
      contender: [],
      turn: [],
      sarcasm: [],
      adultTrivia: [],
      kidsTrivia: []
    }
  });
}

function normalize(s) {
  s.players = Array.isArray(s.players) && s.players.length ? s.players : [...DEFAULT_PLAYERS];
  s.wheelPool = Array.isArray(s.wheelPool) ? s.wheelPool : [...s.players];
  s.stage = (s.stage === "wheel" || s.stage === "turns") ? s.stage : "wheel";
  s.turnPool = Array.isArray(s.turnPool) ? s.turnPool : [];
  s.currentPlayer = s.currentPlayer || null;
  s.lastDice = s.lastDice || null;
  s.stealUnlocked = !!s.stealUnlocked;
  s.triviaPassed = !!s.triviaPassed;
  s.pendingRoll = s.pendingRoll || null;
  s.pendingAction = s.pendingAction || null;
  if(!s.scores) s.scores = {};
  if (!s.pools) s.pools = { sock: [], contender: [], turn: [], sarcasm: [], adultTrivia: [], kidsTrivia: [] };
  return s;
}

// ---------- Utilities ----------
function showScreen(which) {
  splash.classList.toggle("active", which === "splash");
  wheelScreen.classList.toggle("active", which === "wheel");
  turnScreen.classList.toggle("active", which === "turns");
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function nextUnique(poolKey, source) {
  if (!state.pools[poolKey] || state.pools[poolKey].length === 0) {
    state.pools[poolKey] = shuffle(source.map((_, i) => i));
  }
  const idx = state.pools[poolKey].pop();
  saveState();
  return source[idx];
}


function initScores(){
  if(!state.scores) state.scores = {};
  state.players.forEach(p=>{
    if(!state.scores[p]) state.scores[p] = { total:0, correct:0, wrong:0, steals:0, chaos:0, peeks:0, shields:0 };
  });
  saveState();
}
function addActionScore(who, roll){
  initScores();
  if(roll===1 || roll===2) state.scores[who].peeks += 1;
  if(roll===3 || roll===5){ state.scores[who].steals += 1; state.scores[who].total += 2; }
  if(roll===4){ state.scores[who].chaos += 1; state.scores[who].total += 1; }
  if(roll===6) state.scores[who].shields += 1;
  saveState();
}
function addTriviaScore(who, ok, remaining){
  initScores();
  if(ok){
    const bonus = Math.max(0, Math.floor(remaining/5)); // 0-3
    const pts = 1 + bonus; // 1-4
    state.scores[who].total += pts;
    state.scores[who].correct += 1;
  } else {
    state.scores[who].total -= 1;
    state.scores[who].wrong += 1;
  }
  saveState();
}
function scoreTableText(){
  initScores();
  const rows = state.players.map(p=>({p, ...state.scores[p]}));
  rows.sort((a,b)=>(b.total-a.total)||(b.correct-a.correct));
  let out="SCOREBOARD\n";
  rows.forEach((r,i)=>{
    const crown = i===0 ? " 👑" : "";
    out += `${r.p}${crown}: ${r.total} (✔${r.correct}/✖${r.wrong})\n`;
  });
  out += "\nCorrect: +1 to +4 (faster = more). Wrong/timeout: -1.";
  return out.trim();
}
function playSound(name) {
  try {
    const a = new Audio("sounds/" + name + ".wav");
    a.volume = 0.9;
    a.play().catch(() => {});
  } catch (e) {}
}

// Slower typewriter with random pauses
function typeText(el, text) {
  if (typeTimer) clearTimeout(typeTimer);
  el.innerHTML = "";
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  let i = 0;

  function step() {
    el.textContent = text.slice(0, i + 1);
    el.appendChild(cursor);
    i++;
    if (i < text.length) {
      let delay = 180; // snappier typewriter (~5-6 chars/sec)
      if (Math.random() < 0.10) delay += 350 + Math.random() * 650;
      typeTimer = setTimeout(step, delay);
    }
  }
  step();
}

// ---------- Wheel Drawing ----------
function drawWheel() {
  const names = state.wheelPool;
  const n = Math.max(names.length, 1);
  const w = canvas.width, h = canvas.height;
  const cx = w / 2, cy = h / 2;
  const r = Math.min(cx, cy) - 10;

  ctx.clearRect(0, 0, w, h);

  // outer ring
  ctx.beginPath();
  ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,.10)";
  ctx.lineWidth = 18;
  ctx.stroke();

  const step = (Math.PI * 2) / n;

  // pointer angle is at top (-90deg)
  const pointerAngle = -Math.PI / 2;
  let rel = (pointerAngle - wheelAngle) % (Math.PI * 2);
  if (rel < 0) rel += Math.PI * 2;
  highlightIndex = Math.floor(rel / step);

  for (let i = 0; i < n; i++) {
    const a0 = wheelAngle + i * step;
    const a1 = a0 + step;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();

    const base = (i % 2 === 0) ? "#15151b" : "#101016";
    ctx.fillStyle = (i === highlightIndex) ? "#2a2a33" : base;
    ctx.fill();

    ctx.strokeStyle = (i === highlightIndex) ? "rgba(255,77,77,.75)" : "rgba(255,255,255,.10)";
    ctx.lineWidth = (i === highlightIndex) ? 5 : 2;
    ctx.stroke();

    // label
    const mid = (a0 + a1) / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(mid);
    ctx.textAlign = "right";
    ctx.fillStyle = (i === highlightIndex) ? "rgba(255,255,255,.98)" : "rgba(255,255,255,.86)";
    ctx.font = (i === highlightIndex) ? "900 36px system-ui" : "800 32px system-ui";
    ctx.fillText(names[i] || "", r - 18, 12);
    ctx.restore();
  }
}

// ---------- Overlay ----------
function showOverlay(title, sub, text, mode) {
  overlay.classList.add("show");
  overlayTitle.textContent = title;
  overlaySub.textContent = sub;

  // reset sections
  postTrivia.classList.remove("show");
  triviaBox.classList.remove("show");
  triviaChoices.innerHTML = "";
  clearInterval(triviaInterval);
  triviaInterval = null;

  endTurnBtn.classList.remove("pulse-endturn");
  endTurnBtn.style.display = "block";

  rollBtn.style.display = (mode === "turn") ? "block" : "none";

  typeText(overlayText, text);
}

function hideOverlay() {
  overlay.classList.remove("show");
}

// ---------- Wheel Spin ----------
function spinWheel() {
  if (isSpinning) return;
  if (state.stage !== "wheel") return;
  const names = state.wheelPool;
  if (!names.length) {
    wheelStatus.textContent = "Wheel empty. Hit Next Stage.";
    return;
  }
  isSpinning = true;
  spinBtn.disabled = true;
  wheelStatus.textContent = "Spinning…";

  const n = names.length;
  const step = (Math.PI * 2) / n;
  const winnerIndex = Math.floor(Math.random() * n);

  const pointerAngle = -Math.PI / 2;
  const desired = pointerAngle - (winnerIndex + 0.5) * step;

  // Always high energy: 8–11 full rotations
  const fullRotations = 8 + Math.floor(Math.random() * 4);
  const start = wheelAngle;
  const target = desired + fullRotations * Math.PI * 2 + (Math.random() * step * 0.2);

  const duration = 2800;
  const startTime = performance.now();
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

  function frame(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const e = easeOutCubic(t);
    wheelAngle = start + (target - start) * e;
    drawWheel();

    // tick sound on segment changes
    if (highlightIndex !== lastTickIndex) {
      lastTickIndex = highlightIndex;
      playSound("wheel-click");
    }

    if (t < 1) requestAnimationFrame(frame);
    else {
      isSpinning = false;
      spinBtn.disabled = false;

      const winner = names[winnerIndex];
      state.wheelPool = names.filter((_, i) => i !== winnerIndex);
      saveState();

      const phrase = nextUnique("sock", SOCK_PHRASES);
      showOverlay("Sock Selection", "Keep them paired. Poker face ON.", winner + ": " + phrase, "sock");

      if (!state.wheelPool.length) {
        wheelStatus.textContent = "Wheel complete ✅";
        wheelHint.textContent = "Wheel empty → Next Stage unlocks.";
      } else {
        wheelStatus.textContent = "Selected: " + winner;
      }
      drawWheel();
    }
  }
  requestAnimationFrame(frame);
}

// ---------- Turn Picker ----------
function ensureTurnPool() {
  if (!state.turnPool || state.turnPool.length === 0) {
    state.turnPool = shuffle([...state.players]);
    saveState();
  }
}

function renderTurnRemaining() {
  turnRemaining.innerHTML = "";
  state.turnPool.forEach(n => {
    const d = document.createElement("div");
    d.className = "tagP";
    d.textContent = n;
    turnRemaining.appendChild(d);
  });
  turnInfo.textContent = nextUnique("contender", NEXT_CONTENDER);
}


function pickContender() {
  ensureTurnPool();
  if (!state.turnPool.length) {
    // Everyone has had a turn: show scoreboard
    showOverlay("GAME OVER", "All turns complete.", scoreTableText(), "turn");
    turnInfo.textContent = "Nobody left. Reset Turns.";
    return;
  }

  // Whizz through names like a roulette, then land on the chosen one.
  pickTurnBtn.disabled = true;
  resetTurnsBtn.disabled = true;

  const candidates = [...state.turnPool];
  const finalIdx = Math.floor(Math.random() * candidates.length);
  const finalName = candidates[finalIdx];

  let spins = 0;
  const minSpins = 24 + Math.floor(Math.random() * 10); // 24-33 ticks
  const startDelay = 50;
  const endDelay = 160;
  const totalTicks = minSpins;

  function tickDelay(t) {
    // ease-out delay ramp
    const p = Math.min(1, t / (totalTicks - 1));
    return startDelay + (endDelay - startDelay) * (p * p);
  }

  let i = Math.floor(Math.random() * candidates.length);

  function tick() {
    // show current "highlight" name in the UI as it whizzes
    const name = candidates[i % candidates.length];
    turnInfo.textContent = "Selecting… " + name;
    playSound("wheel-click");
    i++;
    spins++;

    if (spins < totalTicks) {
      setTimeout(tick, tickDelay(spins));
      return;
    }

    // land
    state.turnPool = state.turnPool.filter(n => n !== finalName);
    state.currentPlayer = finalName;
    state.lastDice = null;
    state.stealUnlocked = false;
  state.triviaPassed = false;
  state.pendingRoll = null;
  state.pendingAction = null;
    saveState();

    renderTurnRemaining();

    const phrase = nextUnique("turn", TURN_PHRASES);
    showOverlay("The Dice Decides", "Roll the dice. Obey the outcome.", finalName + ": " + phrase, "turn");

    pickTurnBtn.disabled = false;
    resetTurnsBtn.disabled = false;
  }

  tick();
}


// ---------- Dice + Actions ----------
function rollDice() {
  if (!state.currentPlayer) return;
  if (state.lastDice) return; // no rerolls

  playSound("dice-roll");
  const n = 1 + Math.floor(Math.random() * 6);
  state.lastDice = n;

  const who = state.currentPlayer;

  let outcome = "";
  if (n === 1) outcome = who + ": PEEK (THEIRS) — sneak a peek at ONE other player’s socks. No touching.";
  if (n === 2) outcome = who + ": PEEK (YOURS) — peek at your own socks. One quick look, poker face back on.";
  if (n === 3) outcome = who + ": STEAL — force a sock exchange with any one player. The dice made you do it.";
  if (n === 4) outcome = who + ": CHAOS CARD — draw a physical Chaos Card and unleash it (this turn only).";
  if (n === 5) outcome = who + ": STEAL (SPICY) — yes, again. Choose a victim. Commit the crime.";
  if (n === 6) outcome = who + ": SHIELD — immune to ONE steal attempt this round. Announce it like a superhero.";

  state.pendingRoll = n;
  state.pendingAction = outcome;
  state.triviaPassed = false;
  saveState();

  rollBtn.style.display = "none";
  typeText(overlayText, outcome + "\n\nTRIVIA GATE: Answer correctly to proceed.");
  startTrivia(who);
}


rollBtn.addEventListener("click", rollDice);

// ---------- Buttons ----------
spinBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  spinWheel();
});

toTurnsBtn.addEventListener("click", () => {
  if (state.wheelPool.length) {
    wheelStatus.textContent = "Wheel not empty yet 👀";
    return;
  }
  state.stage = "turns";
  saveState();
  showScreen("turns");
  renderTurnRemaining();
});

pickTurnBtn.addEventListener("click", pickContender);

resetTurnsBtn.addEventListener("click", () => {
  state.turnPool = [];
  state.currentPlayer = null;
  state.lastDice = null;
  state.stealUnlocked = false;
  state.triviaPassed = false;
  state.pendingRoll = null;
  state.pendingAction = null;
  saveState();
  renderTurnRemaining();
});

// Tap anywhere on splash to start
document.addEventListener("click", () => {
  if (splash.classList.contains("active")) {
    showScreen("wheel");
    drawWheel();
  }
});

// ---------- Config Drawer ----------
function renderPlayers() {
  playerTags.innerHTML = "";
  state.players.forEach(p => {
    const t = document.createElement("div");
    t.className = "tagP";
    t.textContent = p;
    t.addEventListener("click", () => {
      state.players = state.players.filter(x => x !== p);
      state.wheelPool = state.wheelPool.filter(x => x !== p);
      state.turnPool = state.turnPool.filter(x => x !== p);
      if (state.currentPlayer === p) state.currentPlayer = null;
      saveState();
      renderPlayers();
      drawWheel();
      renderTurnRemaining();
    });
    playerTags.appendChild(t);
  });
}

addPlayerBtn.addEventListener("click", () => {
  const name = (playerInput.value || "").trim();
  if (!name) return;
  if (!state.players.includes(name)) {
    state.players.push(name);
    if (state.stage === "wheel") state.wheelPool.push(name);
    saveState();
  }
  playerInput.value = "";
  renderPlayers();
  drawWheel();
  renderTurnRemaining();
});

resetGameBtn.addEventListener("click", () => {
  localStorage.removeItem(STATE_KEY);
  state = loadState();
  wheelAngle = 0;
  lastTickIndex = -1;
  drawer.classList.remove("show");
  hideOverlay();
  showScreen("splash");
  renderPlayers();
  drawWheel();
  renderTurnRemaining();
});

cogBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  drawer.classList.toggle("show");
  renderPlayers();
});

document.addEventListener("click", (e) => {
  if (!drawer.classList.contains("show")) return;
  if (drawer.contains(e.target) || e.target === cogBtn) return;
  drawer.classList.remove("show");
});

// ---------- Boot ----------
(function boot() {
  // keep splash first always
  showScreen("splash");
  renderPlayers();
  drawWheel();
  if (state.stage === "turns") renderTurnRemaining();
})();
