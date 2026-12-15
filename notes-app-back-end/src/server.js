import express from 'express';
import cors from 'cors';
import routes from './routes.js';

const app = express();
const host = 'localhost';
const port = 7272;

app.use(cors({
  origin: '*'
}));
app.use(express.json());
app.use('/', routes);

app.listen(port, () => {
    console.log(`Server berjalan pada http://${host}:${port}`);
});
