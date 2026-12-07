'use strict';

process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString = '';
let currentLine = 0;

process.stdin.on('data', function(inputStdin) {
    inputString += inputStdin;
});

process.stdin.on('end', function() {
    inputString = inputString.split('\n');

    main();
});

function readLine() {
    return inputString[currentLine++];
}

/*
 * Complete the 'plusMinus' function below.
 *
 * The function accepts INTEGER_ARRAY arr as parameter.
 */

function plusMinus(arr) {
    // Write your code here
    var length = arr.length;
    var positive = 0;
    var negative = 0;
    var neutral = 0;
    for(var i=0; i<length; i++){
        if(arr[i] > 0 ){
        positive+=1;
        }else if (arr[i] < 0){
         negative+=1;  
        }else{
            neutral+=1;
        }
    }
     console.log(`${(positive/length).toFixed(6)}\n${(negative/length).toFixed(6)}\n${(neutral/length).toFixed(6)}`);
}

function main() {
    const n = parseInt(readLine().trim(), 10);

    const arr = readLine().replace(/\s+$/g, '').split(' ').map(arrTemp => parseInt(arrTemp, 10));

    plusMinus(arr);
}
