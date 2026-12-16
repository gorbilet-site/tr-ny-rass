import assert from "node:assert/strict";
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
mkdirSync(resolve(root, ".audit"), { recursive: true });
const bundle = resolve(root, ".audit/link-data.cjs");
await build({
  stdin: {
    contents: 'export * from "./src/data/cities"; export * from "./src/data/tours"; export * from "./src/lib/site";',
    resolveDir: root,
  },
  bundle: true,
  platform: "node",
  format: "cjs",
  outfile: bundle,
  alias: { "@": resolve(root, "src") },
});
const data = (await import(pathToFileURL(bundle).href)).default;
const photos = JSON.parse(readFileSync(resolve(root, "src/data/offer-photos.json"), "utf8"));
const checks = [];
const categories = {
  "peshehodnaja-ekskursija-novogodnjaja-skazka-v-gorode": "peshexcursion_msk",
  "ekskursija-po-byvshej-fabrike-krasnyj-oktjabr-s-konditerskim-master-klassom-so-skidkoj-40": "peshexcursion_msk",
  "mjuzikl-shou-notr-dam-de-pari-so-skidkoj": "spektakl_msk",
  "kontsert-na-teplohode-diskoteka-8090-h-so-skidkoj-30": "korabli_msk",
  "avtobusnaja-ekskursija-novogodnij-vechernij-peterburg-s-elkami-i-jarmarkami-so-skidkoj-47": "avtexcursion_spb",
  "odnodnevnyj-tur-v-kareliju-gornyj-park-ruskeala-i-vodopady-so-skidkoj-38": "kareliya_spb",
  "spektakl-na-ldu-aladdin-i-povelitel-ognja": "spektakl_spb",
  "balet-shelkunchik-s-uchastiem-farukha-ruzimatova": "spektakl_spb"
};
function check(title, url, city, campaign, content = data.lastSegment(url)) {
  const link = new URL(url);
  const expected = { utm_source: "vk", utm_medium: "rassilka_tr", utm_campaign: campaign, utm_content: content, utm_term: `newyear_${city}` };
  for (const [key, value] of Object.entries(expected)) {
    assert.equal(link.searchParams.get(key), value, `${title}: ${key}`);
    assert.equal(link.searchParams.getAll(key).length, 1, `${title}: duplicate ${key}`);
  }
  checks.push({ title, url, ...expected });
}
for (const city of data.cities) {
  if (city.kind === "lead") check(city.name, data.leadHref(city), city.utmCity, "lead", city.leadUrl ? city.leadContent : data.lastSegment(city.fallbackUrl));
  else for (const idea of city.ideas.filter((i) => i.href)) {
    const code = new URL(idea.href).pathname.split("/")[1];
    assert.equal(city.utmCity, code, city.name);
    const slug = data.lastSegment(idea.href);
    const campaign = ["kaliningrad", "kazan", "nn"].includes(code) ? code : categories[slug];
    assert.ok(campaign, `Missing campaign for ${slug}`);
    check(idea.ticket, data.ideaHref(city, idea), code, campaign, slug);
    assert.ok(photos[idea.href], `Missing photo: ${idea.href}`);
  }
}
const expectedTours = [
  "trehdnevnyj-tur-belorusskij-novyj-god",
  "chetyrehdnevnyj-tur-novyj-god-v-skazochnom-kenigsberge",
  "trekhdnevnyi-tur-yaroslavl-kostroma-v-gosti-k-snegurochke-so-skidkoi",
  "trehdnevnyj-tur-novyj-god-v-moskve-v-tsentre-sobytij",
  "trehdnevnyj-tur-novyj-god-v-tverskoj-gubernii",
  "chetyrehdnevnyj-tur-vologodskij-novyj-god",
];
assert.deepEqual(data.tours.map((t) => data.lastSegment(t.href)).sort(), expectedTours.sort());
for (const tour of data.tours) {
  const slug = data.lastSegment(tour.href);
  const campaign = slug === "trehdnevnyj-tur-belorusskij-novyj-god" ? "other_spb" : "tury_spb";
  check(tour.title, data.tourHref(tour), "spb", campaign, slug);
  assert.ok(photos[tour.href], `Missing tour photo: ${tour.href}`);
}
assert.equal(new Set(checks.map(c => c.url)).size, 26);
for (const photo of Object.values(photos)) {
  assert.ok(existsSync(resolve(root, `public${photo.src}`)), photo.src);
  assert.equal(new URL(photo.sourceUrl).hostname, "media.gorbilet.ru");
}
assert.equal(data.listCities.length, 5);
for (const slug of ["moskva", "peterburg"]) {
  const city = data.cities.find(c => c.slug === slug);
  assert.equal(city.kind, "list");
  assert.equal(city.ideas.filter(i => i.href).length, 4);
}
assert.equal(data.contacts.vk, "https://vk.ru/gorbilet_travel");
const preserved = new URL(data.withUtm("https://gorbilet.ru/spb/actions/example/?date=2027-01-01&utm_source=old&utm_campaign=old&utm_term=one&utm_term=two#tickets", "spb", "avtexcursion_spb"));
assert.equal(preserved.searchParams.get("date"), "2027-01-01");
assert.equal(preserved.hash, "#tickets");
assert.equal(preserved.searchParams.getAll("utm_source").length, 1);
assert.deepEqual(preserved.searchParams.getAll("utm_campaign"), ["avtexcursion_spb"]);
assert.deepEqual(preserved.searchParams.getAll("utm_term"), ["newyear_spb"]);
const general = new URL(data.site.gorbilet);
assert.equal(general.searchParams.has("utm_term"), false);
const generalExpected = { utm_source: "vk", utm_medium: "rassilka_tr", utm_campaign: "other_newyear_tr", utm_content: "home" };
for (const [key, value] of Object.entries(generalExpected)) {
  assert.equal(general.searchParams.get(key), value, `General Gorbilet CTA: ${key}`);
  assert.equal(general.searchParams.getAll(key).length, 1, `General Gorbilet CTA: duplicate ${key}`);
}
checks.push({ title: "Общие переходы на Горбилет", url: data.site.gorbilet, ...generalExpected });
const quote = (value) => `"${String(value).replaceAll('"', '""')}"`;
const fields = ["title", "url", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
writeFileSync(resolve(root, "link-audit.csv"), "\uFEFF" + [fields, ...checks.map((c) => fields.map((f) => c[f] ?? ""))].map((row) => row.map(quote).join(";")).join("\n"));
console.log(`PASS: ${checks.length} marked links, all 6 tours, 26 local offer photos, 5 integrated cities.`);
console.log("PASS: Moscow and Petersburg open inside the shared winter guide.");
console.log("PASS: three general Gorbilet CTAs use other_newyear_tr.");
