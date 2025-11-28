// const JWT = require('jsonwebtoken');


// const createToken = (user) => {
//   return JWT.sign(
//     {
//       id: user._id,
//       email: user.email,
//       username: user.username,
//       role: user.role, // important
//     },
//     process.env.JWT_SECRET,
//     { expiresIn: "8h" }
//   );
// };

// module.exports = { createToken };



// const verifyToken = (req, res, next) => {
//   try {
//     const authHeader = req.header("Authorization");
//     if (!authHeader?.startsWith("Bearer ")) {
//       return res.status(401).json({ error: "No token provided" });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded = JWT.verify(token, process.env.JWT_SECRET);

//     req.user = decoded; // id, username, role
//     next();
//   } catch (error) {
//     return res.status(401).json({ error: "Invalid or expired token" });
//   }
// };
 

// //
// // ✅ 3. Applicant verification
// //
// const applicantVerifyToken = (req, res, next) => {
//   try {
//     const authHeader = req.header("Authorization");
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({ error: "No token provided" });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded = JWT.verify(token, process.env.JWT_SECRET);

//     if (decoded.role !== "applicant") {
//       return res.status(403).json({ error: "Access denied: Not an applicant" });
//     }

//     req.applicant = decoded;
//     next();
//   } catch (error) {
//     console.error("Applicant token verification error:", error);
//     res.status(401).json({ error: "Invalid or expired token" });
//   }
// };

// //
// // ✅ 4. Recruiter verification
// //
// const authRecruiterVerifyToken = (req, res, next) => {
//   try {
//     const authHeader = req.header("Authorization");
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({ error: "No token provided" });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded = JWT.verify(token, process.env.JWT_SECRET);

//     if (decoded.role !== "recruiter") {
//       return res.status(403).json({ error: "Access denied: Not a recruiter" });
//     }

//     req.recruiter = decoded;
//     next();
//   } catch (error) {
//     console.error("Recruiter token verification error:", error);
//     res.status(401).json({ error: "Invalid or expired token" });
//   }
// };

// //
// // ✅ 5. Admin verification
// //
// const adminVerifyToken = (req, res, next) => {
//   try {
//     const authHeader = req.header("Authorization");
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({ error: "No token provided" });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded = JWT.verify(token, process.env.JWT_SECRET);

//     if (decoded.role !== "admin") {
//       return res.status(403).json({ error: "Access denied: Not an admin" });
//     }

//     req.admin = decoded;
//     next();
//   } catch (error) {
//     console.error("Admin token verification error:", error);
//     res.status(401).json({ error: "Invalid or expired token" });
//   }
// };

// module.exports = {
//   createToken,
//   verifyToken,
//   applicantVerifyToken,
//   authRecruiterVerifyToken,
//   adminVerifyToken,
// };

const JWT = require("jsonwebtoken");

const createToken = (user) => {
  return JWT.sign(
    {
      id: user._id,
      email: user.email,
      username: user.username,
      role: user.role, // important
    },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );
};

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = JWT.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // id, username, role
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Access denied" });
    }
    next();
  };
};

module.exports = { createToken, verifyToken,allowRoles };
