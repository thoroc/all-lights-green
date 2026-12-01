import { afterEach } from "bun:test";

afterEach(() => {
  localStorage.clear();
  document.body.innerHTML = "";
});
