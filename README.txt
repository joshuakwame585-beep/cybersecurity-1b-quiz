COMMUNICATION SKILLS PRACTICE QUIZ — SET 1
Organiser results address: kwamejoshua703@gmail.com

CONTENTS
- public/index.html: 50-question quiz website
- netlify/functions/send-result.mjs: secure server-side Brevo email sender
- netlify.toml: Netlify configuration

DEPLOY WITH NETLIFY (EMAIL FUNCTION INCLUDED)
The email function must be deployed as a Netlify Function. A plain static drag-and-drop upload may publish only the web page and may not build/deploy the function. Use a Git repository connected to Netlify or the Netlify CLI so the function is included.

EMAIL SETUP — BREVO
1. Create a Brevo account and verify a sender address that you control. Brevo may require you to authenticate a domain for reliable sending to external recipients; follow the sender/domain verification steps shown in your Brevo account.
2. In Brevo, create an API key. Keep it private.
3. In Netlify, open your site's environment variables (Site configuration / Environment variables) and add:
   BREVO_API_KEY = your private Brevo API key
   EMAIL_FROM = the exact verified sender email address in Brevo
   Example format for EMAIL_FROM: your-verified-address@example.com
4. Save the variables and redeploy the site.
5. Test with your own email address before sharing the quiz link.

EMAIL BEHAVIOUR
The function sends one email to the student and a separate copy to kwamejoshua703@gmail.com. At 100 students, that is 200 outgoing emails. Brevo's free daily allowance is subject to its current plan limits and account verification.

SECURITY AND PRIVACY
- Never paste your Brevo API key into public website files or share it with students.
- Add the key only as a private Netlify environment variable.
- The function sends separate messages so students do not see one another's email addresses.
- The quiz collects student name, index number and email address. Tell classmates these details are used to deliver their result and the organiser's copy. Share results only with the intended recipients.

QUESTION SELECTION
This set contains 50 non-long-passage multiple-choice questions selected from the February 2021 paper, then renumbered for the quiz. The longer passage comprehension questions are excluded.

ANSWER-KEY NOTE
The source paper did not include an official answer key. Suggested answers and explanations are included in the practice site and should be checked against your lecturer's notes before using this as an official marking standard.
