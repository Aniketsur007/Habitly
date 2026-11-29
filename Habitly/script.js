
const habitForm = document.querySelector(".form form");
const habitInput = document.querySelector("#habit");
const habitList = document.querySelector("#habit-list");
const progress = document.querySelector("#progress");
const progressFill = document.querySelector("#progress-fill");

// Form submission
habitForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const habitName = habitInput.value.trim();

    if (habitName === "") {
        return;
    }

    createHabit(habitName);

    habitInput.value = "";
});

// Create a new habit
function createHabit(habitName) {
    const habitItem = document.createElement("li");

    const habitCheckbox = document.createElement("input");
    habitCheckbox.type = "checkbox";

    const habitLabel = document.createElement("span");
    habitLabel.textContent = habitName;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    habitItem.appendChild(habitCheckbox);
    habitItem.appendChild(habitLabel);
    habitItem.appendChild(deleteButton);

    // Mark habit as completed
    habitCheckbox.addEventListener("change", function () {
        habitItem.classList.toggle(
            "completed",
            habitCheckbox.checked
        );

        updateProgress();
    });

    // Delete habit
    deleteButton.addEventListener("click", function (event) {
        event.stopPropagation();

        habitItem.remove();
        updateProgress();
    });

    habitList.appendChild(habitItem);

    updateProgress();
}

// Update progress and save habit names
function updateProgress() {
    const habits = habitList.querySelectorAll("li");
    const completedHabits = habitList.querySelectorAll("li.completed");

    const percentage = habits.length === 0
    ? 0
    : (completedHabits.length / habits.length) * 100;

progressFill.style.width = `${percentage}%`;

    const habitNames = [];

    habits.forEach(function (habit) {
        const habitLabel = habit.querySelector("span");
        habitNames.push(habitLabel.textContent);
    });

    // Save habits in localStorage
    localStorage.setItem(
        "habitNames",
        JSON.stringify(habitNames)
    );

    progress.textContent =
        `${completedHabits.length} of ${habits.length} habits completed`;
}

const savedHabits = JSON.parse(localStorage.getItem("habitNames")) || [];

savedHabits.forEach(function (habitName) {
    createHabit(habitName);
});
