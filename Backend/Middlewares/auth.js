import jwt from "jsonwebtoken";

export const authMiddleware = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized. Please Login.",
      });
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decodedToken.id;
    next();
  } catch (error) {
    console.error("Token verification error:", error);
    res.status(403).json({
      success: false,
      message: "Token verification failed",
    });
  }
};
