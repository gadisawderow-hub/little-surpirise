document.title = "GADO'S friends Prank for funny | A Love Note";

document.body.className = "love-page";
document.body.innerHTML = `
  <main class="app">
    <header class="intro">
      <p class="eyebrow">Gado prank ✨</p>
      <h1>Madaala hiriyummaa!!</h1>
      <p class="intro-copy">A sweet, playful way to make a note for someone special. 💌</p>
    </header>

    <section class="panel editor" aria-labelledby="form-title">
      <h2 id="form-title">Waa'ee Keessan lachuu natti Himi mee!!</h2>
      <p class="helper">Your details personalize the card. They cannot predict your future.</p>
      <form id="love-form">
        <div class="field-grid">
          <label>
            Your name
            <input name="yourName" type="text" maxlength="60" autocomplete="given-name" required>
          </label>
          <label>
            Your age
            <input name="yourAge" type="number" min="1" max="120" required>
          </label>
          <label>
            Your sex / gender
            <select name="yourGender" required>
              <option value="" selected disabled>Choose one</option>
              <option>female</option>
              <option>male</option>
              <option>Non-binary</option>
              <option>Another identity</option>
              <option>Prefer not to say</option>
            </select>
          </label>
          <label>
            Their name
            <input name="partnerName" type="text" maxlength="60" autocomplete="off" required>
          </label>
          <label>
            Their age
            <input name="partnerAge" type="number" min="1" max="120" required>
          </label>
          <label>
            Their sex / gender
            <select name="partnerGender" required>
              <option value="" selected disabled>Choose one</option>
              <option>Woman</option>
              <option>Man</option>
              <option>Non-binary</option>
              <option>Another identity</option>
              <option>Prefer not to say</option>
            </select>
          </label>
        </div>

        <label>
          yeroo Baay'ee Akkmitti sitti Dhiyaatu?
          <select name="treatment" required>
            <option value="" selected disabled>Deebii Qabatamaa Filadhu</option>
            <option value="respect">jaalala fi kabajaan</option>
            <option value="unsure">yeroo tokko tokko Gaariidha ,garuu qabatamaa Miti!</option>
            <option value="disrespect">Jibba naaf qaba</option>
          </select>
        </label>

        <label>
          What feels right for your relationship?
          <select name="plan" required>
            <option value="" selected disabled>Choose what feels true for you</option>
            <option value="grow">Keep building a future together</option>
            <option value="unsure">Take time and see how things go</option>
            <option value="space">Take some space to think</option>
          </select>
        </label>

        <p class="privacy-note">Names, age, and gender don't decide love or wealth. Only the relationship answers shape this just-for-fun outlook; nothing is saved or sent.</p>
        <button class="primary-button" type="submit">Make our love card 💖</button>
      </form>
    </section>

    <section id="result" class="panel result" aria-live="polite" hidden>
      <article class="love-card">
        <p class="emoji-art" aria-hidden="true">💌 ✨ 💖 ✨ 💌</p>
        <p class="eyebrow">A little note for <span id="card-partner"></span> 💌</p>
        <h2><span id="card-you"></span> &amp; <span id="card-partner-title"></span></h2>
        <p class="year-label">Your just-for-fun <span id="next-year"></span> outlook</p>
        <p id="forecast" class="forecast"></p>
        <p id="outlook-copy" class="outlook-copy"></p>
        <div class="love-score" aria-label="Just-for-fun love percentage">
          <div class="love-score-header">
            <span>Love match</span>
            <strong id="love-percent">0%</strong>
          </div>
          <div class="love-meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <span id="love-meter-fill"></span>
          </div>
          <p id="love-score-copy" class="love-score-copy"></p>
        </div>
        <div class="divider"></div>
        <p id="love-note" class="love-note"></p>
        <p class="wealth-note">About money: no one can know whether a person will be rich or poor from a name, age, or gender. Kindness, honesty, effort, and shared goals matter far more. 🌱</p>
        <p class="card-signoff">Made with a little hope and lots of heart ✨</p>
      </article>
      <div class="actions">
        <button id="print-button" class="primary-button" type="button">Print or save as PDF 🖨️</button>
        <button id="edit-button" class="secondary-button" type="button">Make another card</button>
      </div>
      <p class="disclaimer">This is a playful reflection, not a real prediction. Your choices and wellbeing matter most.</p>
    </section>

    <footer class="footer-note">Made for sharing a kind thought—not for telling anyone what they must do. 💛</footer>
  </main>
`;

