const chatBox =
document.getElementById("chatBox");

const userInput =
document.getElementById("userInput");

const voiceSelect =
document.getElementById("voiceSelect");

const language =
document.getElementById("language");

let availableaVoices = [];

let recognition = null;

function loadVoices() {
  
  availableaVoices =
  window.speechSynthesis.getVoices();

}

loadVoice();

window.speechSynthesis.onvoiceschanged =
loadVoice;

function addMessage(text, type) {

const message =
document.createElement("div");

message.className =
"message " + type;

message.innerText = text;

chatBox.appendChild(message);

chatBox.scrollTop =
chatBox.scrollHeight;

}


function sendMessage() {

const text =
userInput.value.trim();

if (!text) return;

addMessage(text, "user");

userInput.value = "";

processCommand(text);

}


function processCommand(text) {

const command =
text.toLowerCase();

let answer = "";

if (command.includes("hello")) {

answer = "Hello! Welcome to Hasan ChatGPT AI.";

}

else if (command.includes("how are you")) {

answer = "I am working perfectly. How can I help you?";

}

else if (command.includes("youtube")) {

answer = "Opening YouTube.";

openApp("youtube");

}

else if (command.includes("whatsapp")) {

answer = "Opening WhatsApp.";

openApp("whatsapp");

}

else if (command.includes("time")) {

answer = "Current time is " +
new Date().toLocaleTimeString();

}

else if (command.includes("coding")) {

answer = "I can help you write programming code.";

}

else {

answer = "I am Hasan ChatGPT AI. My real AI brain will be connected soon.";

}

addMessage(answer, "bot");

speak(answer);

}


function speak(text) {

window.speechSynthesis.cancel();

const speech =
new SpeechSynthesisUtterance(text);

const selectedLanguage =
language.value;

speech.lang = selectedLanguage;

speech.rate = 1;

speech.pitch = 1;

let voices =
window.speechSynthesis.getVoices();

let matchingVoices =
voices.filter(voice =>
voice.lang.toLowerCase().startsWith(
selectedLanguage.slice(0, 2).toLowerCase()
)
);

if (matchingVoices.length > 0) {

let selectedGender = voiceSelect.value;

let voiceIndex =
selectedGender === "female"
? matchingVoices.length - 1
: 0;

speech.voice =
matchingVoices[voiceIndex];

}

window.speechSynthesis.speak(speech);

}


function startVoice() {

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

if (!SpeechRecognition) {

addMessage(
"Voice recognition is not supported in this browser.",
"bot"
);

return;

}

recognition =
new SpeechRecognition();

recognition.lang = language.value;

recognition.continuous = false;

recognition.interimResults = false;

recognition.onresult = function(event) {

const result =
event.results[0][0].transcript;

userInput.value = result;

sendMessage();

};

recognition.onerror = function() {

addMessage(
"Voice recognition error. Please try again.",
"bot"
);

};

recognition.start();

}


function stopVoice() {

if (recognition) {

recognition.stop();

}

window.speechSynthesis.cancel();

}


function openApp(appName) {

if (appName === "youtube") {

window.open(
"https://www.youtube.com",
"_blank"
);

}

else if (appName === "whatsapp") {

window.open(
"https://wa.me/",
"_blank"
);

}

}


userInput.addEventListener(
"keydown",
function(event) {

if (event.key === "Enter") {

sendMessage();

}

}
);

function openTool(tool) {

const message =
document.getElementById("toolMessage");

const tools = {

coding:
"Welcome to Hasan Coding Studio. AI coding features will be connected here.",

voice:
"Welcome to Hasan Voice Studio. Voice settings will be available here.",

image:
"AI Image Studio will be available here.",

video:
"AI Video Studio will be available here.",

control:
"Mobile App Control features will be developed here.",

settings:
"Welcome to Hasan AI Settings."

};

message.innerText =
tools[tool] || "Feature not found.";

}
