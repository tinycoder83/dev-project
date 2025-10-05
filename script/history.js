document.querySelectorAll('.complete-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const task = document.getElementById('task');
    const completed = document.getElementById('completed');
    const log = document.getElementById('activity-log');

    

    // Add log
    const name = btn.dataset.task;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit',second:'2-digit' });
    log.innerHTML = `<p class="mb-2 font-semibold  bg-[#F4F7FF]  pl-2 py-2 rounded">
      You have completed the task "${name}" at ${time}
    </p>` + log.innerHTML;

    const clearBtn = document.getElementById("clear-history");
clearBtn.addEventListener("click", () => {
  document.getElementById("activity-log").innerHTML = "";
});



  });
});
