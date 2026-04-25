const API_KEY = "PUT_YOUR_API_KEY_HERE";

let messagesDiv = document.getElementById("messages");

let conversation = [
  {
    role: "system",
    content: `
Sən şəxsi həyat mentorusan.
Qaydalar:
- motivasiya + konkret addım ver
- qısa və güclü danış
- plan yaz
- istifadəçini hərəkətə keçir
`
  }
];

async function sendMessage() {
  let input = document.getElementById("userInput");
  let text = input.value;

  if (!text) return;

  addMessage("Sən: " + text);

  conversation.push({ role: "user", content: text });

  input.value = "";

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: conversation
    })
  });

  const data = await res.json();
  const reply = data.choices[0].message.content;

  conversation.push({ role: "assistant", content: reply });

  addMessage("Mentor: " + reply);
}

function addMessage(text) {
  let div = document.createElement("div");
  div.innerText = text;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}