# SmartGuard Backend

Express.js backend for Smart Contract Analysis and AI Generation.

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Add your LLM API keys to `.env` file

4. Start the server:
```bash
npm run dev  # Development with nodemon
npm start    # Production
```

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/analyze-contract` - Analyze smart contract code
- `POST /api/generate-contract` - Generate smart contract from prompt
- `POST /api/upload-contract` - Upload contract file

## LLM Integration

Replace the mock functions in `server.js` with actual LLM API calls:

- `performAnalysis()` - Integrate with your preferred LLM for vulnerability detection
- `generateContract()` - Integrate with your preferred LLM for code generation

Supported LLM providers:
- OpenAI GPT-4
- Anthropic Claude
- Google Gemini
- Or any custom LLM API