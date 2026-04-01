# Meeting Intelligence Hub

**Meeting Intelligence Hub** is an AI-powered analytics platform designed to transform meeting transcripts and recordings into structured, actionable data. By leveraging advanced Large Language Models, the application automates the extraction of key takeaways, allowing teams to focus on productivity rather than manual documentation.

---

## The Problem
Modern teams often lose critical information in the transition from live discussion to written record. Manually identifying specific action items, deadlines, and consensus points from long transcripts is time-consuming and frequently leads to missed responsibilities or "information silos" where decisions are forgotten.

## The Solution
This solution provides a comprehensive dashboard that acts as a "single source of truth" for all meeting intelligence. Key features include:

* **Targeted Action Items**: Automatically extracts specific tasks, identifies the person responsible, and flags deadlines to ensure accountability.
* **Key Decisions**: Summarizes the final conclusions and "Decisions Made" during the session, saving users from re-reading long threads to find results.
* **Intelligent Gap Detection**: Identifies "Gaps" such as unanswered questions or unresolved topics that require follow-up in future meetings.
* **Sentiment Analysis**: Provides a visual breakdown of the meeting's emotional tone, tracking positive, neutral, and conflict-heavy segments.
* **Cross-Meeting Chatbot**: A unified AI interface that can answer questions based on the context of all uploaded meetings simultaneously.
* **Participation Metrics**: Analyzes speaker involvement to show who contributed most to the discussion.
* **Meeting Health Score**: Generates a numerical score (e.g., 81/100) to give a quick "at-a-glance" evaluation of how productive and clear the meeting was.
* **In-Meeting Chatbot**: Allows you to ask specific questions about the current transcript for instant retrieval of information.
* **Automated Metadata**: Automatically tracks the meeting date, number of speakers, and total word count for organized record-keeping.
* **Professional Export**: Features dedicated buttons to export the entire AI analysis as a CSV or PDF for easy sharing with stakeholders.

---

## Tech Stack
* **Frontend Framework**: React (Create React App)
* **Routing**: React Router DOM
* **Styling**: Tailwind CSS
* **AI Engine**: Google Gemini API
* **Icons**: Lucide React
* **Build Tool**: Webpack

---

## Setup Instructions
To run this project locally, ensure you have **Node.js** installed, then follow these steps:

1.  **Clone the Repository**
    ```bash
    git clone [https://github.com/Aayshar/meeting-intelligence-hub.git](https://github.com/Aayshar/meeting-intelligence-hub.git)
    cd meeting-intelligence-hub
    ```

2.  **Configure Environment Variables**
    Create a `.env` file in the root directory and add your API key:
    ```env
    REACT_APP_GEMINI_API_KEY=your_api_key_here
    ```

3.  **Install Dependencies**
    ```bash
    npm install
    ```

4.  **Launch the Application**
    ```bash
    npm start
    ```
    *The app will automatically open at `http://localhost:3001`.*

---

