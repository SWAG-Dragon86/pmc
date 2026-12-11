import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createBuild, defaultScene } from "../src/model.mjs";
import { damageFor } from "../src/engine.mjs";

const json = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const catalog = json("../src/data/catalog.json");
const md = json("../src/data/md-manifest.json");

test("official December move changes and confirmed M-D item names are present", () => {
  const published = json("../public/data-version.json");
  assert.equal(published.regulation, md.regulation);
  assert.equal(published.status, catalog.meta.status);
  assert.equal(catalog.meta.pendingRoster.length > 0, published.status === "preview-regulation");
  for (const [move, accuracy] of Object.entries(md.moveAccuracy)) {
    assert.equal(catalog.moves[move].accuracy, accuracy, move);
  }
  assert.equal(catalog.moves.rockslide.secondary.chance, 20);
  for (const [move, species] of Object.entries(md.learnsetAdds)) {
    for (const id of species) assert.ok(catalog.pokemon.find((p) => p.id === id)?.moves.includes(move), `${id}: ${move}`);
  }
  for (const [name, zh] of Object.entries(md.items)) {
    assert.equal(catalog.items.find((item) => item.name === name)?.zh, zh);
  }
});

test("Choice Band, Choice Specs and Assault Vest modify the intended damage category", () => {
  const scene = defaultScene(catalog);
  const attacker = createBuild(catalog, "charizard");
  const defender = createBuild(catalog, "pikachu");
  attacker.item = defender.item = "";
  const physical = () => damageFor(attacker, defender, "aerialace", scene, catalog).mean;
  const special = () => damageFor(attacker, defender, "flamethrower", scene, catalog).mean;
  const normalPhysical = physical();
  const normalSpecial = special();
  attacker.item = "Choice Band";
  assert.ok(physical() > normalPhysical);
  assert.equal(special(), normalSpecial);
  attacker.item = "Choice Specs";
  assert.equal(physical(), normalPhysical);
  assert.ok(special() > normalSpecial);
  attacker.item = "";
  defender.item = "Assault Vest";
  assert.equal(physical(), normalPhysical);
  assert.ok(special() < normalSpecial);
});

test("verified M-D learnsets are available and unresolved forms stay out of the calculator", () => {
  const pending = new Set(catalog.meta.pendingRoster);
  for (const [id, zh] of Object.entries(md.pokemon)) {
    const form = catalog.pokemon.find((pokemon) => pokemon.id === id);
    if (pending.has(id)) {
      assert.equal(form, undefined, id);
      continue;
    }
    assert.equal(form?.zh, zh, id);
    assert.ok(form.moves.length > 0 && form.moves.every((move) => catalog.moves[move]), id);
  }
  const heatran = catalog.pokemon.find((p) => p.id === "heatranmega");
  assert.deepEqual(heatran.abilities, ["Water Compaction"]);
  assert.equal(heatran.requiredItem, "Heatranite");
  assert.equal(heatran.stats.spa, 175);
  assert.ok(heatran.moves.includes("magmastorm"));
  assert.ok(catalog.pokemon.find((p) => p.id === "dondozo").moves.includes("orderup"));
});

test("Dragon Energy and Crush Grip scale with the correct Pokémon's remaining HP", () => {
  const scene = defaultScene(catalog);
  const target = createBuild(catalog, "pikachu");
  const drago = createBuild(catalog, "regidrago");
  const gigas = createBuild(catalog, "regigigas");
  const dragonHit = () => damageFor(drago, target, "dragonenergy", scene, catalog).mean;
  const crush = () => damageFor(gigas, target, "crushgrip", scene, catalog).mean;
  const fullDragon = dragonHit();
  const fullCrush = crush();
  assert.ok(fullDragon > 0 && fullCrush > 0);
  drago.hp = 50;
  assert.ok(dragonHit() < fullDragon);
  target.hp = 50;
  assert.ok(crush() < fullCrush);
});
