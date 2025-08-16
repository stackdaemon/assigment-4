// function resultReport(marks) {
//   // You have to write your code here
//   let sum = 0;
//   for (mark of marks) {
//     sum += mark;
//   }
//   const count = marks.length;
//   const avg = Math.round(sum / count);
//   // return avg;
  

//   //---start pass condition
//   let pass = 1;
//  for(let j =0; j<marks.length;j++){
//   let rr=marks[j]
//   if(rr > 40){
//     pass++;
//   }return pass
//  }
// }
// const result = resultReport([8, 87, 67, 91, 92, 33, 87]);
// console.log(result);

function  resultReport( marks ) {
    if(!Array.isArray(marks) ){
        return 'Invalid'
    }

    let total = 0;
    let faild = 0;

    for(let mark of marks){
        total = total + mark;
        if(mark >= 40){
            passed++;
        }
        else{
            faild++;
        }
    }
    let passed = 0; 

    let finalScore;
    if(marks.length === 0){
        finalScore = 0;
    }
    else{
        finalScore = Math.round(total / marks.length);
    }

    return{
        finalScore: finalScore,
        pass: passed,
        fail: faild
    };
}

console.log(resultReport(100));
