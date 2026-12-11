COMMUNICATION SKILLS PRACTICE QUIZ - SET 1

CONTENTS
- public/index.html: 50-question quiz website with automatic marking and explanations shown by the system. Students do not write explanations.
- netlify/functions/send-result.mjs: secure server-side Brevo email sender.
- netlify.toml: Netlify configuration.

GITHUB / NETLIFY
Upload the contents of this ZIP directly into the root of your GitHub repository. The repository root should contain the public folder, netlify folder, and netlify.toml file.
Netlify build settings: publish directory = public; functions directory = netlify/functions; leave the build command empty.

BREVO ENVIRONMENT VARIABLES
In Netlify Project configuration > Environment variables, add these three variables. Do not put their values in GitHub files:
- BREVO_API_KEY: your private Brevo API key.
- EMAIL_FROM: the exact sender email address verified in Brevo.
- RESULTS_EMAIL: the email address that should receive the organiser copy.
Keep all three values private in Netlify. Do not commit them to GitHub.
After adding or changing variables, trigger a new deploy.

EMAIL BEHAVIOUR
The function sends one result email to the student and a separate copy to the organiser address configured in RESULTS_EMAIL.

SECURITY AND PRIVACY
Never put API keys or email addresses used as environment-variable values into public website files, README files, or source code. Keep secrets only in Netlify environment variables.
The quiz collects student name, index number, and email address to deliver results. Tell classmates how these details will be used.

QUESTION SELECTION
This set contains 50 non-long-passage multiple-choice questions selected from the February 2021 paper, then renumbered for the quiz.

ANSWER-KEY NOTE
The source paper did not include an official answer key. Suggested answers and explanations are included for practice and should be checked against your lecturer's notes before treating them as official.
