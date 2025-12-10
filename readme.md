# Dark Mode Todo List

A simple and elegant todo list application with dark mode theme and persistent storage.

## Features

- Add new tasks
- Mark tasks as complete/incomplete
- Delete tasks
- Data persists in browser (LocalStorage)
- Clean dark mode UI
- Responsive design

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- LocalStorage API

## How to Use

1. **Add a Task**: Type your task in the input field and click "Add" button
2. **Complete a Task**: Click on any task to mark it as complete (adds strikethrough)
3. **Delete a Task**: Click the "Delete" button to remove a task
4. **Data Persistence**: Your tasks are automatically saved and will be there when you return

## Project Structure

```
project/
│
├── index.html          # Main HTML file
├── style.css           # Styling
├── script.js           # JavaScript logic
└── README.md           # Project documentation
```

### LocalStorage

Tasks are saved in your browser's LocalStorage, so they persist even after closing the browser.

### Task Object Structure

```javascript
{
    id: timestamp,
    text: "Task description",
    completed: false
}
```

---

Made with ❤️ for productivity
@amandhakate
