# GitDecode

GitDecode is a lightweight analytics dashboard that helps you understand what a public GitHub profile says about a developer. It analyzes repositories, coding activity, and project history to surface insights that can be useful for engineering teams, hiring managers, and recruiters.

Built with React, Vite, Tailwind CSS, and Google's Gemini API.

## Features

### GitHub Profile Analysis

Fetches and analyzes public GitHub repositories, programming languages, contribution patterns, and repository popularity directly through the GitHub API.

### Higher API Limits with Authentication

Supports GitHub Personal Access Tokens, increasing API limits from the default 60 requests per hour to up to 5,000 requests per hour for authenticated users.

### Developer Insights

Identifies key technical strengths, preferred technologies, project focus areas, and overall developer profile based on repository data and activity.

### Interview Question Generator

Creates personalized technical and behavioral interview questions tailored to a developer's public projects and work history.

## Tech Stack

* **Frontend:** React + Vite
* **Styling:** Tailwind CSS
* **Charts & Visualizations:** Recharts and custom SVG components
* **AI Integration:** Google Gemini (`gemini-2.5-flash`) via `@google/genai`
* **Icons:** Lucide React

---

## Getting Started

### Prerequisites

Before running the project locally, make sure you have:

* Node.js (v18 or later recommended)
* npm or Yarn

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/gitdecode.git
cd gitdecode
npm install
```

Or, if you use Yarn:

```bash
yarn install
```

### Run the Development Server

```bash
npm run dev
```

The application will start locally and be available in your browser.

---

## Why GitDecode?

A GitHub profile often tells a much richer story than a résumé. GitDecode helps surface that story by turning repository data into actionable insights, making it easier to evaluate technical backgrounds, discover strengths, and prepare meaningful interview conversations.
