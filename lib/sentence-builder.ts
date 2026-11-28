import { VERBS, PRONOUNS, PRONOUN_KEYS, TENSE_NAMES, Pronoun, TenseId, Verb, isSubjunctive } from './italian-data';
import { SENTENCES, SentenceExercise } from './sentence-data';

export type WordCategory =
  'verb' | 'connector' | 'noun' | 'adjective' | 'adverb' | 'preposition' | 'article' | 'pronoun' | 'punctuation';

export interface Word {
  text: string;
  category: WordCategory;
  verbId?: string;
  person?: Pronoun;
  tense?: TenseId;
  /** Set when no subject pronoun can be added to this verb. */
  subject?: 'named' | 'impersonal';
}

export const CATEGORY_ORDER: WordCategory[] =
  ['verb', 'connector', 'noun', 'adjective', 'adverb', 'preposition', 'article', 'pronoun'];

export const CATEGORY_LABELS: Record<WordCategory, string> = {
  verb: 'Verbs (tap to conjugate)',
  connector: 'Connectors',
  noun: 'Nouns',
  adjective: 'Adjectives',
  adverb: 'Adverbs',
  preposition: 'Prepositions',
  article: 'Articles',
  pronoun: 'Subject pronouns (optional)',
  punctuation: '',
};

// How many choices each group shows (always at least 2 more than the sentence needs).
const MIN_CHOICES: Record<WordCategory, number> = {
  verb: 4, connector: 4, noun: 5, adjective: 4, adverb: 4, preposition: 4, article: 5, pronoun: 3, punctuation: 0,
};

const TAG_CATEGORIES: Record<string, WordCategory> = {
  n: 'noun', a: 'adjective', r: 'adverb', p: 'preposition', d: 'article', c: 'connector',
};

// In a subjunctive sentence the learner also picks each verb's tense from these.
const CHE_TENSES: TenseId[] = [
  'presente', 'imperfetto', 'condizionale_presente',
  'congiuntivo_presente', 'congiuntivo_passato', 'congiuntivo_imperfetto', 'congiuntivo_trapassato',
];

export function pickerTenses(exercise: SentenceExercise): TenseId[] {
  return isSubjunctive(exercise.tense) ? CHE_TENSES : [exercise.tense];
}

export function getVerb(id: string): Verb {
  const verb = VERBS.find(v => v.id === id);
  if (!verb) throw new Error(`Unknown verb: ${id}`);
  return verb;
}

/**
 * The form of a verb for one person. With "essere" as auxiliary the participle
 * agrees with the subject: lui -> "è andato", lei -> "è andata".
 */
export function verbForm(verb: Verb, tense: TenseId, person: Pronoun): string {
  const form = verb.tenses[tense]?.[PRONOUN_KEYS[person]] ?? '-';
  if (person === 'lui') return form.replace(/o\/a$/, 'o');
  if (person === 'lei') return form.replace(/o\/a$/, 'a');
  return form;
}

/** The entries for the scrolling verb picker, in io -> loro order. */
export function verbOptions(verb: Verb, tense: TenseId): { person: Pronoun; form: string }[] {
  return PRONOUNS
    .map(person => ({ person, form: verbForm(verb, tense, person) }))
    .filter(option => option.form !== '-'); // e.g. there is no "io" imperative
}

function makeVerbWord(verbId: string, tense: TenseId, person: Pronoun, subject?: Word['subject']): Word {
  return { text: verbForm(getVerb(verbId), tense, person), category: 'verb', verbId, tense, person, subject };
}

export function parseWords(notation: string, tense: TenseId): Word[] {
  return notation.split(' ').map((chunk): Word => {
    if (chunk === ',') return { text: ',', category: 'punctuation' };
    const [tag, value, person, ownTense] = chunk.split(':');
    if (tag === 'v' || tag === 'V' || tag === 'I') {
      const subject = tag === 'V' ? 'named' : tag === 'I' ? 'impersonal' : undefined;
      return makeVerbWord(value, (ownTense as TenseId) ?? tense, person as Pronoun, subject);
    }
    return { text: value.replace(/_/g, ' '), category: TAG_CATEGORIES[tag] };
  });
}

