export interface QuoteTranslation {
  text: string;
  reflection: string;
  author?: string;
}

export const QUOTE_TRANSLATIONS: Record<
  number,
  { 'en-us': QuoteTranslation; es: QuoteTranslation }
> = {
  1: {
    'en-us': {
      text: 'Small consistent steps every day build extraordinary results.',
      author: 'Proverb',
      reflection: 'What simple 10-minute action can you repeat today to honor your future?',
    },
    es: {
      text: 'Pequeños pasos constantes cada día construyen resultados extraordinarios.',
      author: 'Proverbio',
      reflection: '¿Qué acción simple de 10 minutos puedes repetir hoy para honrar tu futuro?',
    },
  },
  2: {
    'en-us': {
      text: 'Courage is not the absence of fear, but the decision to move forward in spite of it.',
      reflection: 'What would you do today if you knew fear was simply a sign of growth?',
    },
    es: {
      text: 'El coraje no es la ausencia de miedo, sino la decisión de avanzar a pesar de él.',
      reflection: '¿Qué harías hoy si supieras que el miedo es solo una señal de crecimiento?',
    },
  },
  3: {
    'en-us': {
      text: 'Done with consistency beats perfect that never left the page.',
      author: 'OpenCaramelo Community',
      reflection: 'Which stalled project deserves a simple version shipped this week?',
    },
    es: {
      text: 'Hecho con constancia supera a lo perfecto que nunca salió del papel.',
      author: 'Comunidad OpenCaramelo',
      reflection: '¿Qué proyecto detenido merece una versión simple entregada esta misma semana?',
    },
  },
  4: {
    'en-us': {
      text: 'Do not wait for perfect conditions to begin; beginning makes the conditions better.',
      reflection: 'What are you postponing while waiting for the "ideal moment" that never arrives?',
    },
    es: {
      text: 'No esperes condiciones perfectas para empezar; empezar mejora las condiciones.',
      reflection: '¿Qué estás posponiendo a la espera del "momento ideal" que nunca llega?',
    },
  },
  5: {
    'en-us': {
      text: 'Every morning brings a blank page. Choose to write something you can be proud of.',
      reflection: 'If today were a chapter in your book, what would its title be?',
    },
    es: {
      text: 'Cada mañana trae una página en blanco. Elige escribir algo de lo que te sientas orgulloso.',
      reflection: 'Si hoy fuera un capítulo de tu libro, ¿cuál sería su título?',
    },
  },
  6: {
    'en-us': {
      text: 'Discipline is the quiet bridge between your goals and your accomplishments.',
      reflection: 'Which quiet habit has been sustaining your best days?',
    },
    es: {
      text: 'La disciplina es el puente silencioso entre tus metas y tus logros.',
      reflection: '¿Qué hábito discreto ha sostenido tus mejores días?',
    },
  },
  7: {
    'en-us': {
      text: 'When you take care of the process, the outcome becomes a natural consequence.',
      reflection: 'Instead of staring only at the finish line, how can you improve today’s step?',
    },
    es: {
      text: 'Cuando cuidas el proceso, el resultado se vuelve una consecuencia natural.',
      reflection: 'En lugar de mirar solo la meta, ¿cómo puedes mejorar el paso de hoy?',
    },
  },
  8: {
    'en-us': {
      text: 'Rest if you must, but never give up on a path that makes sense to you.',
      author: 'OpenCaramelo Community',
      reflection: 'Do you need a restorative pause or a change of direction?',
    },
    es: {
      text: 'Descansa si lo necesitas, pero nunca renuncies al camino que tiene sentido para ti.',
      author: 'Comunidad OpenCaramelo',
      reflection: '¿Necesitas una pausa reparadora o cambiar de dirección?',
    },
  },
  9: {
    'en-us': {
      text: 'Gratitude turns what we have today into more than enough.',
      reflection: 'Name three small things from the last 24 hours that you feel grateful for.',
    },
    es: {
      text: 'La gratitud transforma lo que tenemos hoy en más que suficiente.',
      reflection: 'Nombra tres pequeñas cosas de las últimas 24 horas por las que sientes gratitud.',
    },
  },
  10: {
    'en-us': {
      text: 'Great changes begin the exact moment you choose to act differently today.',
      reflection: 'Which old pattern are you choosing to interrupt right now?',
    },
    es: {
      text: 'Los grandes cambios comienzan en el instante en que decides actuar diferente hoy.',
      reflection: '¿Qué viejo patrón eliges interrumpir a partir de este preciso momento?',
    },
  },
  11: {
    'en-us': {
      text: 'Improving 1% a day looks invisible in the first week and unstoppable in the first year.',
      reflection: 'Where will you be 365 days from now if you keep today’s pace?',
    },
    es: {
      text: 'Mejorar un 1% al día parece invisible la primera semana e imparable al primer año.',
      reflection: '¿Dónde estarás dentro de 365 días si mantienes el ritmo de hoy?',
    },
  },
  12: {
    'en-us': {
      text: 'You have already survived 100% of the difficult days you have faced so far.',
      author: 'OpenCaramelo Community',
      reflection: 'What strength did you discover in yourself during the last storm you crossed?',
    },
    es: {
      text: 'Ya has superado el 100% de los días difíciles que enfrentaste hasta aquí.',
      author: 'Comunidad OpenCaramelo',
      reflection: '¿Qué fortaleza descubriste en ti en la última tormenta que atravesaste?',
    },
  },
  13: {
    'en-us': {
      text: 'Clarity comes from action, not from endless overthinking.',
      reflection: 'What tiny practical experiment could answer the doubt in your head?',
    },
    es: {
      text: 'La claridad viene de la acción, no de darle vueltas sin fin.',
      reflection: '¿Qué pequeño experimento práctico puede responder a la duda que tienes hoy?',
    },
  },
  14: {
    'en-us': {
      text: 'Protect your attention with the same care you give to your time.',
      reflection: 'Which quiet distraction has been stealing your best energy this week?',
    },
    es: {
      text: 'Protege tu atención con el mismo cuidado con que proteges tu tiempo.',
      reflection: '¿Qué distracción silenciosa te ha robado tu mejor energía esta semana?',
    },
  },
  15: {
    'en-us': {
      text: 'Do not compare your chapter one to someone else’s chapter twenty.',
      reflection: 'How does your spirit shift when you measure progress only against who you were yesterday?',
    },
    es: {
      text: 'No compares tu capítulo uno con el capítulo veinte de otra persona.',
      reflection: '¿Cómo cambia tu ánimo cuando mides tu progreso solo frente a quien eras ayer?',
    },
  },
  16: {
    'en-us': {
      text: 'Creativity is born when you give yourself permission to try without fear of failing.',
      reflection: 'What curious idea would you test today if you did not need to impress anyone?',
    },
    es: {
      text: 'La creatividad nace cuando te das permiso de intentar sin miedo a equivocarte.',
      reflection: '¿Qué idea curiosa probarías hoy si no tuvieras que impresionar a nadie?',
    },
  },
  17: {
    'en-us': {
      text: 'Those who learn to welcome silence discover answers that noise always hid.',
      author: 'Seneca',
      reflection: 'Have you set aside at least five quiet minutes away from screens today?',
    },
    es: {
      text: 'Quien aprende a valorar el silencio descubre respuestas que el ruido siempre ocultó.',
      author: 'Séneca',
      reflection: '¿Has reservado al menos cinco minutos de silencio sin pantallas hoy?',
    },
  },
  18: {
    'en-us': {
      text: 'Enthusiasm starts the journey; character and routine carry you to the end.',
      author: 'Modern Proverb',
      reflection: 'What keeps you moving on the days when motivation does not show up?',
    },
    es: {
      text: 'El entusiasmo inicia el viaje; el carácter y la rutina te llevan hasta el final.',
      author: 'Proverbio Moderno',
      reflection: '¿Qué te mantiene en movimiento los días en que la motivación no aparece?',
    },
  },
  19: {
    'en-us': {
      text: 'Starting over is not going back to square one; it is setting out again with the wisdom of experience.',
      reflection: 'What valuable lesson do you carry from something that did not go as planned?',
    },
    es: {
      text: 'Volver a empezar no es regresar a cero; es partir de nuevo con la sabiduría de la experiencia.',
      reflection: '¿Qué lección valiosa llevas contigo de algo que no salió como planeabas?',
    },
  },
  20: {
    'en-us': {
      text: 'The kindness you offer the world almost always finds a way back to you in peace.',
      author: 'OpenCaramelo Community',
      reflection: 'Who would feel lighter today with a sincere message from you?',
    },
    es: {
      text: 'La amabilidad que ofreces al mundo casi siempre encuentra el modo de volver en paz.',
      author: 'Comunidad OpenCaramelo',
      reflection: '¿Quién se sentiría más ligero hoy con un mensaje sincero tuyo?',
    },
  },
  21: {
    'en-us': {
      text: 'Focus on what is within your control and release the weight of what is not.',
      author: 'Epictetus',
      reflection: 'Among the worries on your mind today, which ones are truly within your influence?',
    },
    es: {
      text: 'Enfócate en lo que está bajo tu control y suelta el peso de lo que no depende de ti.',
      author: 'Epicteto',
      reflection: 'De los problemas que ocupan tu mente hoy, ¿cuáles están realmente bajo tu influencia?',
    },
  },
  22: {
    'en-us': {
      text: 'Every master was once a beginner who decided not to quit at the first hurdle.',
      reflection: 'Which skill are you cultivating today that still asks for a beginner’s patience?',
    },
    es: {
      text: 'Todo maestro fue alguna vez un principiante que decidió no rendirse ante la primera dificultad.',
      reflection: '¿Qué habilidad estás cultivando hoy que todavía pide paciencia de principiante?',
    },
  },
  23: {
    'en-us': {
      text: 'Direction matters far more than speed.',
      author: 'Proverb',
      reflection: 'Is today’s fast pace taking you where you actually want to arrive?',
    },
    es: {
      text: 'La dirección importa mucho más que la velocidad.',
      author: 'Proverbio',
      reflection: '¿El ritmo acelerado de hoy te está llevando a donde realmente quieres llegar?',
    },
  },
  24: {
    'en-us': {
      text: 'What you craft with care in the small details defines the quality of your work.',
      reflection: 'Which small detail in your work today deserves extra care?',
    },
    es: {
      text: 'Lo que haces con cariño en los detalles define la calidad de tu obra.',
      reflection: '¿Qué pequeño detalle de tu trabajo hoy merece un cuidado especial?',
    },
  },
  25: {
    'en-us': {
      text: 'True freedom begins the moment you take authorship of your own choices.',
      reflection: 'Between stimulus and response today, what conscious choice do you want to make?',
    },
    es: {
      text: 'La verdadera libertad comienza cuando asumes la autoría de tus propias decisiones.',
      reflection: 'Entre el estímulo y tu respuesta hoy, ¿qué elección consciente quieres tomar?',
    },
  },
  26: {
    'en-us': {
      text: 'Celebrating small victories teaches the mind to trust its own path.',
      reflection: 'What recent progress have you not paused for even a second to celebrate?',
    },
    es: {
      text: 'Celebrar las pequeñas victorias enseña a la mente a confiar en su propio camino.',
      reflection: '¿Qué avance reciente aún no te has detenido un segundo a celebrar?',
    },
  },
  27: {
    'en-us': {
      text: 'Fewer grand promises, more commitments kept in silence.',
      author: 'OpenCaramelo Community',
      reflection: 'Which promise to yourself can you fulfill before the day ends?',
    },
    es: {
      text: 'Menos promesas grandiosas, más compromisos cumplidos en silencio.',
      author: 'Comunidad OpenCaramelo',
      reflection: '¿Qué promesa hecha a ti mismo puedes cumplir antes de que termine el día?',
    },
  },
  28: {
    'en-us': {
      text: 'Calm in the middle of chaos is one of the rarest forms of strength.',
      author: 'Marcus Aurelius',
      reflection: 'How could one deep breath change your next conversation or decision?',
    },
    es: {
      text: 'La calma en medio del caos es una de las formas más raras de fortaleza.',
      author: 'Marco Aurelio',
      reflection: '¿Cómo puede una respiración profunda cambiar tu próxima conversación o decisión?',
    },
  },
  29: {
    'en-us': {
      text: 'Ideas come alive the moment they stop being drafts and become gestures.',
      reflection: 'Which first draft can you pull out of the drawer today?',
    },
    es: {
      text: 'Las ideas cobran vida en el instante en que dejan de ser borrador y se vuelven gesto.',
      reflection: '¿Qué primer borrador puedes sacar del cajón hoy?',
    },
  },
  30: {
    'en-us': {
      text: 'Take a deep breath: you do not need to solve the whole year today, just live this day well.',
      reflection: 'What would make today genuinely good, simple, and enough?',
    },
    es: {
      text: 'Respira profundo: no necesitas resolver el año entero hoy, solo vivir bien este día.',
      reflection: '¿Qué haría que el día de hoy fuera genuinamente bueno, simple y suficiente?',
    },
  },
  // 31–50: Bible verses
  31: {
    'en-us': {
      text: 'Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
      author: 'Bible — Joshua 1:9',
      reflection: 'What meaningful step would you take today if you trusted you are not walking alone?',
    },
    es: {
      text: 'Sé fuerte y valiente; no temas ni desmayes, porque el Señor tu Dios estará contigo dondequiera que vayas.',
      author: 'Biblia — Josué 1:9',
      reflection: '¿Qué paso importante darías hoy si confiaras en que no caminas solo?',
    },
  },
  32: {
    'en-us': {
      text: 'The Lord is my shepherd; I shall not want.',
      author: 'Bible — Psalm 23:1',
      reflection: 'Where can you trade anxiety for quiet trust today?',
    },
    es: {
      text: 'El Señor es mi pastor; nada me faltará.',
      author: 'Biblia — Salmos 23:1',
      reflection: '¿Dónde puedes cambiar la ansiedad por confianza serena en este día?',
    },
  },
  33: {
    'en-us': {
      text: 'I can do all things through him who strengthens me.',
      author: 'Bible — Philippians 4:13',
      reflection: 'Which challenge in front of you calls for less rush and more inner steadiness?',
    },
    es: {
      text: 'Todo lo puedo en aquel que me fortalece.',
      author: 'Biblia — Filipenses 4:13',
      reflection: '¿Qué desafío ante ti pide menos prisa y más firmeza interior?',
    },
  },
  34: {
    'en-us': {
      text: 'Above all else, guard your heart, for everything you do flows from it.',
      author: 'Bible — Proverbs 4:23',
      reflection: 'What has been feeding your mind and heart over the past few weeks?',
    },
    es: {
      text: 'Sobre toda cosa guardada, guarda tu corazón, porque de él mana la vida.',
      author: 'Biblia — Proverbios 4:23',
      reflection: '¿Qué ha estado alimentando tu mente y tu corazón en las últimas semanas?',
    },
  },
  35: {
    'en-us': {
      text: 'Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.',
      author: 'Bible — Isaiah 41:10',
      reflection: 'Which worry can you hand over today so you can breathe in peace again?',
    },
    es: {
      text: 'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios; te fortaleceré y te ayudaré.',
      author: 'Biblia — Isaías 41:10',
      reflection: '¿Qué preocupación puedes soltar hoy para volver a respirar en paz?',
    },
  },
  36: {
    'en-us': {
      text: 'The steadfast love of the Lord never ceases; his mercies are new every morning. Great is your faithfulness.',
      author: 'Bible — Lamentations 3:22-23',
      reflection: 'What weight from yesterday can you leave behind as you welcome this new morning?',
    },
    es: {
      text: 'Las misericordias del Señor nunca terminan; son nuevas cada mañana. Grande es tu fidelidad.',
      author: 'Biblia — Lamentaciones 3:22-23',
      reflection: '¿Qué peso de ayer puedes dejar atrás al recibir este nuevo amanecer?',
    },
  },
  37: {
    'en-us': {
      text: 'Do everything in love.',
      author: 'Bible — 1 Corinthians 16:14',
      reflection: 'How would an ordinary task today change if it were done with genuine care?',
    },
    es: {
      text: 'Hagan todo con amor.',
      author: 'Biblia — 1 Corintios 16:14',
      reflection: '¿Cómo cambiaría una tarea común de hoy si la hicieras con genuino cuidado?',
    },
  },
  38: {
    'en-us': {
      text: 'This is the day that the Lord has made; let us rejoice and be glad in it.',
      author: 'Bible — Psalm 118:24',
      reflection: 'What simple reason for joy is already present in your day today?',
    },
    es: {
      text: 'Este es el día que hizo el Señor; nos gozaremos y alegraremos en él.',
      author: 'Biblia — Salmos 118:24',
      reflection: '¿Qué motivo sencillo de alegría ya está presente en tu día de hoy?',
    },
  },
  39: {
    'en-us': {
      text: 'Commit to the Lord whatever you do, and your plans will be established.',
      author: 'Bible — Proverbs 16:3',
      reflection: 'Does your work today serve a purpose larger than just checking off tasks?',
    },
    es: {
      text: 'Encomienda al Señor tus obras, y tus pensamientos serán afirmados.',
      author: 'Biblia — Proverbios 16:3',
      reflection: '¿Tu trabajo de hoy sirve a un propósito mayor que solo tachar tareas?',
    },
  },
  40: {
    'en-us': {
      text: 'We know that in all things God works for the good of those who love him.',
      author: 'Bible — Romans 8:28',
      reflection: 'Looking back, which past difficulty ended up opening an unexpected door?',
    },
    es: {
      text: 'Sabemos que todas las cosas ayudan a bien a los que aman a Dios.',
      author: 'Biblia — Romanos 8:28',
      reflection: 'Mirando atrás, ¿qué dificultad pasada terminó abriendo una puerta inesperada?',
    },
  },
  41: {
    'en-us': {
      text: 'Do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.',
      author: 'Bible — Matthew 6:34',
      reflection: 'What depends exclusively on you within the next 24 hours alone?',
    },
    es: {
      text: 'No se preocupen por el día de mañana, porque el mañana traerá su propio afán; basta a cada día su propio mal.',
      author: 'Biblia — Mateo 6:34',
      reflection: '¿Qué depende exclusivamente de ti solo en las próximas 24 horas?',
    },
  },
  42: {
    'en-us': {
      text: 'God is our refuge and strength, an ever-present help in trouble.',
      author: 'Bible — Psalm 46:1',
      reflection: 'When the day tightens, where do you go for silence and shelter to recover?',
    },
    es: {
      text: 'Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.',
      author: 'Biblia — Salmos 46:1',
      reflection: 'Cuando el día aprieta, ¿dónde buscas silencio y refugio para recomponerte?',
    },
  },
  43: {
    'en-us': {
      text: 'A gentle answer turns away wrath, but a harsh word stirs up anger.',
      author: 'Bible — Proverbs 15:1',
      reflection: 'In which recent conversation would calm have opened more space than haste?',
    },
    es: {
      text: 'La blanda respuesta quita la ira, pero la palabra áspera hace subir el furor.',
      author: 'Biblia — Proverbios 15:1',
      reflection: '¿En qué conversación reciente la serenidad habría abierto más espacio que la prisa?',
    },
  },
  44: {
    'en-us': {
      text: 'There is a time for everything, and a season for every activity under the heavens.',
      author: 'Bible — Ecclesiastes 3:1',
      reflection: 'Does this season of your life ask for faster action or deeper patience to mature?',
    },
    es: {
      text: 'Todo tiene su tiempo, y todo lo que se quiere debajo del cielo tiene su hora.',
      author: 'Biblia — Eclesiastés 3:1',
      reflection: '¿Esta etapa de tu vida pide acción más rápida o más paciencia para madurar?',
    },
  },
  45: {
    'en-us': {
      text: 'Those who hope in the Lord will renew their strength; they will soar on wings like eagles.',
      author: 'Bible — Isaiah 40:31',
      reflection: 'What rest or reflection could renew your strength before the next cycle?',
    },
    es: {
      text: 'Los que esperan en el Señor renovarán sus fuerzas; levantarán alas como las águilas.',
      author: 'Biblia — Isaías 40:31',
      reflection: '¿Qué descanso o momento de fe puede renovar tus fuerzas antes del próximo ciclo?',
    },
  },
  46: {
    'en-us': {
      text: 'Commit your way to the Lord; trust in him and he will act.',
      author: 'Bible — Psalm 37:5',
      reflection: 'What excessive need for control can you release today with greater trust?',
    },
    es: {
      text: 'Encomienda al Señor tu camino; confía en él, y él hará.',
      author: 'Biblia — Salmos 37:5',
      reflection: '¿Qué exceso de control puedes soltar hoy con mayor confianza?',
    },
  },
  47: {
    'en-us': {
      text: 'If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault.',
      author: 'Bible — James 1:5',
      reflection: 'For which important decision do you need discernment before acting?',
    },
    es: {
      text: 'Si alguno de ustedes tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche.',
      author: 'Biblia — Santiago 1:5',
      reflection: '¿Para qué decisión importante necesitas discernimiento antes de actuar?',
    },
  },
  48: {
    'en-us': {
      text: 'Give thanks in all circumstances.',
      author: 'Bible — 1 Thessalonians 5:18',
      reflection: 'Even on imperfect days, what still deserves your gratitude today?',
    },
    es: {
      text: 'Den gracias en todo.',
      author: 'Biblia — 1 Tesalonicenses 5:18',
      reflection: 'Incluso en los días imperfectos, ¿qué sigue mereciendo tu agradecimiento hoy?',
    },
  },
  49: {
    'en-us': {
      text: 'As iron sharpens iron, so one person sharpens another.',
      author: 'Bible — Proverbs 27:17',
      reflection: 'Who can you talk with today to grow together and trade honest ideas?',
    },
    es: {
      text: 'Hierro con hierro se afila; así el ser humano afila el rostro de su amigo.',
      author: 'Biblia — Proverbios 27:17',
      reflection: '¿Con quién puedes conversar hoy para crecer juntos e intercambiar buenas ideas?',
    },
  },
  50: {
    'en-us': {
      text: 'Your word is a lamp for my feet, a light on my path.',
      author: 'Bible — Psalm 119:105',
      reflection: 'Do you need to see the entire road, or just enough light for the next step?',
    },
    es: {
      text: 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino.',
      author: 'Biblia — Salmos 119:105',
      reflection: '¿Necesitas ver todo el camino o solo la luz suficiente para el siguiente paso?',
    },
  },
  // 51–72: Philosophers
  51: {
    'en-us': {
      text: 'The roots of education are bitter, but the fruit is sweet.',
      author: 'Aristotle',
      reflection: 'What demanding lesson today will turn into freedom tomorrow?',
    },
    es: {
      text: 'Las raíces de la educación son amargas, pero sus frutos son dulces.',
      author: 'Aristóteles',
      reflection: '¿Qué aprendizaje difícil de hoy se transformará en libertad mañana?',
    },
  },
  52: {
    'en-us': {
      text: 'The unexamined life is not worth living.',
      author: 'Socrates',
      reflection: 'How long has it been since you asked whether your daily routine reflects your values?',
    },
    es: {
      text: 'Una vida sin examen no merece ser vivida.',
      author: 'Sócrates',
      reflection: '¿Cuánto hace que no te preguntas si tu rutina refleja tus valores?',
    },
  },
  53: {
    'en-us': {
      text: 'Courage is knowing what not to fear.',
      author: 'Plato',
      reflection: 'Which current fear loses its grip the moment you face it directly?',
    },
    es: {
      text: 'El coraje es saber qué no temer.',
      author: 'Platón',
      reflection: '¿Qué miedo actual pierde fuerza cuando lo miras de frente?',
    },
  },
  54: {
    'en-us': {
      text: 'A journey of a thousand miles begins with a single step.',
      author: 'Lao Tzu',
      reflection: 'What is the smallest step that puts your goal in motion today?',
    },
    es: {
      text: 'Un viaje de mil kilómetros comienza con un solo paso.',
      author: 'Lao-Tse',
      reflection: '¿Cuál es el paso más pequeño que pone tu meta en movimiento hoy mismo?',
    },
  },
  55: {
    'en-us': {
      text: 'It does not matter how slowly you go as long as you do not stop.',
      author: 'Confucius',
      reflection: 'Where do you need to trade guilt over pace for the quiet joy of keeping going?',
    },
    es: {
      text: 'No importa cuán despacio vayas, siempre que no te detengas.',
      author: 'Confucio',
      reflection: '¿Dónde necesitas cambiar la culpa por el ritmo por la alegría de continuar?',
    },
  },
  56: {
    'en-us': {
      text: 'Nothing is permanent except change.',
      author: 'Heraclitus',
      reflection: 'Which ongoing transformation in your life deserves welcome instead of resistance?',
    },
    es: {
      text: 'Nada es permanente, excepto el cambio.',
      author: 'Heráclito',
      reflection: '¿Qué transformación en curso en tu vida merece acogida en lugar de resistencia?',
    },
  },
  57: {
    'en-us': {
      text: 'We suffer more often in imagination than in reality.',
      author: 'Seneca',
      reflection: 'How many of today’s fears are real facts, and how many are only imagined scenarios?',
    },
    es: {
      text: 'Sufrimos más a menudo en la imaginación que en la realidad.',
      author: 'Séneca',
      reflection: '¿Cuántos de tus miedos de hoy son hechos reales y cuántos son solo escenarios imaginados?',
    },
  },
  58: {
    'en-us': {
      text: 'You have power over your mind — not outside events. Realize this, and you will find strength.',
      author: 'Marcus Aurelius',
      reflection: 'How can you respond calmly to something you could not control today?',
    },
    es: {
      text: 'Tienes poder sobre tu mente, no sobre los acontecimientos externos. Date cuenta de esto y encontrarás fuerza.',
      author: 'Marco Aurelio',
      reflection: '¿Cómo puedes responder con serenidad a algo que no pudiste controlar hoy?',
    },
  },
  59: {
    'en-us': {
      text: 'People are disturbed not by things, but by the view they take of them.',
      author: 'Epictetus',
      reflection: 'Is there a fairer, calmer way to look at what happened recently?',
    },
    es: {
      text: 'No son los hechos los que perturban a las personas, sino la interpretación que hacen de ellos.',
      author: 'Epicteto',
      reflection: '¿Existe una forma más justa y serena de mirar lo que ocurrió recientemente?',
    },
  },
  60: {
    'en-us': {
      text: 'Peace is not the absence of war; it is a virtue, a state of mind, a disposition for benevolence, confidence, and justice.',
      reflection: 'How can you actively build peace in the space you inhabit today?',
    },
    es: {
      text: 'La paz no es la ausencia de guerra; es una virtud, un estado de ánimo, una disposición hacia la benevolencia, la confianza y la justicia.',
      reflection: '¿Cómo puedes construir paz activa en el entorno donde vives hoy?',
    },
  },
  61: {
    'en-us': {
      text: 'Life can only be understood backwards, but it must be lived forwards.',
      reflection: 'What lesson from the past can you carry forward without letting it hold your future captive?',
    },
    es: {
      text: 'La vida solo puede comprenderse mirando hacia atrás, pero solo puede vivirse mirando hacia adelante.',
      reflection: '¿Qué lección del pasado llevas contigo sin dejar que encadene tu futuro?',
    },
  },
  62: {
    'en-us': {
      text: 'In the midst of winter, I found there was, within me, an invincible summer.',
      reflection: 'What inner source of warmth and hope stays lit inside you even on cold days?',
    },
    es: {
      text: 'En medio del invierno, descubrí que había en mí un verano invencible.',
      reflection: '¿Qué fuente interior de calor y esperanza sigue encendida en ti incluso en días fríos?',
    },
  },
  63: {
    'en-us': {
      text: 'The greatest thing in the world is to know how to belong to oneself.',
      reflection: 'At what moment of the day do you feel truly present with yourself, without rush?',
    },
    es: {
      text: 'La cosa más grande del mundo es saber pertenecerse a sí mismo.',
      reflection: '¿En qué momento del día logras estar plenamente contigo mismo, sin prisa?',
    },
  },
  64: {
    'en-us': {
      text: 'It is not enough to have a good mind; the main thing is to use it well.',
      reflection: 'Where would your attention and intelligence create the highest positive impact today?',
    },
    es: {
      text: 'No basta con tener una buena mente; lo principal es aplicarla bien.',
      reflection: '¿Dónde generarían tu inteligencia y tu tiempo el mayor impacto positivo hoy?',
    },
  },
  65: {
    'en-us': {
      text: 'The heart has its reasons which reason knows nothing of.',
      reflection: 'What quiet intuition deserves a closer listen today?',
    },
    es: {
      text: 'El corazón tiene razones que la razón desconoce.',
      reflection: '¿Qué intuición silenciosa merece ser escuchada con más atención hoy?',
    },
  },
  66: {
    'en-us': {
      text: 'Act only according to that maxim whereby you can will that it should become a universal law.',
      reflection: 'If everyone acted today the way you plan to act, would the world be better?',
    },
    es: {
      text: 'Obra de tal modo que tu acción pueda valer como principio universal.',
      reflection: 'Si todas las personas actuaran hoy como planeas actuar, ¿sería mejor el mundo?',
    },
  },
  67: {
    'en-us': {
      text: 'He who has a why to live can bear almost any how.',
      reflection: 'What purpose gives meaning to the effort you are putting in during this season?',
    },
    es: {
      text: 'Quien tiene un porqué para vivir puede soportar casi cualquier cómo.',
      reflection: '¿Qué propósito da sentido al esfuerzo que estás haciendo en esta etapa?',
    },
  },
  68: {
    'en-us': {
      text: 'Do not spoil what you have by desiring what you have not; remember that what you now have was once among the things you only hoped for.',
      author: 'Epicurus',
      reflection: 'Which present blessing was once the exact dream you hoped for years ago?',
    },
    es: {
      text: 'No arruines lo que tienes deseando lo que no tienes; recuerda que lo que tienes hoy estuvo alguna vez entre las cosas que deseabas.',
      author: 'Epicuro',
      reflection: '¿Qué logro presente era exactamente el sueño por el que esperabas años atrás?',
    },
  },
  69: {
    'en-us': {
      text: 'Compassion is the basis of all morality.',
      reflection: 'To whom can you offer listening and compassion without judgment today?',
    },
    es: {
      text: 'La compasión es la base de toda moralidad.',
      reflection: '¿A quién puedes ofrecer escucha y compasión sin juicio hoy?',
    },
  },
  70: {
    'en-us': {
      text: 'Attention is the rarest and purest form of generosity.',
      reflection: 'Who deserves your undivided presence today, free of distractions?',
    },
    es: {
      text: 'La atención es la forma más rara y pura de generosidad.',
      reflection: '¿Quién merece hoy tu presencia entera, sin distracciones?',
    },
  },
  71: {
    'en-us': {
      text: 'Beginning, before it becomes a historical event, is the supreme capacity of human beings.',
      reflection: 'What new beginning is waiting only for your initiative to come to life?',
    },
    es: {
      text: 'El comienzo, antes de convertirse en un hecho histórico, es la capacidad suprema del ser humano.',
      reflection: '¿Qué nuevo comienzo está esperando solo tu iniciativa para nacer?',
    },
  },
  72: {
    'en-us': {
      text: 'Gratitude is not only the greatest of virtues, but the parent of all the others.',
      author: 'Cicero',
      reflection: 'How does gratitude shift the way you treat the people around you?',
    },
    es: {
      text: 'La gratitud no es solo la mayor de las virtudes, sino la madre de todas las demás.',
      author: 'Cicerón',
      reflection: '¿Cómo cambia la gratitud la forma en que tratas a quienes te rodean?',
    },
  },
  // 73–90: Brazilian & World Writers & Thinkers
  73: {
    'en-us': {
      text: 'Happy is the one who passes on what they know and learns from what they teach.',
      reflection: 'What can you share today — and what can you learn from someone beside you?',
    },
    es: {
      text: 'Feliz aquel que transmite lo que sabe y aprende de lo que enseña.',
      reflection: '¿Qué puedes compartir hoy y qué puedes aprender de quien está a tu lado?',
    },
  },
  74: {
    'en-us': {
      text: 'The course of life tangles everything. Life is like that: it heats up and cools down, tightens and loosens, calms and then stirs again. What it asks of us is courage.',
      reflection: 'Where is life asking you for a little more courage and less fear of crossing?',
    },
    es: {
      text: 'El correr de la vida lo envuelve todo. La vida es así: calienta y enfría, aprieta y luego afloja, sosiega y después inquieta. Lo que quiere de nosotros es coraje.',
      reflection: '¿Dónde te está pidiendo la vida un poco más de coraje y menos miedo a cruzar?',
    },
  },
  75: {
    'en-us': {
      text: 'Surrender, as I surrendered. Dive into what you do not know as I dived.',
      reflection: 'What unfamiliar territory sparks curiosity in you despite the uncertainty?',
    },
    es: {
      text: 'Ríndete, como yo me rendí. Sumérgete en lo que no conoces como yo me sumergí.',
      reflection: '¿Qué territorio nuevo despierta tu curiosidad a pesar de la incertidumbre?',
    },
  },
  76: {
    'en-us': {
      text: 'Each person knows how to love in their own way; the way matters little — what is essential is knowing how to love.',
      reflection: 'In what simple, sincere way can you show care today?',
    },
    es: {
      text: 'Cada cual sabe amar a su modo; el modo importa poco; lo esencial es saber amar.',
      reflection: '¿De qué manera sencilla y sincera puedes demostrar cariño hoy?',
    },
  },
  77: {
    'en-us': {
      text: 'Everything is worth doing if the soul is not small.',
      reflection: 'Which big dream deserves that you widen your horizon instead of shrinking your step?',
    },
    es: {
      text: 'Todo vale la pena si el alma no es pequeña.',
      reflection: '¿Qué gran sueño merece que amplíes el horizonte en vez de acortar el paso?',
    },
  },
  78: {
    'en-us': {
      text: 'The secret is not to chase butterflies; it is to tend the garden so they come to you.',
      reflection: 'What part of your own garden can you cultivate better today?',
    },
    es: {
      text: 'El secreto no es correr detrás de las mariposas, sino cuidar el jardín para que vengan hacia ti.',
      reflection: '¿Qué parte de tu propio jardín puedes cultivar mejor hoy?',
    },
  },
  79: {
    'en-us': {
      text: 'We must have hope — hope as an active verb: to rise, to seek, to build, and never give up.',
      reflection: 'How can you turn hope into concrete motion today?',
    },
    es: {
      text: 'Es necesario tener esperanza, pero esperanza activa: levantarse, buscar, construir y no rendirse.',
      reflection: '¿Cómo puedes transformar la esperanza en movimiento concreto hoy?',
    },
  },
  80: {
    'en-us': {
      text: 'Being happy for no reason is the most authentic form of happiness.',
      reflection: 'Do you allow yourself to feel joy today even before everything is settled?',
    },
    es: {
      text: 'Ser feliz sin motivo es la forma más auténtica de felicidad.',
      reflection: '¿Te permites sentir alegría hoy incluso antes de que todo esté resuelto?',
    },
  },
  81: {
    'en-us': {
      text: 'Joy does not come from the things we possess, but from the beauty we are able to see.',
      reflection: 'What beautiful detail of everyday life almost went unnoticed today?',
    },
    es: {
      text: 'La alegría no viene de las cosas que poseemos, sino de la belleza que somos capaces de ver.',
      reflection: '¿Qué hermoso detalle cotidiano casi pasó desapercibido hoy?',
    },
  },
  82: {
    'en-us': {
      text: 'Try to be a rainbow in someone else’s cloud.',
      reflection: 'What small gesture of yours could lighten someone’s day today?',
    },
    es: {
      text: 'Intenta ser un arcoíris en la nube de alguien.',
      reflection: '¿Qué pequeño gesto tuyo puede aliviar el día de alguien hoy?',
    },
  },
  83: {
    'en-us': {
      text: 'It always seems impossible until it is done.',
      reflection: 'Which goal feels distant today simply because the first real step is still waiting?',
    },
    es: {
      text: 'Siempre parece imposible hasta que se hace.',
      reflection: '¿Qué meta hoy parece lejana solo porque aún falta dar el primer paso real?',
    },
  },
  84: {
    'en-us': {
      text: 'The wound is the place where the light enters you.',
      reflection: 'Which painful past experience deepened your empathy and understanding?',
    },
    es: {
      text: 'La herida es el lugar por donde entra la luz en ti.',
      reflection: '¿Qué experiencia dolorosa del pasado amplió tu sensibilidad y comprensión?',
    },
  },
  85: {
    'en-us': {
      text: 'Work is love made visible.',
      reflection: 'What in your work today can carry a bit more devotion and purpose?',
    },
    es: {
      text: 'El trabajo es el amor hecho visible.',
      reflection: '¿Qué parte de tu trabajo hoy puede llevar más dedicación y propósito?',
    },
  },
  86: {
    'en-us': {
      text: 'Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.',
      reflection: 'What topic causes hesitation simply because you have not yet looked at it up close?',
    },
    es: {
      text: 'Nada en la vida debe ser temido, solo comprendido. Ahora es el momento de comprender más para temer menos.',
      reflection: '¿Qué tema hoy genera recelo simplemente porque aún no lo has estudiado de cerca?',
    },
  },
  87: {
    'en-us': {
      text: 'Faith is the bird that feels the light and sings when the dawn is still dark.',
      reflection: 'How can you keep hope alive even before the results become visible?',
    },
    es: {
      text: 'La fe es el pájaro que siente la luz y canta cuando el alba aún está oscura.',
      reflection: '¿Cómo mantener viva la esperanza incluso antes de ver llegar los resultados?',
    },
  },
  88: {
    'en-us': {
      text: 'What lies behind us and what lies before us are tiny matters compared to what lies within us.',
      reflection: 'Which inner quality of yours has already proven larger than any obstacle?',
    },
    es: {
      text: 'Lo que queda atrás y lo que está delante de nosotros son pequeñeces comparadas con lo que vive dentro de nosotros.',
      reflection: '¿Qué cualidad interior tuya ya demostró ser más grande que cualquier obstáculo?',
    },
  },
  89: {
    'en-us': {
      text: 'Go confidently in the direction of your dreams. Live the life you have imagined.',
      reflection: 'What simple choice today brings your routine closer to the life you genuinely want?',
    },
    es: {
      text: 'Avanza con confianza en la dirección de tus sueños. Vive la vida que has imaginado.',
      reflection: '¿Qué elección simple hoy acerca tu rutina a la vida que realmente deseas?',
    },
  },
  90: {
    'en-us': {
      text: 'Be the change that you wish to see in the world.',
      reflection: 'What attitude do you hope for in others that you can practice first today?',
    },
    es: {
      text: 'Sé el cambio que deseas ver en el mundo.',
      reflection: '¿Qué actitud esperas de los demás y puedes practicar tú primero hoy mismo?',
    },
  },
  // 91–98: Daniel Douglas Melo Gomes Neto (March 2020)
  91: {
    'en-us': {
      text: 'If thought moves mountains, dedication moves galaxies!',
      reflection: 'Where can steady dedication take you far beyond what you first imagined?',
    },
    es: {
      text: '¡Si el pensamiento mueve montañas, la dedicación mueve galaxias!',
      reflection: '¿Hasta dónde puede llevarte tu dedicación constante más allá de lo que imaginabas?',
    },
  },
  92: {
    'en-us': {
      text: 'We learn from defeat so that the next victory is even more thrilling.',
      reflection: 'Which past stumble prepared you to value what you are building today even more?',
    },
    es: {
      text: 'Aprendemos de la derrota para que la próxima victoria sea más emocionante.',
      reflection: '¿Qué tropiezo pasado te preparó para valorar aún más lo que construyes hoy?',
    },
  },
  93: {
    'en-us': {
      text: 'Dreaming is good — just watch out for airplanes.',
      reflection: 'How can you stay alert in the present without losing the courage to fly high?',
    },
    es: {
      text: 'Soñar es bueno, solo ten cuidado con los aviones.',
      reflection: '¿Cómo mantenerte atento en el presente sin perder el coraje de volar alto?',
    },
  },
  94: {
    'en-us': {
      text: 'The sky is not the limit: do not reduce, restrict, or shrink your knowledge — explore it all the way to the galaxies!',
      reflection: 'What curiosity did you set aside that you can start exploring again today without limits?',
    },
    es: {
      text: 'El cielo no es el límite: no reduzcas, restrinjas ni disminuyas tu conocimiento — ¡explóralo hasta las galaxias!',
      reflection: '¿Qué curiosidad dejaste a un lado y puedes volver a explorar hoy sin poner límites?',
    },
  },
  95: {
    'en-us': {
      text: 'Life is like a rope: sometimes it runs straight without trouble, sometimes it snaps too soon, sometimes it burns and gets stained, and many times it ties knots that time unties.',
      reflection: 'Which knot in your life right now asks for less panic and a little more time and patience?',
    },
    es: {
      text: 'La vida es como una cuerda: a veces sigue recta sin problemas, a veces se rompe demasiado pronto, a veces se quema y se mancha, y muchas veces hace nudos que el tiempo desata.',
      reflection: '¿Qué nudo de tu vida actual pide menos desesperación y un poco más de tiempo y paciencia?',
    },
  },
  96: {
    'en-us': {
      text: 'The relationship between knowledge and laziness is like a scale: if one tips down, the other rises.',
      reflection: 'Which side has your scale been leaning toward more this week?',
    },
    es: {
      text: 'La relación entre el conocimiento y la pereza es como una balanza: si uno baja, el otro sube.',
      reflection: '¿Hacia qué lado se ha inclinado más tu balanza esta semana?',
    },
  },
  97: {
    'en-us': {
      text: 'Thinking is like eating: too much makes you sick, and too little leaves you hungry.',
      reflection: 'Where do you need balance today — thinking a bit more before acting, or stopping overthinking?',
    },
    es: {
      text: 'Pensar es como comer: si exageras te hace daño y si falta pasas hambre.',
      reflection: '¿Dónde necesitas equilibrio hoy: pensar un poco más antes de actuar o dejar de pensar de más?',
    },
  },
  98: {
    'en-us': {
      text: 'Life works like a tree: fruits sprout, bloom, ripen, and fall in the end, making room for a new one.',
      reflection: 'Which cycle in your life has fulfilled its role to make space for what is sprouting now?',
    },
    es: {
      text: 'La vida funciona como un árbol: los frutos brotan, florecen, maduran y caen al final, dando lugar a uno nuevo.',
      reflection: '¿Qué ciclo ya cumplió su papel en tu vida para dar paso a lo que está brotando ahora?',
    },
  },
};
