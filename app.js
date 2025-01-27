document.addEventListener("keypress", function (e) {
  let key = e.key;
  const code = e.keyCode;
  const output = document.getElementById("Output");
  let space = e.key === " " ? "Space" : e.key;
  output.innerHTML = `<p>Key: ${key,space}</p> <p>Code: ${code}</p>`;
});
