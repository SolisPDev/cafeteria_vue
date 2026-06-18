const { Order, OrderProduct, Product, User, Room } = require('../models');

exports.createOrder = async (req, res) => {
  try {
    const { room, notes, price, user_id, products } = req.body;
    
    // Create the order
    const order = await Order.create({
      notes,
      price,
      user_id,
      room_id: room || null
    });

    // Parse the products JSON string
    if (products) {
      const productsArray = JSON.parse(products);
      // Expected structure: [{ id: 1, quantity: 2, price: 10 }, ...]
      
      for (const prod of productsArray) {
        await OrderProduct.create({
          order_id: order.id,
          product_id: prod.id,
          quantity: prod.quantity
        });
      }
    }

    res.json({ status: 'done', data: order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const { id } = req.params;
    const orders = await Order.findAll({
      where: { user_id: id },
      include: [
        { model: Product },
        { model: Room }
      ]
    });

    res.json({
      data: orders,
      links: [
        { url: null, label: '&laquo; Previous', active: false },
        { url: `/user/${id}/orders?page=1`, label: '1', active: true },
        { url: null, label: 'Next &raquo;', active: false }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
