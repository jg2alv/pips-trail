export function predict(dialogue, text) {
  dialogue.offer(text.choices);
}
