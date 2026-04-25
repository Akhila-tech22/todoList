import express from 'express'
import { login, signUp} from '../controller/userLoginController.js';
import { addTodo, deleteTodo, list, theme, updateTodo ,verifyTick} from '../controller/listController.js';
import { verifyJwt } from '../middleware/verifyJwt.js';


const router = express.Router();


router.post('/register',signUp)
router.post('/login', login)

router.get('/list', verifyJwt,list)
router.post('/add', verifyJwt, addTodo)
router.post('/updated', verifyJwt, updateTodo)
router.delete('/delete', verifyJwt, deleteTodo)
router.post('/tick/:id', verifyJwt, verifyTick)
router.post('/theme', verifyJwt , theme)
export default router;