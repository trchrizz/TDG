// Importing this module registers every sim system against the world.
// Systems self-register at module load via world.defineSystem(...).
import "./movement.ts";
import "./targeting.ts";
import "./attack.ts";
import "./projectile.ts";
import "./waveSpawner.ts";
import "./cleanup.ts";
