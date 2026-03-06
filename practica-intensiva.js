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