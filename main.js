
// Number One 
let fullName = prompt('Full Name');
let names = fullName.split(' ');
let initials = names[0][0] + '.' + names[1][0];
console.log(`Initials: ${initials}`);

// Number two
let sentence = prompt('Enter a sentence');
let word = prompt('Enter search word');

let index = sentence.indexOf(word);
console.log(`Index: ${index}`);

// Number Three
let firstName = prompt('First Name');
let lastName = prompt('Last Name');
let nameLength = firstName.length + lastName.length;
let username = firstName + lastName +  '_' +  nameLength;
console.log(`Username: ${username}`);