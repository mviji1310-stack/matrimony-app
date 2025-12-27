import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();


export const protect = (req, res, next) => {
const auth = req.headers.authorization;
if (!auth || !auth.startsWith('Bearer ')) {
return res.status(401).json({ message: 'Not authorized' });
}
const token = auth.split(' ')[1];
try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded; // contains id and role
next();
} catch (err) {
return res.status(401).json({ message: 'Token invalid' });
}
};

export const adminOnly = (req, res, next) => {
if (!req.user || req.user.role !== 'admin') {
return res.status(403).json({ message: 'Admin only' });
}
next();
};