import jwt from 'jsonwebtoken'

// admin/user auth middleware
const authUser = async (req, res, next) => {
  try {
    // read token from headers (commonly sent as Authorization: Bearer <token>)
    const token = req.header("Authorization")?.replace("Bearer ", "") || req.headers.token;

    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized, login again" });
    }

    // decode/verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach userId to req.user instead of req.body
    req.user = { userId: decoded.id };

    next();
  } catch (error) {
    console.error("Auth error:", error);
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export default authUser;
