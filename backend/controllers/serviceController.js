const { getMemoryStore } = require('../utils/seeder');

exports.getServices = async (req, res) => {
  try {
    const Service = require('../models/Service');
    let services = [];
    try {
      services = await Service.find().sort({ createdAt: -1 });
    } catch (e) {
      services = [];
    }

    if (!services || services.length === 0) {
      services = getMemoryStore().services;
    }

    res.json({ success: true, data: services });
  } catch (err) {
    res.json({ success: true, data: getMemoryStore().services });
  }
};

exports.createService = async (req, res) => {
  try {
    const newService = {
      _id: 'srv_' + Date.now(),
      ...req.body,
      createdAt: new Date()
    };

    try {
      const Service = require('../models/Service');
      const created = await Service.create(req.body);
      return res.status(201).json({ success: true, data: created });
    } catch (e) {
      getMemoryStore().services.unshift(newService);
      return res.status(201).json({ success: true, data: newService });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateService = async (req, res) => {
  const { id } = req.params;
  try {
    try {
      const Service = require('../models/Service');
      const updated = await Service.findByIdAndUpdate(id, req.body, { new: true });
      if (updated) return res.json({ success: true, data: updated });
    } catch (e) {}

    const store = getMemoryStore();
    const idx = store.services.findIndex(s => String(s._id) === String(id));
    if (idx !== -1) {
      store.services[idx] = { ...store.services[idx], ...req.body };
      return res.json({ success: true, data: store.services[idx] });
    }

    res.status(404).json({ success: false, message: 'Service not found' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteService = async (req, res) => {
  const { id } = req.params;
  try {
    try {
      const Service = require('../models/Service');
      await Service.findByIdAndDelete(id);
    } catch (e) {}

    const store = getMemoryStore();
    store.services = store.services.filter(s => String(s._id) !== String(id));
    res.json({ success: true, message: 'Service deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
