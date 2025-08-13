// ---------- Dropdown Menu ----------
const select = document.querySelector(".select-heading");
const arrow = document.querySelector(".select-heading img");
const options = document.querySelector(".options");
const option = document.querySelectorAll(".option");
const selecttext = document.querySelector(".select-heading span");

select.addEventListener("click", () => {
  options.classList.toggle("active-options");
  arrow.classList.toggle("rotate");
});

option.forEach((item) => {
  item.addEventListener("click", () => {
    selecttext.innerText = item.innerText;
  });
});


// ---------- Chat Bot ----------
const prompt = document.querySelector(".prompt");
const chatbtn = document.querySelector(".input-area button");
const chatContainer = document.querySelector(".chat-container");
const h1 = document.querySelector(".h1");
const chatimg = document.querySelector("#chatbotimg");
const chatbox = document.querySelector(".chat-box");

let userMessage = "";

chatimg.addEventListener("click", () => {
  chatbox.classList.toggle("active-chat-box");
  chatimg.src = chatbox.classList.contains("active-chat-box") ? "cross.svg" : "chatbot.svg";
});

const Api_url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyCrefZeWlNGr1ZxNvz8mh4LGCxd_LCk75g";

async function generateApiResponse(aiChatBox) {
  const textElement = aiChatBox.querySelector(".text");

  try {
    const response = await fetch(Api_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${userMessage} in 10 words` }]
          }
        ]
      })
    });

    const data = await response.json();
    const apiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "Sorry, I couldn't understand that.";
    textElement.innerText = apiResponse;

  } catch (error) {
    console.error("Error fetching from API:", error);
    textElement.innerText = "Failed to get response. Please try again.";
  } finally {
    aiChatBox.querySelector(".loading").style.display = "none";
  }
}

function createChatBox(html, className) {
  const div = document.createElement("div");
  div.classList.add(className);
  div.innerHTML = html;
  return div;
}

function showLoading() {
  const html = `
    <p class="text"></p>
    <img src="load.gif" class="loading" width="50px">
  `;
  const aiChatBox = createChatBox(html, "ai-chat-box");
  chatContainer.appendChild(aiChatBox);
  generateApiResponse(aiChatBox);
}

chatbtn.addEventListener("click", () => {
  userMessage = prompt.value.trim();
  if (!userMessage) return;

  h1.style.display = "none";

  const html = `<p class="text"></p>`;
  const userChatBox = createChatBox(html, "user-chat-box");
  userChatBox.querySelector(".text").innerText = userMessage;
  chatContainer.appendChild(userChatBox);

  prompt.value = "";
  setTimeout(showLoading, 500);
});


// ---------- Virtual Assistant ----------
const ai = document.querySelector(".virtual-assistant img");
const speakpage = document.querySelector(".speak-page");
const content = document.querySelector(".speak-page h1");

function speak(text) {
  window.speechSynthesis.cancel(); // Cancel previous speech
  const text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.pitch = 1;
  text_speak.volume = 1;
  text_speak.lang = "en-US"; // Correct language code
  window.speechSynthesis.speak(text_speak);
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.onresult = (event) => {
  speakpage.style.display = "none";
  const currentIndex = event.resultIndex;
  const transcript = event.results[currentIndex][0].transcript;
  content.innerText = transcript;
  takeCommand(transcript.toLowerCase());
  console.log("Voice Input:", transcript);
};

function takeCommand(message) {
  if (message.includes("open") && message.includes("chat")) {
    speak("Okay sir");
    chatbox.classList.add("active-chat-box");
  } else if (message.includes("close") && message.includes("chat")) {
    speak("Okay sir");
    chatbox.classList.remove("active-chat-box");
  } else if (message.includes("back")) {
    speak("Okay sir");
    window.open("back.html", "_self");
  } else if (message.includes("chest")) {
    speak("Okay sir");
    window.open("chest.html", "_self");
  } else if (message.includes("biceps") || message.includes("triceps")) {
    speak("Okay sir");
    window.open("biceps-triceps.html", "_self");
  } else if (message.includes("shoulder")) {
    speak("Okay sir");
    window.open("shoulder.html", "_self");
  } else if (message.includes("leg")) {
    speak("Okay sir");
    window.open("leg.html", "_self");
  } else if (message.includes("home")) {
    speak("Okay sir");
    window.open("index.html", "_self");
  } else if (message.includes("hello") || message.includes("hey")) {
    speak("Hello sir, what can I help you with?");
  } else if (message.includes("who are you")) {
    speak("I am your virtual assistant, created by Ayush Sir.");
  } else if (message.includes("open youtube")) {
    speak("Opening YouTube...");
    window.open("https://youtube.com/", "_blank");
  } else if (message.includes("open google")) {
    speak("Opening Google...");
    window.open("https://google.com/", "_blank");
  } else if (message.includes("open facebook")) {
    speak("Opening Facebook...");
    window.open("https://facebook.com/", "_blank");
  } else if (message.includes("open instagram")) {
    speak("Opening Instagram...");
    window.open("https://instagram.com/", "_blank");
  } else if (message.includes("open calculator")) {
    speak("Opening calculator...");
    window.open("calculator://");
  } else if (message.includes("open whatsapp")) {
    speak("Opening WhatsApp...");
    window.open("whatsapp://");
  } else if (message.includes("time")) {
    const time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
    speak(`The time is ${time}`);
  } else if (message.includes("date")) {
    const date = new Date().toLocaleString(undefined, { day: "numeric", month: "short" });
    speak(`Today's date is ${date}`);
  } else {
    const query = message.replace(/shipra|shifra/gi, "").trim();
    const finalText = `This is what I found on the internet regarding ${query}`;
    speak(finalText);
    window.open(`https://www.google.com/search?q=${query}`, "_blank");
  }
}

ai.addEventListener("click", () => {
  recognition.start();
  speakpage.style.display = "flex";
});
