import type { TenseId } from './italian-data';

/*
 * Sentences for the sentence builder (English -> Italian).
 *
 * Each word in `it` is written as type:word (use _ for a space inside one tile)
 *   n: noun   a: adjective   r: adverb   p: preposition   d: article
 *   c: connector (che, se, benché...)
 *   ,  a comma in the model answer (the learner doesn't have to place it)
 *   v:verbId:person          a verb whose subject pronoun may be added
 *   V:verbId:person          a verb whose subject is a noun or name
 *   I:verbId:person          an impersonal verb ("it is important...")
 * A verb uses the sentence's tense unless a 4th part names another one,
 * e.g. v:pensare:io:presente.
 *
 * when      a time phrase that is accepted at the start OR the end
 * whenFirst show the time phrase at the start in the model answer
 * alt       other correct versions of `it` (without the `when` words)
 * context   shown with the English, to set the scene
 * why       shown after answering: why this structure is used
 */
export interface SentenceExercise {
  en: string;
  tense: TenseId;
  it: string;
  when?: string;
  whenFirst?: boolean;
  alt?: string[];
  context?: string;
  why?: string;
}

// Which subjunctive tense to use depends on the opening verb and on timing.
const NOW = ' Opening verb in the present + action now or later: congiuntivo presente.';
const DONE = ' Opening verb in the present + action already finished: congiuntivo passato.';
const THEN = ' Opening verb in the past or conditional + action at the same time or later: congiuntivo imperfetto.';
const BEFORE_THEN = ' Opening verb in the past + action that had already happened: congiuntivo trapassato.';

const OPINION = 'An opinion with "think" or "believe" + che takes the subjunctive.';
const DOUBT = 'Doubt ("non credo che") takes the subjunctive.';
const HOPE = 'A hope + che takes the subjunctive.';
const WISH = 'Wanting someone else to do something is "volere che" + subjunctive.';
const FEAR = '"Avere paura che" expresses a feeling, so it takes the subjunctive.';
const FEELING = 'A feeling ("sono felice che") takes the subjunctive.';
const JUDGEMENT = 'An impersonal judgement ("è importante / possibile / necessario che") takes the subjunctive.';
const IF = 'An imaginary or unlikely "if": se + congiuntivo imperfetto, then the condizionale.';
const AS_IF = '"Come se" (as if) takes the imperfect or pluperfect subjunctive, even after a present verb.';

const REMOTE = 'Passato remoto: a finished event that feels cut off from the present (history, stories, long ago). In everyday speech, especially in northern Italy, people usually use the passato prossimo.';

