// server/src/middleware/auth.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export function requireAuth(roles = []) {
  return async (req, res, next) => {
    try {
      const auth = req.headers.authorization || "";
      const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
      if (!token) return res.status(401).json({ message: "Missing token" });

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.sub).lean();
      if (!user) return res.status(401).json({ message: "Invalid token" });

      if (roles.length && !roles.includes(user.role)) {
        return res.status(403).json({ message: "Forbidden" });
      }

      req.user = user;
      next();
    } catch {
      return res.status(401).json({ message: "Unauthorized" });
    }
  };
}
