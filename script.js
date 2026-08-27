// TRUST TRAP - CYBERSECURITY QUIZ GAME LOGIC

// 30 HIGH QUALITY CASE SCENARIOS
const CASES_DATABASE = {

  /* =====================================================
     ROOKIE CASES
     ===================================================== */

  rookie: [

    {
      id: "r1",
      contextHeader: "SMS Notification",
      title: "Account Security Alert",

      text: `SMS from an unknown number:

"Your Netflix account will be suspended today because
your payment could not be processed. Please update your
billing details at netflix-verify-account-update.com"`,

      answer: "SCAM",

      concept: "Lookalike Domain / SMS Phishing (Smishing)",

      explanation:
        "This is a scam because the message sends you to a website that is not Netflix's official website. A safer approach is to open the official Netflix app or website yourself and check your account there."
    },


    {
      id: "r2",
      contextHeader: "Bank SMS Notification",
      title: "Credit Card Bill Reminder",

      text: `SMS from "HDFC-BANK":

"Dear customer, your credit card bill of $142.50 is due
on 28th Aug. Pay using the HDFC Mobile Banking App or
visit www.hdfcbank.com. Ignore this message if already paid."`,

      answer: "SAFE",

      concept: "Official Domain & App Guidance",

      explanation:
        "This is safe because the message directs you to the bank's official app or official website. It does not ask you to provide your PIN, password, or other sensitive information through the message."
    },


    {
      id: "r3",
      contextHeader: "Workplace Email",
      title: "Gift Card Urgent Request",

      text: `You receive an email from someone claiming to be
your department manager, Alex Smith.

"Hi, I'm stuck in an urgent board meeting and my company
card isn't working. Please buy 5 $100 Google Play gift cards
and send me the codes. I will reimburse you by 5 PM."`,

      answer: "SCAM",

      concept: "Executive Impersonation / Gift Card Scam",

      explanation:
        "This is a scam because someone is asking you to buy gift cards and send the codes. Gift card codes can be used like cash and are commonly requested by scammers pretending to be managers or company executives."
    },


    {
      id: "r4",
      contextHeader: "Security Notification",
      title: "New Device Sign-In Alert",

      text: `Security email from no-reply@accounts.google.com:

"A new sign-in to your Google Account was detected on
a Windows PC in New York.

If this was you, no action is needed. If it was not you,
open your Google Account security settings directly at
myaccount.google.com."`,

      answer: "SAFE",

      concept: "Standard Out-of-Band Security Alert",

      explanation:
        "This is safe because it is a normal security notification and tells you to check your account by opening the official Google security page yourself. It does not ask you to reply with sensitive information."
    },


    {
      id: "r5",
      contextHeader: "WhatsApp Message",
      title: "Unplanned Lottery Winner",

      text: `WhatsApp message from an international number:

"CONGRATULATIONS! You have won $50,000 in the
Global Tech Sweepstakes!

To claim your prize, wire a processing fee of $150
to our officer through Western Union."`,

      answer: "SCAM",

      concept: "Advance-Fee Fraud",

      explanation:
        "This is a scam because you were not expecting or entering this competition, yet you are being asked to pay money before receiving the prize. This is a common advance-fee scam."
    },


    {
      id: "r6",
      contextHeader: "Delivery Service SMS",
      title: "Package Tracking Update",

      text: `SMS from "FedEx":

"Your package with tracking number #FX-984201 is out
for delivery today between 2:00 PM and 5:00 PM.

Track your package at fedex.com/tracking or through
the FedEx app."`,

      answer: "SAFE",

      concept: "Official Service Communication",

      explanation:
        "This is safe because the message provides normal delivery information and directs you to the official FedEx website or app to track the package."
    },


    {
      id: "r7",
      contextHeader: "Web Page Prompt",
      title: "Antivirus Security Warning",

      text: `While watching a movie on a streaming website,
a pop-up suddenly appears:

"WARNING! Your computer is infected with 5 viruses!

Call Apple Support immediately at 1-800-555-HELP
to clean your computer."`,

      answer: "SCAM",

      concept: "Fake Tech Support Pop-up",

      explanation:
        "This is a scam. A normal website cannot suddenly scan your entire computer and tell you that it has a specific number of viruses. Fake support warnings are often used to trick people into calling scammers."
    },


    {
      id: "r8",
      contextHeader: "Online Store Email",
      title: "Order Confirmation",

      text: `Email from orders@amazon.com:

"Thank you for your order #114-89210-99.

Item: Wireless Headphones
Price: $49.99

You can track or modify this order from the
Your Orders section on Amazon.com."`,

      answer: "SAFE",

      concept: "Standard Transaction Receipt",

      explanation:
        "This is safe because it is a normal order confirmation and directs you to manage the order through your Amazon account."
    },


    {
      id: "r9",
      contextHeader: "SMS Verification",
      title: "Verification Code Request",

      text: `You receive an Instagram password-reset code:

"Your password reset code is 492-104.
Do not share this code with anyone."

A few seconds later, someone messages you:

"I accidentally entered your phone number for my
password reset. Can you send me the code you received?"`,

      answer: "SCAM",

      concept: "Verification Code Hijacking",

      explanation:
        "This is a scam. Someone has triggered a password reset and is trying to get the verification code from you. Never share a verification code with another person."
    },


    {
      id: "r10",
      contextHeader: "Corporate IT Email",
      title: "Password Expiration Notice",

      text: `Email from your company's IT Helpdesk:

"Your corporate password will expire in 7 days.

To change it, press Ctrl+Alt+Del on your work
computer and follow the password-change option."`,

      answer: "SAFE",

      concept: "Standard OS Security Procedure",

      explanation:
        "This is safe because the email tells you to change your password using the normal security options on your work computer instead of asking you to enter your password on an external website."
    }

  ],


  /* =====================================================
     DETECTIVE CASES
     ===================================================== */

  detective: [

    {
      id: "d1",
      contextHeader: "Work Email",
      title: "Shared Document Notification",

      text: `You receive an email from your colleague Sarah Jenkins:

"Hi team, please review the Q3 financial report here:
company-portal.docs-share-net.com/view/q3-report"

The email looks normal, but you know Sarah is currently
away on annual leave.`,

      answer: "SCAM",

      concept: "Account Compromise / Lookalike Cloud Storage",

      explanation:
        "This is a scam because the message appears to come from a real colleague, but the document is hosted on an unrelated website instead of the company's approved storage system. A real account can also be compromised and used to send scams."
    },


    {
      id: "d2",
      contextHeader: "Vendor Email",
      title: "Invoice Payment Details Update",

      text: `A supplier you have worked with for several months
sends this email:

"Our bank account details for future payments have changed.
Please see the attached letter on our company letterhead.

For security, please call our accounts manager using our
usual office landline to confirm the new details."`,

      answer: "SAFE",

      concept: "Out-of-Band Callback Verification",

      explanation:
        "This is safe because the supplier is asking you to independently confirm the payment change using a trusted phone number. Important payment changes should be verified through another trusted communication channel."
    },


    {
      id: "d3",
      contextHeader: "SMS Alert",
      title: "Postal Package Address Correction",

      text: `SMS from an unknown number:

"USPS Alert: Package #94001000 cannot be delivered
because the street number is incomplete.

Update your address within 12 hours at
usps.redeliver-track-notice.org or the package
will be returned."`,

      answer: "SCAM",

      concept: "Smishing / Fake Parcel Portal",

      explanation:
        "This is a scam because the message uses a website that is not the official USPS domain. Fake delivery messages often try to make people enter payment or personal information."
    },


    {
      id: "d4",
      contextHeader: "SaaS Subscription Email",
      title: "Slack Workspace Update",

      text: `Email from feedback@slack.com:

"We have updated our terms of service regarding
data retention.

No action is required from workspace administrators.
You can review the full terms at slack.com/terms."`,

      answer: "SAFE",

      concept: "Informational Policy Notice",

      explanation:
        "This is safe because it is simply an informational update from the official Slack domain. It does not pressure you to provide credentials or download anything."
    },


    {
      id: "d5",
      contextHeader: "Customer Support Message",
      title: "Social Media Verification Badge",

      text: `You receive a direct message from an account called
"@TwitterSupport_VerifyOfficial":

"Congratulations! Your account is eligible for an
immediate blue verification badge.

Click this link and enter your current login details
to confirm ownership."`,

      answer: "SCAM",

      concept: "Social Media Credential Harvesting",

      explanation:
        "This is a scam because the account is asking you to enter your login details through an external website. Social media verification should be handled through the platform's official settings and processes."
    },


    {
      id: "d6",
      contextHeader: "Banking App Alert",
      title: "Unusual Transaction Flag",

      text: `Your bank's app shows this notification:

"Security Notice:
A $850 transaction was attempted at Electronics City
using your card ending in 4412.

Did you make this purchase?
Reply YES or NO."`,

      answer: "SAFE",

      concept: "Interactive Two-Way Fraud Alert",

      explanation:
        "This is safe because banks commonly send short fraud alerts asking customers to confirm whether they made a transaction. The notification does not ask for a PIN, password, or other sensitive information."
    },


    {
      id: "d7",
      contextHeader: "HR Email",
      title: "Mandatory Employee Survey",

      text: `Email from your company's HR department:

"All employees must complete the annual workplace
survey by 5 PM today.

Log in with your Microsoft 365 credentials at
forms-office365-survey.com."`,

      answer: "SCAM",

      concept: "Credential Phishing via Lookalike Domain",

      explanation:
        "This is a scam because the survey asks for Microsoft credentials on a separate website rather than using the company's normal Microsoft or internal systems. The website name is designed to look official."
    },


    {
      id: "d8",
      contextHeader: "GitHub Notification",
      title: "Secret Key Exposure Alert",

      text: `Email from notifications@github.com:

"Security Alert:
A public commit in repository 'project-v1' contained
an exposed API key.

The key has been automatically revoked.

Log in to github.com and check your Security tab."`,

      answer: "SAFE",

      concept: "Automated Secret Scanning Alert",

      explanation:
        "This is safe because GitHub can automatically detect exposed secrets and revoke them. The message also directs you to open GitHub directly instead of asking you to enter information through an external link."
    },


    {
      id: "d9",
      contextHeader: "Payment Gateway Email",
      title: "PayPal Payment Pending",

      text: `Email claiming to be from PayPal:

"You received a payment of $350 for item #8891.

The money is being held until you send the tracking
number to payment-verification@mail-verify.net."`,

      answer: "SCAM",

      concept: "Escrow Fraud / Spoofed Payment Notification",

      explanation:
        "This is a scam because the email is not coming from an official PayPal domain and is trying to make you ship an item based on a payment that may not actually exist."
    },


    {
      id: "d10",
      contextHeader: "Cloud Infrastructure Email",
      title: "AWS Maintenance Schedule",

      text: `Email from Amazon AWS:

"EC2 instance i-0a8b92c in us-east-1 is scheduled
for hardware maintenance on September 5.

No action is required if your instance is part of
an Auto Scaling group."`,

      answer: "SAFE",

      concept: "Routine Infrastructure Advisory",

      explanation:
        "This is safe because it is a normal technical maintenance notification containing specific information about an AWS resource and does not ask you for credentials or payment."
    }

  ],


  /* =====================================================
     EXPERT CASES
     ===================================================== */

  expert: [

    {
      id: "e1",
      contextHeader: "Calendar Invitation",
      title: "Urgent Client Strategy Meeting",

      text: `You receive a Google Calendar invitation from Marcus,
a client you are currently working with.

The meeting is called "Urgent Sync: Q4 Contract Adjustments."

The invitation includes this meeting link:
zoom-meetings-app.com/j/948102931`,

      answer: "SCAM",

      concept: "Typosquatted Meeting Domain Phishing",

      explanation:
        "This is a scam because the meeting link is not the official Zoom domain. Even when a real client appears to be involved, an account or invitation can be compromised. The link should be independently verified before entering credentials."
    },


    {
      id: "e2",
      contextHeader: "IT Security Email",
      title: "Security Drill Confirmation",

      text: `You receive an email from your company's
Information Security team:

"Our monthly security awareness exercise has ended.

If you recently reported an email about 'Executive
Compensation Updates,' thank you for following the
correct reporting process.

No further action is required."`,

      answer: "SAFE",

      concept: "Internal Security Awareness Drill",

      explanation:
        "This is safe because it is a normal internal security-awareness message. It confirms a previously reported simulation and does not ask you to provide credentials, money, or other information."
    },


    {
      id: "e3",
      contextHeader: "Workplace Slack Message",
      title: "Jira Integration Update",

      text: `A Jira integration in your company's Slack workspace
shows this message:

"Jira Cloud needs permission again because of an API update.
Click Re-authenticate Jira Integration."

The login page that opens looks like a Microsoft login page,
but the website address ends with:
oauth-authorize-app.cloud`,

      answer: "SCAM",

      concept: "Consent Phishing / Lookalike Login Page",

      explanation:
        "This is a scam because the page may look like Microsoft, but the actual website belongs to oauth-authorize-app.cloud. Attackers can copy the appearance of trusted login pages to steal credentials or permissions."
    },


    {
      id: "e4",
      contextHeader: "Corporate Payroll Announcement",
      title: "Payroll System Migration",

      text: `Your company's HR director sends an announcement:

"In 30 days, we will move from PayChex to Workday.

More information is available on the company's internal
intranet. Live question-and-answer sessions will be held
every Thursday through Microsoft Teams."`,

      answer: "SAFE",

      concept: "Internal Intranet & Advance Notice",

      explanation:
        "This is safe because the announcement gives employees plenty of advance notice, directs them to the company's internal system, and provides normal internal meetings for questions. It does not ask employees to provide sensitive information immediately."
    },


    {
      id: "e5",
      contextHeader: "CFO Email",
      title: "Confidential Acquisition Wire Transfer",

      text: `You receive an email from your company's CFO:

"We are finalizing a confidential acquisition.
Please do not discuss this with anyone because of the NDA.

Process a $48,500 wire transfer to the legal escrow
account listed in the attached document today."

The email passes normal SPF and DKIM checks.`,

      answer: "SCAM",

      concept: "Executive Business Email Compromise (BEC)",

      explanation:
        "This is a scam because the request asks for a large payment while telling the employee not to discuss it with anyone or follow normal financial approval procedures. Passing SPF and DKIM does not prove that the request itself is legitimate. The account could have been compromised."
    },


    {
      id: "e6",
      contextHeader: "Automated CI/CD Notification",
      title: "Production Deployment Failure",

      text: `A message appears in your company's private developer
Slack channel:

"Build #1094 failed on the main branch.

Error: Environment variable DB_PASS is missing.

Check the deployment logs on the company's internal
Jenkins server at jenkins.local.net."`,

      answer: "SAFE",

      concept: "Internal Development Resource",

      explanation:
        "This is safe because the message appears in the company's private development environment and refers to a specific build and internal Jenkins server. The situation matches a normal software-development workflow."
    },


    {
      id: "e7",
      contextHeader: "Domain Registrar Email",
      title: "Critical Domain Expiration",

      text: `You receive an email saying:

"URGENT: The automatic renewal payment for
your company's domain has failed.

Your domain will be released for auction in 24 hours.

Log in immediately to clear the balance."`,

      answer: "SCAM",

      concept: "Domain Registrar Impersonation / Urgency Trap",

      explanation:
        "This is a scam because it uses extreme urgency to pressure you into logging into an unfamiliar website. Domain registration and expiration normally involve longer processes and notifications from the actual registrar."
    },


    {
      id: "e8",
      contextHeader: "Security Key WebAuthn Prompt",
      title: "Hardware Security Key Login",

      text: `You are logging into your company's Okta portal.

The browser displays:

"Touch your YubiKey security key to complete login."

The website address shown in the browser is:
okta.company.com`,

      answer: "SAFE",

      concept: "WebAuthn / FIDO2 Phishing-Resistant Authentication",

      explanation:
        "This is safe because the login is happening on the company's real Okta domain and is asking for a physical security key. WebAuthn security keys are designed to verify the real website before completing authentication."
    },


    {
      id: "e9",
      contextHeader: "IT Helpdesk Phone Call",
      title: "Helpdesk MFA Approval Request",

      text: `Someone claiming to be from your company's IT Helpdesk
calls you:

"We detected unusual activity on your computer.
We just sent an authentication request to your phone.

Please approve it now so we can install the security patch."`,

      answer: "SCAM",

      concept: "MFA Fatigue / Helpdesk Social Engineering",

      explanation:
        "This is a scam because the caller is asking you to approve an authentication request that you did not start yourself. Attackers can repeatedly trigger MFA requests and then call victims pretending to be IT support."
    },


    {
      id: "e10",
      contextHeader: "Bank Fraud Department Phone Call",
      title: "Suspected Wire Fraud Investigation",

      text: `Your bank's fraud department calls you:

"We noticed a $12,000 wire transfer from your business
account. We have temporarily blocked it.

Do not give me your PIN or password. Please open your
official banking app and check the Alert Center to review
the transaction."`,

      answer: "SAFE",

      concept: "Zero-Trust Verification Protocol",

      explanation:
        "This is safe because the caller does not ask for passwords, PINs, or verification codes. Instead, they tell you to independently open the official banking app and verify the alert yourself."
    }

  ]
};


