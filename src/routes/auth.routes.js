const router = require("express").Router();

const { validate } = require("../middlewares/validate.middleware");
const verifyToken = require("../middlewares/auth.middleware");

const {
  registerSchema,
  loginSchema,
  refreshSchema,
} = require("../utils/auth.validation");

const AuthController = require("../controllers/auth.controller");

/* =======================
   Auth Routes
======================= */
router.post("/register", validate(registerSchema), AuthController.register);
router.post("/login", validate(loginSchema), AuthController.login);
router.post("/refresh", validate(refreshSchema), AuthController.refresh);
router.post("/logout", verifyToken, AuthController.logout);
router.get("/me", verifyToken, AuthController.me);

module.exports = router;
