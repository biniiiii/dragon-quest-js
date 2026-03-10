let xp=0;
let health=100;
let gold=50;
let currentWeapon=0;
let fighting;
let monsterHealth;
let inventory=["stick"];
// later we can add to the array so make an array 
// let button1=document.querySelector("#button1");
// this is used to get any html file with its id 
// can create a variable with var let or const and cosnt dont change value

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterNameText = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");
const locations=[ //create an array of objects
    { 
        name:"town square", //can write "name" but on button text there is space in between so use ""
        text:"You are in the town square. Where do you want to go?",
    "button text":["Go to store", "Go to cave", "Fight dragon"],
"button functions":[goStore, goCave, fightDragon]
    },
{name:"store",
    text:"You enter the store.",
    "button text":["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go back to town"],
    "button functions":[buyHealth, buyWeapon, goTown]
},
{name:"cave",
    text:"You enter the cave.YOu see a monster.",
    "button text":["Fight monster", "flight beast","Go back to town"],
    "button functions":[fightSlime,fightBeast, goTown]
}
]
const weapons=[
    {name:"stick",
   power:10},
{name:"sword",
   power:20,
},
{name:"dagger",
   power:30},
   {name:"claw hammer",
   power:50}
]

button1.onclick =goStore; //if you click button 1 it goes to the fucntion gostore 
button2.onclick =goCave; 
button3.onclick =fightDragon; 
//function can be ran over and oiver agian
//function fxnname(){}

// function goStore(){    this prints it to the console but doesnt change the html
//     console.log('going to store')
// }
// function fightDragon(){
//     console.log('fighting dragon')
// }
// function goCave(){
//     console.log('going to cave')
// }
function update(location){
    button1.innerText = location["button text"][0]; //this is the first button text in the array
    button2.innerText = location["button text"][1];
    button3.innerText = location["button text"][2];
    text.innerText = location.text; //.text or ['text'] both can be used text is id for the big text box
    button1.onclick = location["button functions"][0]; //this is the first button function in the array
    button2.onclick = location["button functions"][1];
    button3.onclick = location["button functions"][2];
}
// function goTown(){
//     button1.innerText = 'Go to store';
//     button2.innerText = 'Go to cave';
//     button3.innerText = 'Fight dragon';
//     text.innerText = 'You are in the town square. Where do you want to go?'
//     button1.onclick = goStore;
//     button2.onclick = goCave;
//     button3.onclick = fightDragon;
// }
//when button 1 is clicked it goes to the function goStore then innertext changes the text on button for each button
// function goStore(){
//     button1.innerText = 'Buy 10 health (10 gold)';
//     button2.innerText = 'Buy weapon (30 gold)';
//     button3.innerText = 'Go back to town';
//     button1.onclick = buyHealth;
//     button2.onclick = buyWeapon;
//     button3.onclick = goTown;
//     text.innerText = 'You enter the store.';
// }
function goTown(){
    update(locations[0]);
}
function goStore(){
    update(locations[1]);
} 
function goCave(){
    update(locations[2]);
}
function buyHealth(){
if (gold>=10){
    gold-=10;
    health+=10;
    goldText.innerText = gold; //goldtext contains the gold value in the html file
    healthText.innerText = health;
}else{
    text.innerText = 'You do not have enough gold to buy health';
}

}
function buyWeapon(){
    if(currentWeapon< weapons.length - 1){ //index 4-1 so 0 1 2 3
    if (gold>=30){
        gold-=30;
        currentWeapon++; //was 0 and now 1 so index of weapon array is 1 so it shows swird instead of stick
        let newWeapon=weapons[currentWeapon].name;
        goldText.innerText = gold;
        text.innerText = 'You bought a ' + newWeapon + ' for 30 gold';
        inventory.push(newWeapon);//pushes new weapon in the initialized array
        text.innerText+= "In your inventory you have" + inventory;
    }
    else{
        text.innerText = 'You do not have enough gold to buy a weapon';
    }
}
else{
    text.innerText = 'You already got all weapons bruski ';
    button2.innertext="Sell weapon for 15 gold";
    button2.onclick=sellWeapon;
}
}
function sellWeapon(){
    if (inventory.length>1){
        gold+=15;
        goldText.innerText=gold;
        let currentWeapon=inventory.shift(); //works as a local variable also shift removes from front
        text.innerText="You sold a" + currentWeapon + ".";
        text.innerText += "In you inventory you have:" + inventory;
    }
    else{
        text.innerText="Don't sell ur only weapon bruski"
    }
}
function fightDragon(){
    
}

function fightSlime(){
    console.log('fighting slime');
}
function fightBeast(){
    console.log('fighting beast');
}
