//first single character
let str="aabbcdf";
let count={}
for(let i=0;i<str.length;i++){
    let st=str[i];
    if(count[st]){
        count[st]++;
    }
    else{
        count[st]=1;
    }
}
let ans=0;
for(let i=0;i<str.length;i++){
    if(count[str[i]]==1){
        ans=str[i];
        break;
    }
}
console.log(ans);


//max consucetive sum
let arr = [2, 5, 1, 8, 3, 7];
let maxsum=arr[0]+arr[1];
for(let i=0;i<arr.length-1;i++){
    if(arr[i]+arr[i+1]>maxsum){
        maxsum=arr[i]+arr[i+1];
    }
}
console.log(maxsum);