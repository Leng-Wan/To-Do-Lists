let projects = []
let archivedProjects = []

export function addProject(project)
{
    projects.push(project)
}

export function getProject()
{
    return [...projects]
}

export function removeProject(id)
{
    let idx = projects.findIndex(p => p.id === id)
    if(idx !== -1) projects.splice(idx,1)
}

export function archiveProjects(projectId) {
  const idx = projects.findIndex(p => p.id === projectId);
  if (idx !== -1) {
    const [proj] = projects.splice(idx, 1);
    archivedProjects.push(proj);
  }
  return [...archivedProjects]; // optional, but fine
}

// getter: read archive list
export function getArchivedProjects() {
  return [...archivedProjects];
}
export function addTaskToProject(projectId, task)
{
    let project = projects.find(p => p.id === projectId)
    if(project)
    {
        project.tasks.push(task)
        project.updatedAt = new Date().toISOString()
    }
}