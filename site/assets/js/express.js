// Express course: the 3-question quiz. Without JavaScript the answers stay in <details>.
(() => {
  const en = document.documentElement.lang === "en";
  const t = en
    ? {
        right: "Correct!",
        wrong: "Not quite.",
        score: (n, total) => `Correct answers: ${n} of ${total}.`,
      }
    : {
        right: "Правильно!",
        wrong: "Не зовсім.",
        score: (n, total) => `Правильних відповідей: ${n} з ${total}.`,
      };

  // Quiz: each option becomes a button; choosing one marks the answer and opens the explanation.
  const quiz = document.querySelector(".quiz");
  if (quiz) {
    const questions = Array.from(quiz.querySelectorAll(".quiz__q"));
    const scoreLine = quiz.querySelector(".quiz__score");
    let answered = 0;
    let correct = 0;

    questions.forEach((q) => {
      const answer = q.querySelector(".quiz__answer");
      const verdict = document.createElement("p");
      verdict.className = "quiz__verdict";
      verdict.hidden = true;
      answer.before(verdict);
      answer.hidden = true;

      const buttons = Array.from(q.querySelectorAll(".quiz__opts li")).map((li) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz__opt";
        button.append(...li.childNodes);
        li.append(button);
        return button;
      });

      buttons.forEach((button) => {
        button.addEventListener("click", () => {
          const isRight = button.parentElement.hasAttribute("data-correct");
          buttons.forEach((b) => {
            b.disabled = true;
            if (b.parentElement.hasAttribute("data-correct")) b.classList.add("is-correct");
          });
          if (!isRight) button.classList.add("is-wrong");

          answered += 1;
          if (isRight) correct += 1;
          verdict.textContent = isRight ? t.right : t.wrong;
          verdict.hidden = false;
          answer.hidden = false;
          answer.open = true;
          if (answered === questions.length) scoreLine.textContent = t.score(correct, questions.length);
        });
      });
    });
  }
})();
