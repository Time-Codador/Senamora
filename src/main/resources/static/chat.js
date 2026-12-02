const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const messagesBox = document.getElementById('messagesBox');

chatForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (!text) return;

    const now = new Date();
    const timeString = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', 'sent');
    msgDiv.innerHTML = `${text}<span class="time">${timeString}</span>`;

    messagesBox.appendChild(msgDiv);
    messageInput.value = '';
    messagesBox.scrollTop = messagesBox.scrollHeight;
});