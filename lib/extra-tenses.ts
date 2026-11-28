import type { Conjugation, TenseId, Verb } from './italian-data';

// Forms are listed in this order: io, tu, lui/lei, noi, voi, loro
const SIMPLE_FORMS: Record<string, { passatoRemoto: string; congImperfetto: string }> = {
  essere: { passatoRemoto: 'fui fosti fu fummo foste furono', congImperfetto: 'fossi fossi fosse fossimo foste fossero' },
  avere: { passatoRemoto: 'ebbi avesti ebbe avemmo aveste ebbero', congImperfetto: 'avessi avessi avesse avessimo aveste avessero' },
  andare: { passatoRemoto: 'andai andasti andò andammo andaste andarono', congImperfetto: 'andassi andassi andasse andassimo andaste andassero' },
  fare: { passatoRemoto: 'feci facesti fece facemmo faceste fecero', congImperfetto: 'facessi facessi facesse facessimo faceste facessero' },
  bere: { passatoRemoto: 'bevvi bevesti bevve bevemmo beveste bevvero', congImperfetto: 'bevessi bevessi bevesse bevessimo beveste bevessero' },
  dare: { passatoRemoto: 'diedi desti diede demmo deste diedero', congImperfetto: 'dessi dessi desse dessimo deste dessero' },
  dire: { passatoRemoto: 'dissi dicesti disse dicemmo diceste dissero', congImperfetto: 'dicessi dicessi dicesse dicessimo diceste dicessero' },
  stare: { passatoRemoto: 'stetti stesti stette stemmo steste stettero', congImperfetto: 'stessi stessi stesse stessimo steste stessero' },
  uscire: { passatoRemoto: 'uscii uscisti uscì uscimmo usciste uscirono', congImperfetto: 'uscissi uscissi uscisse uscissimo usciste uscissero' },
  venire: { passatoRemoto: 'venni venisti venne venimmo veniste vennero', congImperfetto: 'venissi venissi venisse venissimo veniste venissero' },
  dovere: { passatoRemoto: 'dovetti dovesti dovette dovemmo doveste dovettero', congImperfetto: 'dovessi dovessi dovesse dovessimo doveste dovessero' },
  potere: { passatoRemoto: 'potei potesti poté potemmo poteste poterono', congImperfetto: 'potessi potessi potesse potessimo poteste potessero' },
  volere: { passatoRemoto: 'volli volesti volle volemmo voleste vollero', congImperfetto: 'volessi volessi volesse volessimo voleste volessero' },
  sapere: { passatoRemoto: 'seppi sapesti seppe sapemmo sapeste seppero', congImperfetto: 'sapessi sapessi sapesse sapessimo sapeste sapessero' },
  parlare: { passatoRemoto: 'parlai parlasti parlò parlammo parlaste parlarono', congImperfetto: 'parlassi parlassi parlasse parlassimo parlaste parlassero' },
  mangiare: { passatoRemoto: 'mangiai mangiasti mangiò mangiammo mangiaste mangiarono', congImperfetto: 'mangiassi mangiassi mangiasse mangiassimo mangiaste mangiassero' },
  prendere: { passatoRemoto: 'presi prendesti prese prendemmo prendeste presero', congImperfetto: 'prendessi prendessi prendesse prendessimo prendeste prendessero' },
  leggere: { passatoRemoto: 'lessi leggesti lesse leggemmo leggeste lessero', congImperfetto: 'leggessi leggessi leggesse leggessimo leggeste leggessero' },
  scrivere: { passatoRemoto: 'scrissi scrivesti scrisse scrivemmo scriveste scrissero', congImperfetto: 'scrivessi scrivessi scrivesse scrivessimo scriveste scrivessero' },
  vedere: { passatoRemoto: 'vidi vedesti vide vedemmo vedeste videro', congImperfetto: 'vedessi vedessi vedesse vedessimo vedeste vedessero' },
  dormire: { passatoRemoto: 'dormii dormisti dormì dormimmo dormiste dormirono', congImperfetto: 'dormissi dormissi dormisse dormissimo dormiste dormissero' },
  sentire: { passatoRemoto: 'sentii sentisti sentì sentimmo sentiste sentirono', congImperfetto: 'sentissi sentissi sentisse sentissimo sentiste sentissero' },
  capire: { passatoRemoto: 'capii capisti capì capimmo capiste capirono', congImperfetto: 'capissi capissi capisse capissimo capiste capissero' },
  cercare: { passatoRemoto: 'cercai cercasti cercò cercammo cercaste cercarono', congImperfetto: 'cercassi cercassi cercasse cercassimo cercaste cercassero' },
  trovare: { passatoRemoto: 'trovai trovasti trovò trovammo trovaste trovarono', congImperfetto: 'trovassi trovassi trovasse trovassimo trovaste trovassero' },
  mettere: { passatoRemoto: 'misi mettesti mise mettemmo metteste misero', congImperfetto: 'mettessi mettessi mettesse mettessimo metteste mettessero' },
  arrivare: { passatoRemoto: 'arrivai arrivasti arrivò arrivammo arrivaste arrivarono', congImperfetto: 'arrivassi arrivassi arrivasse arrivassimo arrivaste arrivassero' },
  pensare: { passatoRemoto: 'pensai pensasti pensò pensammo pensaste pensarono', congImperfetto: 'pensassi pensassi pensasse pensassimo pensaste pensassero' },
  credere: { passatoRemoto: 'credetti credesti credette credemmo credeste credettero', congImperfetto: 'credessi credessi credesse credessimo credeste credessero' },
  sperare: { passatoRemoto: 'sperai sperasti sperò sperammo speraste sperarono', congImperfetto: 'sperassi sperassi sperasse sperassimo speraste sperassero' },
};

