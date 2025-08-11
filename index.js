const venom = require('venom-bot');

venom
  .create({
    session: 'my-bot-session', // saves session so you don’t scan QR every time
    multidevice: true
  })
  .then((client) => start(client))
  .catch((err) => console.log(err));

function start(client) {
  client.onMessage((message) => {
    const text = message.body.trim().toLowerCase();
    if (message.isGroupMsg) return; // ignore groups

    if (["hi", "hello", "hey"].includes(text)) {
      sendMenu(client, message.from);
    } else if (text === "1") {
      client.sendText(message.from, "📋 Please share your project details and requirements, and we’ll prepare a free custom quote for you.");
    } else if (text === "2") {
      client.sendText(message.from, "🌐 You can view our portfolio here: https://appbitz.com/our-work");
    } else if (text === "3") {
      client.sendText(message.from, "📞 You can reach us at:\nCall: +91-7848934312\nEmail: appbitz18@gmail.com");
    } else {
      client.sendText(message.from, "❓ I didn't understand. Please type *hi* to see our menu.");
    }
  });
}

function sendMenu(client, to) {
  const reply =
    "👋 Hello! Welcome to *Appbitz* — Your Partner for Web & App Development 🚀\n\n" +
    "We create stunning, high-performing websites & mobile apps for individuals and businesses.\n\n" +
    "💼 *Our Services:*\n" +
    "• Custom Website Development\n" +
    "• Mobile App Development (Android & iOS)\n" +
    "• Web & App UI/UX Design\n" +
    "• E-Commerce Solutions\n" +
    "• Hosting & Domain Setup\n" +
    "• SEO & Analytics Integration\n\n" +
    "💰 *Pricing Plans:*\n" +
    "1️⃣ Starter — ₹9,999 (up to 5 static pages, responsive design, SEO setup, delivered in 7 days)\n" +
    "2️⃣ Business — ₹19,999 (up to 10 pages with Admin Panel, database integration, delivery in 15 days)\n" +
    "3️⃣ Enterprise — ₹49,999 (custom web/app, advanced admin panel, scalable backend, unlimited revisions)\n\n" +
    "📞 How can we help you today?\n" +
    "Reply with:\n" +
    "1 — Get a Quote\n" +
    "2 — See Portfolio\n" +
    "3 — Talk to an Expert";

  client.sendText(to, reply);
}
