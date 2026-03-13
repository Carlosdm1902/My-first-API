import express from 'express';
import fs, { read } from 'fs';

const app = express();

const readData = () => {
    try {
    const data = fs.readFileSync('db.json');
    return JSON.parse(data);
    } catch (err) {
        console.error(err);
    }
};

const writeData = (data) => {
    try {
        fs.writeFileSync('db.json', JSON.stringify(data));
    } catch (err) {
        console.error(err);
    }
};

app.get("/mangas", (req, res) => {
    const data = readData();
    res.json(data);
});

app.get("/mangas/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const manga = data.mangas.find(m => m.id === id);
    if (manga) {
        res.json(manga);
    } else {
        res.status(404).send("Manga not found");
    }
})

app.post("/mangas", (req, res) => {
    const data = readData();
    const body = req.body;
    const newManga = {
        id: data.mangas.length + 1,
        ...body,
    };

    data.mangas.push(newManga);
    writeData(data);
});

app.put("/mangas/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const body = req.body;
    const mangaIndex = data.mangas.findIndex(m => m.id === id);
    data.mangas[mangaIndex] = {
        ...data.mangas[mangaIndex],
        ...body,
    };
    writeData(data);
    res.json(data.mangas[mangaIndex]);
});

app.delete("/mangas/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const mangaIndex = data.mangas.findIndex(m => m.id === id);
    data.mangas.splice(mangaIndex, 1);
    writeData(data);
    res.status(204).send();
});

app.get("/", (req, res) => {
  res.send("Welcome to my first API!");
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});