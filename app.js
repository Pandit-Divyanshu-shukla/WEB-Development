// function saveToDB(data, success, failure) {
//     let speed = Math.floor(Math.random() * 10) + 1;
//     if (speed > 4) {
//         success();
//     }
//     else {
//         failure();
//     }
// }

// saveToDB(
//     "Divyanshu", () => {
//     console.log("success: your data was saved");
//     saveToDB(
//         "Shukla",
//         () => {
//         console.log("second success");
//         saveToDB(
//             "Shukla", 
//             () => {
//             console.log("third success");
//         }, 
//         () => {
//             console.log("failure3....");
//         })
//     }, 
//     () => {
//         console.log("failure2....");
//     })
// },
//     () => {
//         console.log("failure1....")
//     }
// )
let h1 = document.querySelector("h1")

function changeColor(color, delay){
    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("color changed!")
        },delay);
    });
}

changeColor("red",1000)
    .then(() => {
        console.log("red");
        return changeColor("orange",1000)
    })
    .then(()=>{
        console.log("orange");
        return changeColor("blue",1000)
    })
    .then(()=>{
        console.log("blue");
    })
    .catch((err)=>{
        
        console.log(err);
    });
function saveToDB2(data) {
    return new Promise((resolve,reject) => {
        let speed = Math.floor(Math.random() * 10) + 1;
        if (speed > 4) {
            // inside resolve it is the success data we are giving 
            resolve("success: data saved");
        }
        else {
            reject("failure...")
        }
    })
}

// applying then and catch on function itself
// saveToDB2("Divya")
//     .then((res) => {
//         // res will store the success data
//         console.log(res);
//         return saveToDB2("Shukla", res);
//     })
//     .then((res) => {
//         // res will store the success data
//         console.log(res);
//         return saveToDB2("S", res);
//     })
//     .then((res) => {
//         // res will store the success data
//         console.log(res);
//         return saveToDB2("arr", res);
//     })
//     .catch((err) => {
//         // err will store the failure data
//         console.log(err);
//     })