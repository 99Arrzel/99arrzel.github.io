// Copy for the Failed interviews page.
//
// The code snippets carry their comments in the page's language — a snippet is
// read alongside the answer, so leaving the comments in English inside a
// Spanish explanation reads worse than translating them. The code itself is
// identical in both.

import type { Lang } from './index';

export type Question = {
	/** Its id in the URL (`/interviews#closures`). Same in both locales. */
	id: string;
	/** The few words it goes by in the menu; `prompt` is the question as asked. */
	title: string;
	prompt: string;
	answer: string;
	topic: string;
	tags: string[];
	slip?: string;
	heard?: string;
	snippet?: string;
	/** Highlighting language for `snippet`. Defaults to JS. */
	snippetLang?: string;
};

export type Interview = {
	company: string;
	role: string;
	date: string;
	sub?: string;
	questions: Question[];
};

type InterviewsCopy = {
	metaTitle: string;
	metaDescription: string;
	title: string;
	intro: string;
	introEmphasis: string;
	introTail: string;
	/** Names the menu of questions. */
	menuLabel: string;
	oneInterview: { one: string; many: string };
	answerLabel: string;
	heardAnswerLabel: string;
	slipLabel: string;
	heardLabel: string;
	interviews: Interview[];
};

export const interviews: Record<Lang, InterviewsCopy> = {
	en: {
		metaTitle: 'Failed interviews',
		metaDescription:
			'Interview questions I fumbled, the honest postmortem, and the answer I should have given.',
		title: 'Failed interviews',
		intro: 'Receipts of questions I fumbled, kept in public so I never fumble them twice. Each one ships with the answer I ',
		introEmphasis: 'should',
		introTail: ' have given.',
		menuLabel: 'Questions',
		oneInterview: {
			one: 'One interview · {n} question I should have nailed',
			many: 'One interview · {n} questions I should have nailed',
		},
		answerLabel: "The answer I should've given",
		heardAnswerLabel: 'What it actually is',
		slipLabel: 'Where I slipped:',
		heardLabel: 'Where I heard it:',
		interviews: [
			{
				company: 'Sweatworks',
				role: 'TypeScript Engineer',
				date: 'May 2026',
				questions: [
					{
						id: 'closures',
						title: 'Closures',
						prompt: 'What are closures?',
						slip: 'I answered "a function inside a function." That just describes a nested function — basically a callback — not a closure. I even framed it as a function that takes a parameter, which isn\'t the point at all. Then I really went for it and called array methods like map, forEach and reduce "examples of closures" — they\'re not. Those are higher-order functions; the callback you hand them is only a closure if it captures variables from the surrounding scope. The part I missed is that a closure is defined by retaining state from its enclosing scope, not by being nested.',
						answer:
							"A closure is a function bundled together with references to its surrounding lexical scope. The defining trait isn't the nesting — it's that the inner function keeps access to the outer function's variables even after the outer function has returned, and can read and update that captured state across calls. A nested function (or a callback) only becomes a closure once it actually closes over (remembers) state from its enclosing scope. That retained, private state is the whole point. And array methods like map, forEach or reduce aren't closures either — they're higher-order functions (functions that take a callback); the callback is a closure only when it reaches for variables outside itself.",
						snippet: `function counter() {
  let count = 0;          // captured by the closure
  return () => ++count;   // remembers \`count\` after counter() returns
}
const next = counter();
next(); // 1
next(); // 2  ← state persisted via the closure`,
						topic: 'JavaScript',
						tags: ['Closures', 'Lexical scope', 'Higher-order functions', 'JavaScript'],
					},
					{
						id: 'js-threads',
						title: 'Single or multi-threaded?',
						prompt: 'Is JavaScript single-threaded or multi-threaded?',
						slip: 'I said "single-threaded," then tried to back it up with the event loop and fumbled it. I called the event loop "a queue" and stopped there — true, but I never explained why it\'s a queue, how it actually works, or how that ties back to there being a single thread. A vague half-answer lands worse than a confident "yes, single-threaded" would have.',
						answer:
							"JavaScript runs on a single main thread with one call stack, so it executes one thing at a time. The event loop is what keeps that single thread responsive: it runs the current task to completion, while anything asynchronous — timers, I/O, fetch, DOM events — is handed off to the host (the browser, or Node via libuv), which does that work elsewhere and pushes a callback onto a queue when it's done. There are actually two tiers: the macrotask queue (setTimeout, I/O, UI events) and the microtask queue (Promise callbacks, queueMicrotask). The loop only pulls the next callback once the call stack is empty, and it drains all microtasks before the next macrotask. That ordering — and the fact that one long synchronous block freezes everything — is exactly why it's a queue and not parallel execution. For real parallelism you step outside the language: Web Workers (browser) and Worker Threads (Node) run on separate OS threads and communicate by message passing, with SharedArrayBuffer + Atomics for shared memory. So: single-threaded execution model, concurrency via the event loop, true multithreading via workers.",
						snippet: `console.log('1: sync');                          // runs now, on the stack
setTimeout(() => console.log('4: macrotask'), 0); // queued as a macrotask
Promise.resolve().then(() => console.log('3: microtask'));
console.log('2: sync');
// → 1, 2, 3, 4
// stack empties → drain ALL microtasks (3) → then the next macrotask (4)`,
						topic: 'Concurrency',
						tags: ['Event loop', 'Microtasks', 'Web Workers', 'Concurrency'],
					},
				],
			},
			{
				company: 'Overheard',
				role: 'Web3 Developer interviews',
				date: 'Jun 2026',
				sub: 'Not an interview I sat — a question doing the rounds online that I wanted to actually understand.',
				questions: [
					{
						id: 'merkle-tree',
						title: 'Merkle trees',
						prompt: 'What is a Merkle tree?',
						heard:
							"This one isn't a question I was asked — I'm not a web3 dev and I never applied. I just kept reading people hiring for web3 roles griping that juniors couldn't explain what a Merkle tree is. So I read an article on it out of curiosity, and the idea of hashing pairs of children over and over to build a tree was too neat to leave off this page.",
						answer:
							'A Merkle tree (or hash tree) is a tree built entirely out of hashes. You split your data into chunks and hash each one — those hashes are the leaves. Then you pair the leaves up, concatenate each pair and hash it to get their parent, and repeat that one level at a time, hashing pairs of children into a single parent, until you\'re left with one hash at the very top: the Merkle root. That root is a compact fingerprint of the whole dataset — flip a single byte in any leaf and its hash changes, which changes its parent, and that ripples all the way up to the root. The payoff is twofold: it\'s tamper-evident (any change is visible at the root), and it gives cheap membership proofs. To prove one chunk is in the set you don\'t need the whole set — just the sibling hash at each level on the path from your leaf up to the root (a "Merkle proof"), which is only about log₂(n) hashes for n leaves. Anyone holding the trusted root can recompute it from your chunk plus those siblings and confirm it matches. That\'s exactly how a Bitcoin or Ethereum light client checks a transaction is in a block without downloading the whole block, and the same idea underpins Git, IPFS and Certificate Transparency. (Detail worth knowing: when a level has an odd number of nodes, most implementations — Bitcoin included — just duplicate the last hash so it can still be paired.)',
						snippet: `import { createHash } from 'node:crypto';
const sha = (s) => createHash('sha256').update(s).digest('hex');

// 1. hash each chunk of data → these are the leaves
let level = ['a', 'b', 'c', 'd'].map(sha);

// 2. hash pairs of children into a parent, repeat up to the top
while (level.length > 1) {
  const next = [];
  for (let i = 0; i < level.length; i += 2) {
    const left = level[i];
    const right = level[i + 1] ?? left; // odd one out? pair it with itself
    next.push(sha(left + right));
  }
  level = next;
}

const root = level[0]; // change ANY leaf and this root changes`,
						topic: 'Web3',
						tags: ['Merkle tree', 'Hashing', 'Blockchain', 'Data structures'],
					},
				],
			},
			{
				company: 'micro1',
				role: 'Full-stack Agentic Engineer',
				date: 'Sep 2026',
				sub: "An async screen run by micro1's AI recruiter — no human on the other end to read the silence.",
				questions: [
					{
						id: 'postgres-locking',
						title: 'Optimistic vs pessimistic locking',
						prompt: 'Optimistic vs pessimistic locking in Postgres — what is the difference, and when would you reach for each?',
						slip: "Blanked. I didn't have either term — I couldn't have told you which one grabs the lock up front and which one lets the write race and checks afterwards. The annoying part is that this isn't an exotic question: it's the plain \"two people edit the same row\" problem with names attached, and the names are the cheap part.",
						answer:
							'Both are answers to the same question: two transactions want to change the same row, and only one of them can be right. Postgres is MVCC, so readers never block writers and writers never block readers — the whole fight is writer versus writer. Pessimistic locking takes the lock up front: SELECT ... FOR UPDATE puts a row-level exclusive lock on the rows it returns, held until the transaction commits or rolls back, and anyone else who tries to lock or update those rows waits at the door. There are weaker flavours (FOR NO KEY UPDATE, FOR SHARE, FOR KEY SHARE) and two escape hatches that actually matter: NOWAIT errors out instead of waiting, and SKIP LOCKED steps over rows someone else already holds — which is how you build a job queue where N workers pull work without ever blocking each other. pg_advisory_xact_lock() does the same job for something that is not a row. The cost is that you are holding a lock: keep a transaction open across user think-time or an HTTP round trip and you get pile-ups, and taking locks in different orders in different code paths gets you deadlocks (Postgres detects those after deadlock_timeout, one second by default, and kills one side). Optimistic locking locks nothing. You read, you compute, and on the way out you assert that nothing moved: UPDATE ... WHERE id = ? AND version = ?, then look at the row count. Zero rows updated means someone committed ahead of you — reload, reapply, retry. A dedicated integer version column is the standard; Postgres also exposes the hidden xmin system column (the transaction id that wrote the current row version), so you can make the same check without adding a column — just know it is a 32-bit counter that reads back as frozen once vacuum freezes an old row, so a real column is safer for long-lived data. There is a third answer worth naming: let the engine do it. REPEATABLE READ and SERIALIZABLE are optimistic at the database level — SERIALIZABLE uses Serializable Snapshot Isolation to track read/write dependencies between concurrent transactions and aborts one with a 40001 serialization failure instead of letting the anomaly through. That is the least application code, but only if you write the retry loop; there is no optimistic concurrency without a retry. And the trap underneath all of it: on the default READ COMMITTED, a plain UPDATE accounts SET balance = balance - 10 WHERE id = 42 is already safe, because the UPDATE takes its own row lock and re-evaluates against the newest version of the row when it unblocks. What is not safe is read-modify-write in application code — SELECT balance, subtract in your language, UPDATE ... SET balance = 90. That is the lost update, and it is the thing both strategies exist to prevent. Choosing: optimistic when conflicts are rare and the transaction spans human time, because nobody should hold a database lock while a user fills in a form; pessimistic when conflicts are the normal case, when a retry is expensive or has side effects you cannot take back, or when the whole point is to hand out a piece of work exactly once.',
						snippet: `-- Pessimistic: take the lock first. Everyone else waits at the door.
BEGIN;
  SELECT balance FROM accounts WHERE id = 42 FOR UPDATE; -- held until COMMIT
  UPDATE accounts SET balance = balance - 10 WHERE id = 42;
COMMIT;

-- Optimistic: no lock. Assert on the way out that nobody moved first.
UPDATE accounts
   SET balance = balance - 10, version = version + 1
 WHERE id = 42 AND version = 7;
-- 0 rows updated → someone committed ahead of you → reload and retry

-- The one worth memorising: a queue where N workers never block each other.
SELECT id FROM jobs
 WHERE status = 'pending'
 ORDER BY created_at
 LIMIT 1
   FOR UPDATE SKIP LOCKED;`,
						snippetLang: 'sql',
						topic: 'Databases',
						tags: ['Postgres', 'Locking', 'MVCC', 'Transactions'],
					},
				],
			},
			{
				company: 'Howdy',
				role: 'Technical interview',
				date: 'Nov 2026',
				questions: [
					{
						id: 'recursive-average',
						title: 'Recursion and Big O',
						prompt: 'What does this recursive function do, and what is its Big O?',
						slip: "I said I didn't know what it was for and that it looked like O(n²). I saw recursion and reached for \"quadratic\" without counting anything — and I never traced it, which would have shown me in ten seconds that [1, 2, 3] returns 2: the mean. One call per level, constant work per call: O(n). The honest root cause is rust. I'd spent months letting AI write the code and hadn't read a function by hand in a while, and reading code cold under pressure is exactly the muscle that goes first. The fix is the boring method: trace a small input out loud, count the calls, look at the work per call, multiply.",
						answer:
							"It computes the arithmetic mean, recursively. Each call adds arr[i] to whatever the call on the rest of the array returns. The base case (i === n - 1) returns the last element as-is, the calls in between only add, and only the outermost call (i === 0) divides the total by n — that lone division is the bit planted to throw you off. Trace [1, 2, 3] and it returns 2. Time is O(n): there's exactly one recursive call per level and each one advances i by one, so it's a chain of n calls, not a tree, and each call does constant work — a comparison, an addition, at most one division. T(n) = T(n−1) + O(1) = O(n). It would only be O(n²) if every call did O(n) work of its own — a loop over the array, or recursing on a copy (arr.slice(1)) instead of passing an index: T(n) = T(n−1) + O(n). Space is O(n) as well, for the n stack frames alive at the deepest point; a plain loop does it in O(1). One edge case: with an empty array the base case never fires, so the recursion runs past the end until the stack overflows — guard n === 0.",
						snippet: `function f(arr, i, n) {
  if (i === n - 1) return arr[i];        // base case: last element
  const sum = arr[i] + f(arr, i + 1, n); // one recursive call per level
  return i === 0 ? sum / n : sum;        // divide only at the top
}

f([1, 2, 3], 0, 3);
// f(_, 2, 3) → 3
// f(_, 1, 3) → 2 + 3 = 5
// f(_, 0, 3) → (1 + 5) / 3 = 2   ← the mean
// n calls × O(1) each → O(n) time, O(n) stack`,
						topic: 'Algorithms',
						tags: ['Recursion', 'Big O', 'Complexity', 'Tracing'],
					},
				],
			},
		],
	},
	es: {
		metaTitle: 'Entrevistas fallidas',
		metaDescription:
			'Preguntas de entrevista que respondí mal, la autopsia honesta, y la respuesta que debería haber dado.',
		title: 'Entrevistas fallidas',
		intro: 'Constancia de las preguntas que respondí mal, en público para no volver a errarlas. Cada una viene con la respuesta que ',
		introEmphasis: 'debería',
		introTail: ' haber dado.',
		menuLabel: 'Preguntas',
		oneInterview: {
			one: 'Una entrevista · {n} pregunta que debería haber clavado',
			many: 'Una entrevista · {n} preguntas que debería haber clavado',
		},
		answerLabel: 'La respuesta que debería haber dado',
		heardAnswerLabel: 'Qué es en realidad',
		slipLabel: 'Dónde me equivoqué:',
		heardLabel: 'Dónde la escuché:',
		interviews: [
			{
				company: 'Sweatworks',
				role: 'TypeScript Engineer',
				date: 'May 2026',
				questions: [
					{
						id: 'closures',
						title: 'Closures',
						prompt: '¿Qué son los closures?',
						slip: 'Respondí "una función dentro de otra función". Eso describe una función anidada — básicamente un callback — no un closure. Encima lo planteé como una función que recibe un parámetro, que no tiene nada que ver. Y después me mandé del todo y dije que métodos de array como map, forEach y reduce eran "ejemplos de closures" — no lo son. Esos son funciones de orden superior; el callback que les pasás es un closure solo si captura variables del ámbito que lo rodea. Lo que se me escapó es que un closure se define por retener estado de su ámbito envolvente, no por estar anidado.',
						answer:
							'Un closure es una función empaquetada junto con las referencias a su ámbito léxico circundante. El rasgo que lo define no es el anidamiento: es que la función interna conserva acceso a las variables de la función externa incluso después de que esta ya retornó, y puede leer y actualizar ese estado capturado entre llamadas. Una función anidada (o un callback) recién se vuelve un closure cuando efectivamente "cierra sobre" (recuerda) estado de su ámbito envolvente. Ese estado retenido y privado es el punto central. Y los métodos de array como map, forEach o reduce tampoco son closures: son funciones de orden superior (funciones que reciben un callback); el callback es un closure solo cuando busca variables fuera de sí mismo.',
						snippet: `function contador() {
  let cuenta = 0;           // capturada por el closure
  return () => ++cuenta;    // recuerda \`cuenta\` después de que contador() retornó
}
const siguiente = contador();
siguiente(); // 1
siguiente(); // 2  ← el estado persistió gracias al closure`,
						topic: 'JavaScript',
						tags: ['Closures', 'Ámbito léxico', 'Funciones de orden superior', 'JavaScript'],
					},
					{
						id: 'js-threads',
						title: '¿Un hilo o varios?',
						prompt: '¿JavaScript es de un solo hilo o multihilo?',
						slip: 'Dije "de un solo hilo" y después traté de respaldarlo con el event loop y me trabé. Llamé al event loop "una cola" y me quedé ahí — es cierto, pero nunca expliqué por qué es una cola, cómo funciona en realidad, ni cómo eso se conecta con que haya un solo hilo. Media respuesta vaga cae peor que un "sí, un solo hilo" dicho con seguridad.',
						answer:
							'JavaScript corre sobre un único hilo principal con una sola pila de llamadas, así que ejecuta una cosa a la vez. El event loop es lo que mantiene responsivo a ese único hilo: ejecuta la tarea actual hasta terminarla, mientras que todo lo asíncrono — temporizadores, E/S, fetch, eventos del DOM — se delega al entorno anfitrión (el navegador, o Node vía libuv), que hace ese trabajo por fuera y encola un callback cuando termina. En realidad hay dos niveles: la cola de macrotareas (setTimeout, E/S, eventos de interfaz) y la cola de microtareas (callbacks de promesas, queueMicrotask). El loop recién toma el siguiente callback cuando la pila de llamadas está vacía, y vacía todas las microtareas antes de pasar a la próxima macrotarea. Ese orden — y el hecho de que un bloque síncrono largo congela todo — es exactamente por qué es una cola y no ejecución en paralelo. Para paralelismo real hay que salir del lenguaje: los Web Workers (navegador) y los Worker Threads (Node) corren en hilos del sistema operativo separados y se comunican por paso de mensajes, con SharedArrayBuffer + Atomics para memoria compartida. Entonces: modelo de ejecución de un solo hilo, concurrencia vía event loop, multihilo real vía workers.',
						snippet: `console.log('1: síncrono');                        // corre ahora, en la pila
setTimeout(() => console.log('4: macrotarea'), 0);  // encolado como macrotarea
Promise.resolve().then(() => console.log('3: microtarea'));
console.log('2: síncrono');
// → 1, 2, 3, 4
// la pila se vacía → drena TODAS las microtareas (3) → luego la macrotarea (4)`,
						topic: 'Concurrencia',
						tags: ['Event loop', 'Microtareas', 'Web Workers', 'Concurrencia'],
					},
				],
			},
			{
				company: 'De oídas',
				role: 'Entrevistas de desarrollador Web3',
				date: 'Jun 2026',
				sub: 'No es una entrevista que di — es una pregunta que circulaba por internet y que quise entender de verdad.',
				questions: [
					{
						id: 'merkle-tree',
						title: 'Árboles de Merkle',
						prompt: '¿Qué es un árbol de Merkle?',
						heard:
							'Esta no es una pregunta que me hayan hecho: no soy desarrollador web3 y nunca me postulé. Simplemente leía una y otra vez a gente contratando para puestos de web3 quejándose de que los juniors no sabían explicar qué es un árbol de Merkle. Así que leí un artículo por curiosidad, y la idea de ir hasheando pares de hijos una y otra vez para armar un árbol me pareció demasiado linda como para dejarla fuera de esta página.',
						answer:
							'Un árbol de Merkle (o árbol de hashes) es un árbol construido enteramente a partir de hashes. Dividís tus datos en fragmentos y hasheás cada uno: esos hashes son las hojas. Después emparejás las hojas, concatenás cada par y lo hasheás para obtener su padre, y repetís nivel por nivel, hasheando pares de hijos en un único padre, hasta quedarte con un solo hash arriba de todo: la raíz de Merkle. Esa raíz es una huella compacta de todo el conjunto de datos — cambiá un solo byte en cualquier hoja y su hash cambia, lo que cambia su padre, y eso se propaga hasta la raíz. El beneficio es doble: es evidente ante manipulaciones (cualquier cambio se ve en la raíz) y da pruebas de pertenencia baratas. Para probar que un fragmento está en el conjunto no necesitás el conjunto entero, solo el hash hermano de cada nivel en el camino desde tu hoja hasta la raíz (una "prueba de Merkle"), que son apenas unos log₂(n) hashes para n hojas. Cualquiera que tenga la raíz confiable puede recalcularla a partir de tu fragmento más esos hermanos y confirmar que coincide. Así es exactamente como un cliente liviano de Bitcoin o Ethereum verifica que una transacción está en un bloque sin descargar el bloque completo, y la misma idea sostiene a Git, IPFS y Certificate Transparency. (Un detalle que vale la pena saber: cuando un nivel tiene una cantidad impar de nodos, la mayoría de las implementaciones — Bitcoin incluido — simplemente duplican el último hash para poder emparejarlo.)',
						snippet: `import { createHash } from 'node:crypto';
const sha = (s) => createHash('sha256').update(s).digest('hex');

// 1. hasheá cada fragmento de datos → estas son las hojas
let nivel = ['a', 'b', 'c', 'd'].map(sha);

// 2. hasheá pares de hijos en un padre, repetí hasta arriba
while (nivel.length > 1) {
  const siguiente = [];
  for (let i = 0; i < nivel.length; i += 2) {
    const izq = nivel[i];
    const der = nivel[i + 1] ?? izq; // ¿sobra uno? emparejalo consigo mismo
    siguiente.push(sha(izq + der));
  }
  nivel = siguiente;
}

const raiz = nivel[0]; // cambiá CUALQUIER hoja y esta raíz cambia`,
						topic: 'Web3',
						tags: ['Árbol de Merkle', 'Hashing', 'Blockchain', 'Estructuras de datos'],
					},
				],
			},
			{
				company: 'micro1',
				role: 'Full-stack Agentic Engineer',
				date: 'Sep 2026',
				sub: 'Una entrevista asincrónica que conduce la reclutadora con IA de micro1 — nadie del otro lado que interprete el silencio.',
				questions: [
					{
						id: 'postgres-locking',
						title: 'Bloqueo optimista vs. pesimista',
						prompt: 'Bloqueo optimista vs. pesimista en Postgres: ¿cuál es la diferencia y cuándo usarías cada uno?',
						slip: 'Me quedé en blanco. No tenía ninguno de los dos términos — no habría podido decirte cuál toma el candado de entrada y cuál deja que la escritura corra y recién después verifica. Lo que más molesta es que no es una pregunta exótica: es el problema de siempre de "dos personas editan la misma fila" con nombres puestos, y los nombres son la parte barata.',
						answer:
							'Los dos son respuestas a la misma pregunta: dos transacciones quieren modificar la misma fila y solo una puede tener razón. Postgres es MVCC, así que los lectores nunca bloquean a los escritores ni los escritores a los lectores — toda la pelea es escritor contra escritor. El bloqueo pesimista toma el candado de entrada: SELECT ... FOR UPDATE pone un bloqueo exclusivo a nivel de fila sobre las filas que devuelve, y lo mantiene hasta que la transacción hace COMMIT o ROLLBACK; cualquier otro que intente bloquear o actualizar esas filas espera en la puerta. Hay variantes más débiles (FOR NO KEY UPDATE, FOR SHARE, FOR KEY SHARE) y dos válvulas de escape que sí importan: NOWAIT tira error en vez de esperar, y SKIP LOCKED saltea las filas que ya tiene tomadas otro — que es como se arma una cola de trabajos donde N workers agarran tareas sin bloquearse jamás entre sí. pg_advisory_xact_lock() hace lo mismo para algo que no es una fila. El costo es que estás sosteniendo un candado: si dejás una transacción abierta mientras el usuario piensa o durante un viaje HTTP de ida y vuelta, se te apilan; y tomar candados en distinto orden en distintos caminos del código te lleva a deadlocks (Postgres los detecta después de deadlock_timeout, un segundo por defecto, y mata a uno de los dos). El bloqueo optimista no bloquea nada. Leés, calculás y, a la salida, afirmás que nada se movió: UPDATE ... WHERE id = ? AND version = ?, y después mirás la cantidad de filas afectadas. Cero filas significa que alguien commiteó antes que vos — recargás, reaplicás y reintentás. Lo estándar es una columna entera version; Postgres además expone la columna de sistema oculta xmin (el id de la transacción que escribió la versión actual de la fila), así que podés hacer la misma verificación sin agregar ninguna columna — eso sí, es un contador de 32 bits que se lee como congelado cuando el vacuum congela una fila vieja, con lo cual una columna propia es más segura para datos de larga vida. Hay una tercera respuesta que vale nombrar: dejar que lo resuelva el motor. REPEATABLE READ y SERIALIZABLE son optimistas a nivel de base de datos — SERIALIZABLE usa Serializable Snapshot Isolation para rastrear dependencias de lectura/escritura entre transacciones concurrentes y aborta una con un error de serialización 40001 en lugar de dejar pasar la anomalía. Es la opción con menos código de aplicación, pero solo si escribís el bucle de reintento; no existe la concurrencia optimista sin reintento. Y la trampa que está debajo de todo esto: con el READ COMMITTED por defecto, un simple UPDATE accounts SET balance = balance - 10 WHERE id = 42 ya es seguro, porque el propio UPDATE toma su bloqueo de fila y re-evalúa contra la versión más nueva de la fila cuando se destraba. Lo que no es seguro es hacer leer-modificar-escribir en el código de la aplicación: SELECT balance, restar en tu lenguaje, UPDATE ... SET balance = 90. Eso es la actualización perdida, y es justamente lo que ambas estrategias existen para evitar. Cómo elegir: optimista cuando los conflictos son raros y la transacción abarca tiempo humano, porque nadie debería sostener un candado de base de datos mientras un usuario completa un formulario; pesimista cuando los conflictos son lo normal, cuando reintentar es caro o tiene efectos secundarios que no podés deshacer, o cuando el objetivo es entregar una tarea exactamente una vez.',
						snippet: `-- Pesimista: tomás el candado primero. El resto espera en la puerta.
BEGIN;
  SELECT balance FROM accounts WHERE id = 42 FOR UPDATE; -- retenido hasta el COMMIT
  UPDATE accounts SET balance = balance - 10 WHERE id = 42;
COMMIT;

-- Optimista: sin candado. A la salida afirmás que nadie se movió antes.
UPDATE accounts
   SET balance = balance - 10, version = version + 1
 WHERE id = 42 AND version = 7;
-- 0 filas actualizadas → alguien commiteó antes que vos → recargá y reintentá

-- La que conviene memorizar: una cola donde N workers nunca se bloquean.
SELECT id FROM jobs
 WHERE status = 'pending'
 ORDER BY created_at
 LIMIT 1
   FOR UPDATE SKIP LOCKED;`,
						snippetLang: 'sql',
						topic: 'Bases de datos',
						tags: ['Postgres', 'Bloqueos', 'MVCC', 'Transacciones'],
					},
				],
			},
			{
				company: 'Howdy',
				role: 'Entrevista técnica',
				date: 'Nov 2026',
				questions: [
					{
						id: 'recursive-average',
						title: 'Recursión y Big O',
						prompt: '¿Qué hace esta función recursiva y cuál es su Big O?',
						slip: 'Dije que no sabía para qué era y que parecía O(n²). Vi recursión y tiré "cuadrático" sin contar nada — y nunca hice la traza, que en diez segundos me mostraba que [1, 2, 3] devuelve 2: el promedio. Una llamada por nivel, trabajo constante por llamada: O(n). La causa honesta es la falta de práctica. Venía de meses dejando que la IA escribiera el código, sin leer una función a mano, y leer código en frío bajo presión es justo el músculo que se oxida primero. El arreglo es el método aburrido: hacer la traza con una entrada chica en voz alta, contar las llamadas, mirar el trabajo por llamada, multiplicar.',
						answer:
							'Calcula el promedio (media aritmética) de forma recursiva. Cada llamada suma arr[i] con lo que devuelve la llamada sobre el resto del arreglo. El caso base (i === n - 1) devuelve el último elemento tal cual, las llamadas intermedias solo suman, y únicamente la llamada inicial (i === 0) divide el total entre n — esa división suelta está justamente para despistar. Hacé la traza con [1, 2, 3] y devuelve 2. El tiempo es O(n): hay exactamente una llamada recursiva por nivel y cada una avanza i en 1, así que es una cadena de n llamadas, no un árbol, y cada llamada hace trabajo constante — una comparación, una suma, como mucho una división. T(n) = T(n−1) + O(1) = O(n). Solo sería O(n²) si cada llamada hiciera trabajo O(n) propio — un loop sobre el arreglo, o recursar sobre una copia (arr.slice(1)) en vez de pasar el índice: T(n) = T(n−1) + O(n). El espacio también es O(n), por los n marcos de pila vivos en el punto más profundo; un loop común lo resuelve en O(1). Un caso borde: con el arreglo vacío el caso base nunca se cumple, así que la recursión se pasa del final hasta desbordar la pila — hay que validar n === 0.',
						snippet: `function f(arr, i, n) {
  if (i === n - 1) return arr[i];        // caso base: último elemento
  const suma = arr[i] + f(arr, i + 1, n); // una llamada recursiva por nivel
  return i === 0 ? suma / n : suma;       // divide solo arriba de todo
}

f([1, 2, 3], 0, 3);
// f(_, 2, 3) → 3
// f(_, 1, 3) → 2 + 3 = 5
// f(_, 0, 3) → (1 + 5) / 3 = 2   ← el promedio
// n llamadas × O(1) cada una → O(n) de tiempo, O(n) de pila`,
						topic: 'Algoritmos',
						tags: ['Recursión', 'Big O', 'Complejidad', 'Traza'],
					},
				],
			},
		],
	},
};
