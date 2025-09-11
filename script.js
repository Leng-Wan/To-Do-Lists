import { initProjectForm } from "./form/listener.js";
import { display } from "./renderProject/showProjects.js";
import { initProjectActions } from "./renderProject/projectActions.js";
console.log("initProjectForm mounted");

initProjectForm()
display()
initProjectActions()