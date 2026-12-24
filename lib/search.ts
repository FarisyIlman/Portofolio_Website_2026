/** Small BM25 search over the site's own content. It only ever returns sentences that exist on the site. */
export interface SearchDoc {
  id: string;
  title: string;
  href: string;
  /** Extra words, in either language, that people may use to ask about this. */
  keywords: string;
  sentences: string[];
  /** Above 1 for work that should win a close call. */
  boost?: number;
}

export interface SearchHit {
  id: string;
  title: string;
  href: string;
  sentence: string;
}

const STOPWORDS = new Set(
  (
    'a an the and or of to in on at for with by from is are was were be been am do does did have has had you your i me my he his they their it its this that what which who where when how why can could would will ever about any tell know use used using experience worked work working real ' +
    'apa apakah yang dan atau di ke dari pada untuk dengan adalah itu ini kamu anda aku saya dia nya farisy pernah punya bisa siapa mana dimana kapan bagaimana gimana kenapa berapa sudah ada pakai memakai menggunakan pengalaman mengerjakan buat bikin tentang dalam jadi sih dong ya'
  ).split(' '),
);

/** Folds words from both languages onto one term, so either language finds the same evidence. */
const SYNONYMS: Record<string, string> = {
  memimpin: 'lead', pemimpin: 'lead', kepemimpinan: 'lead', leadership: 'lead', leader: 'lead', led: 'lead', leading: 'lead', managed: 'lead', ketua: 'lead', kepala: 'lead', head: 'lead',
  organisasi: 'organization', organisational: 'organization', organizational: 'organization', himpunan: 'organization',
  skripsi: 'thesis', ta: 'thesis', penelitian: 'research', riset: 'research',
  kuliah: 'education', pendidikan: 'education', kampus: 'education', university: 'education', campus: 'education', degree: 'education', study: 'education', studied: 'education',
  ipk: 'gpa', nilai: 'gpa',
  magang: 'internship', intern: 'internship', kerja: 'job', pekerjaan: 'job',
  keamanan: 'security', cybersecurity: 'security',
  suara: 'speech', voice: 'speech', audio: 'speech',
  kamera: 'camera', cameras: 'camera', visi: 'vision',
  kontak: 'contact', hubungi: 'contact', menghubungi: 'contact', surel: 'email', reach: 'contact',
  tim: 'team', proyek: 'project', projects: 'project',
  rencana: 'plan', plans: 'plan', tujuan: 'plan', goal: 'plan', goals: 'plan', future: 'plan', depan: 'plan',
  kecerdasan: 'ai', robotics: 'robot', kesehatan: 'health', js: 'javascript', nextjs: 'next',
};

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/next\.js/g, 'nextjs')
    .replace(/c\+\+/g, 'cplusplus')
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter((w) => w && !STOPWORDS.has(w))
    .map((w) => (Object.hasOwn(SYNONYMS, w) ? SYNONYMS[w] : w));
}

/** 1 for the same word, less when one word starts with the other ("robot" / "robotic"). */
function similarity(query: string, word: string): number {
  if (query === word) return 1;
  const [short, long] = query.length < word.length ? [query, word] : [word, query];
  return short.length >= 4 && long.startsWith(short) ? 0.6 : 0;
}

function termFrequency(term: string, words: string[]): number {
  return words.reduce((sum, word) => sum + similarity(term, word), 0);
}

const K1 = 1.4;
const B = 0.6;

export function search(query: string, docs: SearchDoc[], limit = 3): SearchHit[] {
  const terms = [...new Set(tokenize(query))];
  if (terms.length === 0 || docs.length === 0) return [];

  const indexed = docs.map((doc) => {
    const sentences = doc.sentences.map(tokenize);
    // The title and keywords say what a document is about, so they count twice.
    const about = tokenize(`${doc.title} ${doc.keywords}`);
    return { doc, sentences, words: [...about, ...about, ...sentences.flat()] };
  });
  const averageLength = indexed.reduce((n, d) => n + d.words.length, 0) / indexed.length;

  const idf = new Map(
    terms.map((term) => {
      const n = indexed.filter((d) => termFrequency(term, d.words) > 0).length;
      return [term, Math.log(1 + (docs.length - n + 0.5) / (n + 0.5))] as const;
    }),
  );

  const scored = indexed
    .map(({ doc, sentences, words }) => {
      const score = terms.reduce((sum, term) => {
        const tf = termFrequency(term, words);
        const norm = tf + K1 * (1 - B + (B * words.length) / averageLength);
        return sum + (idf.get(term) ?? 0) * ((tf * (K1 + 1)) / norm);
      }, 0);
      let best = 0;
      let bestScore = -1;
      sentences.forEach((words, i) => {
        const s = terms.reduce((sum, t) => sum + (idf.get(t) ?? 0) * Math.min(1, termFrequency(t, words)), 0);
        if (s > bestScore) [best, bestScore] = [i, s];
      });
      return { score: score * (doc.boost ?? 1), hit: { id: doc.id, title: doc.title, href: doc.href, sentence: doc.sentences[best] } };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  // Drop weak matches that only share a common word with the question.
  return scored.filter((r) => r.score >= scored[0].score * 0.35).slice(0, limit).map((r) => r.hit);
}
