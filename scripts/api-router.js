function jsonMessage(msg) {
    return { message: msg };
}

function handleArtists(dataProvider, app) {
    const artists = dataProvider.artists;

    // get all artists
    app.get('/api/artists', function(req, resp) {
        resp.json(artists);
    });

    // get artists by country (not case sensitive)
    app.get('/api/artists/:country', function(req, resp) {
        const countrySearch = req.params.country.toLowerCase();
        const matches = artists.filter(function(a) {
            if (!a.Nationality) {
                return false;
            }
            return a.Nationality.toLowerCase() === countrySearch;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage('No artists found for country ' + req.params.country));
        }
    });

    // get artists by year range and country (not case sensitive)
    app.get('/api/artists/year/:min/:max/:country', function(req, resp) {
        const minYear = Number(req.params.min);
        const maxYear = Number(req.params.max);
        const countrySearch = req.params.country.toLowerCase();

        if (isNaN(minYear) || isNaN(maxYear)) {
            resp.json(jsonMessage('Invalid min or max year'));
            return;
        }

        if (minYear > maxYear) {
            resp.json(jsonMessage('Min year cannot be greater than max year'));
            return;
        }

        const matches = artists.filter(function(a) {
            if (!a.Nationality) {
                return false;
            }
            const artistCountry = a.Nationality.toLowerCase();
            const birthYear = Number(a.YearOfBirth);
            if (isNaN(birthYear)) {
                return false;
            }
            return artistCountry === countrySearch && birthYear >= minYear && birthYear <= maxYear;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage('No artists found for ' + req.params.country + ' between ' + minYear + ' and ' + maxYear));
        }
    });
}

function handleGalleries(dataProvider, app) {
    const galleries = dataProvider.galleries;

    // get all galleries
    app.get('/api/galleries', function(req, resp) {
        resp.json(galleries);
    });

    // get galleries by country (not case sensitive)
    app.get('/api/galleries/:country', function(req, resp) {
        const countrySearch = req.params.country.toLowerCase();
        const matches = galleries.filter(function(g) {
            if (!g.GalleryCountry) {
                return false;
            }
            return g.GalleryCountry.toLowerCase() === countrySearch;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage('No galleries found for country ' + req.params.country));
        }
    });
}

function handlePaintings(dataProvider, app) {
    const paintings = dataProvider.paintings;

    // get all paintings
    app.get('/api/paintings', function(req, resp) {
        resp.json(paintings);
    });

    // get single painting by id
    app.get('/api/painting/:id', function(req, resp) {
        const matches = paintings.filter(function(p) {
            return String(p.paintingID) === req.params.id;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage('No painting found with id ' + req.params.id));
        }
    });

    // get paintings by gallery id
    app.get('/api/painting/gallery/:id', function(req, resp) {
        const matches = paintings.filter(function(p) {
            if (!p.gallery) {
                return false;
            }
            return String(p.gallery.galleryID) === req.params.id;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage('No paintings found for gallery id ' + req.params.id));
        }
    });

    // get paintings by artist id
    app.get('/api/painting/artist/:id', function(req, resp) {
        const matches = paintings.filter(function(p) {
            if (!p.artist) {
                return false;
            }
            return String(p.artist.artistID) === req.params.id;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage('No paintings found for artist id ' + req.params.id));
        }
    });

    // get paintings by year range
    app.get('/api/painting/year/:min/:max', function(req, resp) {
        const minYear = Number(req.params.min);
        const maxYear = Number(req.params.max);

        if (isNaN(minYear) || isNaN(maxYear)) {
            resp.json(jsonMessage('Invalid min or max year'));
            return;
        }

        if (minYear > maxYear) {
            resp.json(jsonMessage('Min year cannot be greater than max year'));
            return;
        }

        const matches = paintings.filter(function(p) {
            const year = Number(p.yearOfWork);
            if (isNaN(year)) {
                return false;
            }
            return year >= minYear && year <= maxYear;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage('No paintings found between years ' + minYear + ' and ' + maxYear));
        }
    });

    // get paintings by title (case insensitive)
    app.get('/api/painting/title/:text', function(req, resp) {
        const textSearch = req.params.text.toLowerCase();
        const matches = paintings.filter(function(p) {
            if (!p.title) {
                return false;
            }
            return p.title.toLowerCase().indexOf(textSearch) !== -1;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage('No paintings found with title containing ' + req.params.text));
        }
    });
}

module.exports = {
    handleArtists: handleArtists,
    handleGalleries: handleGalleries,
    handlePaintings: handlePaintings
};