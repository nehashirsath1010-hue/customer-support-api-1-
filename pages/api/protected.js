// pages/api/protected.js

export default function handler(req, res) {
  const userHeader = req.headers.user; // we will pass user info in headers

  if (!userHeader) {
    return res.status(401).json({ message: "You must be logged in" });
  }

  let user;
  try {
    user = JSON.parse(userHeader);
  } catch (err) {
    return res.status(400).json({ message: "Invalid user data" });
  }

  if (user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: insufficient role" });
  }

  return res.status(200).json({ message: "Welcome, admin!" });
}
