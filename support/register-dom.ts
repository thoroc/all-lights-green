import { GlobalRegistrator } from "@happy-dom/global-registrator";

// A browser-like DOM for unit tests and scenarios, at the address GitHub Pages serves the site from.
GlobalRegistrator.register({ url: "http://127.0.0.1:8765/all-lights-green/" });
