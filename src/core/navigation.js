import { worlds } from '../worlds/registry.js';

// IDs são estáveis. A numeração é derivada da posição na trilha.
export const route = worlds.flatMap((world, wi) =>
  world.levels.flatMap((level, li) =>
    level.phases.map((phase, pi) => ({
      world, level, phase, wi, li, pi,
      id: [world.id, level.id, phase.id].join('/'),
      number: `${li + 1}.${pi + 1}`
    }))
  )
);
