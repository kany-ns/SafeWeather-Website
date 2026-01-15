// Simple Chatbot Functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotWindow = document.querySelector('.chatbot-window');
    const chatbotClose = document.querySelector('.chatbot-close');
    const chatInput = document.getElementById('chatbot-input');
    const sendButton = document.getElementById('send-chat');
    const chatMessages = document.querySelector('.chatbot-messages');
    
    // Toggle chatbot window
    if (chatbotToggle && chatbotWindow) {
        chatbotToggle.addEventListener('click', function() {
            chatbotWindow.classList.toggle('hidden');
        });
    }
    
    // Close chatbot
    if (chatbotClose && chatbotWindow) {
        chatbotClose.addEventListener('click', function() {
            chatbotWindow.classList.add('hidden');
        });
    }
    
    // Send message
    function sendMessage() {
        const message = chatInput.value.trim();
        
        if (message) {
            // Add user message
            addMessage(message, 'user');
            chatInput.value = '';
            
            // Get bot response
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addMessage(botResponse, 'bot');
            }, 500);
        }
    }
    
    // Send on button click
    if (sendButton) {
        sendButton.addEventListener('click', sendMessage);
    }
    
    // Send on Enter key
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chatbot-message', sender);
        messageDiv.textContent = text;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Get bot response based on user input
    function getBotResponse(input) {
        const lowerInput = input.toLowerCase();
        
        // Weather related queries
        if (lowerInput.includes('weather') || lowerInput.includes('cuaca')) {
            return "I can show you current weather conditions. Check the weather dashboard for live updates!";
        }
        
        if (lowerInput.includes('report') || lowerInput.includes('laporan')) {
            return "You can submit weather reports from the 'Report Weather' page in your dashboard.";
        }
        
        if (lowerInput.includes('haze') || lowerInput.includes('jerebu')) {
            return "Haze information is available on the weather dashboard under air quality index.";
        }
        
        // Navigation queries
        if (lowerInput.includes('login') || lowerInput.includes('log masuk')) {
            return "You can login from the login page. Use 'user@demo.com / user123' for demo.";
        }
        
        if (lowerInput.includes('register') || lowerInput.includes('daftar')) {
            return "Click on 'Register' in the navigation to create a new account.";
        }
        
        if (lowerInput.includes('premium') || lowerInput.includes('tingkat')) {
            return "Upgrade to premium from your dashboard to access advanced features!";
        }
        
        if (lowerInput.includes('gallery') || lowerInput.includes('galeri')) {
            return "Weather gallery shows reports from other users. You can access it from the navigation.";
        }
        
        if (lowerInput.includes('help') || lowerInput.includes('bantuan')) {
            return "I can help with: weather info, reports, navigation, and account questions. What do you need?";
        }
        
        if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hai')) {
            return "Hello! How can I help you today?";
        }
        
        // Default response
        const responses = [
            "I'm not sure I understand. Try asking about weather, reports, or navigation.",
            "Can you rephrase that? I can help with weather-related questions.",
            "I'm here to help with SafeWeather features. What would you like to know?"
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Pre-populate with greeting
    setTimeout(() => {
        if (chatMessages.children.length <= 1) { // Only has initial greeting
            addMessage("Try asking: 'What's the weather?' or 'How do I report weather?'", 'bot');
        }
    }, 1000);
});