// Client-side catalogue search for the prices page.
//
// Search runs against the service title and its category name only: the
// free-text descriptions are noisy (they mention brands and dosage that
// unrelated queries would match), and including them dropped precision from
// ~100% to ~25% in tests over the real catalogue.
//
// A direct substring match is tried first. When it finds fewer than two
// services, a bigram-similarity fallback catches common typos such as
// "масаж" for "массаж". The fallback only considers words of four or more
// characters, so gibberish queries stay empty instead of matching everything.

const LETTERS_AND_DIGITS = /[^\p{L}\p{N}]+/gu;

export function normalizeSearch(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(LETTERS_AND_DIGITS, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function bigrams(value) {
  const padded = ` ${value} `;
  const grams = new Set();
  for (let i = 0; i < padded.length - 1; i += 1) {
    grams.add(padded.slice(i, i + 2));
  }
  return grams;
}

export function similarity(a, b) {
  if (a === b) return 1;
  const left = bigrams(a);
  const right = bigrams(b);
  let shared = 0;
  for (const gram of left) {
    if (right.has(gram)) shared += 1;
  }
  return (2 * shared) / (left.size + right.size);
}

const FUZZY_THRESHOLD = 0.6;
const MIN_FUZZY_WORD = 4;
const DIRECT_RESULT_MIN = 2;

function haystack(service, categoryNames) {
  return normalizeSearch(`${service.title ?? ""} ${categoryNames[service.category_id] ?? ""}`);
}

function fuzzyMatch(terms, hay) {
  const words = hay.split(" ");
  return terms.every(
    (term) =>
      term.length >= MIN_FUZZY_WORD &&
      words.some((word) => word.length >= MIN_FUZZY_WORD && similarity(term, word) >= FUZZY_THRESHOLD)
  );
}

// Returns the services matching `query`, preserving the incoming order.
export function searchServices(services, categoryNames, query) {
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  if (!terms.length) return services;

  const direct = [];
  const fuzzy = [];
  for (const service of services) {
    const hay = haystack(service, categoryNames);
    if (terms.every((term) => hay.includes(term))) {
      direct.push(service);
    } else {
      fuzzy.push({ service, hay });
    }
  }

  if (direct.length >= DIRECT_RESULT_MIN) return direct;

  const fallback = fuzzy
    .filter(({ hay }) => fuzzyMatch(terms, hay))
    .map(({ service }) => service);

  const matched = new Set(direct.map((service) => service.id));
  return [...direct, ...fallback.filter((service) => !matched.has(service.id))];
}
