# Smart Email Assistant

An AI-powered email assistant that helps users generate professional email replies using Google Gemini AI. The project includes a Spring Boot backend, React frontend, and a Chrome extension that integrates with Gmail.

## Features

- **AI-Powered Email Generation:** Generates email replies using Google Gemini API.
- **Multiple Writing Tones:** Choose from Professional, Friendly, Formal, Casual, and Polite tones.
- **Gmail Integration:** Chrome extension adds an AI Reply button to Gmail.
- **Automatic Email Extraction:** Extracts email content from the opened Gmail message.
- **Reply Insertion:** Inserts the generated reply into the Gmail compose editor.
- **Web Interface:** React-based interface for entering email content and generating replies.
- **Copy Reply:** Copy generated email responses easily.

## Tech Stack

| Category | Technologies |
|---|---|
| Backend | Java, Spring Boot |
| AI Integration | Google Gemini API |
| API Communication | Spring WebFlux, WebClient |
| Frontend | React.js, Vite, Material UI |
| HTTP Client | Axios |
| Browser Extension | JavaScript, Chrome Extension Manifest V3 |
| API Architecture | REST API |

## Project Structure

```text
Smart-Email-Assistant/
│
├── src/                         # Spring Boot backend
│   └── main/
│       ├── java/
│       └── resources/
│
├── frontend/
│   └── email-writer-frontend/   # React frontend
│       ├── src/
│       ├── public/
│       └── package.json
│
├── chrome-extension/           # Gmail Chrome extension
│   ├── manifest.json
│   ├── background.js
│   ├── content.js
│   └── content.css
│
├── pom.xml
└── README.md
```

## How It Works

1. Open an email in Gmail.
2. Click the AI Reply button added by the Chrome extension.
3. The extension extracts the email content.
4. The content and selected tone are sent to the Spring Boot backend.
5. The backend communicates with the Google Gemini API.
6. Gemini generates a suitable email reply.
7. The generated response is returned and inserted into the Gmail compose editor.

## Backend Setup

**1. Clone the repository**

```bash
git clone https://github.com/dhananjaykadam827-cell/Smart-Email-Assistant.git
cd Smart-Email-Assistant
```

**2. Configure environment variables**

Set the following environment variables:

```text
GEMINI_API_URL=your_gemini_api_endpoint
GEMINI_API_KEY=your_gemini_api_key
```

Never commit your actual API key to GitHub.

**3. Run the Spring Boot application**

```bash
mvn spring-boot:run
```

Backend runs at:

```text
http://localhost:8080
```

## Frontend Setup

Open a new terminal:

```bash
cd frontend/email-writer-frontend
npm install
npm run dev
```

The Vite development server will start, usually at:

```text
http://localhost:5173
```

## Chrome Extension Setup

1. Open Google Chrome.
2. Navigate to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the `chrome-extension` folder from the cloned project.
6. Open Gmail and test the AI Reply feature.

Make sure the Spring Boot backend is running before using the extension.

## API Endpoint

**Generate Email Reply**

```http
POST /api/email/generate
```

Request body:

```json
{
  "emailContent": "Your original email content",
  "tone": "Professional"
}
```

The API returns the AI-generated email reply.

## Future Improvements

- Add user authentication.
- Support additional AI models.
- Improve email context extraction.
- Add more customization options for generated replies.
- Deploy the application for public access.

## Author

**Dhananjay Kadam**

GitHub: [dhananjaykadam827-cell](https://github.com/dhananjaykadam827-cell)
