import "./styles.css";
import { displayTasks, addTask, removeTask, clearAll, saveTasks, loadTasks } from "./functions.js";

document.getElementById("add-btn").addEventListener("click", addTask);
document.getElementById("clear-btn").addEventListener("click", clearAll);

document.getElementById("list").addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-btn")) {
    removeTask(Number(e.target.dataset.index));
  }
});

// Load and display tasks when page loads
loadTasks();
displayTasks()