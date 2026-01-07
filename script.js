let totalActivities = 0;
let completedActivities = 0;

function addActivity() {
    const input = document.getElementById("activityInput");
    const activityText = input.value.trim();

    if (activityText === "") {
        alert("Please enter an activity");
        return;
    }

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = activityText;

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            span.classList.add("completed");
            completedActivities++;
        } else {
            span.classList.remove("completed");
            completedActivities--;
        }
        updateProgress();
    });

    li.appendChild(checkbox);
    li.appendChild(span);

    document.getElementById("activityList").appendChild(li);

    totalActivities++;
    updateProgress();
    input.value = "";
}

function updateProgress() {
    document.getElementById("progressText").textContent =
        `Completed: ${completedActivities} / ${totalActivities}`;
}