import express, { urlencoded } from 'express';
import helmet from 'helmet';
import { mainRouter } from './routers';
import 'dotenv/config';
import { notFoundRequest } from './routers/notFoundRequest';
import { errorHandler } from './routers/errorHandler';

const app = express();
app.use(express.json());
app.use(helmet());
app.use(urlencoded({ extended: true }));

app.use('/', mainRouter);
app.use(notFoundRequest);
app.use(errorHandler);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
