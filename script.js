const arr = [];
while (true) {
    let name = prompt("Qiymat kiriting:");
    if (name === "stop") {
        break;
    } else if (name === "del") {
        arr.pop(); 
    } else {
        arr.push(name); 
    }
}
console.log(arr);