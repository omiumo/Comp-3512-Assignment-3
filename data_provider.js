const fs = require('fs'); 
const path = require('path');

const jsonDataLoader = (filename) => {
    const jsonPath = path.join(__dirname, 'Data', filename);
    const jsonData =fs.readFileSync(jsonPath,'utf8');
    return JSON.parse(jsonData);
};
const artists = loadData('artists.json');
const galleries = loadData('galleries.json');
const paintings = loadData('paintings-nested.json');

module.exports = {
  artists,
  galleries,
  paintings
};