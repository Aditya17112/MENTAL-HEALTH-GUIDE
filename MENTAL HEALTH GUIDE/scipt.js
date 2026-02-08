const moodButtons = document.querySelectorAll(".mood-btn");
const moodTitle = document.getElementById("mood-title");
const moodMessage = document.getElementById("mood-message");
const newQuoteBtn = document.getElementById("new-quote");
const quoteText = document.getElementById("quote-text");
const userInput = document.getElementById("userInput");
const analyzeBtn = document.getElementById("analyze-btn");

const moodTips = {
  happy: {
    title: "😊 Keep That Smile Alive!",
    message: "Spread your joy! Gratitude journals help you stay happy longer 🌸",
    bg: "linear-gradient(135deg, #a1ffce, #faffd1)"
  },
  sad: {
    title: "😢 It's Okay to Feel Down",
    message: "Allow yourself to rest. Talk to someone you trust 💙",
    bg: "linear-gradient(135deg, #89f7fe, #66a6ff)"
  },
  stressed: {
    title: "😖 Take a Deep Breath",
    message: "Try meditation, short walks, or journaling. Calmness grows slowly 🌻",
    bg: "linear-gradient(135deg, #f6d365, #fda085)"
  },
  tired: {
    title: "😴 Rest is Healing",
    message: "Sleep well, drink water, and forgive yourself for resting 🌿",
    bg: "linear-gradient(135deg, #fbc2eb, #a6c1ee)"
  },
  anxiety: {
    title: "🌫️ Managing Anxiety",
    message: "Focus on slow breathing. Count 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste. Ground yourself 💚",
    bg: "linear-gradient(135deg, #a8edea, #fed6e3)"
  },
  lonely: {
    title: "💛 Feeling Lonely?",
    message: "Reach out to a friend, or take a walk outside. Connection heals. 🌞",
    bg: "linear-gradient(135deg, #c3cfe2, #cfd9df)"
  },
  fear: {
    title: "🕊️ Overcoming Fear",
    message: "Courage isn't the absence of fear—it's action despite it. Believe in your strength 💪",
    bg: "linear-gradient(135deg, #fbc2eb, #a6c1ee)"
  }
};

const quotes = [
  "“Every day may not be good, but there’s something good in every day.” 🌞",
  "“Peace begins with a smile.” – Mother Teresa",
  "“This too shall pass.” 🌼",
  "“Be proud of how far you’ve come.” 💫",
  "“You are stronger than your anxiety.” 💖"
];

moodButtons.forEach(button => {
  button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    const { title, message, bg } = moodTips[mood];
    moodTitle.textContent = title;
    moodMessage.textContent = message;
    document.body.style.background = bg;
  });
});

analyzeBtn.addEventListener("click", () => {
  const feeling = userInput.value.toLowerCase().trim();
  if (!feeling) return alert("Please type how you're feeling 💬");

  if (moodTips[feeling]) {
    const { title, message, bg } = moodTips[feeling];
    moodTitle.textContent = title;
    moodMessage.textContent = message;
    document.body.style.background = bg;
  } else {
    moodTitle.textContent = "🌈 Thank You for Sharing";
    moodMessage.textContent = "Every feeling is valid. Try journaling or sharing with someone you trust 💬";
    document.body.style.background = "linear-gradient(135deg, #c9ffbf, #ffafbd)";
  }
});

newQuoteBtn.addEventListener("click", () => {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.textContent = random;
});