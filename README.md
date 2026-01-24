# 🚀 Task Manager - Final Project

## Project Description
A simple and interactive Task Manager application built with React and Vite. The app allows users to manage daily tasks by adding, editing, deleting, and filtering them. All data is automatically saved to the browser's LocalStorage, ensuring tasks persist even after refreshing the page.

## Local Setup Instructions
To run this project locally, follow these steps:
1. Clone the repository to your local machine.
2. Open your terminal in the `Final-Project` directory.
3. Run `npm install` to install all necessary dependencies.
4. Run `npm run dev` to start the local development server.
5. Open your browser to the address shown in the terminal (usually http://localhost:5173).

## Component Overview
* **`App`**: Manages the central task state, application logic, and LocalStorage synchronization.
* **`AddTask`**: Handles the input field and "Add" button for creating new tasks.
* **`Filters`**: Displays buttons to filter the task list by status (All, Active, or Completed).
* **`TaskItem`**: Renders an individual task and provides controls for marking as done, editing, or deleting.

## Known Limitations & Bugs
* **Responsive Layout**: Due to a specific CSS configuration (`padding-left: 500px`), the application is optimized for desktop and may appear off-center on mobile devices.
* **Visual Feedback**: While the app prevents empty tasks from being added, there is currently no visual error message to alert the user.
