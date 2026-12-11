const ORGANISER_EMAIL = "kwamejoshua703@gmail.com";
const SENDER_NAME = "Cybersecurity 1B Quiz";

export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed." }), {
      status: 405, headers: { "Content-Type": "application/json" }
    });
  }

  const apiKey = Netlify.env.get("BREVO_API_KEY");
  const fromEmail = Netlify.env.get("EMAIL_FROM");
  if (!apiKey || !fromEmail) {
    return new Response(JSON.stringify({ error: "Email service is not configured." }), {
      status: 503, headers: { "Content-Type": "application/json" }
    });
  }

  let data;
  try { data = await request.json(); }
  catch {
    return new Response(JSON.stringify({ error: "Invalid request body." }), {
      status: 400, headers: { "Content-Type": "application/json" }
    });
  }

  const student = data?.student || {};
  const name = String(student.name || "").trim().slice(0, 120);
  const index = String(student.index || "").trim().slice(0, 60);
  const email = String(student.email || "").trim().slice(0, 254);
  const score = Number(data?.score);
  const total = Number(data?.total);

  if (!name || !index || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !Number.isInteger(score) || score < 0 || score > 50 || total !== 50 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fromEmail)) {
    return new Response(JSON.stringify({ error: "Please check the submitted student details and email configuration." }), {
      status: 400, headers: { "Content-Type": "application/json" }
    });
  }

  const answers = data.answers || {};
  const explanations = data.explanations || {};
  const lines = [
    "Communication Skills Practice Quiz — Cybersecurity 1B",
    `Student: ${name}`,
    `Index number: ${index}`,
    `Student email: ${email}`,
    `Score: ${score} / ${total}`,
    `Submitted: ${new Date().toISOString()}`,
    "",
    "Submitted answers (question number: selected option index):",
    ...Object.entries(answers).slice(0, 50).map(([q, a]) => `Q${q}: option ${Number(a) + 1}`),
    "",
    "Explanations submitted for incorrect answers:",
    ...Object.entries(explanations).slice(0, 50).map(([q, explanation]) =>
      `Q${q}: ${String(explanation).slice(0, 1200)}`
    )
  ];
  const textContent = lines.join("\n");

  async function send(to, subject) {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        sender: { name: SENDER_NAME, email: fromEmail },
        to: [{ email: to }],
        subject,
        textContent
      })
    });
    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Brevo returned ${response.status}: ${detail.slice(0, 300)}`);
    }
    return response.json();
  }

  try {
    await send(email, `Your Communication Skills quiz result: ${score}/50`);
    await send(ORGANISER_EMAIL, `Cybersecurity 1B quiz submission: ${name} (${score}/50)`);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200, headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Email delivery failed. Please contact the organiser." }), {
      status: 502, headers: { "Content-Type": "application/json" }
    });
  }
};
