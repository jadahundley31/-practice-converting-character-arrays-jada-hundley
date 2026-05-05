/* 
Task 1: Decode the Following Reversed Messages
Use .split(''), reverse.(‘’) and .join('') to convert messages between strings and
arrays dynamically. Then log the messages.
*/ 

let messageOne = "!yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let reversedMsgOne = messageOne.split("").reverse("").join("");
console.log(reversedMsgOne);

let messageTwo = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let reversedMsgTwo = messageTwo.split("").reverse("").join("");
console.log(reversedMsgTwo);

let messageThree = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI.lanoisseforp a ekil leef ot evah t'nod uoY";
let reversedMsgThree = messageThree.split("").reverse("").join("");
console.log(reversedMsgThree);

let messageFour = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let reversedMsgFour = messageFour.split("").reverse("").join("");
console.log(reversedMsgFour);

/* 
Task 2: Write your own reverse messages
*/

let personalMessage = "You got this! Whatever you do, don't give up. You made it this far and you're doing a wonderful job."
let reversePersonalMsg = personalMessage.split("").reverse("").join("");
console.log(reversePersonalMsg);