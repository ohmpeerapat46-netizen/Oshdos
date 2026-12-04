const button = document.querySelector("#statusButton");
const status = document.querySelector("#status");

button.addEventListener("click", () => {
  status.textContent = `JavaScript ทำงานแล้ว · ${new Date().toLocaleTimeString("th-TH")}`;
});
