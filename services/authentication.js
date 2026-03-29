import jwt from "jsonwebtoken";

const secret = "vishal1641435KG";

export function createToken(user) {
  const payload = {
    _id: user._id,
    email: user.email,
    role: user.role,
    fullname:user.fullname
  };
  const token = jwt.sign(payload, secret);
  return token;
}

export function validateToken(token) {
  const payload = jwt.verify(token, secret);
  return payload;
}
