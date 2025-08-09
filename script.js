const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");

function clearChat() {
  db.ref("messages").remove()
    .then(() => {
      chatBox.innerHTML = "";  // Clear chat box in UI
      console.log("Chat cleared");
    })
    .catch((error) => {
      console.error("Error clearing chat:", error);
    });
}


function sendMessage() {
  const msg = input.value.trim();
  if (msg) {
    db.ref("messages").push({ sender: "user", text: msg });
    input.value = "";

    // Bot reply after 1 second
    setTimeout(() => {
      const botReply = getBotReply(msg);
      db.ref("messages").push({ sender: "bot", text: botReply });
    }, 1000);
  }
}

function getBotReply(message) {
  const lower = message.toLowerCase();
  if (lower.includes("hello")) return "Hi there!";
  if (lower.includes("how are you")) return "I'm just a bot, but doing great!";
  if (lower.includes("bye")) return "Goodbye!";
  return "You said: " + message;
}

// Load messages
db.ref("messages").on("child_added", (snapshot) => {
  const { sender, text } = snapshot.val();
  const div = document.createElement("div");
  div.className = "message " + (sender === "user" ? "user-message" : "bot-message");
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
});
