import { mount } from "svelte";
import "./app.css";
import App from "./App.svelte";

const app = mount(App, {
  // biome-ignore lint/style/noNonNullAssertion: #app element guaranteed to exist
  target: document.getElementById("app")!,
});

export default app;
