function calBMI(){
    let weight=Number(document.getElementById("weight").value);
    let height=Number(document.getElementById("height").value);
    let heightM=height/100;
    if(weight<=0||height<=0){
        document.getElementById("result").innerHTML="Please enter the correct data!";
        return;
    }
    let bmi=weight/(heightM*heightM);
    let category;
    if(bmi<18.5){
        category='Underweight';
    }
    else if(bmi<25){
        category='Normal';
    }
    else if(bmi<30){
        category='Overweight';
    }
    else{
        category='Obese';
    }
    document.getElementById('result').innerHTML=`
    BMI:${bmi.toFixed(2)}
    <br>
    Category:${category}
    `
}