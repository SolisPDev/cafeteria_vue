const { Product, Category } = require('../models');

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({ include: [Category] });
    // Similar paginated format for vue
    res.json({
      data: products,
      links: [
        { url: null, label: '&laquo; Previous', active: false },
        { url: '/product?page=1', label: '1', active: true },
        { url: null, label: 'Next &raquo;', active: false }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.listAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({ include: [Category] });
    res.json({ data: products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: [Category] });
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json({ data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { name, price, category_id } = req.body;
    let photo = null;
    if (req.file) {
      photo = req.file.path;
    }

    const product = await Product.create({ name, price, category_id, photo });
    res.json({ status: 'success', data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category_id } = req.body;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Not found' });

    product.name = name || product.name;
    product.price = price || product.price;
    product.category_id = category_id || product.category_id;
    if (req.file) {
      product.photo = req.file.path;
    }
    await product.save();
    res.json({ status: 'success', data: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    
    await product.destroy();
    res.json({ status: 'success' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
