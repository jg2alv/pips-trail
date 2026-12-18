export function dialogue(onAnswer, onPrediction) {
  const bubble = document.querySelector('#speech');
  const text = document.querySelector('#message');
  const choices = document.querySelector('#choices');
  const form = document.querySelector('#reply');
  const input = document.querySelector('#answer');
  const prompt = document.querySelector('#prompt');
  const prediction = document.querySelector('#prediction');

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (form.hidden) return;
    form.hidden = true;
    onAnswer(input.value);
  });

  return {
    reset(labels) {
      bubble.hidden = choices.hidden = form.hidden = prediction.hidden = true;
      text.textContent = prompt.textContent = '';
      input.value = '';
      input.setAttribute('aria-label', labels.answer);
      document.querySelector('#submit').setAttribute('aria-label', labels.submit);
      document.querySelector('#answer-help').textContent = labels.enter;
      choices.setAttribute('aria-label', labels.predict);
    },
    speak(message) {
      choices.hidden = true;
      text.textContent = message;
      bubble.hidden = !message;
      text.scrollTop = 0;
    },
    ask(question) {
      bubble.hidden = true;
      text.textContent = '';
      prompt.textContent = question.trimEnd();
      prompt.hidden = !prompt.textContent;
      input.value = '';
      form.hidden = false;
      input.focus();
    },
    showPrediction(choice, label, correct) {
      choices.hidden = true;
      prediction.querySelector('span').textContent = label;
      prediction.querySelector('strong').textContent = choice;
      prediction.classList.toggle('correct', correct === true);
      prediction.classList.toggle('incorrect', correct === false);
      prediction.hidden = false;
    },
    offer(options) {
      bubble.hidden = true;
      choices.replaceChildren(...options.map(option => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = option.label;
        button.onclick = () => onPrediction(option);
        return button;
      }));
      choices.hidden = false;
    }
  };
}
