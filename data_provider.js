const fs = require('fs'); // init fs for locsl data grab??
const path = require('path'); 

//data loder helper

const jsonDataLoader = (filename) => {
    const jsonPath = path.join(__dirname, 'data', filename);
    const jsonData =fs.readFileSync(jsonPath,'utf8');
    return JSON.parse(jsonData);
};

const artists = jsonDataLoader('artists.json');
const galleries = jsonDataLoader('galleries.json');
const paintings = jsonDataLoader('paintings-nested.json');

module.exports = {
  artists,
  galleries,
  paintings
};