/** Other correct spellings that are also accepted when typing an answer. */
export const ALTERNATE_FORMS: Record<string, Partial<Record<TenseId, Partial<Conjugation>>>> = {
  dare: { passato_remoto: { io: 'detti', lui: 'dette', loro: 'dettero' } },
  potere: { passato_remoto: { io: 'potetti', lui: 'potette', loro: 'potettero' } },
  dovere: { passato_remoto: { io: 'dovei', lui: 'dové', loro: 'doverono' } },
  credere: { passato_remoto: { io: 'credei', lui: 'credé', loro: 'crederono' } },
};

const KEYS = ['io', 'tu', 'lui', 'noi', 'voi', 'loro'] as const;

function toConjugation(forms: string): Conjugation {
  const list = forms.split(' ');
  return { io: list[0], tu: list[1], lui: list[2], noi: list[3], voi: list[4], loro: list[5] };
}

/** "sono andato/a" + "sia" -> "sia andato/a": swaps in a new auxiliary. */
function compound(passatoProssimo: Conjugation, auxiliary: Conjugation): Conjugation {
  const result = {} as Conjugation;
  for (const key of KEYS) {
    const participle = passatoProssimo[key].split(' ').slice(1).join(' ');
    result[key] = `${auxiliary[key]} ${participle}`;
  }
  return result;
}

/** Adds passato remoto and the other three congiuntivo tenses to every verb. */
export function addExtraTenses(verbs: Verb[]): void {
  for (const verb of verbs) {
    const forms = SIMPLE_FORMS[verb.id];
    if (!forms) continue;
    verb.tenses.passato_remoto = toConjugation(forms.passatoRemoto);
    verb.tenses.congiuntivo_imperfetto = toConjugation(forms.congImperfetto);
  }

  for (const verb of verbs) {
    const past = verb.tenses.passato_prossimo;
    if (!past) continue;
    const aux = verbs.find(v => v.id === (verb.auxiliary ?? 'avere'))!;
    verb.tenses.congiuntivo_passato = compound(past, aux.tenses.congiuntivo_presente!);
    verb.tenses.congiuntivo_trapassato = compound(past, aux.tenses.congiuntivo_imperfetto!);
  }
}