/* =====================================================
   GAME STATE
   ===================================================== */

const state = {
  difficulty: null,
  cases: [],
  currentIndex: 0,
  score: 0,
  wrong: 0,
  timeouts: 0,
  timerInterval: null,
  timeLeft: 25,
  isAnswered: false,
};


/* =====================================================
   DOM ELEMENTS
   ===================================================== */

const screens = {
  home: document.getElementById("home-screen"),
  difficulty: document.getElementById("difficulty-screen"),
  quiz: document.getElementById("quiz-screen"),
  results: document.getElementById("results-screen"),
};

const startGameBtn = document.getElementById("start-game-btn");
const difficultyCards = document.querySelectorAll(".difficulty-card");

const currentDiffTag = document.getElementById("current-diff-tag");
const caseNumEl = document.getElementById("case-num");
const totalCasesEl = document.getElementById("total-cases");
const timerCountEl = document.getElementById("timer-count");
const progressFill = document.getElementById("progress-fill");

const contextHeaderEl = document.getElementById("context-header");
const caseTitleEl = document.getElementById("case-title");
const scenarioBoxEl = document.getElementById("scenario-box");

const btnSafe = document.getElementById("btn-safe");
const btnScam = document.getElementById("btn-scam");

const feedbackPanel = document.getElementById("feedback-panel");
const feedbackHeader = document.getElementById("feedback-header");
const feedbackBadge = document.getElementById("feedback-badge");
const verdictTitle = document.getElementById("verdict-title");
const conceptText = document.getElementById("concept-text");
const explanationText = document.getElementById("explanation-text");
const nextCaseBtn = document.getElementById("next-case-btn");

