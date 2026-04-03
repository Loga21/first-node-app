// var http = require('http');
// var url = require('url');
// const path = require("path");
// const fs = require('node:fs');
// const express = require('express');
// const cors = require('cors');
// const corsOptions =  require('./config/corsOptions');
// const app = express();
// const PORT = process.env.PORT || 3000;
// const logEvents = require('./middleware/LogEvent');
// const { error } = require('console');
// //built-in middleware

// app.use(cors(corsOptions)); // cross-origin enable

// app.use(express.urlencoded({extended:false})); //related to form submission
// app.use(express.json()); // to acces json file
// app.use(express.static(path.join(__dirname, '/public'))); // to give acces to staice files

// app.use('/subdir', require('./routes/subdirectory')); //like a subdomain

// //custom middleware
// // app.use((req, res, next) => {
// //   logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`)
// //   console.log(`${req.method}\t ${req.path}`)
// //   next()
// // })

// //third-party middleware
// //refer above cors()


// // node execution

// // http.createServer(function (req, res) {
// //     res.writeHead(200, {'Content-Type': 'text/plain'});
// //     res.end('Hello World!');
// //     console.log("hi")
// // }).listen(3000);

// // console.log(url.URL)
// // http.createServer(function (req, res) {
// //   res.writeHead(200, {'Content-Type': 'text/html'});
// //   var q = url.parse(req.url, true).query;
// //   console.log(q)
// //   var txt = q.year + " " + q.month;
// //   res.end(txt);
// // }).listen(3000);

// // http.createServer(function (req, res) {
// //     fs.readFile(path.join(__dirname, 'src', 'TextFiles', 'DemoRead.txt'), 'utf8', (err, data) => {
// //       if (err) {
// //         console.error(err);
// //         return;
// //       }
// //       console.log(data);
// //       res.writeHead(200, {'Content-Type': 'text/plain'});
// //       res.write(data);
// //       res.end();
// //     });
// //     }).listen(3000);

// // node with express
// // regex = "^/$|/index(.html)?" the page will load if u give  / or /index.html or /index
// app.get('^/$|/index(.html)?', (req, res)=> {
//     // res.send("hi all");
//     // res.sendFile(path.join(__dirname, "src", "TextFiles", "DemoRead.txt"));
//     res.sendFile(path.join(__dirname, "index.html"));
// })

// app.get("/old-page(.html)?", (req, res) => {
//   res.redirect(301, "index.html");
// });

// // next function
// app.get ('/hello(.html)?', (req, res, next) => {
//    console.log("tried to load hello.html");
//    next();
//   }, (req, res) => {
//     res.send("hi all, hurray!");
// })

// const one = (req, res, next) => {
//    console.log("one")
//    next()
// }
// const two = (req, res, next) => {
//    console.log("two")
//    next()
// }
// const three = (req, res, next) => {
//    console.log("three")
//    res.send("Finished!")
// }

// app.get('/chain(.html)?', [one, two, three]);

// app.get("/*", (req, res) => {
//   res.status(404).sendFile(path.join(__dirname, "404.html"));
// });

// app.listen(PORT, () => console.log(`server running in this ${PORT}`));

// --------

const logEvents = require('./logEvents')

const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('log', (msg) => {
   logEvents(msg);
})

myEmitter.emit('log', 'log event emitted');