Create a simple chatbot using react and vite.

The chatbot layout is designed to facilitate a natural, conversational exchange between a user and a bot. The layout consists of the following:

1. A title "Knowlege Base Assistent".

2. Message display area
This scrollable section shows the conversation history. Messages are displayed in chat bubbles, using different colors and alignments to distinguish between the user and the bot. 

3. User input area
Positioned at the bottom of the chat window, this is where the user types their message. 
A text box allows users to type free-form messages to the bot.
Send button: Placed near the input field, this button sends the user's typed message.

After receiving user input, the chatbot do a POST call to the following REST API end point with user's input:

http://127.0.0.1:8000/chat

input json format:
{
"message": "user input"
}

response format:
{
"response": "server response"
}

Chatbot display server response in the message display area. The server response usually consists of multiple lines separate by '\n'. 