const pageStyles = document.createElement("style");
pageStyles.textContent = `
  body.love-page {
    display: block !important;
    float: none;
    width: auto;
    min-height: 100vh;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #382c3a;
    background: linear-gradient(145deg, #fff5f5 0%, #fff8ed 48%, #f8edff 100%);
    font-family: Arial, Helvetica, sans-serif;
  }
  .love-page *, .love-page *::before, .love-page *::after { box-sizing: border-box; }
  .app { width: min(100% - 32px, 760px); margin: 0 auto; padding: 38px 0 28px; }
  .intro { margin: 0 auto 24px; text-align: center; }
  .eyebrow { margin: 0 0 8px; color: #a44f76; font-size: .82rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
  .intro h1 { margin: 0; color: #542f50; font-size: clamp(2.1rem, 7vw, 3.3rem); line-height: 1.08; }
  .intro-copy { margin: 12px 0 0; color: #725e70; font-size: 1.05rem; }
  .panel { padding: clamp(20px, 5vw, 34px); border: 1px solid rgba(133, 87, 124, .15); border-radius: 24px; background: rgba(255, 255, 255, .9); box-shadow: 0 18px 55px rgba(98, 53, 89, .12); }
  .editor h2 { margin: 0 0 6px; color: #542f50; font-size: 1.45rem; }
  .helper { margin: 0 0 22px; color: #746674; line-height: 1.5; }
  .field-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .editor label { display: grid; gap: 7px; margin: 0 0 16px; color: #4a3c4a; font-size: .93rem; font-weight: 700; }
  .editor input, .editor select { width: 100%; min-height: 46px; padding: 10px 12px; border: 1px solid #dfd1de; border-radius: 11px; background: #fff; color: #382c3a; font: inherit; font-weight: 400; }
  .editor input:focus, .editor select:focus { outline: 3px solid rgba(190, 105, 154, .22); border-color: #b96793; }
  .privacy-note { margin: 2px 0 18px; color: #756a75; font-size: .85rem; line-height: 1.55; }
  button { min-height: 46px; padding: 11px 18px; border: 0; border-radius: 12px; font: inherit; font-weight: 700; cursor: pointer; }
  button:focus-visible { outline: 3px solid #643c68; outline-offset: 3px; }
  .primary-button { color: white; background: linear-gradient(100deg, #ad507a, #7652a4); box-shadow: 0 8px 18px rgba(125, 68, 128, .2); }
  .primary-button:hover { filter: brightness(1.06); }
  .result { margin-top: 24px; }
  .love-card { max-width: 620px; margin: 0 auto; padding: clamp(18px, 5vw, 34px); border: 1px solid #f0d7e3; border-radius: 20px; background: linear-gradient(155deg, #fff9fc, #fffaf2); text-align: center; }
  .emoji-art { margin: 0 0 24px; font-size: clamp(2rem, 8vw, 3.2rem); letter-spacing: .12em; }
  .love-card h2 { margin: 0; color: #542f50; font-size: clamp(1.7rem, 6vw, 2.45rem); overflow-wrap: anywhere; }
  .year-label { margin: 12px 0 8px; color: #725e70; }
  .forecast { display: inline-block; margin: 8px 0; padding: 10px 16px; border-radius: 999px; color: #653e61; background: #f7e6f0; font-size: 1.15rem; font-weight: 700; }
  .outlook-copy { max-width: 500px; margin: 12px auto; color: #554854; line-height: 1.7; }
  .love-score { max-width: 500px; margin: 16px auto 0; padding: 14px 16px; border: 1px solid #ead7e5; border-radius: 14px; background: rgba(255,255,255,.72); text-align: left; }
  .love-score-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 9px; color: #654461; font-size: .95rem; }
  .love-score-header strong { color: #a44f76; font-size: 1.15rem; }
  .love-meter { height: 12px; overflow: hidden; border-radius: 999px; background: #eadfe8; }
  .love-meter span { display: block; width: 0; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #d887a8, #8b5cb2); transition: width .6s ease; }
  .love-score-copy { margin: 9px 0 0; color: #756a75; font-size: .86rem; line-height: 1.45; text-align: center; }
  .divider { width: 64px; height: 2px; margin: 22px auto; background: #e7bfd3; }
  .love-note { max-width: 500px; margin: 0 auto; color: #663d5c; font-size: 1.15rem; font-weight: 600; line-height: 1.7; }
  .wealth-note { max-width: 500px; margin: 22px auto 0; padding: 14px; border-radius: 12px; color: #62545f; background: #f7f0f7; font-size: .9rem; line-height: 1.6; }
  .card-signoff { margin: 20px 0 0; color: #a44f76; font-size: .9rem; font-weight: 700; }
  .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 20px; }
  .secondary-button { color: #694765; background: #f1e7f2; }
  .disclaimer, .footer-note { color: #786b77; font-size: .82rem; line-height: 1.5; text-align: center; }
  .disclaimer { margin: 14px 0 0; }
  .footer-note { margin: 22px 0 0; }
  [hidden] { display: none !important; }
  @media (max-width: 560px) {
    .app { width: min(100% - 22px, 760px); padding-top: 26px; }
    .field-grid { grid-template-columns: 1fr; gap: 0; }
  }
  @media print {
    body.love-page { min-height: auto; background: white; }
    .app { width: 100%; margin: 0; padding: 0; }
    .intro, .editor, .actions, .disclaimer, .footer-note { display: none !important; }
    .result { display: block !important; margin: 0; padding: 0; border: 0; box-shadow: none; }
    .love-card { max-width: none; border: 0; box-shadow: none; }
  }
`;
document.head.append(pageStyles);

