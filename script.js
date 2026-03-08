// Estado simples
let currentUser = null;
let messages = []; // apenas na memória

const loginScreen = document.getElementById("login-screen");
const chatScreen = document.getElementById("chat-screen");

const usernameInput = document.getElementById("username-input");
const loginButton = document.getElementById("login-button");
const currentUserLabel = document.getElementById("current-user");
const logoutButton = document.getElementById("logout-button");

const messagesContainer = document.getElementById("messages-container");
const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");

// Tenta carregar usuário do localStorage
const savedUser = localStorage.getItem("chat_username");
if (savedUser) {
  currentUser = savedUser;
  showChat();
}

// Login
loginButton.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  if (!username) {
    alert("Digite um nome para entrar.");
    return;
  }
  currentUser = username;
  localStorage.setItem("chat_username", username);
  showChat();
});

// Logout
logoutButton.addEventListener("click", () => {
  localStorage.removeItem("chat_username");
  currentUser = null;
  messages = [];
  messagesContainer.innerHTML = "";
  showLogin();
});

// Enviar mensagem
messageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text) return;

  const newMessage = {
    id: Date.now(),
    user: currentUser,
    text,
    timestamp: new Date().toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };

  messages.push(newMessage);
  renderMessages();
  messageInput.value = "";
  messageInput.focus();
});

// Funções de UI
function showChat() {
  loginScreen.classList.add("hidden");
  chatScreen.classList.remove("hidden");
  currentUserLabel.textContent = "Você está logado como: @" + currentUser;
  messageInput.focus();
}

function showLogin() {
  chatScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  usernameInput.value = "";
  usernameInput.focus();
}

function renderMessages() {
  messagesContainer.innerHTML = "";

  messages.forEach((msg) => {
    const row = document.createElement("div");
    row.classList.add("message-row");
    if (msg.user === currentUser) {
      row.classList.add("me");
    }

    const meta = document.createElement("div");
    meta.classList.add("message-meta");
    meta.textContent = `${msg.user} • ${msg.timestamp}`;

    const bubble = document.createElement("div");
    bubble.classList.add("message-bubble");
    bubble.textContent = msg.text;

    row.appendChild(meta);
    row.appendChild(bubble);
    messagesContainer.appendChild(row);
  });

  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}