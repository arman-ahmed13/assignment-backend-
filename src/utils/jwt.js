import jwt from "jsonwebtoken";
export const generateToken = (id, email) => {
  const payload = { id, email };
  const key = process.env.JWT_KEY;
  const expire = process.env.JWT_EXPIRES_IN;
  return jwt.sign(payload, key, { expiresIn: expire });
};
export const verifyToken = (token) => {
  try {
    const key = process.env.JWT_KEY;
    const decoded = jwt.verify(token, key);
    return decoded;
  } catch (error) {
    return null;
  }
};
