/* DevCard — Project list loader */
async function loadProjects() {
  const container = document.getElementById('project-list');
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error('Failed to load projects');
    const { projects } = await res.json();
    container.innerHTML = projects.map(p => 
      <article role="listitem" aria-label="">
        <h3></h3>
        <p></p>
        <p><strong>Stack:</strong> </p>
      </article>
    ).join('');
  } catch (err) {
    container.textContent = 'Could not load projects.';
    console.error(err);
  }
}

document.addEventListener('DOMContentLoaded', loadProjects);
