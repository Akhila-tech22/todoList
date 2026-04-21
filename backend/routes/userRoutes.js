import express from 'express'
import { login, signUp} from '../controller/userLoginController.js';
import { addTodo, deleteTodo, list, updateTodo } from '../controller/listController.js';
import { verifyJwt } from '../middleware/verifyJwt.js';


const router = express.Router();


router.post('/register',signUp)
router.post('/login', login)

router.get('/list', verifyJwt,list)
router.post('/add', verifyJwt, addTodo)
router.post('/updated', verifyJwt, updateTodo)
router.delete('/delete', verifyJwt, deleteTodo)

export default router;