const fs =  require('fs');
const path = require('path');

// for reading big files real worls applications
const rs = fs.createReadStream(path.join(__dirname, 'files', 'bigfile.txt'), {encoding: 'utf8'})
const ws = fs.createWriteStream(path.join(__dirname, 'files', 'new_bigfile.txt'))

rs.on('data', (dataChunk) => {
    ws.write(dataChunk)
})
// or
// rs.pipe(ws)