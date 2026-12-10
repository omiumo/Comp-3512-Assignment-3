const fs = require('fs'); // init fs for locsl data grab??
const path = require('path'); 

//data loder helper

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