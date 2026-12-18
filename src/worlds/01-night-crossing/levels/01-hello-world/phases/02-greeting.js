export default {
  id: 'greeting', stages: ['investigate'], source: 'echo', hints: 'echoLines', editableLine: 2,
  evaluate({ output }) {
    const [question, reply] = output.split('\n');
    const ok = Boolean(reply?.trim()) && question.trim() !== reply.trim();
    return { ok, hint: ok ? 'changed' : 'unchanged' };
  }
};
