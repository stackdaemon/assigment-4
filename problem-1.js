// function totalFine( fare ) {
//           // You have to write your code here
//           if( typeof fare !== 'number'){
//                return 'Invalid'
//           }
//           if(fare>0){
//                const total=fare+fare*(20/100)+30;
//                return total;
//           }
//           else{
//                return 'Invalid';
//           }
// }
// const result=totalFine(-35);
// const result2=totalFine(50);
// const result3=totalFine("65");
// const result4=totalFine("Gorib tai ticket katinai");
// console.log(result);
// console.log(result2);
// console.log(result3);
// console.log(result4);

var s = "AB.CD.1.23.3-609.7.8.EF.HI";
var a = s.replace("-609.7.8","");
var b = s.replace("1.23.3-","");
console.log(a); //AB.CD.1.23.3.EF.HI
console.log(b); //AB.CD.609.7.8.EF.HI 

