# Bajaj Finserv Qualifier API

A RESTful API built with Express.js that provides mathematical operations and AI-powered question answering using Google's Gemini API.

## Features

- **Fibonacci Sequence** - Generate Fibonacci numbers up to a specified count
- **Prime Number Filter** - Filter prime numbers from an array
- **LCM Calculator** - Calculate the Least Common Multiple of an array of numbers
- **HCF Calculator** - Calculate the Highest Common Factor (GCD) of an array of numbers
- **AI Integration** - Ask questions and get one-word answers powered by Gemini 2.5 Flash

## Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **AI**: Google Gemini API
- **Security**: Helmet, CORS, Rate Limiting

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd bajaj-finserv-qualifier
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```env
   PORT=3000
   GEMINI_API_KEY=your_gemini_api_key
   OFFICIAL_EMAIL=your_email@example.com
   ```

4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### Health Check

```
GET /health
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@example.com"
}
```

### BFHL Operations

```
POST /bfhl
```

All requests must contain exactly **one key** in the request body.

#### Fibonacci Sequence

**Request:**
```json
{
  "fibonacci": 10
}
```
- Value must be an integer between 1 and 1000

**Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@example.com",
  "data": [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
}
```

#### Filter Prime Numbers

**Request:**
```json
{
  "prime": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}
```
- Value must be an array of positive integers

**Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@example.com",
  "data": [2, 3, 5, 7]
}
```

#### Calculate LCM

**Request:**
```json
{
  "lcm": [4, 6, 8]
}
```
- Value must be a non-empty array of positive integers

**Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@example.com",
  "data": 24
}
```

#### Calculate HCF

**Request:**
```json
{
  "hcf": [12, 18, 24]
}
```
- Value must be a non-empty array of positive integers

**Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@example.com",
  "data": 6
}
```

#### AI Question Answering

**Request:**
```json
{
  "AI": "What is the capital of France?"
}
```
- Value must be a non-empty string under 300 characters

**Response:**
```json
{
  "is_success": true,
  "official_email": "your_email@example.com",
  "data": "Paris"
}
```

## Error Handling

All errors return a consistent JSON format:

```json
{
  "is_success": false,
  "official_email": "your_email@example.com",
  "message": "Error description"
}
```

| Status Code | Description |
|-------------|-------------|
| 400 | Bad Request - Invalid input |
| 500 | Internal Server Error |
| 502 | Bad Gateway - AI service unavailable |

## Project Structure

```
├── index.js           # Application entry point
├── package.json       # Dependencies and scripts
├── .env               # Environment variables
├── routes/
│   ├── bfhl.js        # Main BFHL route handler
│   └── health.js      # Health check endpoint
└── utils/
    ├── index.js       # Utility exports
    ├── fibonacci.js   # Fibonacci generator
    ├── prime.js       # Prime number filter
    ├── lcm.js         # LCM calculator
    ├── hcf.js         # HCF calculator
    └── gemini.js      # Gemini AI integration
```

## License

ISC
