const router = require('express').Router();
const { register, login, me, adminData } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, me);
router.get('/admin', protect, authorize('admin'), adminData);

module.exports = router;
