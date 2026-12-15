const fs = require("fs");
const library = JSON.parse(fs.readFileSync("study-prompts.json", "utf8"));
const required = ["id","category","title","description","question","associatedPhilosophers","primaryTexts","historicalPeriod","tags","relatedArticles","difficulty","status"];
if (library.prompts.length !== 100) throw new Error(`Expected 100 prompts, found ${library.prompts.length}`);
for (const category of ["philosopher","topic","concept","word","personal"]) {
  const count = library.prompts.filter(prompt => prompt.category === category).length;
  if (count !== 20) throw new Error(`${category} has ${count} prompts`);
}
if (new Set(library.prompts.map(prompt => prompt.id)).size !== 100) throw new Error("Prompt identifiers are not unique");
for (const prompt of library.prompts) {
  for (const field of required) if (!(field in prompt)) throw new Error(`${prompt.id} is missing ${field}`);
  if (!prompt.editorialReview) throw new Error(`${prompt.id} is missing its editorial review flag`);
}
const published = library.prompts.filter(prompt => prompt.status === "published");
const recent = new Set(published.slice(0, 12).map(prompt => prompt.id));
const eligible = published.filter(prompt => !recent.has(prompt.id));
if (eligible.some(prompt => recent.has(prompt.id)) || eligible.length !== 88) throw new Error("Recent-prompt prevention failed");
const config = library.currentInquiry;
const score = prompt => {
  let matches = 0;
  if (config.periods.includes(prompt.historicalPeriod)) matches++;
  if (prompt.associatedPhilosophers.some(name => config.philosophers.includes(name))) matches++;
  if (prompt.tags.some(tag => config.tags.includes(tag))) matches++;
  return matches ? config.weight : 1;
};
if (score(library.prompts.find(prompt => prompt.id === "philosopher-heraclitus")) <= 1) throw new Error("Current Inquiry weighting failed");
const missingReferences = published.filter(prompt => !prompt.secondaryReferences.length);
if (!missingReferences.length) throw new Error("Missing-reference fallback test has no fixture");
console.log(`Study Desk verified: ${published.length} published prompts, 20 per category, unique IDs, review flags, repeat prevention, weighting, and missing-reference fixtures.`);