const form = document.querySelector("#love-form");
const result = document.querySelector("#result");
const yourNameInput = form.querySelector('input[name="yourName"]');
const partnerNameInput = form.querySelector('input[name="partnerName"]');

form.addEventListener("submit", (event) => {
  event.preventDefault();

  yourNameInput.setCustomValidity(yourNameInput.value.trim() ? "" : "Please enter your name.");
  partnerNameInput.setCustomValidity(partnerNameInput.value.trim() ? "" : "Please enter their name.");
  if (!form.reportValidity()) return;

  const answers = new FormData(form);
  const yourName = String(answers.get("yourName")).trim();
  const partnerName = String(answers.get("partnerName")).trim();
  const treatment = answers.get("treatment");
  const plan = answers.get("plan");
  let forecast;
  let outlook;
  let note;
  let lovePercent;
  let scoreCopy;

  const relationshipScores = {
    respect: { grow: 96, unsure: 74, space: 58 },
    unsure: { grow: 68, unsure: 54, space: 39 },
    disrespect: { grow: 32, unsure: 20, space: 12 }
  };

  lovePercent = relationshipScores[treatment][plan];

  if (lovePercent >= 85) {
    scoreCopy = "Nama Ajaa'iba Baay'ee wal Jaalattuum.";
  } else if (lovePercent >= 65) {
    scoreCopy = "There is real potential if you keep communicating and growing together.";
  } else if (lovePercent >= 40) {
    scoreCopy = "This relationship needs honest talks, patience, and clear boundaries.";
  } else {
    scoreCopy = "Put safety and self-respect first. You deserve kindness every day.";
  }

  if (treatment === "disrespect") {
    forecast = "Pause and put your wellbeing first 🌧️";
    outlook = "You deserve kindness and respect every day. Let next year be guided by the actions you see and how you feel—not by a prediction. If you feel unsure, take time and talk with someone you trust.";
    note = `Dear ${partnerName}, I hope we can treat each other with honesty, patience, and respect. What matters most to me is that we both feel cared for. 💛`;
  } else if (treatment === "unsure") {
    forecast = "A mix of sunshine and clouds 🌤️";
    outlook = "There may be lovely moments and things to work through. Honest conversations, steady effort, and healthy boundaries can help you see whether you're growing in the same direction.";
    note = `Dear ${partnerName}, I care about what we share. I hope we can keep listening, learning, and showing each other kindness—one day at a time. 💌`;
  } else if (plan === "grow") {
    forecast = "Sunny and hopeful 🌞";
    outlook = "A hopeful year can grow from the kindness, trust, and teamwork you build together. Small everyday acts can make your next chapter meaningful.";
    note = `Dear ${partnerName}, I'm glad we're sharing this chapter. Let's fill the next year with laughter, honest talks, and little adventures together. 💖`;
  } else if (plan === "space") {
    forecast = "A quieter season to reflect 🌙";
    outlook = "Taking time to think is okay. Give yourself room to understand what you need, and make choices that feel respectful and right for you.";
    note = `Dear ${partnerName}, I care about you, and I hope we can give each other space to think with honesty and kindness. Whatever comes next, respect matters. 💛`;
  } else {
    forecast = "An open sky, one step at a time 🌥️";
    outlook = "You don't need to decide everything today. Keep noticing whether care, respect, and effort go both ways, and let your next steps come from honest conversations.";
    note = `Dear ${partnerName}, I value the moments we share. Let's be honest with each other and take our next steps with care. 💌`;
  }

  document.querySelector("#card-you").textContent = yourName;
  document.querySelector("#card-partner").textContent = partnerName;
  document.querySelector("#card-partner-title").textContent = partnerName;
  document.querySelector("#forecast").textContent = forecast;
  document.querySelector("#outlook-copy").textContent = outlook;
  document.querySelector("#love-note").textContent = note;
  document.querySelector("#love-percent").textContent = `${lovePercent}%`;
  document.querySelector("#love-meter-fill").style.width = `${lovePercent}%`;
  document.querySelector(".love-meter").setAttribute("aria-valuenow", String(lovePercent));
  document.querySelector("#love-score-copy").textContent = scoreCopy;
  document.querySelector("#next-year").textContent = String(new Date().getFullYear() + 1);
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#print-button").addEventListener("click", () => window.print());
document.querySelector("#edit-button").addEventListener("click", () => {
  form.reset();
  result.hidden = true;
  yourNameInput.setCustomValidity("");
  partnerNameInput.setCustomValidity("");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
