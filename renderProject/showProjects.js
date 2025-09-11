import { getProject } from "../form/store.js";
let projects = document.querySelector(".projects")
let renderProjects = document.querySelector(".renderProjects")

export function rendering()
{
    renderProjects.classList.remove("hidden")
    renderProjects.textContent = ""

    getProject().forEach((project, index) =>
    {
        let projectDiv = document.createElement("div")
        projectDiv.classList.add("project")
        projectDiv.dataset.id = project.id;

        let projectInfo = document.createElement("div")
        projectInfo.classList.add("info")

        let spanText = document.createElement("span")
        spanText.innerText = index + 1;

        let title = document.createElement("p")
        title.innerText = project.title;

        projectInfo.appendChild(spanText)
        projectInfo.appendChild(title)

        let actionsDiv = document.createElement("div")
        actionsDiv.classList.add("actions")

        let editBtn = document.createElement("button")
        editBtn.classList.add("edit")
        editBtn.innerText = "Edit"

        let delBtn = document.createElement("button")
        delBtn.classList.add("delete")
        delBtn.textContent = "Delete"

        let doneBtn = document.createElement("button")
        doneBtn.classList.add("done")
        doneBtn.textContent = "Done"


        actionsDiv.appendChild(editBtn)
        actionsDiv.appendChild(delBtn)
        actionsDiv.appendChild(doneBtn)

        projectDiv.appendChild(projectInfo)
        projectDiv.appendChild(actionsDiv)

        renderProjects.appendChild(projectDiv)
    })
}
export function display()
{
    projects.addEventListener("click", rendering)
    
}