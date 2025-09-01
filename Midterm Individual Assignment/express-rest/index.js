const express = require('express');
const app = express();

app.use(express.json()); 

app.get('/', (req, res) => {
  res.send('My New App');
});

app.listen(3000, () => console.log('Listening on port 3000...'));

//Simulating a simple API
app.get('/api/heroes', (req, res) => {
  res.send(['Superman', 'Iron Man', 'Batman', 'Hulk']);
});

//Single Params
app.get('/api/heroes/:id', (req, res) => {
  res.send(req.params.id);
});

//Multi Params
app.get('/api/heroes/:title/:publisher', (req, res) => {
  res.send(req.params);
});

//Query Parameters
app.get('/api/heroes/title/:publisher', (req, res) => {
  res.send([req.params, req.query]);
});

//Array for GET Method
const movies = [
    {
        id: 1, 
        title: 'Superman'
    },
    {
        id: 2,
        title: 'Thor'
    },
    {
        id: 3,
        title: 'Iron Man'
    }
];

//Get all movies
app.get('/api/movies', (req, res) => {
  res.send(movies);
});

//Get movie by id
app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => m.id === parseInt(req.params.id));
  if (!movie) return res.status(404).send('The movie with the given ID was not found');
  res.send(movie);
});

//HTTP POST Requests
app.post('/api/movies', (req, res) => {
  const movie = {
    id: movies.length + 1,
    title: req.body.title
  };
  movies.push(movie);
  res.send(movie);
});