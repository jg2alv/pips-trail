export function predict(scene, choices, savedId) {
  const saved = choices.find(choice => choice.id === savedId);
  if (!saved) scene.offer(choices);
  return saved ?? null;
}
