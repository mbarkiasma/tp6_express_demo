const form = document.getElementById('taskForm');
const titleInput = document.getElementById('title');
const errorP = document.getElementById('error');
const taskList = document.getElementById('taskList');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorP.textContent = '';

    const title = titleInput.value.trim();

    if (!title) {
      errorP.textContent = 'Le titre est obligatoire.';
      return;
    }

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title })
      });

      const data = await res.json();

      if (!res.ok) {
        errorP.textContent = data.error || 'Erreur lors de la création.';
        return;
      }

      const li = document.createElement('li');
      li.innerHTML = `<span>${data.title}</span> - <span class="status todo">À faire</span>`;
      taskList.appendChild(li);

      
      titleInput.value = '';
    } catch (err) {
      console.error(err);
      errorP.textContent = 'Erreur réseau.';
    }
  });
}
