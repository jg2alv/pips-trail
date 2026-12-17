export function dialogue(onAnswer, onPrediction) {
  const bubble = document.querySelector('#speech');
  const text = document.querySelector('#message');
  const choices = document.querySelector('#choices');
  const form = document.querySelector('#reply');
  const input = document.querySelector('#answer');

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (form.hidden) return;
    form.hidden = true;
    onAnswer(input.value);
  });

  return {
    reset(labels) {
      bubble.hidden = choices.hidden = form.hidden = true;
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
    ask(prompt, sample) {
      this.speak(prompt.trimEnd());
      input.value = sample ?? '';
      input.readOnly = sample !== undefined;
      form.hidden = false;
      input.focus();
    },
    offer(options) {
      bubble.hidden = true;
      choices.replaceChildren(...options.map((option, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = option;
        button.onclick = () => {
          choices.hidden = true;
          onPrediction(index);
        };
        return button;
      }));
      choices.hidden = false;
    }
  };
}
