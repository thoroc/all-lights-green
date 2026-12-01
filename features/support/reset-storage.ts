import { Before } from "@cucumber/cucumber";

Before(() => {
  localStorage.clear();
  document.body.innerHTML = "";
});
