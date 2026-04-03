const fsPromises =  require('fs').promises;
const path = require('path');

const fileOps = async () => {
   try {
      const data = await fsPromises.readFile(path.join(__dirname, 'files', 'start.txt'), 'utf-8')
      console.log(data)
      await fsPromises.writeFile(path.join(__dirname, 'files', 'subscribe.txt'), 'Hi all, do subscribe for more update')
      console.log('writting completed')
      await fsPromises.appendFile(path.join(__dirname, 'files', 'subscribe.txt'), '\n \nThanks for subscribing')
      console.log('append completed')
      // await fsPromises.unlink(path.join(__dirname, 'files', 'start.txt'))
      // console.log('file deleted')
   } catch(err){
      console.error(err)
   }
}
fileOps()

// fs.writeFile(path.join(__dirname, 'files', 'subscribe.txt'), 'Hi all, do subscribe for more update', (err) => {
//    if(err) throw err;
//    console.log('writting completed');
//    fs.appendFile(path.join(__dirname, 'files', 'subscribe.txt'), '\n \nThanks for subscribing', (err) => {
//       if(err) throw err;
//       console.log('append completed');
//    })   
// })

// exit on uncaught errors
process.on('uncaughtException', err => {
   console.log(`There was an uncaught error: ${err}`)
   process.exit(1)
})