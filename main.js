const days = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado"
];

const weeklyTasks = {
  0: [],
  1: ["Inglês", "Java", "Faculdade", "Resumo"],
  2: ["Inglês", "EBAC", "Faculdade", "Resumo"],
  3: ["Inglês", "Projeto", "Faculdade", "Resumo"],
  4: ["Inglês", "Java", "Faculdade", "Resumo"],
  5: ["Inglês", "EBAC", "Faculdade", "Resumo"],
  6: ["Inglês", "Projeto"]
};

const today = new Date();
const todayIndex = today.getDay();
const todayKey = today.toISOString().split("T")[0];

let savedData = JSON.parse(localStorage.getItem("devtracker-lite")) || {};

if (!savedData[todayKey]) {
  savedData[todayKey] = weeklyTasks[todayIndex].map(task => ({
    name: task,
    completed: false
  }));
}

function renderAllDays() {
  const container = document.getElementById("taskList");
  container.innerHTML = "";

  days.forEach((dayName, index) => {
    const dayCard = document.createElement("div");
    dayCard.classList.add("day-card");

    const title = document.createElement("h3");
    title.innerText = dayName;
    dayCard.appendChild(title);

    // Domingo
    if (index === 0) {
      const rest = document.createElement("p");
      rest.innerText = "Dia de descanso 😌";
      dayCard.appendChild(rest);
      container.appendChild(dayCard);
      return;
    }

    weeklyTasks[index].forEach((taskName, taskIndex) => {
      const task = document.createElement("div");
      task.classList.add("task");
      task.innerText = taskName;

      // Se for hoje, pode marcar
      if (index === todayIndex) {
        const todayTasks = savedData[todayKey];

        if (todayTasks[taskIndex]?.completed) {
          task.classList.add("completed");
        }

        task.onclick = () => toggleTask(taskIndex);
      } else {
        task.classList.add("locked");
      }

      dayCard.appendChild(task);
    });

    container.appendChild(dayCard);
  });

  updateProgress();
}

function toggleTask(index) {
  savedData[todayKey][index].completed =
    !savedData[todayKey][index].completed;

  localStorage.setItem("devtracker-lite", JSON.stringify(savedData));
  renderAllDays();
}

function updateProgress() {
  if (!savedData[todayKey]) return;

  const tasks = savedData[todayKey];
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total === 0 ? 0 : (completed / total) * 100;

  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    completed + "/" + total + " concluídas";
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

renderAllDays();