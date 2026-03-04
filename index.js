let arr=new Array(4);
arr[0]=10;
arr[1]=20;
arr[2]=40;
arr[3]=40;
arr[4]=90;
arr[5]=12;
//2 dsa--taking 5 time value by user and storing in array

// let arr=[];
// for(let i=0;i<5;i++){
//    let   ans=Number(prompt("enter number"))
//      console.log(ans)
//      arr[]=ans;
// }
//                                 let arr=new Array(5)
// let arr=[12,34,67]
// for (let i=0;i<arr.length;i++){
//    arr[i]=Number(prompt("enter no"))
//                                    // console.log(arr[i])
// }
// console.log(arr)
// /*3--    sum of array*/

// let arr=[10,20,30,40,50];
// let sum=0;
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
//     sum=sum+arr[i]
  
// }
//   console.log(sum)

/* 4---max*/

// let arr=[10,2,78,3,4]
// let max=arr[0];
// for(let i=1;i<arr.length;i++){
//     if (max<arr[i]){
//         max=arr[i]
//     }

// }
// console.log(max)
/*5-------min*/
// let arr=[10,2,3,45,78,1]
// let min=arr[0]
// for(let i=1;i<arr.length;i++){
// if(arr[i]<min){
//   min=arr[i];
// }

// }
/* 6----------- 2nd max*/

// let arr=[10,30,56,43,29,64,49,60];
            //problem arr[10,30,40,40,40,40,40] sol fmax!=arr[i]
//             let arr=[10,30,40,40,40,40,40]
// let fmax=Math.max(arr[0],arr[1]);//56,64
// let smax=Math.min(arr[0],arr[1]);//10,30,56
// // if(smax>fmax){
// //     fmax=smax;
// // }
// for (let i=2;i<arr.length;i++){
// if(fmax<arr[i]){
//              smax=fmax;
//     fmax=arr[i]
// }else if(arr[i]>smax && fmax!=arr[i]){
//     smax=arr[i]
// }
// }
// console.log(fmax,smax)


/*6 -----reverse an array*/
// let arr=[10,20,30,40,50];
// let temp=new Array(arr.length);
// let j=0;
// for(let i=arr.length-1;i>=0;i--){
//     // console.log(arr[i]);
//      temp[j]=arr[i];
//      j++
// }
// console.log(temp)
/* 6a-          REVERSE AN ARRAY without extra m/m*/
// let arr=[1,2,3,4,5]
// let i=0;
// let j=arr.length-1;//5

// while(i!=j){
//     let temp=arr[i];
//     arr[i]=arr[j];
//     arr[j]=temp;
//     i++;
//     j--;
// }
// console.log(arr);


/*7           all zero left and 1 at right side
    i will iterate always but j will iterate only when i met 0
    [it will swap] */

// let arr=[1,1,0,1,0,1,1,0,0];
// let i=0;
// let j=0;
// while(i<arr.length){
//     if (arr[i]===0){
//         let temp=arr[i];
//         arr[i]=arr[j];
//         arr[j]=temp;
//         j++
//     }
//     i++
// }
// console.log(arr)

//homework 1Q-min ,2Q-2nd min,3Q-negative at left


// Ans-3     neg at left and positive at right
let arr=[-1,-2,34,-56,98,45,-8,6,-2];
let n=0,j=0;

while(n<arr.length){
    if(arr[n]<0){
        let temp=arr[n];
        arr[n]=arr[j];
        arr[j]=temp;
        j++;
    }
    n++;
}
console.log(arr)









//ans-2              first min and second min
  let arr=[12,34,56,78,90,12,4,3,56,78,90,1,2,2,2,0];

let min=Math.min(arr[0],arr[1])//12
let smin=Math.max(arr[0],arr[1])//34
for(let i=0;i<arr.length;i++){
 if(min>arr[i]){
    smin=min;
 min=arr[i];
 }
 else if(smin>arr[i]&& min!=arr[i]){

 smin=arr[i];
 }

}
console.log(min,smin)








 //ans-1             MINIMUM
  let arr=[10,40,90,34,2,10,1];

let min2=arr[0];
let i=1;
while(i<arr.length){
    if(arr[i]<min2){
 min2=arr[i]
    }
    i++
}
console.log(min2)