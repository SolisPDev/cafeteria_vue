const { Category } = require('../models');

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    // Simulate pagination for Vue
    res.json({
      data: {
        data: categories,
        links: [
          { url: null, label: '&laquo; Previous', active: false },
          { url: '/category?page=1', label: '1', active: true },
          { url: null, label: 'Next &raquo;', active: false }
        ]
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCategoryLookup = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json({ data: categories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.create({ name });
    res.json({ status: 'success', data: category });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ message: 'Not found' });
    
    await category.destroy();
    res.json({ status: 'success' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
