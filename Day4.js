//Returns Common Elements
let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];
let ans=[]

for(let i=0;i<arr1.length;i++){
    for(let j=0;j<arr2.length;j++){
        if(arr1[i]==arr2[j]){
            ans.push(arr1[i]);

        }
    }
}

for(let i=0;i<ans.length;i++){
    console.log(ans[i]);
}


//Reverse Array by K


let arr=[1,2,3,4,5]
let k=2;
let result=[];
console.log("reversed By k")
for(let i=arr.length-k;i<arr.length;i++){
    result.push(arr[i]);
}
for(let i=0;i<arr.length-k;i++){
    result.push(arr[i]);
}
for(let i=0;i<result.length;i++){
  console.log(result[i]);
}
