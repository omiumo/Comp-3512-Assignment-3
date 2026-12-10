const path = require('path');
const express = require('express');
const app = express();

const dataProvider = require('./data_provider');
const router = require('./scripts/api-router.js');


router.handleArtists(dataProvider, app);
router.handleGalleries(dataProvider, app);
router.handlePaintings(dataProvider, app);

//handles the errors for unkown routes
app.use((req, resp) => {
  resp.status(404).send('Unable to find the requested resource!');
});

const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log('Server running at port= ' + port);
});