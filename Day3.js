//reverse array

let arr=[20,45,12,3,1];
let start=0;
let end=arr.length-1;
while(start<end){
    let temp=arr[start];
    arr[start]=arr[end];
    arr[end]=temp;
    start++;
    end--;

}
console.log(arr);


//frequency of each item
let arr1=[1,2,1,3,2,4];
let count = {};
for (let i = 0; i < arr1.length; i++) {
    let num = arr1[i];

    if (count[num]) {
        count[num]++;
    } else {
        count[num] = 1;
    }
}
console.log(count)