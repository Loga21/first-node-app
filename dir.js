const fs = require('fs');

if(!fs.existsSync('./new')){
    fs.mkdir('./new', (err) => {
        if (err) throw err
        console.log('directory created')
    })
    //to remove file
    // fs.rmdir('./new', (err) => {
    //     if (err) throw err
    //     console.log('directory created')
    // })
}

// exit on uncaught errors
process.on('uncaughtException', err => {
    console.log(`There was an uncaught error: ${err}`)
    process.exit(1)
})