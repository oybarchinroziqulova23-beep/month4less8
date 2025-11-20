import { Router } from 'express';
import controller from '../controller/user.controller.js';

const router = Router();

router
    .post('/', controller.create)          
    .get('/', controller.getAll)          
    .get('/:id', controller.getById)       
    .put('/:id', controller.update)        
    .delete('/:id', controller.delete);    

export default router;
