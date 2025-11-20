var btn = document.querySelector('button');
var iplTeams =[
  {
    "team": "MI",
    "primary_color": "Blue",
    "secondary_color": "Gold"
  },
  {
    "team": "CSK",
    "primary_color": "Yellow",
    "secondary_color": "Blue"
  },
  {
    "team": "RCB",
    "primary_color": "Red",
    "secondary_color": "Black"
  },
  {
    "team": "KKR",
    "primary_color": "Purple",
    "secondary_color": "Gold"
  },
  {
    "team": "DC",
    "primary_color": "Blue",
    "secondary_color": "Red"
  },
  {
    "team": "SRH",
    "primary_color": "Orange",
    "secondary_color": "Black"
  },
  {
    "team": "RR",
    "primary_color": "Pink",
    "secondary_color": "Blue"
  },
  {
    "team": "PBKS",
    "primary_color": "Red",
    "secondary_color": "Silver"
  },
  {
    "team": "LSG",
    "primary_color": "Light Blue",
    "secondary_color": "Orange"
  },
  {
    "team": "GT",
    "primary_color": "Dark Blue",
    "secondary_color": "Gold"
  }
]

btn.addEventListener('click', function(){
    var num = Math.floor(Math.random()*10);
    var h1 = document.querySelector('h1');
    var inner = document.querySelector('div');
    var outer = document.querySelector('main');
    h1.innerHTML = `${iplTeams[num].team}`
    outer.style.backgroundColor = iplTeams[num].secondary_color;
    inner.style.backgroundColor = iplTeams[num].primary_color;
})