# Simple Chatbot with React and Vite

A simple chatbot application built with React and Vite that provides a popup chat interface for communicating with a knowledge base assistant.

## Features

- **Popup Interface**: Toggle-able chatbot window that appears/disappears with a button click
- **Clean UI**: Professional chat interface with distinct user and bot message bubbles
- **Real-time Communication**: Integrates with REST API endpoint for chat responses
- **Message History**: Maintains conversation history during the session
- **Responsive Design**: Works well on both desktop and mobile devices
- **Typing Indicator**: Shows when the bot is processing a response
- **Newline Support**: Properly formats multi-line responses from the server

## Project Structure

```
simple-chatbot/
├── src/
│   ├── components/
│   │   ├── Chatbot.jsx          # Main chatbot component
│   │   └── Chatbot.css          # Chatbot styles
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # Application styles
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## API Integration

The chatbot communicates with a REST API endpoint:

- **URL**: `http://127.0.0.1:8000/chat`
- **Method**: POST
- **Request Format**:
  ```json
  {
    "message": "user input"
  }
  ```
- **Response Format**:
  ```json
  {
    "response": "server response"
  }
  ```

The server response can contain multiple lines separated by `\n` characters, which are properly formatted in the chat interface.

## Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## Usage

1. **Open the Application**: The main page will display with a button to open the chat
2. **Start Chatting**: Click "Open Chat" to launch the Knowledge Base Assistant
3. **Send Messages**: Type your message in the input field and press Enter or click Send
4. **View Responses**: The bot will respond with information from your knowledge base
5. **Close Chat**: Click the × button or "Close Chat" to hide the chatbot

## Customization

### Styling
- Modify `src/components/Chatbot.css` to change the chatbot appearance
- Update `src/App.css` for main page styling
- Adjust colors, fonts, and layout in the CSS files

### API Endpoint
- Change the API URL in `src/components/Chatbot.jsx` (line with `fetch('http://127.0.0.1:8000/chat')`)
- Modify request/response format if your API uses different JSON structure

### Messages
- Update the initial bot message in the `useState` initialization
- Customize error messages in the catch block

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## Dependencies

- **React**: UI library for building the interface
- **Vite**: Fast build tool and development server
- **CSS**: Custom styling for professional appearance

## Browser Support

This application works in all modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- Fetch API for HTTP requests

## Troubleshooting

**Chat not working?**
- Ensure your API server is running on `http://127.0.0.1:8000`
- Check browser console for network errors
- Verify CORS settings on your API server

**Styling issues?**
- Clear browser cache
- Check for CSS conflicts with existing styles

**Build errors?**
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version compatibility (requires Node.js 14+)