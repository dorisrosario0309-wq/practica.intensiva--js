//problema 1
function multiples0f30r5(n){
    let suma=0;
    for (let i = 0; i<n; i++){
        if ( i%3===0 || i % 5 === 0){
            suma +=i;
        }
    }
}
console.log(multiples0f30r5(10));

//problema 2
function fiboEvenSum(n){
    let a = 1;
    let b = 2;
    let suma = 0;
    while (a <= n) {
        if (a % 2 === 0) {
            suma += a;
        }
        let siguiente = a + b; 
        a = b;
        b = siguiente;
    }
    return suma;
}
console.log(fiboEvenSum(4000000));