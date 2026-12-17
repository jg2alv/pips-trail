// Apenas as explicações da atividade recebem formatação. Mensagens de erro são texto simples.
export function explain(message, error = false) {
  const region = document.querySelector('#hint');
  region.replaceChildren();
  region.classList.toggle('error', error);
  if (error) region.textContent = message;
  else message.split('`').forEach((part, index) => {
    if (index % 2 === 0) region.append(part);
    else {
      const code = document.createElement('code');
      if (part.endsWith('()')) code.className = 'fn';
      code.textContent = part;
      region.append(code);
    }
  });
  region.scrollTop = 0;
}
