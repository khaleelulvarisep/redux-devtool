import store from "./store.js";

const countDisplay = document.getElementById("count");
const incBtn = document.getElementById("inc");
const decBtn = document.getElementById("dec");


function render() {
  const state = store.getState();
  countDisplay.textContent = `Count: ${state.count}`;
}

store.subscribe(render);


render();

incBtn.addEventListener("click", () => {
  store.dispatch({ type: "INCREMENT" });
});

decBtn.addEventListener("click", () => {
  store.dispatch({ type: "DECREMENT" });
});
