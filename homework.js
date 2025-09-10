// Write a function that removes the spaces from the string, then return the resultant string.

// Examples (Input -> Output):

// "8 j 8   mBliB8g  imjB8B8  jl  B" -> "8j8mBliB8gimjB8B8jlB"
// "8 8 Bi fk8h B 8 BB8B B B  B888 c hl8 BhB fd" -> "88Bifk8hB8BB8BBBB888chl8BhBfd"
// "8aaaaa dddd r     " -> "8aaaaaddddr"

function noSpace(x){
    return x.split(' ').join('');
}

console.log(noSpace("8 j 8   mBliB8g  imjB8B8  jl  B"));

// https://www.codewars.com/kata/57eae20f5500ad98e50002c5/train/javascript


// =========================================================================

// When provided with a number between 0-9, return it in words. Note that the input is guaranteed to be within the range of 0-9.

// Input: 1

// Output: "One".

// If your language supports it, try using a switch statement.

function switchItUp(number){
    switch(number){
        case 0:
            return "Zero";
        case 1: 
            return "One";
        case 2: 
            return "Two";
        case 3:
            return "Three";
        case 4:
            return "Four";
        case 5: 
            return "Five";
        case 6: 
            return "Six";
        case 7:
            return "Seven";
        case 8:
            return "Eight";
        case 9:
            return "Nine";
        default:
            return "Please enter a number between 0-9"; 
    }
}    

console.log(switchItUp(5));

// https://www.codewars.com/kata/5808dcb8f0ed42ae34000031/train/javascript


// =========================================================================

// Create a function that gives a personalized greeting. This function takes two parameters: name and owner.

// Use conditionals to return the proper message:

// case	return
// name equals owner	'Hello boss'
// otherwise	'Hello guest'

function greet (name, owner) {
    if (name === owner){
        return "Hello boss";
    } else {
        return " Hello guest";
    }
}

console.log(greet("Robert", "Robert"));

// https://www.codewars.com/kata/5772da22b89313a4d50012f7/train/javascript

