function nums(){
    let n1 = document.getElementById("n1").value;
    let n2 = document.getElementById("n2").value;

    major(n1,n2);

}
 function major(a,b){
    if (a < b){
        document.getElementById("output").innerHTML = `${a} es mes petit que ${b}`;
    }
    else if (a > b){
        document.getElementById("output").innerHTML = `${a} es mes gran que ${b}`;
    }
    else{
        document.getElementById("output").innerHTML = `${a} es igual que ${b}`;
    }
 }