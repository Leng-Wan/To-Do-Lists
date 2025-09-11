import { rendering } from "./showProjects.js";
import { removeProject, archiveProjects } from "../form/store.js";

let actionBound = false;
let renderProjects = document.querySelector(".renderProjects")

export function initProjectActions()
{
    if(actionBound) return;
    actionBound = false;

    if(!renderProjects) return;// this is if projects have not loaded, it stops

    renderProjects.addEventListener("click",(e)=>
    {
        let btn = e.target;
        let projectEl = btn.closest(".project")
        if(!projectEl) return;

        let projectID = projectEl.dataset.id;
        if(!projectID) return;

        if(btn.classList.contains("delete"))
        {
            removeProject(projectID)
            rendering()
            return;
        }
        
        if(btn.classList.contains("done"))
        {
            archiveProjects(projectID)
            rendering()
            return;
        }
        
        if(btn.classList.contains("edit"))
        {
            console.log("edit")
        }

    })
}