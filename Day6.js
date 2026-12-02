let arr = [0, 1, 0, 3, 0,8];

for(let i=0;i<arr.length;i++){
    for(let j=i+1;j<arr.length;j++){
if(arr[i]==0 && arr[j]!=0){
        let temp=arr[i];
        arr[i]=arr[j];
        arr[j]=temp;
    }
    }
    


}

for(let i=0;i<arr.length;i++){
console.log(arr[i]);
}


//find missing number
let arr1=[1,2,3,4,6];
let sum=0;
for(let i=0;i<arr1.length;i++){
sum+=arr1[i];
}
let n=arr1.length+1;
let total = n * (n + 1) / 2;
let ans=total-sum;
console.log("Missing number");
console.log(ans);