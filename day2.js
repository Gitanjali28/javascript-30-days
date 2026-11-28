//second largest number in array

let arr=[5,6,2,3,8,9];
for(let i=0;i<arr.length-1;i++){
    for(let k=i+1;k<arr.length;k++){
        if(arr[i]<arr[k]){
            let temp=arr[i];
            arr[i]=arr[k];
            arr[k]=temp;
        }
    }
}

    console.log(arr[1]);

    
//Remove Duplicate

let arr1 = [2, 2, 4, 1, 2, 9];
let arr2 = [];

for (let i = 0; i < arr1.length; i++) {
    if (!arr2.includes(arr1[i])) {
        arr2.push(arr1[i]);
    }
}

console.log(arr2);