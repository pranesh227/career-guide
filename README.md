# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Running Locally in VS Code

Follow these steps to run the project locally using Visual Studio Code.

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18 or later) and npm installed on your machine.

### 2. Install Dependencies

Open the integrated terminal in VS Code (`Ctrl+` or `Cmd+` `) and run the following command to install the project's dependencies:

```bash
npm install
```

### 3. Set Up Environment Variables

This project uses the Google Generative AI API, which requires an API key.

1.  Create a new file in the root of your project named `.env.local`.
2.  Go to [Google AI Studio](https://aistudio.google.com/app/apikey) to get your API key.
3.  Add the following line to your `.env.local` file, replacing `<YOUR_API_KEY>` with the key you obtained:

```
GEMINI_API_KEY=<YOUR_API_KEY>
```

### 4. Run the Development Servers

You need to run two services simultaneously for the application to work correctly: the Next.js front-end and the Genkit AI flows.

1.  **Start the Next.js App**: In your first terminal, run:

    ```bash
    npm run dev
    ```

    This will start the Next.js development server, and your application will be accessible at `http://localhost:9002`.

2.  **Start the Genkit Flows**: Open a second terminal in VS Code and run:

    ```bash
    npm run genkit:watch
    ```

    This will start the Genkit server in watch mode, which listens for requests from your application to the AI models.

### 5. Access Your Application

Open your web browser and navigate to `http://localhost:9002`. You should now see the application running.
