
const SENDER_NAME = "Cybersecurity 1B Quiz";

export default async (request) => {
  // Only accept POST requests
  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed." }),
      {
        status: 405,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  // Read environment variables from Netlify
  const apiKey = Netlify.env.get("BREVO_API_KEY");
  const fromEmail = Netlify.env.get("EMAIL_FROM");
  const organiserEmail = Netlify.env.get("RESULTS_EMAIL");

  // Log whether settings exist without exposing secret values
  console.log("Email configuration check:", {
    apiKeyPresent: Boolean(apiKey),
    senderPresent: Boolean(fromEmail),
    organiserPresent: Boolean(organiserEmail)
  });

  if (!apiKey || !fromEmail || !organiserEmail) {
    console.error("Email configuration is incomplete.");

    return new Response(
      JSON.stringify({ error: "Email service is not configured." }),
      {
        status: 503,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  // Read submitted quiz information
  let data;

  try {
    data = await request.json();
  } catch (error) {
    console.error("Could not read request body:", error);

    return new Response(
      JSON.stringify({ error: "Invalid request body." }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  const student = data?.student || {};

  const name = String(student.name || "").trim().slice(0, 120);
  const index = String(student.index || "").trim().slice(0, 60);
  const email = String(student.email || "").trim().slice(0, 254);

  const score = Number(data?.score);
  const total = Number(data?.total);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validate submitted information
  if (
    !name ||
    !index ||
    !validEmail.test(email) ||
    !validEmail.test(fromEmail) ||
    !validEmail.test(organiserEmail) ||
    !Number.isInteger(score) ||
    score < 0 ||
    score > 50 ||
    total !== 50
  ) {
    console.error("Submitted information failed validation.");

    return new Response(
      JSON.stringify({
        error: "Please check the submitted student details and email configuration."
      }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  // Prepare the student's quiz result
  const answers = data.answers || {};

  const lines = [
    "Communication Skills Practice Quiz - Cybersecurity 1B",
    `Student: ${name}`,
    `Index number: ${index}`,
    `Student email: ${email}`,
    `Score: ${score} / ${total}`,
    `Submitted: ${new Date().toISOString()}`,
    "",
    "Submitted answers (question number: selected option index):",
    ...Object.entries(answers)
      .slice(0, 50)
      .map(([q, a]) => `Q${q}: option ${Number(a) + 1}`)
  ];

  const textContent = lines.join("\n");

  // Send an email through Brevo
  async function send(to, subject) {
    console.log("Attempting email delivery:", {
      recipient: to,
      subject
    });

    const response = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          "api-key": apiKey,
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          sender: {
            name: SENDER_NAME,
            email: fromEmail
          },
          to: [{ email: to }],
          subject,
          textContent
        })
      }
    );

    const responseText = await response.text();

    if (!response.ok) {
      console.error("Brevo rejected the email:", {
        status: response.status,
        response: responseText.slice(0, 1000)
      });

      throw new Error(
        `Brevo returned status ${response.status}: ${responseText.slice(0, 1000)}`
      );
    }

    console.log("Brevo accepted the email:", {
      recipient: to,
      status: response.status
    });

    return responseText;
  }

  // Send separate emails to the student and organiser
  try {
    await send(
      email,
      `Your Communication Skills quiz result: ${score}/50`
    );

    await send(
      organiserEmail,
      `Cybersecurity 1B quiz submission: ${name} (${score}/50)`
    );

    console.log("Both result emails were accepted by Brevo.");

    return new Response(
      JSON.stringify({ ok: true }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );

  } catch (error) {
    console.error("Brevo email delivery failed:", error);

    return new Response(
      JSON.stringify({
        error: "Email delivery failed. Please contact the organiser."
      }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};
