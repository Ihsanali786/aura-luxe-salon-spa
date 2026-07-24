const QRCode = require('qrcode');

const generateBookingQR = async (bookingData) => {
  try {
    const payload = JSON.stringify({
      id: bookingData.bookingId,
      customer: bookingData.customerName,
      service: bookingData.serviceTitle,
      date: bookingData.date,
      time: bookingData.timeSlot,
      status: bookingData.status,
      verifiedBy: 'AURA Luxe Verification Node'
    });
    const qrDataUrl = await QRCode.toDataURL(payload, {
      color: {
        dark: '#D4AF37', // Luxury Champagne Gold
        light: '#0A0A0C'  // Dark obsidian
      },
      width: 300,
      margin: 2
    });
    return qrDataUrl;
  } catch (error) {
    console.error('QR Generation Error:', error);
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="%230A0A0C"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23D4AF37" font-size="14">QR: ${bookingData.bookingId}</text></svg>`;
  }
};

module.exports = { generateBookingQR };
