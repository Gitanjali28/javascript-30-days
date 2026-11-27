//Two sum Problem
let nums = [2, 7, 11, 15];
let target = 9;
let indexed = [];

for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
        if (nums[i] + nums[j] === target) {
            indexed = [i, j];
        }
    }
}

console.log(indexed);

//ReverseString Problem
let str = "gitanjali";
let rev="";
for(let i=str.length-1;i>=0;i--){
    rev+=str[i];

}
console.log(rev);





