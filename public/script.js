const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

const sendButton = form.querySelector('button');

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';

  //   // Simulasi dummy balasan bot (placeholder)
  //   setTimeout(() => {
  //     appendMessage('bot', 'Gemini is thinking... (this is dummy response)');
  //   }, 1000);
  // });
  sendButton.disabled = true;
  appendMessage('bot', 'Gemini is thinking...');

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: { userMessage: userMessage } }),
    });

    if (!response.ok) {
      throw new Error('Something went wrong');
    }

    const { reply } = await response.json();
    const botMessageElement = chatBox.lastChild;
    botMessageElement.textContent = reply;
  } catch (error) {
    const botMessageElement = chatBox.lastChild;
    botMessageElement.textContent = 'Sorry, something went wrong. Please try again.';
    console.error('Error:', error);
  } finally {
    sendButton.disabled = false;
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
