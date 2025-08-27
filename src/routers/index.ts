import { Router } from 'express';

export const mainRouter = Router();

mainRouter.use('/', () => {
  return null;
});
