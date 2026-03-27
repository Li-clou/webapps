function sumas (num1 , num2 , signo){
    if (signo === "+") {
        const Rope = num1 + num2;
        console.log(Rope)
        return Rope
    } else if (signo === "-") {
        const Rope = num1 - num2;
        console.log(Rope)
        return Rope
    } else if (signo === "*") {
        const Rope = num1 * num2;
        console.log(Rope)
        return Rope
    } else if (signo === "/") {
        const Rope = num1 / num2;
        console.log(Rope)
        return Rope
    } else {
        console.log("false")
        return false
    }}
    
module.exports = { sumas }