/** Joins words with spaces, except before a comma or after an elided article or preposition (l'acqua). */
export function joinWords(words: Word[]): string {
  return words.reduce((out, word, i) => {
    if (i === 0) return word.text;
    const previous = words[i - 1];
    const elided = (previous.category === 'article' || previous.category === 'preposition') && previous.text.endsWith("'");
    return out + (elided || word.category === 'punctuation' ? '' : ' ') + word.text;
  }, '');
}

/** The words of the model answer, in order. */
export function modelWords(exercise: SentenceExercise): Word[] {
  const core = parseWords(exercise.it, exercise.tense);
  const when = exercise.when ? parseWords(exercise.when, exercise.tense) : [];
  return exercise.whenFirst ? [...when, ...core] : [...core, ...when];
}

/** Where a pronoun goes when placed right before a verb (and before its "non"). */
function beforeVerb(words: Word[], index: number): number {
  return words[index - 1]?.text === 'non' ? index - 1 : index;
}

const takesPronoun = (word: Word) =>
  word.category === 'verb' && !word.subject && word.tense !== 'imperativo';

/** The full model answer, ready to show: "Penso che sia molto intelligente." */
export function modelSentence(exercise: SentenceExercise): string {
  const words = modelWords(exercise);
  // In the subjunctive "tu" looks like other persons, so the model answer spells it out.
  for (let i = words.length - 1; i >= 0; i--) {
    const word = words[i];
    if (takesPronoun(word) && isSubjunctive(word.tense!) && word.person === 'tu') {
      words.splice(beforeVerb(words, i), 0, { text: 'tu', category: 'pronoun' });
    }
  }
  const body = joinWords(words);
  const last = exercise.en.replace(/\s*\([^)]*\)$/, '').slice(-1);
  return body.charAt(0).toUpperCase() + body.slice(1) + (last === '?' || last === '!' ? last : '.');
}

/** Subject pronouns that may optionally be included. */
export function optionalPronouns(exercise: SentenceExercise): Pronoun[] {
  return Array.from(new Set(modelWords(exercise).filter(takesPronoun).map(w => w.person!)));
}

// "pensare" and "credere" can both translate "think" and "believe".
const SYNONYMS: Record<string, string> = { pensare: 'credere', credere: 'pensare' };

function withSynonyms(words: Word[]): Word[][] {
  return words.reduce<Word[][]>((variants, word, i) => {
    const other = word.category === 'verb' ? SYNONYMS[word.verbId!] : undefined;
    if (!other) return variants;
    const swap = makeVerbWord(other, word.tense!, word.person!, word.subject);
    return [...variants, ...variants.map(v => v.map((w, j) => (j === i ? swap : w)))];
  }, [words]);
}

/** Every way of adding (or leaving out) the subject pronoun of each verb. */
function withPronouns(words: Word[]): Word[][] {
  let variants = [words];
  // Work from the end so earlier positions stay correct.
  for (let i = words.length - 1; i >= 0; i--) {
    if (!takesPronoun(words[i])) continue;
    // A clause starts at the beginning, or just after a connector or comma.
    let start = i;
    while (start > 0 && !['connector', 'punctuation'].includes(words[start - 1].category)) start--;
    const places = Array.from(new Set([start, beforeVerb(words, i)]));
    const subject: Word = { text: words[i].person!, category: 'pronoun' };
    variants = variants.flatMap(v => [v, ...places.map(at => [...v.slice(0, at), subject, ...v.slice(at)])]);
  }
  return variants;
}

/** Lower-case text used to compare answers; commas are ignored. */
function answerKey(words: Word[]): string {
  return joinWords(words.filter(w => w.category !== 'punctuation')).toLowerCase();
}

