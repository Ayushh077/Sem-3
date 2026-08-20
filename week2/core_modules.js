// // console.log("first")
// // const data = fs.readFileSync("file.txt", "utf-8"); //synchronous
// // console.log(data);
// // console.log("second")
// // console.log("first")
// // fs.readFile("file.txt", "utf-8", (err, data) => {   //asynchronous
// //     if(err){
// //         console.log(err);
// //     } else {
// //         console.log(data);
// //     }
// // })
// // console.log("second")
// const fs = require("fs");

// console.log("first");

// fs.writeFile("file.txt", "\nhello students", (err) => {
//     if (err) {
//         console.log(err);
//     }
// });

// fs.appendFile("file.txt", "\nhello students", (err) => {
//     if (err) {
//         console.log(err);
//     }
// });
// const password="John@123"

// // const hash=crypto.createHash("sha256").update(password).digest("hex")
// // console.log(hash)
// const salt=crypto.randomBytes(16).toString("hex")


// const hash=crypto.createHash("sha256").update(password).digest("hex")
// console.log(hash)
// console.log(hash)

// dns.lookup("www.google.com", (err, address, family) => {
//     if(err){
//         console.log(err);
//     } else {
//         console.log(address);
//         console.log(family);
//     }
// })

// dns.reverse("8.8.8.8", (err, hostnames) => {
//     if(err){
//         console.log(err);
//     } else {
//         console.log(hostnames);
//     }
// })
// const data=process.argv;
// console.log(data[2],data[3])

// console.log(process.version);
// console.log()




