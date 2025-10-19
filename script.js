async function loadQuestions() {
  try {
    const response = await fetch("data/question.json");
    const questions = await response.json();

    const container = document.getElementById("questions-container");

    questions.forEach((q) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
      <h3>${q.title}</h3>
      <button class="show-code">Show Code</button>
      <button class="show-output">Show Output</button>

      <pre class="code-block"><code>${q.code}</code></pre>
      <pre class="output-block"><code>${q.output}</code></pre>
    `;

      const codeBlock = card.querySelector(".code-block");
      const outputBlock = card.querySelector(".output-block");

      card.querySelector(".show-code").addEventListener("click", () => {
        codeBlock.style.display =
          codeBlock.style.display === "block" ? "none" : "block";
      });

      card.querySelector(".show-output").addEventListener("click", () => {
        outputBlock.style.display =
          outputBlock.style.display === "block" ? "none" : "block";
      });

      container.appendChild(card);
    });
  } catch (err) {
    console.log(err);
  }
}

loadQuestions();
