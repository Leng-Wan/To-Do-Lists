import { createProject } from "./projectFactory.js";
import { addProject } from "./store.js";
import { rendering } from "../renderProject/showProjects.js";

export function initProjectForm() {
  const createForm = document.querySelector(".create");
  const projectModel = document.querySelector("#projectModal");
  const form = document.querySelector("#projectForm");
  const cancelBtn = document.querySelector(".cancel");

  // Open modal
  createForm.addEventListener("click", function () {
    projectModel.classList.add("active");
  });

  // Close modal
  cancelBtn.addEventListener("click", function () {
    projectModel.classList.remove("active");
  });

  // Handle submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // get input value at submit time
    const getName = document.querySelector("#title").value.trim();
    if(getName != '')
    {
    let project = createProject({title:getName})
    addProject(project)
    console.log("Project Title:", getName);

    form.reset();
    //projectModel.classList.remove("active"); // close after submit
    rendering()
    }
  });
}
