 document.querySelectorAll('.complete-btn').forEach(button => {
  button.addEventListener('click', function() {
    const taskCount = document.getElementById('task');
    const completedCount = document.getElementById('completed');

    let task = parseInt(taskCount.textContent);
    let completed = parseInt(completedCount.textContent);

    if (task > 0) {
      task--;
      completed++;
     if (task < 10) {
  taskCount.textContent = "0" + task;

  alert("Board updated successfully");
  if(task===0){
        alert(" congratulation!!! you have completed the current task ")
    }
} else {
  taskCount.textContent = task;
}

if (completed < 10) {
  completedCount.textContent = "0" + completed;
} else {
  completedCount.textContent = completed;
}


    }
    

    // Optionally disable the button after clicking
    button.disabled = true;
    button.classList.add('opacity-50', 'cursor-not-allowed');
  });
});
