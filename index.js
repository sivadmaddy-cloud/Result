let score= prompt("Enter the score");

if (score<35){
    console.log("fail");
} else if(score>=35 && score<50){
    console.log("D");
} else if (score>=50 && score<60){
    console.log("C");
} else if(score>=60 && score<70){
   console.log("B");
} else if (score>=70 && score<90){
 console.log("A");
} else if (score>=90 && score<=100){
    console.log("A+");
} else{
    console.log("please enter the score between 0 to 100");
}
