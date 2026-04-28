import { Hono } from 'hono'

const app = new Hono()

// 1. Home Status Route (The one currently showing on your home page)
app.get('/api/status', (c) => {
  return c.json({
    message: "Backend is running!",
    success: true
  })
})

// 2. SOS Emergency Route (New! This will receive your SOS alerts)
app.post('/api/emergency', async (c) => {
  const body = await c.req.json();
  
  // Look at your VS Code Terminal—the data will appear there!
  console.log("🚨 SOS ALERT RECEIVED AT SERVER:", body);

  return c.json({
    success: true,
    message: "Emergency responders have been notified!",
    receivedData: body
  });
})

export default app
