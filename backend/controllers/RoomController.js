const { Room } = require('../models');

exports.getAllRooms = async (req, res) => {
  try {
    // Handling pagination if needed, but returning all as standard for now
    const rooms = await Room.findAll();
    res.json({ data: rooms });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.displayAllRooms = async (req, res) => {
  try {
    // For simplicity, mimicking paginated response format
    const rooms = await Room.findAll();
    res.json({
      data: rooms,
      links: [
        { url: null, label: '&laquo; Previous', active: false },
        { url: '/rooms?page=1', label: '1', active: true },
        { url: null, label: 'Next &raquo;', active: false }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createRoom = async (req, res) => {
  try {
    const { number } = req.body;
    const room = await Room.create({ number });
    res.json({ status: 'success', data: room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const { number } = req.body;
    const room = await Room.findByPk(id);
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }
    room.number = number;
    await room.save();
    res.json({ status: 'success', data: room });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
