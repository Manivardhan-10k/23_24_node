const { attachment } = require("express/lib/response");
const mailer = require("nodemailer");

//587   457    25
const transport = mailer.createTransport({
  host: "smtp.gmail.com",
  secure: false,
  port: 587,
  auth: {
    user: "manivardhan.10000@gmail.com",
    pass: "sgmt mnxg yqef hqjc",
  },
});

// let mailoptions = {
//   from: "manivardhan.10000@gmail.com",
//   to: "manivardhan.10kcoders@gmail.com",
//   subject: "TESTING NODEMAILER",
//   text: "This mail is sent from node mailer",
//   html: `
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
// </head>
// <body>
//     <h1 style="color:blue">Hello from manivardhan</h1>
// <img src="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.bikedekho.com%2Ffind-sports-bikes&psig=AOvVaw2yElShsBgFfMfHDioUJjte&ust=1740217029781000&source=images&cd=vfe&opi=89978449&ved=0CBEQjRxqFwoTCICq3vS71IsDFQAAAAAdAAAAABAE" alt="bike image not loading" srcset="">    
// </body>
// </html>
//     `,
//   attachments: [
//     {
//       filename: "sample.txt",
//       path: "./Mail/sample.txt",
//     },
//   ],
// };

// transport.sendMail(mailoptions, (err, info) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(info);
//   }
// });


module.exports=transport