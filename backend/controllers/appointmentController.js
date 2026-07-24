const { generateBookingQR } = require('../utils/qrGenerator');
const { getMemoryStore } = require('../utils/seeder');

exports.createAppointment = async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, serviceTitle, servicePrice, expertName, date, timeSlot, packageTier, notes } = req.body;

    const bookingId = 'AURA-' + Math.floor(10000 + Math.random() * 90000);

    const bookingData = {
      bookingId,
      customerName,
      customerEmail,
      customerPhone,
      serviceTitle,
      servicePrice: Number(servicePrice) || 0,
      expertName: expertName || 'Senior Specialist',
      date,
      timeSlot,
      packageTier: packageTier || 'Standard',
      notes: notes || '',
      status: 'Confirmed'
    };

    const qrCodeUrl = await generateBookingQR(bookingData);
    bookingData.qrCodeUrl = qrCodeUrl;

    try {
      const Appointment = require('../models/Appointment');
      const saved = await Appointment.create(bookingData);
      return res.status(201).json({ success: true, data: saved });
    } catch (e) {
      const memoryObj = { _id: 'app_' + Date.now(), ...bookingData, createdAt: new Date() };
      getMemoryStore().appointments.unshift(memoryObj);
      return res.status(201).json({ success: true, data: memoryObj });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    try {
      const Appointment = require('../models/Appointment');
      const list = await Appointment.find().sort({ createdAt: -1 });
      if (list && list.length > 0) {
        return res.json({ success: true, data: list });
      }
    } catch (e) {}

    res.json({ success: true, data: getMemoryStore().appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateAppointmentStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    try {
      const Appointment = require('../models/Appointment');
      const updated = await Appointment.findByIdAndUpdate(id, { status }, { new: true });
      if (updated) return res.json({ success: true, data: updated });
    } catch (e) {}

    const store = getMemoryStore();
    const item = store.appointments.find(a => String(a._id) === String(id) || a.bookingId === id);
    if (item) {
      item.status = status;
      return res.json({ success: true, data: item });
    }

    res.status(404).json({ success: false, message: 'Appointment not found' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
