const chatArea = document.getElementById('chat-area');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Knowledge Base
const responses = {
    'sop': {
        text: "Welcome to Insurance Assistant! I can help you with the following:",
        options: ["What is Insurance?", "How to Buy", "How to Claim", "Renew Policy", "Customer Support"]
    },
    'what is insurance?': {
        text: "Insurance is a contract (policy) in which an individual or entity receives financial protection or reimbursement against losses from an insurance company. The company pools clients' risks to make payments more affordable for the insured.",
        options: ["How to Buy", "Types of Insurance"]
    },
    'how to buy': {
        text: "Buying insurance is easy! You can do it in 3 steps:\n1. Choose the type of insurance you need.\n2. Compare plans and premiums.\n3. Fill out the application and pay online.",
        options: ["Get a Quote", "Talk to Agent"]
    },
    'how to claim': {
        text: "To make a claim:\n1. Notify us immediately via app or hotline.\n2. Submit required documents (photos, reports).\n3. A surveyor will assess the damage.\n4. Claim is approved and settled.",
        options: ["File Claim Now", "Track Claim"]
    },
    'renew policy': {
        text: "You can renew your policy online by entering your policy number. We also offer a grace period of 30 days.",
        options: ["Renew Now", "Check Expiry"]
    },
    'customer support': {
        text: "Our support team is available 24/7.\n📞 Hotline: 1800-123-4567\n📧 Email: support@insurance.com",
        options: ["Chat with Agent", "Callback Request"]
    },
    'default': {
        text: "I'm not sure I understand. Could you please select one of the options below?",
        options: ["What is Insurance?", "How to Buy", "How to Claim", "Renew Policy", "Customer Support"]
    }
};

// Initial Greeting
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        addMessage("Hello! I'm your personal Insurance Assistant. How can I help you today?", 'bot');
        showOptions(responses['sop'].options);
    }, 500);
});

// Event Listeners
sendBtn.addEventListener('click', handleUserMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserMessage();
});

function handleUserMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    userInput.value = '';
    
    showTypingIndicator();

    // Simulate network delay
    setTimeout(() => {
        removeTypingIndicator();
        processBotResponse(text);
    }, 1000);
}

function processBotResponse(input) {
    const lowerInput = input.toLowerCase();
    let responseKey = 'default';

    // Simple keyword matching
    if (lowerInput.includes('what') && lowerInput.includes('insurance')) responseKey = 'what is insurance?';
    else if (lowerInput.includes('buy') || lowerInput.includes('purchase')) responseKey = 'how to buy';
    else if (lowerInput.includes('claim')) responseKey = 'how to claim';
    else if (lowerInput.includes('renew')) responseKey = 'renew policy';
    else if (lowerInput.includes('support') || lowerInput.includes('help') || lowerInput.includes('contact')) responseKey = 'customer support';
    else if (lowerInput.includes('hello') || lowerInput.includes('hi')) responseKey = 'sop';

    const response = responses[responseKey];
    addMessage(response.text, 'bot');
    if (response.options) {
        showOptions(response.options);
    }
}

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender);
    
    // Convert newlines to <br> for bot messages
    if (sender === 'bot') {
        div.innerHTML = text.replace(/\n/g, '<br>');
    } else {
        div.textContent = text;
    }
    
    chatArea.appendChild(div);
    scrollToBottom();
}

function showOptions(options) {
    const container = document.createElement('div');
    container.classList.add('options-container');
    
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.textContent = opt;
        btn.onclick = () => {
            userInput.value = opt;
            handleUserMessage();
        };
        container.appendChild(btn);
    });
    
    chatArea.appendChild(container);
    scrollToBottom();
}

function showTypingIndicator() {
    const div = document.createElement('div');
    div.classList.add('typing-indicator');
    div.id = 'typing-indicator';
    div.innerHTML = `
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
    `;
    chatArea.appendChild(div);
    scrollToBottom();
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

function scrollToBottom() {
    chatArea.scrollTop = chatArea.scrollHeight;
}
