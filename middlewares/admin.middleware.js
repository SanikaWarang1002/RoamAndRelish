

const adminMiddleware = (req, res, next) =>{
    if(!req.user || req.user.role !== "admin"){
        return res.status(403).json({ message: "Only Admin Access" });
    }
    next();
};

export default adminMiddleware;