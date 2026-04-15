// ---------------- PLAYERS (100) ----------------
let players = [
"Virat Kohli","Rohit Sharma","MS Dhoni","KL Rahul","Rishabh Pant","Shubman Gill","Hardik Pandya","Jasprit Bumrah","Rashid Khan","David Warner",
"AB de Villiers","Chris Gayle","Steve Smith","Kane Williamson","Andre Russell","Ben Stokes","Glenn Maxwell","Jos Buttler","Faf du Plessis","Suryakumar Yadav",
"Ruturaj Gaikwad","Yashasvi Jaiswal","Tilak Varma","Shreyas Iyer","Ishan Kishan","Sanju Samson","Prithvi Shaw","Mayank Agarwal","Rahul Tripathi","Devdutt Padikkal",
"Axar Patel","Ravindra Jadeja","Washington Sundar","Kuldeep Yadav","Yuzvendra Chahal","Bhuvneshwar Kumar","Mohammed Shami","Arshdeep Singh","Deepak Chahar","Harshal Patel",
"Trent Boult","Pat Cummins","Mitchell Starc","Lockie Ferguson","Kagiso Rabada","Anrich Nortje","Ravi Bishnoi","Varun Chakravarthy","Noor Ahmad","Adam Zampa",
"Quinton de Kock","Nicholas Pooran","Heinrich Klaasen","Dinesh Karthik","Wriddhiman Saha","Phil Salt","Jonny Bairstow","Rahmanullah Gurbaz","Jitesh Sharma","KS Bharat",
"Marcus Stoinis","Jason Holder","Dwayne Bravo","Sam Curran","Mitchell Marsh","Moeen Ali","James Neesham","Daniel Sams","Liam Livingstone","Rahul Tewatia",
"Shardul Thakur","Prasidh Krishna","Avesh Khan","T Natarajan","Umesh Yadav","Mohsin Khan","Sandeep Sharma","Mukesh Kumar","Akash Deep","Deepak Hooda",
"Harry Brook","Devon Conway","Jason Roy","Alex Hales","Shimron Hetmyer","Tim David","Rilee Rossouw","David Miller","Ben Duckett","Mayank Yadav",
"Rinku Singh","Umran Malik","Sai Sudharsan","Venkatesh Iyer","Nitish Rana","Ajinkya Rahane","Karun Nair","Manish Pandey","Riyan Parag","Shivam Dube"
];

// ---------------- TEAMS ----------------
let teams = {
MI:120,
CSK:120,
RCB:120,
GT:120,
RR:120,
DC:120
};

let currentTeam = "MI";
let index = 0;
let currentPlayer = "";
let currentBid = 1;

// ---------------- PLAYER CARD ----------------
function showCard(name){

let rating = 70 + Math.floor(Math.random()*30);

let roleType = index % 4;

let stats = "";

if(roleType==0){
stats = "Role: Batsman<br>Runs: "+(1000+index*12)+"<br>SR: "+(120+index%35);
}
else if(roleType==1){
stats = "Role: Bowler<br>Wickets: "+(40+index)+"<br>Economy: "+(6+index%4);
}
else if(roleType==2){
stats = "Role: All-Rounder<br>Runs: "+(500+index)+"<br>Wickets: "+(20+index);
}
else{
stats = "Role: Wicketkeeper<br>Dismissals: "+(30+index);
}

document.getElementById("playerCard").innerHTML =
`
<h3>${name}</h3>
<b>⭐ Rating: ${rating}/100</b>
<br><br>
${stats}
<br><br>
Base Price: ₹1 Cr
`;
}

// ---------------- NEXT PLAYER ----------------
function nextPlayer(){

if(index >= players.length){
alert("Auction Finished");
return;
}

currentPlayer = players[index];
showCard(currentPlayer);

index++;
currentBid = 1;
}

// ---------------- BID ----------------
function placeBid(){

let bid = parseFloat(document.getElementById("bidInput").value);

if(!bid){
alert("Enter bid");
return;
}

currentBid += bid;

alert("Current Bid: ₹"+currentBid+" Cr");
}

// ---------------- BUY ----------------
function buyPlayer(){

if(teams[currentTeam] < currentBid){
alert("Not enough budget");
return;
}

teams[currentTeam] -= currentBid;

alert(currentPlayer+" sold to "+currentTeam);

updateUI();
}

// ---------------- UI ----------------
function updateUI(){

document.getElementById("teamName").innerText = currentTeam;
document.getElementById("budget").innerText = "₹"+teams[currentTeam]+" Cr";

document.getElementById("MI").innerText = "MI ₹"+teams.MI;
document.getElementById("CSK").innerText = "CSK ₹"+teams.CSK;
document.getElementById("RCB").innerText = "RCB ₹"+teams.RCB;
document.getElementById("GT").innerText = "GT ₹"+teams.GT;
document.getElementById("RR").innerText = "RR ₹"+teams.RR;
document.getElementById("DC").innerText = "DC ₹"+teams.DC;
}

// ---------------- SAVE / LOAD ----------------
function saveGame(){
localStorage.setItem("ipl", JSON.stringify({index,teams}));
}

function loadGame(){
let data = JSON.parse(localStorage.getItem("ipl"));

if(data){
index = data.index;
teams = data.teams;
updateUI();
}
}
