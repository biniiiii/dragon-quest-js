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
        text:"You are back in the town square. Where do you want to go? Go and defeat the dragon bru",
    "button text":["Go to store", "Go to cave", "Fight dragon"],
"button functions":[goStore, goCave, fightDragon]
    },
{name:"store",
    text:"You enter the store.Shop anything you want 🛍",
    "button text":["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go back to town"],
    "button functions":[buyHealth, buyWeapon, goTown]
},
{name:"cave",
    text:"You enter the cave.YOu see a monster. 👹",
    "button text":["Fight Slime", "flight beast","Go back to town"],
    "button functions":[fightSlime,fightBeast, goTown]
},
{name:"fight",
    text:"You are fighting a mosnter 🗡",
    "button text":["Attack", "dodge","Run"],
    "button functions":[attack,dodge, goTown]
},
{name:"kill monster",
    text:"The moster screams 😱 arghhh! as it dies . You gain experience point and find gold 🍻",
    "button text":["go back to town", "go back to town","go back to town"],
    "button functions":[goTown,goTown, easteregg]  //randomly adding one easter egg on the buttons users may get lucky if they find this lol
},
{name:"lose",
    text:"You die noobie 😕",
    "button text":["Replay?", "Replay?","Replay?"],
    "button functions":[restart,restart, restart]
},
{name:"win",
    text:"Omg gurl u won u defeted the dragon tuff gurl ",
    "button text":["Replay?", "Replay?","Replay?"],
    "button functions":[restart,restart, restart]
},
{name:"easter egg ",
    text:"You found a secret game. 🤫 pick the number above if it matches with one of the random numbers above then u win automatically",
    "button text":["2", "8","go to town"],
    "button functions":[pickTwo,pickEight, goTown]
},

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
const monsters=[{name:"slime",
    level:2,
    health:15},
    {name:"fanged beast",
        level:8,
        health:60},
    {name:"dragon",
        level:20,
        health:300}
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
    monsterStats.style.display='none';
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
    text.innerText="Health has been added check above bruski 😉"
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
        text.innerText = 'You bought a ' + newWeapon + ' for 30 gold.';
        inventory.push(newWeapon);//pushes new weapon in the initialized array
        text.innerText+= "In your inventory you have  \n :" + inventory ;
    }
    else{
        text.innerText = 'You do not have enough gold to buy a weapon bru';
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

function fightSlime(){
    fighting=0;
    goFight();
}
function fightBeast(){
    fighting=1;
    goFight();
}
function fightDragon(){
    fighting=2;
    goFight();
}
function attack(){
    text.innerText= "The " + monsters[fighting].name + " attacks";
    text.innerText+= "\nYou attack it with your" + weapons[currentWeapon].name + ".";

    if (isMonsterhit()){
      health-= getMonsterAttackValue(monsters[fighting].level); //to fight the monster acc to its level
    }
    else {
        text.innerText+= "\nyou miss bru";
    }

    monsterHealth-= weapons[currentWeapon].power + Math.floor(Math.random()*xp)+1;
    healthText.innerText=health;
    monsterHealthText.innerText=monsterHealth;
    if(health<=0){
        lose();
    }
    else if (monsterHealth<=0){
        if (fighting==2){
            winGame();
        }
        else{
            defeatMonster();  //i(fighting==2? winGame():defeatMOnster(); simplifying
        };

    }

    if (Math.random()<=.1  && inventory.length !=1){  //cant break ur  only weapon so we added and 
        text.innerText += "Your" +inventory.pop()+ "breaks.";
        currentWeapon--;
    }
    else{

    }
}
function goFight(){
    update(locations[3]);
    monsterHealth=monsters[fighting].health;
    //the display of monsterstats was hidden in html we gonna show that 
    monsterStats.style.display="block";
    monsterNameText.innerText=monsters[fighting].name;
    monsterHealthText.innerText=monsterHealth;
}
function dodge() {
    text.innerText = `You dodge the attack from the ${monsters[fighting].name}.`;
}
function defeatMonster(){
    gold+= Math.floor(monsters[fighting].level *6.7);
    xp+= monsters[fighting].level;
    goldText.innerText=gold;
    xpText.innerText=xp;
    update(locations[4]);

}
function lose(){
    update(locations[5]);
}
function winGame(){
update(locations[6]);
}
function restart(){
    xp=0;
    health=100;
    gold=50;
    currentWeapon=0;
    inventory=['stick'];
    goldText.innerText = gold; 
    healthText.innerText = health;
    xpText.innerText=xp;
    goTown();
}
function getMonsterAttackValue(level){
    let hit=(level*5)-(Math.floor(Math.random()*xp));
    console.log(hit);
    return hit;
}
function isMonsterhit(){
    return Math.random()> .2 || health <20; //if either one true it returns true
      //20 oercent of time it is hit and 80 percent it is miss 
    //math .random gives value between 0 and 1 and .2 says that 20 percent of time it will be .2 or less 80 percent of time it will be above that 
}
function easteregg(){
    update(locations[7])
}
function pickEight(){
pick(8);
}
function pickTwo(){
pick(2);
}
function pick(no){
    let numbers=[];
    while(numbers.length<10){   //testing the while loop
        numbers.push(Math.floor(Math.random()*11))
    }

    text.innerText= "You picked \n" + no + " \n .here are some random numbers:\n"

    //just randomly learning for loop 
    for(let i=0;i<10;i++){
        text.innerText+= numbers[i] + "\n";

    }

    //if statements
    if (numbers.indexOf(no) != -1){
        text.innerText += "Right! You win 20 gold!"
        gold+= 20;
        goldText.innerText=gold;
    }
    else{
        text.innerText += "Wrong! You lose 10 health!"
        health+= 20;
        healthText.innerText=health;
        if (health<=0){
            lose();
        }
    }
}

