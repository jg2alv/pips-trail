export function execution() {
  return {
    status: 'idle', automatic: false, active: null, pending: null,
    executed: new Set(), answers: [], output: '', afterInput: '', success: false
  };
}
