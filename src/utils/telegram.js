/**
 * Telegram Bot Utilities for sending notifications
 * Used to notify staff when leads are generated or appointments are made
 */

export const sendTelegramMessage = async (message) => {
  try {
    const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID

    if (!token || !chatId) {
      console.warn('Telegram credentials not configured')
      return false
    }

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    })

    return response.ok
  } catch (err) {
    console.error('Failed to send Telegram message:', err)
    return false
  }
}

export const notifyNewLead = async (leadData) => {
  const message = `
🚗 <b>New Lead Alert</b>

📧 <b>Name:</b> ${leadData.name}
📱 <b>Phone:</b> ${leadData.phone}
✉️ <b>Email:</b> ${leadData.email}
🚙 <b>Vehicle:</b> ${leadData.year} ${leadData.brand} ${leadData.model}
🔍 <b>Need:</b> ${leadData.need}

⏰ <b>Time:</b> ${new Date().toLocaleString()}
  `
  return await sendTelegramMessage(message)
}

export const notifyNewOrder = async (orderData) => {
  const message = `
✅ <b>New Order Created</b>

📋 <b>Order ID:</b> ${orderData.id}
👤 <b>Customer:</b> ${orderData.customerName}
📞 <b>Phone:</b> ${orderData.phone}
🚗 <b>Vehicle:</b> ${orderData.vehicleBrand} ${orderData.vehicleModel}
💳 <b>Plan:</b> ${orderData.plan}
💰 <b>Amount:</b> $${orderData.amount}

⏰ <b>Time:</b> ${new Date().toLocaleString()}
  `
  return await sendTelegramMessage(message)
}

export const notifyAppointment = async (appointmentData) => {
  const message = `
🗓️ <b>New Appointment Scheduled</b>

👤 <b>Customer:</b> ${appointmentData.customerName}
📅 <b>Date:</b> ${appointmentData.date}
🕐 <b>Time:</b> ${appointmentData.time}
🚗 <b>Vehicle:</b> ${appointmentData.vehicleBrand} ${appointmentData.vehicleModel}
📍 <b>Location:</b> ${appointmentData.location}
💬 <b>Notes:</b> ${appointmentData.notes || 'None'}

⏰ <b>Created:</b> ${new Date().toLocaleString()}
  `
  return await sendTelegramMessage(message)
}

export default {
  sendTelegramMessage,
  notifyNewLead,
  notifyNewOrder,
  notifyAppointment,
}
