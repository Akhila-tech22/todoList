import jwt from 'jsonwebtoken'

export const generateToken = (user) => {
    const payload = { id: user._id, role: user.role };
const token = jwt.sign(payload, process.env.JWT_SECRET, { 
  expiresIn: '1h', // Token expires in 1 hour
  algorithm: 'HS256' 
});

return token;
}
