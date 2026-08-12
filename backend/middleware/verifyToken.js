const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.json({
            success: false,
            message: "Token required"
        });
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {

        return res.json({
            success: false,
            message: "Invalid or expired token"
        });

    }
};

module.exports = verifyToken;