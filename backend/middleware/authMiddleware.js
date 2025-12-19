const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            // In express async handler or with standard express, throwing might not catch without next(err) if not using a wrapper. 
            // But usually we wrap controllers. Here, let's just use res.status and next.
            // Actually, best to just use next(new Error(...)) but for now I'll stick to a pattern or assume express-async-handler is used in controllers.
            // For middleware, standard is next(error).
            next(new Error('Not authorized, token failed'));
        }
    }

    if (!token) {
        res.status(401);
        next(new Error('Not authorized, no token'));
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(401);
        next(new Error('Not authorized as an admin'));
    }
};

const doctor = (req, res, next) => {
    if (req.user && (req.user.role === 'doctor' || req.user.role === 'admin')) {
        next();
    } else {
        res.status(401);
        next(new Error('Not authorized as a doctor'));
    }
};

module.exports = { protect, admin, doctor };
