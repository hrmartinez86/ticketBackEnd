import express from 'express';
import { json } from 'body-parser';
import { config } from 'dotenv';
import routes from './routes/index';
import {errorHandler} from './middleware/errorHandler';

config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(json());
app.use(routes);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});