/** Every word order that counts as correct. */
export function acceptedAnswers(exercise: SentenceExercise): Set<string> {
  const when = exercise.when ? parseWords(exercise.when, exercise.tense) : [];
  const accepted = new Set<string>();
  for (const notation of [exercise.it, ...(exercise.alt ?? [])]) {
    const core = parseWords(notation, exercise.tense);
    const orders = when.length ? [[...core, ...when], [...when, ...core]] : [core];
    for (const order of orders) {
      for (const worded of withSynonyms(order)) {
        for (const answer of withPronouns(worded)) accepted.add(answerKey(answer));
      }
    }
  }
  return accepted;
}

export function isCorrectSentence(exercise: SentenceExercise, words: Word[]): boolean {
  return acceptedAnswers(exercise).has(answerKey(words));
}

/** Short pointers about wrong verb forms or a missing connector. */
export function mistakeHints(exercise: SentenceExercise, placed: Word[]): string[] {
  const hints: string[] = [];
  const expected = modelWords(exercise);
  const verbs = expected.filter(w => w.category === 'verb');
  const sameVerb = (a: string, b: string) => a === b || SYNONYMS[a] === b;
  const matches = (a: Word, b: Word) => a.text === b.text || withSynonyms([b]).some(v => v[0].text === a.text);

  for (const verb of verbs) {
    if (placed.some(p => p.category === 'verb' && matches(p, verb))) continue;
    const wrong = placed.find(p =>
      p.category === 'verb' && sameVerb(p.verbId!, verb.verbId!) && !verbs.some(v => matches(p, v)));
    if (wrong) {
      hints.push(`You chose "${wrong.text}" (${TENSE_NAMES[wrong.tense!]}). This needs "${verb.text}" (${TENSE_NAMES[verb.tense!]}).`);
    }
  }
  for (const word of expected) {
    if (word.category === 'connector' && !placed.some(p => p.text === word.text)) {
      hints.push(`You need "${word.text}" to join the two parts.`);
    }
  }
  return hints;
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Every non-verb word used in any sentence; the wrong choices come from here.
const WORD_POOL: Record<string, Set<string>> = {};
for (const exercise of SENTENCES) {
  for (const word of modelWords(exercise)) {
    if (word.category === 'verb' || word.category === 'punctuation') continue;
    (WORD_POOL[word.category] ??= new Set()).add(word.text);
  }
}

export type WordBank = { category: WordCategory; words: Word[] }[];

/** The words to choose from: everything the sentence needs plus some wrong ones. */
export function buildWordBank(exercise: SentenceExercise): WordBank {
  const needed = modelWords(exercise);
  const pronouns = optionalPronouns(exercise);

  return CATEGORY_ORDER.map(category => {
    let required = needed.filter(w => w.category === category).map(w => w.text);
    let pool = Array.from(WORD_POOL[category] ?? []);
    if (category === 'verb') {
      required = needed.filter(w => w.category === 'verb').map(w => w.verbId!);
      pool = VERBS
        .filter(v => v.tenses[exercise.tense])
        // "can!" and "must!" are not really used as commands
        .filter(v => exercise.tense !== 'imperativo' || (v.id !== 'potere' && v.id !== 'dovere'))
        .map(v => v.id);
    } else if (category === 'pronoun') {
      if (!pronouns.length) return { category, words: [] };
      required = pronouns;
      pool = [...PRONOUNS];
    } else if (category === 'connector' && !required.length) {
      return { category, words: [] };
    }

    const unique = Array.from(new Set(required));
    const size = Math.max(MIN_CHOICES[category], unique.length + 2);
    const extras = shuffle(pool.filter(item => !unique.includes(item))).slice(0, size - unique.length);

    const words: Word[] = shuffle([...unique, ...extras]).map(item =>
      category === 'verb'
        ? { text: getVerb(item).infinitive, category, verbId: item }
        : { text: item, category },
    );
    return { category, words };
  }).filter(group => group.words.length > 0);
}
