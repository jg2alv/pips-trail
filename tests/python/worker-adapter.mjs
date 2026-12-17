// Minimal browser worker adapter for node --test. Load the same scripts that
// the website uses, in a separate thread, without mocking Skulpt or Python.
import { readFileSync } from 'node:fs';
import { parentPort, workerData } from 'node:worker_threads';
import { runInThisContext } from 'node:vm';

globalThis.self = globalThis;
globalThis.postMessage = message => parentPort.postMessage(message);
globalThis.importScripts = (...paths) => {
  for (const path of paths) {
    const url = new URL(path, workerData);
    runInThisContext(readFileSync(url, 'utf8'), { filename: url.pathname });
  }
};
importScripts(workerData);
parentPort.on('message', data => self.onmessage({ data }));