export const SENTENCES: SentenceExercise[] = [
  // ---------- Presente ----------
  { tense: 'presente', en: 'I drink a coffee every morning.', it: 'v:bere:io d:un n:caffè', when: 'a:ogni n:mattina' },
  { tense: 'presente', en: 'She speaks Italian very well.', it: 'v:parlare:lei n:italiano r:molto r:bene',
    alt: ['v:parlare:lei r:molto r:bene n:italiano', 'v:parlare:lei d:l\' n:italiano r:molto r:bene', 'v:parlare:lei r:molto r:bene d:l\' n:italiano'] },
  { tense: 'presente', en: 'We eat pizza at the restaurant.', it: 'v:mangiare:noi d:la n:pizza p:al n:ristorante',
    alt: ['v:mangiare:noi n:pizza p:al n:ristorante', 'v:mangiare:noi d:la n:pizza p:nel n:ristorante', 'v:mangiare:noi n:pizza p:nel n:ristorante'] },
  { tense: 'presente', en: 'They go to school every day.', it: 'v:andare:loro p:a n:scuola', when: 'a:ogni n:giorno' },
  { tense: 'presente', en: 'You are very kind.', it: 'v:essere:tu r:molto a:gentile' },
  { tense: 'presente', en: 'I have a small dog.', it: 'v:avere:io d:un a:piccolo n:cane', alt: ['v:avere:io d:un n:cane a:piccolo'] },
  { tense: 'presente', en: 'He reads the newspaper in the kitchen.', it: 'v:leggere:lui d:il n:giornale p:in n:cucina',
    alt: ['v:leggere:lui d:il n:giornale p:nella n:cucina'] },
  { tense: 'presente', en: 'You all see the sea from the window.', it: 'v:vedere:voi d:il n:mare p:dalla n:finestra' },
  { tense: 'presente', en: 'I am going out with my friends tonight.', it: 'v:uscire:io p:con d:i a:miei n:amici', when: 'r:stasera' },
  { tense: 'presente', en: 'She does not understand the question.', it: 'r:non v:capire:lei d:la n:domanda' },
  { tense: 'presente', en: 'We want a new house.', it: 'v:volere:noi d:una a:nuova n:casa', alt: ['v:volere:noi d:una n:casa a:nuova'] },
  { tense: 'presente', en: 'The cat sleeps on the bed.', it: 'd:il n:gatto V:dormire:lui p:sul n:letto' },
  { tense: 'presente', en: 'I am looking for my keys.', it: 'v:cercare:io d:le a:mie n:chiavi' },
  { tense: 'presente', en: 'They come from Italy.', it: 'v:venire:loro p:dall\' n:Italia' },
  { tense: 'presente', en: 'You always write long letters.', it: 'v:scrivere:tu r:sempre n:lettere a:lunghe',
    alt: ['v:scrivere:tu r:sempre a:lunghe n:lettere'] },
  { tense: 'presente', en: 'I give the book to Marco.', it: 'v:dare:io d:il n:libro p:a n:Marco', alt: ['v:dare:io p:a n:Marco d:il n:libro'] },
  { tense: 'presente', en: 'He always tells the truth.', it: 'v:dire:lui r:sempre d:la n:verità' },
  { tense: 'presente', en: 'We are taking the train today.', it: 'v:prendere:noi d:il n:treno', when: 'r:oggi' },

  // ---------- Passato Prossimo ----------
  { tense: 'passato_prossimo', en: 'I told my mother the truth.', it: 'v:dire:io d:la n:verità p:a a:mia n:madre',
    alt: ['v:dire:io p:a a:mia n:madre d:la n:verità'] },
  { tense: 'passato_prossimo', en: 'She went to school yesterday.', it: 'v:andare:lei p:a n:scuola', when: 'r:ieri' },
  { tense: 'passato_prossimo', en: 'We ate a good pizza last night.', it: 'v:mangiare:noi d:una a:buona n:pizza', when: 'r:ieri n:sera' },
  { tense: 'passato_prossimo', en: 'They drank the red wine.', it: 'v:bere:loro d:il n:vino a:rosso' },
  { tense: 'passato_prossimo', en: 'You wrote a letter to your friend.', it: 'v:scrivere:tu d:una n:lettera p:al a:tuo n:amico',
    alt: ['v:scrivere:tu p:al a:tuo n:amico d:una n:lettera'] },
  { tense: 'passato_prossimo', en: 'He arrived late.', it: 'v:arrivare:lui r:tardi' },
  { tense: 'passato_prossimo', en: 'I saw a very interesting film.', it: 'v:vedere:io d:un n:film r:molto a:interessante' },
  { tense: 'passato_prossimo', en: 'You all went out with Maria.', it: 'v:uscire:voi p:con n:Maria' },
  { tense: 'passato_prossimo', en: 'I put the keys on the table.', it: 'v:mettere:io d:le n:chiavi p:sul n:tavolo' },
  { tense: 'passato_prossimo', en: 'She found her bag in the car.', it: 'v:trovare:lei d:la a:sua n:borsa p:in n:macchina',
    alt: ['v:trovare:lei d:la a:sua n:borsa p:nella n:macchina'] },
  { tense: 'passato_prossimo', en: 'We took the train to Rome.', it: 'v:prendere:noi d:il n:treno p:per n:Roma' },
  { tense: 'passato_prossimo', en: 'I slept very well.', it: 'v:dormire:io r:molto r:bene' },
  { tense: 'passato_prossimo', en: 'They came to my house this evening.', it: 'v:venire:loro p:a n:casa a:mia', when: 'r:stasera' },
  { tense: 'passato_prossimo', en: 'You read the new book.', it: 'v:leggere:tu d:il a:nuovo n:libro', alt: ['v:leggere:tu d:il n:libro a:nuovo'] },
  { tense: 'passato_prossimo', en: 'He gave his mother a flower.', it: 'v:dare:lui d:un n:fiore p:a a:sua n:madre',
    alt: ['v:dare:lui p:a a:sua n:madre d:un n:fiore'] },
  { tense: 'passato_prossimo', en: 'She was very happy yesterday.', it: 'v:essere:lei r:molto a:felice', when: 'r:ieri' },
  { tense: 'passato_prossimo', en: 'We looked for the dog in the park.', it: 'v:cercare:noi d:il n:cane p:nel n:parco', alt: ['v:cercare:noi d:il n:cane p:al n:parco'] },
  { tense: 'passato_prossimo', en: 'I did not understand the lesson.', it: 'r:non v:capire:io d:la n:lezione' },
  { tense: 'passato_prossimo', en: 'Marco did his homework.', it: 'n:Marco V:fare:lui d:i n:compiti',
    alt: ['n:Marco V:fare:lui d:i a:suoi n:compiti'] },
  { tense: 'passato_prossimo', en: 'They heard a strange noise.', it: 'v:sentire:loro d:uno a:strano n:rumore',
    alt: ['v:sentire:loro d:un n:rumore a:strano'] },
  { tense: 'passato_prossimo', en: 'I had a good day today.', it: 'v:avere:io d:una a:buona n:giornata', when: 'r:oggi' },

  // ---------- Imperfetto ----------
  { tense: 'imperfetto', en: 'I used to drink milk every day.', it: 'v:bere:io d:il n:latte', when: 'a:ogni n:giorno' },
  { tense: 'imperfetto', en: 'We used to go to the sea in the summer.', it: 'v:andare:noi p:al n:mare', when: 'p:in n:estate' },
  { tense: 'imperfetto', en: 'She was very tired.', it: 'v:essere:lei r:molto a:stanca' },
  { tense: 'imperfetto', en: 'They used to speak French at home.', it: 'v:parlare:loro n:francese p:a n:casa',
    alt: ['v:parlare:loro n:francese p:in n:casa', 'v:parlare:loro p:a n:casa n:francese', 'v:parlare:loro p:in n:casa n:francese'] },
  { tense: 'imperfetto', en: 'You used to read many books.', it: 'v:leggere:tu a:molti n:libri' },
  { tense: 'imperfetto', en: 'He was sleeping on the sofa.', it: 'v:dormire:lui p:sul n:divano' },
  { tense: 'imperfetto', en: 'I had a black dog.', it: 'v:avere:io d:un n:cane a:nero' },
  { tense: 'imperfetto', en: 'You all always used to arrive early.', it: 'v:arrivare:voi r:sempre r:presto' },
  { tense: 'imperfetto', en: 'We did not know the answer.', it: 'r:non v:sapere:noi d:la n:risposta' },
  { tense: 'imperfetto', en: 'I used to see my grandmother every week.', it: 'v:vedere:io a:mia n:nonna', when: 'a:ogni n:settimana' },

  // ---------- Futuro Semplice ----------
  { tense: 'futuro_semplice', en: 'Tomorrow I will go to the market.', it: 'v:andare:io p:al n:mercato', when: 'r:domani', whenFirst: true },
  { tense: 'futuro_semplice', en: 'We will eat at home tonight.', it: 'v:mangiare:noi p:a n:casa', when: 'r:stasera',
    alt: ['v:mangiare:noi p:in n:casa'] },
  { tense: 'futuro_semplice', en: 'She will arrive at the station tomorrow.', it: 'v:arrivare:lei p:alla n:stazione', when: 'r:domani',
    alt: ['v:arrivare:lei p:in n:stazione'] },
  { tense: 'futuro_semplice', en: 'They will take the bus.', it: 'v:prendere:loro d:l\' n:autobus' },
  { tense: 'futuro_semplice', en: 'You will see a very beautiful city.', it: 'v:vedere:tu d:una n:città r:molto a:bella' },
  { tense: 'futuro_semplice', en: 'I will write an email to my boss.', it: 'v:scrivere:io d:un\' n:email p:al a:mio n:capo',
    alt: ['v:scrivere:io p:al a:mio n:capo d:un\' n:email'] },
  { tense: 'futuro_semplice', en: 'He will be a good doctor.', it: 'v:essere:lui d:un a:bravo n:medico' },
  { tense: 'futuro_semplice', en: 'You all will come to my party.', it: 'v:venire:voi p:alla a:mia n:festa' },
  { tense: 'futuro_semplice', en: 'We will have a lot of time.', it: 'v:avere:noi a:molto n:tempo' },
  { tense: 'futuro_semplice', en: 'I will speak with the director tomorrow.', it: 'v:parlare:io p:con d:il n:direttore', when: 'r:domani' },

  // ---------- Condizionale ----------
  { tense: 'condizionale_presente', en: 'I would like a glass of water.', it: 'v:volere:io d:un n:bicchiere p:d\' n:acqua' },
  { tense: 'condizionale_presente', en: 'Would you eat this cake?', it: 'v:mangiare:tu a:questa n:torta' },
  { tense: 'condizionale_presente', en: 'She would go to Italy with her family.', it: 'v:andare:lei p:in n:Italia p:con d:la a:sua n:famiglia',
    alt: ['v:andare:lei p:con d:la a:sua n:famiglia p:in n:Italia'] },
  { tense: 'condizionale_presente', en: 'We would drink a glass of wine.', it: 'v:bere:noi d:un n:bicchiere p:di n:vino' },
  { tense: 'condizionale_presente', en: 'They would sleep all day.', it: 'v:dormire:loro a:tutto d:il n:giorno' },
  { tense: 'condizionale_presente', en: 'He would be very happy.', it: 'v:essere:lui r:molto a:felice' },
  { tense: 'condizionale_presente', en: 'You all would find a good restaurant here.', it: 'v:trovare:voi d:un a:buon n:ristorante r:qui',
    alt: ['r:qui v:trovare:voi d:un a:buon n:ristorante'] },
  { tense: 'condizionale_presente', en: 'Would you give this book to Luca?', it: 'v:dare:tu a:questo n:libro p:a n:Luca' },
  { tense: 'condizionale_presente', en: 'I would put the flowers on the table.', it: 'v:mettere:io d:i n:fiori p:sul n:tavolo' },
  { tense: 'condizionale_presente', en: 'We would take a taxi.', it: 'v:prendere:noi d:un n:taxi' },

  // ---------- Passato Remoto ----------
  { tense: 'passato_remoto', context: 'History', why: REMOTE, en: 'Dante wrote the Divine Comedy.', it: 'n:Dante V:scrivere:lui d:la a:Divina n:Commedia' },
  { tense: 'passato_remoto', context: 'History', why: REMOTE, en: 'Columbus arrived in America in 1492.', it: 'n:Colombo V:arrivare:lui p:in n:America', when: 'p:nel n:1492', whenFirst: true },
  { tense: 'passato_remoto', context: 'History', why: REMOTE, en: 'Marco Polo saw many cities in Asia.', it: 'n:Marco_Polo V:vedere:lui a:molte n:città p:in n:Asia' },
  { tense: 'passato_remoto', context: 'History', why: REMOTE, en: 'Julius Caesar said these words.', it: 'n:Giulio_Cesare V:dire:lui a:queste n:parole' },
  { tense: 'passato_remoto', context: 'Long ago', why: REMOTE, en: 'Many years ago, we went to Sicily.', it: 'v:andare:noi p:in n:Sicilia', when: 'a:molti n:anni r:fa', whenFirst: true },
  { tense: 'passato_remoto', context: 'Family history', why: REMOTE, en: 'My grandfather came to America in 1950.', it: 'a:mio n:nonno V:venire:lui p:in n:America', when: 'p:nel n:1950' },
  { tense: 'passato_remoto', context: 'Fairy tale', why: REMOTE, en: 'The king took his sword.', it: 'd:il n:re V:prendere:lui d:la a:sua n:spada' },
  { tense: 'passato_remoto', context: 'Fairy tale', why: REMOTE, en: 'The princess drank the magic potion.', it: 'd:la n:principessa V:bere:lei d:la n:pozione a:magica' },
  { tense: 'passato_remoto', context: 'Fairy tale', why: REMOTE, en: 'The knights arrived at the castle.', it: 'd:i n:cavalieri V:arrivare:loro p:al n:castello' },
  { tense: 'passato_remoto', context: 'Fairy tale', why: REMOTE, en: 'The queen did not understand the answer.', it: 'd:la n:regina r:non V:capire:lei d:la n:risposta' },
  { tense: 'passato_remoto', context: 'Fairy tale', why: REMOTE, en: 'The wolf came out of the forest.', it: 'd:il n:lupo V:uscire:lui p:dalla n:foresta' },
  { tense: 'passato_remoto', context: 'Story', why: REMOTE, en: 'The old man gave the boy a map.', it: 'd:il n:vecchio V:dare:lui d:una n:mappa p:al n:ragazzo',
    alt: ['d:il n:vecchio V:dare:lui p:al n:ragazzo d:una n:mappa'] },
  { tense: 'passato_remoto', context: 'Story', why: REMOTE, en: 'That day, they found the treasure.', it: 'v:trovare:loro d:il n:tesoro', when: 'a:quel n:giorno', whenFirst: true },
  { tense: 'passato_remoto', context: 'Memoir', why: REMOTE, en: 'That day, I was very happy.', it: 'v:essere:io r:molto a:felice', when: 'a:quel n:giorno', whenFirst: true },

  // ---------- Congiuntivo Presente ----------
  { tense: 'congiuntivo_presente', why: OPINION + NOW, en: 'I think that he is very intelligent.', it: 'v:pensare:io:presente c:che v:essere:lui r:molto a:intelligente' },
  { tense: 'congiuntivo_presente', why: OPINION + NOW, en: 'I believe that she has a new car.', it: 'v:credere:io:presente c:che v:avere:lei d:una a:nuova n:macchina',
    alt: ['v:credere:io:presente c:che v:avere:lei d:una n:macchina a:nuova'] },
  { tense: 'congiuntivo_presente', why: OPINION + NOW, en: 'I think that they speak English.', it: 'v:pensare:io:presente c:che v:parlare:loro n:inglese',
    alt: ['v:pensare:io:presente c:che v:parlare:loro d:l\' n:inglese'] },
  { tense: 'congiuntivo_presente', why: DOUBT + NOW, en: 'I don\'t believe that she knows the answer.', it: 'r:non v:credere:io:presente c:che v:sapere:lei d:la n:risposta' },
  { tense: 'congiuntivo_presente', why: HOPE + NOW, en: 'I hope that you are well.', it: 'v:sperare:io:presente c:che v:stare:tu r:bene' },
  { tense: 'congiuntivo_presente', why: HOPE + NOW, en: 'I hope that we find a hotel.', it: 'v:sperare:io:presente c:che v:trovare:noi d:un n:albergo' },
  { tense: 'congiuntivo_presente', why: WISH + NOW, en: 'I want you all to come to the party.', it: 'v:volere:io:presente c:che v:venire:voi p:alla n:festa' },
  { tense: 'congiuntivo_presente', why: FEAR + NOW, en: 'I am afraid that he does not understand the problem.', it: 'v:avere:io:presente n:paura c:che r:non v:capire:lui d:il n:problema' },
  { tense: 'congiuntivo_presente', why: JUDGEMENT + NOW, en: 'It is important that you drink a lot of water.', it: 'I:essere:lui:presente a:importante c:che v:bere:tu a:molta n:acqua' },
  { tense: 'congiuntivo_presente', why: JUDGEMENT + NOW, en: 'It is possible that they will arrive late.', it: 'I:essere:lui:presente a:possibile c:che v:arrivare:loro r:tardi' },
  { tense: 'congiuntivo_presente', why: JUDGEMENT + NOW, en: 'It is necessary that we take the train.', it: 'I:essere:lui:presente a:necessario c:che v:prendere:noi d:il n:treno' },
  { tense: 'congiuntivo_presente', why: '"Affinché" (so that) always takes the subjunctive.' + NOW, en: 'I speak slowly so that you understand.', it: 'v:parlare:io:presente r:lentamente c:affinché v:capire:tu' },
  { tense: 'congiuntivo_presente', why: '"Benché" (although) always takes the subjunctive.' + NOW, en: 'Although it is late, we are going out.', it: 'c:benché I:essere:lui r:tardi , v:uscire:noi:presente',
    alt: ['v:uscire:noi:presente c:benché I:essere:lui r:tardi'] },
  { tense: 'congiuntivo_presente', why: '"Prima che" (before) takes the subjunctive.' + NOW, en: 'We eat before they arrive.', it: 'v:mangiare:noi:presente c:prima_che v:arrivare:loro',
    alt: ['c:prima_che v:arrivare:loro , v:mangiare:noi:presente'] },

  // ---------- Congiuntivo Passato ----------
  { tense: 'congiuntivo_passato', why: OPINION + DONE, en: 'I think that she has gone to Rome.', it: 'v:pensare:io:presente c:che v:andare:lei p:a n:Roma' },
  { tense: 'congiuntivo_passato', why: OPINION + DONE, en: 'I think that he has read my letter.', it: 'v:pensare:io:presente c:che v:leggere:lui d:la a:mia n:lettera' },
  { tense: 'congiuntivo_passato', why: DOUBT + DONE, en: 'I don\'t believe that they ate the whole cake.', it: 'r:non v:credere:io:presente c:che v:mangiare:loro a:tutta d:la n:torta' },
  { tense: 'congiuntivo_passato', why: HOPE + DONE, en: 'I hope that you slept well.', it: 'v:sperare:io:presente c:che v:dormire:tu r:bene' },
  { tense: 'congiuntivo_passato', why: HOPE + DONE, en: 'I hope that you all found the hotel.', it: 'v:sperare:io:presente c:che v:trovare:voi d:l\' n:albergo' },
  { tense: 'congiuntivo_passato', why: FEELING + DONE, en: 'I am happy that you all came.', it: 'v:essere:io:presente a:felice c:che v:venire:voi' },
  { tense: 'congiuntivo_passato', why: FEAR + DONE, en: 'I am afraid that she did not understand.', it: 'v:avere:io:presente n:paura c:che r:non v:capire:lei' },
  { tense: 'congiuntivo_passato', why: JUDGEMENT + DONE, en: 'It is possible that he took the bus.', it: 'I:essere:lui:presente a:possibile c:che v:prendere:lui d:l\' n:autobus' },

  // ---------- Congiuntivo Imperfetto ----------
  { tense: 'congiuntivo_imperfetto', why: OPINION + THEN, en: 'I thought that he was very intelligent.', it: 'v:pensare:io:imperfetto c:che v:essere:lui r:molto a:intelligente' },
  { tense: 'congiuntivo_imperfetto', why: OPINION + THEN, en: 'She believed that I had a dog.', it: 'v:credere:lei:imperfetto c:che v:avere:io d:un n:cane' },
  { tense: 'congiuntivo_imperfetto', why: HOPE + THEN, en: 'We were hoping that they were well.', it: 'v:sperare:noi:imperfetto c:che v:stare:loro r:bene' },
  { tense: 'congiuntivo_imperfetto', why: WISH + THEN, en: 'I wanted you to come to the party.', it: 'v:volere:io:imperfetto c:che v:venire:tu p:alla n:festa' },
  { tense: 'congiuntivo_imperfetto', why: WISH + THEN, en: 'I would like you all to speak slowly.', it: 'v:volere:io:condizionale_presente c:che v:parlare:voi r:lentamente' },
  { tense: 'congiuntivo_imperfetto', why: JUDGEMENT + THEN, en: 'It was important that we took the train.', it: 'I:essere:lui:imperfetto a:importante c:che v:prendere:noi d:il n:treno' },
  { tense: 'congiuntivo_imperfetto', why: IF, en: 'If I had time, I would read many books.', it: 'c:se v:avere:io n:tempo , v:leggere:io:condizionale_presente a:molti n:libri',
    alt: ['v:leggere:io:condizionale_presente a:molti n:libri c:se v:avere:io n:tempo'] },
  { tense: 'congiuntivo_imperfetto', why: IF, en: 'If you were here, I would be very happy.', it: 'c:se v:essere:tu r:qui , v:essere:io:condizionale_presente r:molto a:felice',
    alt: ['v:essere:io:condizionale_presente r:molto a:felice c:se v:essere:tu r:qui'] },
  { tense: 'congiuntivo_imperfetto', why: IF, en: 'If we went to Italy, we would eat pizza every day.', it: 'c:se v:andare:noi p:in n:Italia , v:mangiare:noi:condizionale_presente d:la n:pizza a:ogni n:giorno',
    alt: ['c:se v:andare:noi p:in n:Italia , v:mangiare:noi:condizionale_presente n:pizza a:ogni n:giorno', 'v:mangiare:noi:condizionale_presente d:la n:pizza a:ogni n:giorno c:se v:andare:noi p:in n:Italia', 'v:mangiare:noi:condizionale_presente n:pizza a:ogni n:giorno c:se v:andare:noi p:in n:Italia'] },
  { tense: 'congiuntivo_imperfetto', why: AS_IF, en: 'She speaks as if she knew the answer.', it: 'v:parlare:lei:presente c:come_se v:sapere:lei d:la n:risposta' },

  // ---------- Congiuntivo Trapassato ----------
  { tense: 'congiuntivo_trapassato', why: OPINION + BEFORE_THEN, en: 'I thought that they had eaten.', it: 'v:pensare:io:imperfetto c:che v:mangiare:loro' },
  { tense: 'congiuntivo_trapassato', why: OPINION + BEFORE_THEN, en: 'He thought that I had gone out.', it: 'v:pensare:lui:imperfetto c:che v:uscire:io' },
  { tense: 'congiuntivo_trapassato', why: OPINION + BEFORE_THEN, en: 'I thought that you all had arrived late.', it: 'v:pensare:io:imperfetto c:che v:arrivare:voi r:tardi' },
  { tense: 'congiuntivo_trapassato', why: DOUBT + BEFORE_THEN, en: 'I didn\'t believe that she had written that letter.', it: 'r:non v:credere:io:imperfetto c:che v:scrivere:lei a:quella n:lettera' },
  { tense: 'congiuntivo_trapassato', why: HOPE + BEFORE_THEN, en: 'We were hoping that you had found the keys.', it: 'v:sperare:noi:imperfetto c:che v:trovare:tu d:le n:chiavi' },
  { tense: 'congiuntivo_trapassato', why: FEAR + BEFORE_THEN, en: 'I was afraid that he had not understood.', it: 'v:avere:io:imperfetto n:paura c:che r:non v:capire:lui' },
  { tense: 'congiuntivo_trapassato', why: JUDGEMENT + BEFORE_THEN, en: 'It was possible that they had taken the wrong train.', it: 'I:essere:lui:imperfetto a:possibile c:che v:prendere:loro d:il n:treno a:sbagliato' },
  { tense: 'congiuntivo_trapassato', why: AS_IF, en: 'She was speaking as if she had seen everything.', it: 'v:parlare:lei:imperfetto c:come_se v:vedere:lei n:tutto' },

  // ---------- Imperativo ----------
  { tense: 'imperativo', en: 'Eat the apple! (to one friend)', it: 'v:mangiare:tu d:la n:mela' },
  { tense: 'imperativo', en: 'Let\'s go to the beach!', it: 'v:andare:noi p:in n:spiaggia', alt: ['v:andare:noi p:alla n:spiaggia'] },
  { tense: 'imperativo', en: 'Read the book carefully! (to a group)', it: 'v:leggere:voi d:il n:libro p:con n:attenzione',
    alt: ['v:leggere:voi p:con n:attenzione d:il n:libro'] },
  { tense: 'imperativo', en: 'Come here immediately! (to one friend)', it: 'v:venire:tu r:qui r:subito', alt: ['v:venire:tu r:subito r:qui'] },
  { tense: 'imperativo', en: 'Speak slowly! (to one friend)', it: 'v:parlare:tu r:lentamente' },
  { tense: 'imperativo', en: 'Let\'s take the train!', it: 'v:prendere:noi d:il n:treno' },
  { tense: 'imperativo', en: 'Write your name here! (to a group)', it: 'v:scrivere:voi d:il a:vostro n:nome r:qui',
    alt: ['v:scrivere:voi r:qui d:il a:vostro n:nome'] },
  { tense: 'imperativo', en: 'Drink your milk! (to one friend)', it: 'v:bere:tu d:il a:tuo n:latte' },
];
