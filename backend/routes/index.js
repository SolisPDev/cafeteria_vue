const express = require('express');
const router = express.Router();
const multer = require('multer');

// Controllers
const AuthController = require('../controllers/AuthController');
const RoomController = require('../controllers/RoomController');
const CategoryController = require('../controllers/CategoryController');
const ProductController = require('../controllers/ProductController');
const OrderController = require('../controllers/OrderController');

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  }
});
const upload = multer({ storage: storage });

// Routes

// Auth
router.post('/login', AuthController.login);
router.post('/register', upload.single('photo'), AuthController.register);

// Rooms
router.get('/room', RoomController.getAllRooms);
router.get('/rooms', RoomController.displayAllRooms);
router.post('/room', RoomController.createRoom);
router.patch('/room/:id', RoomController.updateRoom);

// Categories
router.get('/category', CategoryController.getAllCategories);
router.get('/categoryLookup', CategoryController.getCategoryLookup);
router.post('/category', CategoryController.createCategory);
router.delete('/category/:id', CategoryController.deleteCategory);

// Products
router.get('/product', ProductController.getAllProducts);
router.get('/listAllProducts', ProductController.listAllProducts);
router.get('/product/:id', ProductController.getProductById);
router.post('/product', upload.single('photo'), ProductController.createProduct);
router.patch('/product/:id', upload.single('photo'), ProductController.updateProduct);
router.delete('/product/:id', ProductController.deleteProduct);

// Orders
router.post('/order', OrderController.createOrder);
router.get('/user/:id/orders', OrderController.getUserOrders);

module.exports = router;