const resultDiffBadge = document.getElementById("result-diff-badge");
const finalAccuracyEl = document.getElementById("final-accuracy");
const statScoreEl = document.getElementById("stat-score");
const statWrongEl = document.getElementById("stat-wrong");
const statTimeoutsEl = document.getElementById("stat-timeouts");
const perfTitleEl = document.getElementById("perf-title");
const perfDescEl = document.getElementById("perf-desc");

const restartBtn = document.getElementById("restart-btn");
const changeDiffBtn = document.getElementById("change-diff-btn");


/* =====================================================
   UTILITY FUNCTIONS
   ===================================================== */

function shuffleArray(array) {

  const arr = [...array];

  for (let i = arr.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}


function showScreen(screenName) {

  Object.keys(screens).forEach((key) => {

    if (key === screenName) {

      screens[key].classList.remove("hidden");

      setTimeout(() => {
        screens[key].classList.add("active");
      }, 10);

    } else {

      screens[key].classList.remove("active");
      screens[key].classList.add("hidden");

    }

  });

}


/* =====================================================
   EVENT LISTENERS
   ===================================================== */

startGameBtn.addEventListener("click", () => {

  showScreen("difficulty");

});


difficultyCards.forEach((card) => {

  card.addEventListener("click", () => {

    const diff = card.dataset.difficulty;

    initQuiz(diff);

  });

});


btnSafe.addEventListener("click", () => {

  handleAnswer("SAFE");

});


btnScam.addEventListener("click", () => {

  handleAnswer("SCAM");

});


nextCaseBtn.addEventListener("click", nextCase);


restartBtn.addEventListener("click", () => {

  initQuiz(state.difficulty);

});


changeDiffBtn.addEventListener("click", () => {

  showScreen("difficulty");

});


/* =====================================================
   GAME FLOW CONTROLLER
   ===================================================== */

function initQuiz(difficulty) {

  state.difficulty = difficulty;

  state.cases = shuffleArray(CASES_DATABASE[difficulty]);

  state.currentIndex = 0;

  state.score = 0;

  state.wrong = 0;

  state.timeouts = 0;

  currentDiffTag.textContent = difficulty.toUpperCase();

  totalCasesEl.textContent = state.cases.length;

  showScreen("quiz");

  loadCase();

}


/* =====================================================
   LOAD CASE
   ===================================================== */

function loadCase() {

  clearInterval(state.timerInterval);

  state.isAnswered = false;

  state.timeLeft = 25;

  const currentCase = state.cases[state.currentIndex];


  // Update case information

  caseNumEl.textContent = state.currentIndex + 1;

  contextHeaderEl.textContent = currentCase.contextHeader;

  caseTitleEl.textContent = currentCase.title;

  scenarioBoxEl.textContent = currentCase.text;


  // Update progress

  const progressPercent =
    ((state.currentIndex + 1) / state.cases.length) * 100;

  progressFill.style.width = `${progressPercent}%`;


  // Enable answer buttons

  btnSafe.disabled = false;

  btnScam.disabled = false;


  // Reset feedback panel

  feedbackPanel.classList.add("hidden");

  feedbackPanel.className = "feedback-panel hidden";


  // Start 25-second timer

  updateTimerDisplay();

  startTimer();

}


/* =====================================================
   TIMER
   ===================================================== */

function startTimer() {

  state.timerInterval = setInterval(() => {

    state.timeLeft--;

    updateTimerDisplay();

    if (state.timeLeft <= 0) {

      clearInterval(state.timerInterval);

      handleTimeout();

    }

  }, 1000);

}


function updateTimerDisplay() {

  timerCountEl.textContent = state.timeLeft;

  timerCountEl.parentElement.className = "timer-display";


  if (state.timeLeft <= 5) {

    timerCountEl.parentElement.classList.add("timer-urgent");

  }

  else if (state.timeLeft <= 10) {

    timerCountEl.parentElement.classList.add("timer-warning");

  }

}


/* =====================================================
   HANDLE ANSWER
   ===================================================== */

function handleAnswer(userChoice) {

  if (state.isAnswered) {
    return;
  }

  state.isAnswered = true;

  clearInterval(state.timerInterval);

  btnSafe.disabled = true;

  btnScam.disabled = true;


  const currentCase = state.cases[state.currentIndex];

  const isCorrect = userChoice === currentCase.answer;


  if (isCorrect) {

    state.score++;

    showFeedback("CORRECT", true, currentCase);

  }

  else {

    state.wrong++;

    showFeedback("INCORRECT", false, currentCase);

  }

}


/* =====================================================
   HANDLE TIMEOUT
   ===================================================== */

function handleTimeout() {

  if (state.isAnswered) {
    return;
  }

  state.isAnswered = true;

  btnSafe.disabled = true;

  btnScam.disabled = true;

  state.timeouts++;

  const currentCase = state.cases[state.currentIndex];

  showFeedback("TIMEOUT", false, currentCase);

}


/* =====================================================
   SHOW FEEDBACK
   ===================================================== */

function showFeedback(type, isCorrect, currentCase) {

  feedbackPanel.classList.remove("hidden");


  if (type === "CORRECT") {

    feedbackPanel.className =
      "feedback-panel correct-panel";

    feedbackBadge.textContent =
      "✓ CORRECT";

    verdictTitle.textContent =
      `VERDICT IS ${currentCase.answer}`;

  }

  else if (type === "INCORRECT") {

    feedbackPanel.className =
      "feedback-panel incorrect-panel";

    feedbackBadge.textContent =
      "✗ INCORRECT";

    verdictTitle.textContent =
      `CORRECT ANSWER WAS ${currentCase.answer}`;

  }

  else {

    feedbackPanel.className =
      "feedback-panel timeout-panel";

    feedbackBadge.textContent =
      "⌛ TIME'S UP!";

    verdictTitle.textContent =
      `CORRECT ANSWER WAS ${currentCase.answer}`;

  }


  conceptText.textContent =
    currentCase.concept;

  explanationText.textContent =
    currentCase.explanation;

}


/* =====================================================
   NEXT CASE
   ===================================================== */

function nextCase() {

  state.currentIndex++;


  if (state.currentIndex < state.cases.length) {

    loadCase();

  }

  else {

    showFinalResults();

  }

}


/* =====================================================
   FINAL RESULTS
   ===================================================== */

function showFinalResults() {

  showScreen("results");

  const total = state.cases.length;

  const accuracy =
    Math.round((state.score / total) * 100);


  resultDiffBadge.textContent =
    `${state.difficulty.toUpperCase()} ASSESSMENT COMPLETE`;

  finalAccuracyEl.textContent =
    `${accuracy}%`;

  statScoreEl.textContent =
    `${state.score} / ${total}`;

  statWrongEl.textContent =
    state.wrong;

  statTimeoutsEl.textContent =
    state.timeouts;


  const evalRes =
    getPerformanceEvaluation(
      state.difficulty,
      accuracy
    );


  perfTitleEl.textContent =
    evalRes.title;

  perfDescEl.textContent =
    evalRes.desc;

}


/* =====================================================
   PERFORMANCE EVALUATION
   ===================================================== */

function getPerformanceEvaluation(difficulty, accuracy) {

  const diffUpper =
    difficulty.toUpperCase();


  if (accuracy >= 80) {

    return {

      title:
        `🏆 YOU'RE A PRO AT ${diffUpper} LEVEL!`,

      desc:
        `Exceptional vigilance! You scored ${accuracy}% on the ${diffUpper} threat level. You successfully identified the situations and paid attention to important cybersecurity details.`

    };

  }


  else if (accuracy >= 50) {

    return {

      title:
        `🕵️ SOLID DEFENSIVE SKILLS!`,

      desc:
        `Good effort! You scored ${accuracy}% on the ${diffUpper} threat level. You recognized many important warning signs, but a few subtle situations caught you off guard.`

    };

  }


  else {

    return {

      title:
        `📚 YOU NEED MORE STUDY`,

      desc:
        `You scored ${accuracy}% on the ${diffUpper} threat level. Review the explanations from the cases and keep practicing how to identify social engineering and scam techniques.`

    };

  }

}