var age = prompt("Age", 20);
 
// Write your code below

var legalVoting = age >= 18;
console.log(`${legalVoting}, `, legalVoting ? `legitimate vote.`: `illegitimate vote.`);
