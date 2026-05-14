import emailjs from "@emailjs/browser";

export const sendOrderEmail = async (data) => {
  try {
    console.log("📨 DATA EMAILJS :", data);

    // 🧠 PUBLIC KEY (tu peux aussi la mettre ici)
    const PUBLIC_KEY = "biZE0H7HJ0rOPRkqm";

    // 1️⃣ EMAIL POUR LE RESTAURANT
    await emailjs.send(
      "service_zeiht29",
      "template_i6c0jxv", // 👈 template restaurant (ou ton ancien)
      {
        to_email: "edzebaasma6@gmail.com",
        name: data.name,
        email: data.email,
        order: data.order,
        total: data.total,
        payment: data.payment
      },
      PUBLIC_KEY
    );

    // 2️⃣ EMAIL POUR LE CLIENT
    await emailjs.send(
      "service_zeiht29",
      "template_o0bunh2", // 👈 template client
      {
        to_email: data.email,
        name: data.name,
        email: data.email,
        order: data.order,
        total: data.total,
        payment: data.payment
      },
      PUBLIC_KEY
    );

    console.log("Emails envoyés ✅");
  } catch (error) {
    console.log("Erreur email ❌", error);
  }
};