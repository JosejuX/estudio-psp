// Datos completos del curso PSP (Temas 1 y 2, Actividades, syncro-methods.zip y los 5 vídeos de clase)

window.PSP_DATA = {
  videos: [
    {
      id: "1",
      file: "1.txt",
      title: "Vídeo 1: Procesos e Hilos (Visión General y Analogías)",
      author: "CodeClaro (Sergio Jiménez)",
      duration: "07:04",
      url: "https://www.youtube.com/watch?v=btKcl4INRFM",
      summary: "Explica con analogías visuales la diferencia entre Programa, Proceso e Hilo, el Quantum en la multitarea, la Condición de Carrera, Mutex vs Semáforo y el Interbloqueo (Deadlock).",
      highlights: [
        { time: "00:29", url: "https://www.youtube.com/watch?v=btKcl4INRFM&t=29s", topic: "Programa vs Proceso (Receta vs Chef)", detail: "El programa es el libro de recetas quieto en la estantería (disco). El proceso es el chef en acción con su propia cocina (espacio de memoria RAM totalmente aislado)." },
        { time: "00:53", url: "https://www.youtube.com/watch?v=btKcl4INRFM&t=53s", topic: "El truco de la Multitarea y el Quantum", detail: "Con un procesador no hace todo a la vez: salta de un proceso a otro usando una rodaja de tiempo minúscula llamada Quantum. Con paralelismo real (varios procesadores), 3 tareas de 4+3+5=12 pasan a tardar solo 5 (la tarea más larga)." },
        { time: "02:08", url: "https://www.youtube.com/watch?v=btKcl4INRFM&t=128s", topic: "Hilos (Las manos del chef / compañeros de piso)", detail: "Dentro de un proceso, los hilos son sus manos trabajando en la misma receta y compartiendo ingredientes (memoria compartida). Crearlos es superrápido, pero esa memoria compartida es un arma de doble filo." },
        { time: "03:07", url: "https://www.youtube.com/watch?v=btKcl4INRFM&t=187s", topic: "Condición de Carrera paso a paso (0 -> 1 en vez de 2)", detail: "Hilo A lee contador=0. Antes de guardar 1, el SO cambia de turno al Hilo B, que también lee 0. Hilo A guarda 1; luego Hilo B calcula 0+1 y sobrescribe 1. Se pierde un incremento." },
        { time: "04:48", url: "https://www.youtube.com/watch?v=btKcl4INRFM&t=288s", topic: "Mutex (Llave del baño) vs Semáforo (Parking)", detail: "Mutex (exclusión mutua) = única llave de un baño, binario (solo 1 entra). Semáforo = contador de plazas libres de un parking, permite que entren varios hilos hasta un límite N." },
        { time: "05:24", url: "https://www.youtube.com/watch?v=btKcl4INRFM&t=324s", topic: "Interbloqueo o Deadlock (Callejón sin salida)", detail: "Hilo 1 coge recurso A y espera B; Hilo 2 coge recurso B y espera A. Ninguno suelta el suyo y se quedan esperando para siempre." }
      ]
    },
    {
      id: "2",
      file: "2.txt",
      title: "Vídeo 2: Programación de Servicios y Procesos - Tema 2",
      author: "Aitor Ventura",
      duration: "09:25",
      url: "https://www.youtube.com/watch?v=hINg6mO0AVw",
      summary: "Repasa todo el PDF del Tema 2: utilidad de los hilos (servidor multicliente, chat con UI, cálculo de 500.000 números), prioridades, reparto cíclico vs bloques, condición de carrera, synchronized, bloqueo intrínseco, deadlock y ConcurrentHashMap.",
      highlights: [
        { time: "00:25", url: "https://www.youtube.com/watch?v=hINg6mO0AVw&t=25s", topic: "Por qué usamos hilos (Servidor, Cálculo y UI de Chat)", detail: "Un servidor crea un hilo por cliente para no bloquear al resto. En un chat, un hilo lleva la interfaz gráfica (UI) y otro recibe mensajes para que la ventana no se congele." },
        { time: "02:01", url: "https://www.youtube.com/watch?v=hINg6mO0AVw&t=121s", topic: "Prioridades (1, 5, 10): NO garantizan nada", detail: "MIN_PRIORITY=1, NORM_PRIORITY=5, MAX_PRIORITY=10. Poner prioridad 10 NO asegura que se ejecute antes ni más veces; es solo una petición al sistema operativo." },
        { time: "02:58", url: "https://www.youtube.com/watch?v=hINg6mO0AVw&t=178s", topic: "Reparto Cíclico vs Reparto por Bloques", detail: "Con N=10 y M=3 hilos: Cíclico pega saltos de M en M (Hilo 0: 0, 3, 6, 9). Por bloques divide en trozos contiguos (0..2, 3..5, 6..9)." },
        { time: "06:55", url: "https://www.youtube.com/watch?v=hINg6mO0AVw&t=415s", topic: "Bloqueo Intrínseco (synchronized parcial)", detail: "Si no se usan variables compartidas en todo el método, no hace falta bloquear el método entero: usamos synchronized(objeto) solo en el trozo de código crítico." },
        { time: "07:25", url: "https://www.youtube.com/watch?v=hINg6mO0AVw&t=445s", topic: "Deadlock en CuentaBancaria y ConcurrentHashMap", detail: "Cuenta A transfiere a B mientras B transfiere a A (bloquean this y esperan destino). ConcurrentHashMap es igual que HashMap pero thread-safe (sincroniza internamente)." }
      ]
    },
    {
      id: "3",
      file: "3.txt",
      title: "Vídeo 3: Clase Presencial - Condición de Carrera e Interbloqueo",
      author: "CodeClaro (Sergio Jiménez)",
      duration: "16:46",
      url: "https://www.youtube.com/watch?v=bs9CPWKw5sk",
      summary: "Explicación en pizarra de cómo el hilo main lanza hilo1 e hilo2 en líneas contiguas, por qué el pensamiento secuencial nos engaña al ver cuenta++, cómo actúa synchronized en rendimiento y cómo el bloqueo cruzado (A->B y B->A) congela el join() del main para siempre.",
      highlights: [
        { time: "01:41", url: "https://www.youtube.com/watch?v=bs9CPWKw5sk&t=101s", topic: "Por qué cuenta++ falla aunque el código 'se vea bien escrito'", detail: "Estamos acostumbrados a pensar de forma secuencial, pero tras hilo1.start() e hilo2.start() ambos corren a la vez y leen cuenta=0 antes de que el otro escriba 1." },
        { time: "05:18", url: "https://www.youtube.com/watch?v=bs9CPWKw5sk&t=318s", topic: "¿Qué pasa si el main termina sin join()?", detail: "Si el hilo principal (main) termina antes sin hacer join(), los hilos hijos mueren o el programa imprime un resultado incompleto." },
        { time: "06:48", url: "https://www.youtube.com/watch?v=bs9CPWKw5sk&t=408s", topic: "Efecto de synchronized en el rendimiento (performance)", detail: "Al poner synchronized obligas a que los hilos entren de uno en uno: esa parte deja de ejecutarse en paralelo y pasa a ser secuencial." },
        { time: "08:50", url: "https://www.youtube.com/watch?v=bs9CPWKw5sk&t=530s", topic: "Patrón del Interbloqueo: Reserva Cruzada (A->B vs B->A)", detail: "Hilo 1 bloquea A e intenta B; Hilo 2 bloquea B e intenta A. Si el main tiene puesto join(), el programa se queda colgado 'forever and ever'. Regla de oro: nunca reservar recursos de forma cruzada." }
      ]
    },
    {
      id: "4",
      file: "4.txt",
      title: "Vídeo 4: Tutoría Repaso Examen 1ª Evaluación (¡IMPRESCINDIBLE!)",
      author: "CodeClaro (Sergio Jiménez)",
      duration: "1h 32m (5586s)",
      url: "https://www.youtube.com/watch?v=KORaupPiQDc",
      summary: "La tutoría completa donde el profesor explica exactamente cómo es el examen a papel, qué preguntas teóricas suelen caer y escribe en la pizarra la arquitectura de 3 piezas (Counter, TaskCount implements Runnable, Main) y las 3 formas de sincronizar.",
      highlights: [
        { time: "01:25", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=85s", topic: "Formato del Examen: Escrito a papel, Teoría + Código", detail: "'El examen es escrito a papel. Tiene algunas preguntillas de teoría y preguntas de escribir código basadas en los ejercicios. Y el peso, obviamente, está en el código.'" },
        { time: "10:30", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=630s", topic: "Pregunta de examen: Quantum muy pequeño vs muy grande", detail: "El cambio de contexto son 'las paredes gordas' que cuestan tiempo. Quantum muy pequeño = demasiados cambios de contexto, la franja de trabajo útil se queda minúscula. Quantum muy grande = si el proceso acaba antes, queda un hueco con la CPU ociosa sin hacer nada." },
        { time: "19:18", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=1158s", topic: "Pregunta de examen: Prioridad vs Round Robin e Inanición", detail: "'No sería la primera vez que cae en el examen: Dime la diferencia entre prioridad y Round Robin'. En prioridad, si siempre entran procesos prioritarios, los de baja prioridad mueren por inanición (starvation). Round Robin reparte circularmente por turnos." },
        { time: "21:15", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=1275s", topic: "Runtime.exec() y lo que NO penaliza (BufferedReader)", detail: "Fallo típico: poner comandos de Linux ('ls') ejecutando en Windows ('notepad.exe' o 'cmd /c dir'). También aclara que BufferedReader/Writer es de Acceso a Datos y no penaliza si no está perfecto." },
        { time: "42:22", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=2542s", topic: "Cómo redactar 'Condición de Carrera' en el examen", detail: "Hay que mencionar: 1) Memoria compartida del proceso, 2) Los 3 pasos de incrementar (leer en memoria, incrementar y guardar/escribir), 3) Que colisionan leyendo el valor antiguo antes de que el otro escriba." },
        { time: "47:30", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=2850s", topic: "implements Runnable crea una TAREA, no un hilo", detail: "Runnable es una interfaz funcional con un solo método: void run(). Define lo que un hilo puede hacer. Luego en main pasas esa tarea a new Thread(task)." },
        { time: "60:12", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=3612s", topic: "El Código Base de 3 Piezas en Pizarra (Counter + TaskCount + Main)", detail: "1) Clase Counter (private int count; public void increment() { count++; }), 2) Clase TaskCount implements Runnable (recibe Counter por constructor y llama a this.counter.increment() en run()), 3) Main (crea UN SOLO Counter compartido, se lo pasa a la tarea y lanza los Thread)." },
        { time: "73:22", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=4402s", topic: "El Patrón Decorador: int vs Integer vs AtomicInteger", detail: "int es primitivo (no tiene métodos). Integer y AtomicInteger son decoradores que envuelven al int y le añaden métodos. AtomicInteger añade operaciones atómicas (indivisibles, como transacciones en BD) que sincronizan solas." },
        { time: "84:35", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=5075s", topic: "Por qué synchronized en todo el método aumenta el riesgo de Deadlock", detail: "Si Hilo 1 entra en método synchronized A() (que llama a B) e Hilo 2 entra en método synchronized B() (que llama a A), se produce deadlock. Con Lock puedes hacer cierres parciales solo de la línea crítica." },
        { time: "90:00", url: "https://www.youtube.com/watch?v=KORaupPiQDc&t=5400s", topic: "Consejo final del profesor: Practicar con hoja en blanco", detail: "'No practiquéis solo con IntelliJ. Que el código te cuadre al leerlo no es lo mismo que enfrentarte a la hoja en blanco y sacarlo de tu cabeza. No memoricéis código: entended qué piezas necesitáis y dejad hueco si hace falta.'" }
      ]
    },
    {
      id: "5",
      file: "5.txt",
      title: "Vídeo 5: Métodos de Sincronización: Encapsulación, Synchronized parcial y ReentrantLock",
      author: "CodeClaro (Sergio Jiménez)",
      duration: "15:45",
      url: "https://www.youtube.com/watch?v=JUHdaYMajkI",
      summary: "Clase práctica en pizarra donde compara las formas de proteger un contador compartido: encapsulación con atributo private + método public synchronized, bloqueo parcial con Object lock = new Object(), y ReentrantLock con try / finally.",
      highlights: [
        { time: "00:25", url: "https://www.youtube.com/watch?v=JUHdaYMajkI&t=25s", topic: "1ª Forma: Encapsulación + Método synchronized", detail: "El atributo cuenta SIEMPRE debe ser private. Si fuera público, cualquiera desde main lo modifica directo y provoca condiciones de carrera. Damos acceso solo mediante public synchronized Integer increment()." },
        { time: "07:03", url: "https://www.youtube.com/watch?v=JUHdaYMajkI&t=423s", topic: "El problema de sincronizar un método de 800 líneas", detail: "Si antes de cuenta++ tienes un acceso a BD y pintar 4 objetos en el front que tarda 5 minutos, poner synchronized en la cabecera del método obliga al segundo hilo a esperar 5 minutos innecesariamente." },
        { time: "08:50", url: "https://www.youtube.com/watch?v=JUHdaYMajkI&t=530s", topic: "2ª Forma: Bloqueo parcial con Object lock = new Object()", detail: "Creamos un atributo private Object lock = new Object(); (porque todo en Java hereda de Object y sirve como referencia en memoria) y hacemos synchronized(lock) { cuenta++; }." },
        { time: "11:30", url: "https://www.youtube.com/watch?v=JUHdaYMajkI&t=690s", topic: "3ª Forma: ReentrantLock con try { lock.lock(); ... } finally { lock.unlock(); }", detail: "Con private ReentrantLock lock = new ReentrantLock(); tú decides exactamente cuándo abrir y cerrar. Es OBLIGATORIO liberar con lock.unlock() en un bloque finally para que, si ocurre un error, el candado se suelte siempre y el programa no quede bloqueado en starvation para siempre." }
      ]
    }
  ],

  schedulingTables: {
    supuesto1: {
      title: "Actividad 1.1 - Supuesto 1 (Todos llegan en t = 0, Quantum = 1)",
      processes: [
        { name: "A", arrival: 0, burst: 5 },
        { name: "B", arrival: 0, burst: 4 },
        { name: "C", arrival: 0, burst: 3 },
        { name: "D", arrival: 0, burst: 3 }
      ],
      cases: [
        {
          id: "s1_a",
          label: "a) Sin multitarea y con 1 procesador (Secuencial FIFO)",
          explanation: "Sin multitarea, un proceso no suelta la CPU hasta terminar por completo: primero A (5u), luego B (4u), luego C (3u) y por último D (3u). Tiempo total = 5 + 4 + 3 + 3 = 15 unidades.",
          cpus: [
            ["A","A","A","A","A","B","B","B","B","C","C","C","D","D","D"]
          ]
        },
        {
          id: "s1_b",
          label: "b) Con multitarea (Round Robin, Quantum = 1) y 1 procesador",
          explanation: "Con quantum 1, la CPU alterna circularmente A -> B -> C -> D en cada unidad de tiempo. C y D terminan tras su 3ª vuelta, B tras la 4ª y A usa los últimos tiempos. Tiempo total = 15 unidades, pero todos avanzan desde el principio.",
          cpus: [
            ["A","B","C","D","A","B","C","D","A","B","C","D","A","B","A"]
          ]
        },
        {
          id: "s1_c",
          label: "c) Con multitarea y 2 procesadores (Quantum = 1)",
          explanation: "En cada instante hay 2 CPUs trabajando en paralelo (2 unidades de trabajo por tick). En t=1 entran A y B; en t=2 entran C y D; y van rotando. Tiempo total = 8 unidades.",
          cpus: [
            ["A","C","A","C","A","C","A","A"],
            ["B","D","B","D","B","D","B","-"]
          ]
        },
        {
          id: "s1_d",
          label: "d) Con multitarea y 4 procesadores",
          explanation: "Hay 4 procesos y 4 procesadores: cada proceso tiene un core dedicado en paralelo real. El tiempo total es el del proceso más largo (A = 5 unidades).",
          cpus: [
            ["A","A","A","A","A"],
            ["B","B","B","B","-"],
            ["C","C","C","-","-"],
            ["D","D","D","-","-"]
          ]
        }
      ]
    },
    supuesto2: {
      title: "Actividad 1.1 - Supuesto 2 (Llegadas escalonadas, Quantum = 1, proceso nuevo tiene prioridad)",
      processes: [
        { name: "A", arrival: 0, burst: 5 },
        { name: "B", arrival: 3, burst: 4 },
        { name: "C", arrival: 4, burst: 3 },
        { name: "D", arrival: 6, burst: 3 }
      ],
      cases: [
        {
          id: "s2_a",
          label: "a) Sin multitarea y con 1 procesador",
          explanation: "En t=0 solo está A y, al no haber multitarea, no se puede interrumpir hasta que acaba sus 5 unidades (t=1..5). Luego se ejecutan B (t=6..9), C (t=10..12) y D (t=13..15).",
          cpus: [
            ["A","A","A","A","A","B","B","B","B","C","C","C","D","D","D"]
          ]
        },
        {
          id: "s2_b",
          label: "b) Con multitarea y 1 procesador (El recién llegado tiene prioridad)",
          explanation: "t=1..3: solo está A (le quedan 2). En t=3 llega B (ejecuta en t=4, le quedan 3). En t=4 llega C (ejecuta en t=5, le quedan 2). En t=6 rotan (A, le queda 1). En t=6 llega D (ejecuta en t=7, le quedan 2) y continúan rotando circularmente hasta t=15.",
          cpus: [
            ["A","A","A","B","C","A","D","B","C","A","D","B","C","D","B"]
          ]
        },
        {
          id: "s2_c",
          label: "c) Con multitarea y 4 procesadores",
          explanation: "Como hay 4 CPUs y a lo sumo 4 procesos, cada proceso entra inmediatamente en su propio procesador en el instante en que llega: A (t=1..5), B llega en 3 (t=4..7), C llega en 4 (t=5..7), D llega en 6 (t=7..9). Todos terminan en t=9.",
          cpus: [
            ["A","A","A","A","A","-","-","-","-"],
            ["-","-","-","B","B","B","B","-","-"],
            ["-","-","-","-","C","C","C","-","-"],
            ["-","-","-","-","-","-","D","D","D"]
          ]
        }
      ]
    }
  },

  codeReviews: [
    {
      id: "cr1",
      title: "1. El falso multihilo: llamar a .run() en vez de .start()",
      category: "Hilos Básicos",
      difficulty: "Muy Frecuente en Examen",
      context: "El alumno quiere lanzar 2 hilos en paralelo para contar, pero al ejecutarlo siempre sale todo el hilo 1 primero y luego el hilo 2.",
      code: [
        "class MiTarea implements Runnable {",
        "    public void run() {",
        "        for (int i = 1; i <= 3; i++) {",
        "            System.out.println(Thread.currentThread().getName() + \": \" + i);",
        "        }",
        "    }",
        "}",
        "public class Main {",
        "    public static void main(String[] args) {",
        "        Thread t1 = new Thread(new MiTarea());",
        "        Thread t2 = new Thread(new MiTarea());",
        "        t1.run();",
        "        t2.run();",
        "    }",
        "}"
      ],
      bugLines: [12, 13],
      symptom: "No se crea ningún hilo nuevo en el sistema operativo. Se ejecuta secuencialmente dentro del hilo 'main' (imprime 'main: 1, main: 2...').",
      explanation: "Llamar a t1.run() invoca el método como una función normal dentro del hilo actual (main). Para que la JVM registre un nuevo hilo de ejecución y llame a run() en paralelo, es obligatorio llamar a t1.start() y t2.start().",
      fixedCode: `Thread t1 = new Thread(new MiTarea());
Thread t2 = new Thread(new MiTarea());
t1.start(); // Inicia un nuevo hilo de ejecución
t2.start();`
    },
    {
      id: "cr2",
      title: "2. El join() dentro del mismo bucle for que start()",
      category: "Hilos y join()",
      difficulty: "Trampa Clásica",
      context: "Se pide lanzar 10 hilos en paralelo y esperar a que todos terminen antes de imprimir la cuenta final.",
      code: [
        "public static void main(String[] args) throws InterruptedException {",
        "    Contador c = new Contador();",
        "    Thread[] hilos = new Thread[10];",
        "    for (int i = 0; i < 10; i++) {",
        "        hilos[i] = new Thread(new Task(c));",
        "        hilos[i].start();",
        "        hilos[i].join();",
        "    }",
        "    System.out.println(\"Total: \" + c.getCuenta());",
        "}"
      ],
      bugLines: [7],
      symptom: "El programa funciona sin dar excepción, pero los 10 hilos NO se ejecutan en paralelo: el hilo 0 arranca, el main se bloquea en join() hasta que el hilo 0 acaba por completo, y solo entonces crea y arranca el hilo 1.",
      explanation: "Si haces hilos[i].join() dentro del mismo bucle donde haces start(), secuencias toda la ejecución (tienes 1 solo hilo trabajando a la vez). Debes hacer un primer bucle for para lanzar todos los .start(), y un SEGUNDO bucle for separado para hacer todos los .join().",
      fixedCode: `for (int i = 0; i < 10; i++) {
    hilos[i] = new Thread(new Task(c));
    hilos[i].start(); // 1º Arrancamos TODOS en paralelo
}
for (Thread h : hilos) {
    h.join(); // 2º Esperamos a que todos terminen
}`
    },
    {
      id: "cr3",
      title: "3. Olvidar el join() en main antes de imprimir el resultado",
      category: "Hilos y join()",
      difficulty: "Muy Frecuente en Examen",
      context: "Varios hilos incrementan un contador sincronizado 100.000 veces, pero el main imprime 0 o un número muy bajo.",
      code: [
        "public static void main(String[] args) {",
        "    Contador c = new Contador();",
        "    Thread h1 = new Thread(new Task(c, 50000));",
        "    Thread h2 = new Thread(new Task(c, 50000));",
        "    h1.start();",
        "    h2.start();",
        "    System.out.println(\"Cuenta final: \" + c.getCuenta());",
        "}"
      ],
      bugLines: [7],
      symptom: "El hilo principal (main) llega al System.out.println inmediatamente después de arrancar h1 y h2, cuando los hilos secundarios apenas han empezado a contar.",
      explanation: "Como explicó el profesor en el Vídeo 3 [05:18], el hilo main sigue su ejecución sin esperar a nadie a menos que pongas h1.join() y h2.join() (envueltos en try/catch InterruptedException) antes de leer el resultado.",
      fixedCode: `h1.start();
h2.start();
try {
    h1.join();
    h2.join();
} catch (InterruptedException e) {
    e.printStackTrace();
}
System.out.println("Cuenta final: " + c.getCuenta());`
    },
    {
      id: "cr4",
      title: "4. Instanciar new Contador() dentro de cada tarea en vez de compartirlo",
      category: "Memoria Compartida",
      difficulty: "Fallo Conceptual Grave",
      context: "El profesor recalca en el Vídeo 4 [66:15]: 'En el main hemos creado UN ÚNICO Counter y se lo pasamos por constructor a la tarea'. Mira qué hizo este alumno:",
      code: [
        "class TaskCount implements Runnable {",
        "    private Counter counter;",
        "    public TaskCount() {",
        "        this.counter = new Counter();",
        "    }",
        "    @Override",
        "    public void run() {",
        "        for (int i = 0; i < 1000; i++) {",
        "            counter.increment();",
        "        }",
        "    }",
        "}"
      ],
      bugLines: [3, 4],
      symptom: "Cada tarea crea su propio objeto Counter independiente en memoria. No hay recurso compartido entre hilos ni se suma una cuenta global.",
      explanation: "Para que varios hilos trabajen sobre el mismo recurso en la memoria compartida del proceso, la instancia de Counter debe crearse UNA SOLA VEZ en main y pasarse como parámetro al constructor: public TaskCount(Counter counter) { this.counter = counter; }.",
      fixedCode: `class TaskCount implements Runnable {
    private final Counter counter;
    public TaskCount(Counter counter) { // Recibe la instancia compartida
        this.counter = counter;
    }
    @Override
    public void run() {
        for (int i = 0; i < 1000; i++) {
            counter.increment();
        }
    }
}`
    },
    {
      id: "cr5",
      title: "5. Condición de Carrera + Ruptura de encapsulación en Contador",
      category: "Sincronización (Vídeos 3, 4 y 5)",
      difficulty: "Pregunta Estrella de Examen",
      context: "Dos hilos incrementan cuenta 100.000 veces cada uno. El resultado esperado es 200.000, pero cada vez que se ejecuta da un número distinto (ej. 143.820).",
      code: [
        "class Contador {",
        "    public int cuenta = 0;",
        "    public void incrementa() {",
        "        cuenta++;",
        "    }",
        "}",
        "class Tarea implements Runnable {",
        "    private Contador c;",
        "    public Tarea(Contador c) { this.c = c; }",
        "    public void run() {",
        "        for (int i = 0; i < 100000; i++) {",
        "            c.cuenta++;",
        "        }",
        "    }",
        "}"
      ],
      bugLines: [2, 3, 4, 12],
      symptom: "Condición de carrera (Race Condition): se pierden miles de incrementos porque ambos hilos leen el mismo valor de 'cuenta' en memoria antes de que el otro escriba el incremento.",
      explanation: "Como explica el profesor en el Vídeo 5 [02:20], hay dos errores: 1) 'public int cuenta' rompe la encapsulación permitiendo que Tarea haga 'c.cuenta++' directamente sin control; debe ser 'private int cuenta'. 2) El método incrementa() accede a la sección crítica sin sincronización; debe ser 'public synchronized void incrementa()' (o usar Lock / AtomicInteger) y Tarea debe llamar a 'c.incrementa()'.",
      fixedCode: `class Contador {
    private int cuenta = 0; // 1. Encapsulado (private)
    public synchronized void incrementa() { // 2. Exclusión mutua
        cuenta++;
    }
    public synchronized int getCuenta() {
        return cuenta;
    }
}
// Y en Tarea.run(): c.incrementa();`
    },
    {
      id: "cr6",
      title: "6. Condición de Carrera en Tienda.comprarProducto (Actividad 2.5)",
      category: "Sincronización (Actividad 2.5)",
      difficulty: "Muy Frecuente en Examen",
      context: "Hay 10 unidades de stock. El Cliente 1 pide 6 unidades y el Cliente 2 pide 8 unidades al mismo tiempo. ¡Ambos logran comprar y el stock queda en -4!",
      code: [
        "class Tienda {",
        "    private int stock = 10;",
        "    public void comprarProducto(String cliente, int cantidad) {",
        "        if (cantidad <= stock) {",
        "            System.out.println(cliente + \" compró \" + cantidad);",
        "            stock -= cantidad;",
        "            System.out.println(\"Stock disponible: \" + stock);",
        "        } else {",
        "            System.out.println(\"No hay suficiente stock para \" + cliente);",
        "        }",
        "    }",
        "}"
      ],
      bugLines: [3, 4, 6],
      symptom: "El Cliente 1 comprueba (6 <= 10 -> true) y entra al if. Antes de que reste 'stock -= 6', el Cliente 2 comprueba (8 <= 10 -> true) y también entra al if. Ambos restan y el stock queda en -4.",
      explanation: "El patrón 'comprobar y luego actuar' (check-then-act: if (cantidad <= stock) { stock -= cantidad; }) es una sección crítica indivisible. Si no declaras el método como 'public synchronized void comprarProducto(...)' (o envuelves el if-else en un bloque synchronized), dos hilos pueden superar el if simultáneamente.",
      fixedCode: `class Tienda {
    private int stock = 10;
    public synchronized void comprarProducto(String cliente, int cantidad) {
        if (cantidad <= stock) {
            stock -= cantidad;
            System.out.println(cliente + " compró " + cantidad + " productos.");
            System.out.println("Stock disponible: " + stock);
        } else {
            System.out.println(cliente + " intentó comprar " + cantidad + ", pero no hay suficiente stock.");
        }
    }
}`
    },
    {
      id: "cr7",
      title: "7. Sincronización excesiva de método pesado (Vídeo 5 [07:03])",
      category: "Rendimiento y Bloqueo Parcial",
      difficulty: "Pregunta de Vídeo 5",
      context: "El método procesa una consulta pesada a BD, renderiza datos y al final incrementa un contador de visitas.",
      code: [
        "public class ServicioWeb {",
        "    private int visitas = 0;",
        "    public synchronized void atenderPeticion(Usuario u) {",
        "        consultarBaseDeDatosPesada(u); // Tarda 3 segundos",
        "        generarInformePDF(u);          // Tarda 2 segundos",
        "        visitas++;                     // Tarda 1 nanosegundo",
        "    }",
        "}"
      ],
      bugLines: [3],
      symptom: "Aunque hay 100 hilos para atender a 100 usuarios, los usuarios van de uno en uno esperando 5 segundos cada uno porque todo el método es synchronized.",
      explanation: "Como explica el profesor en el Vídeo 5 [07:35], 'si pones synchronized en la cabecera del método, bloqueas las 800 líneas pesadas cuando el único problema de condición de carrera está en visitas++'. Solución: usar un bloqueo intrínseco parcial synchronized(lock) o ReentrantLock solo alrededor de visitas++.",
      fixedCode: `public class ServicioWeb {
    private int visitas = 0;
    private final Object lock = new Object();

    public void atenderPeticion(Usuario u) {
        consultarBaseDeDatosPesada(u); // Se ejecuta en paralelo
        generarInformePDF(u);          // Se ejecuta en paralelo
        synchronized (lock) {          // Solo bloqueamos la sección crítica
            visitas++;
        }
    }
}`
    },
    {
      id: "cr8",
      title: "8. El candado fantasma: new Object() dentro del método",
      category: "Bloqueo Intrínseco",
      difficulty: "Trampa de Code Review",
      context: "El alumno intentó aplicar la explicación del Vídeo 5 sobre synchronized(lock) con new Object(), pero sigue habiendo condición de carrera.",
      code: [
        "class Contador {",
        "    private int cuenta = 0;",
        "    public void incrementar() {",
        "        Object lock = new Object();",
        "        synchronized (lock) {",
        "            cuenta++;",
        "        }",
        "    }",
        "}"
      ],
      bugLines: [4, 5],
      symptom: "La condición de carrera ocurre exactamente igual que si no hubiera synchronized.",
      explanation: "Al declarar 'Object lock = new Object();' como variable LOCAL dentro de incrementar(), cada hilo que entra al método crea su propio objeto lock distinto en memoria. Para que el candado bloquee a los demás hilos, TODOS deben mirar la MISMA referencia en memoria: 'private final Object lock = new Object();' debe ser un atributo de la clase Contador.",
      fixedCode: `class Contador {
    private int cuenta = 0;
    private final Object lock = new Object(); // Atributo compartido de la instancia

    public void incrementar() {
        synchronized (lock) {
            cuenta++;
        }
    }
}`
    },
    {
      id: "cr9",
      title: "9. ReentrantLock sin bloque finally (Riesgo de bloqueo eterno)",
      category: "ReentrantLock (Vídeo 5 [13:00])",
      difficulty: "Importante en Examen",
      context: "El profesor lo advirtió específicamente en el Vídeo 5 [13:02]: ¿qué pasa si ocurre un error antes de llegar a unlock()?",
      code: [
        "class GestorStock {",
        "    private int stock = 100;",
        "    private final ReentrantLock lock = new ReentrantLock();",
        "    public void descontar(int n) {",
        "        lock.lock();",
        "        if (n <= 0) {",
        "            throw new IllegalArgumentException(\"Cantidad inválida\");",
        "        }",
        "        stock -= n;",
        "        lock.unlock();",
        "    }",
        "}"
      ],
      bugLines: [5, 6, 7, 10],
      symptom: "Si un hilo pasa n = -1, se lanza la excepción en la línea 7 y nunca se ejecuta la línea 10 (lock.unlock()). El candado queda cerrado para siempre y todos los demás hilos se quedan congelados (starvation/deadlock).",
      explanation: "Cuando usas ReentrantLock, el desbloqueo es manual. Como explicó el profesor en el Vídeo 5 [13:20], SIEMPRE debes usar try { ... } finally { lock.unlock(); } porque el bloque finally se ejecuta siempre pase lo que pase.",
      fixedCode: `public void descontar(int n) {
    lock.lock();
    try {
        if (n <= 0) {
            throw new IllegalArgumentException("Cantidad inválida");
        }
        stock -= n;
    } finally {
        lock.unlock(); // Se ejecuta SIEMPRE, incluso si salta excepción
    }
}`
    },
    {
      id: "cr10",
      title: "10. Interbloqueo (Deadlock) por reserva cruzada de recursos A y B",
      category: "Interbloqueo / Deadlock (Vídeos 2, 3 y 4)",
      difficulty: "Pregunta Estrella de Examen",
      context: "Dos cuentas bancarias se transfieren dinero mutuamente al mismo tiempo: hilo 1 transfiere de cuentaA a cuentaB, e hilo 2 transfiere de cuentaB a cuentaA.",
      code: [
        "public class CuentaBancaria {",
        "    private int saldo;",
        "    private int numeroCuenta;",
        "    public void transferir(CuentaBancaria destino, int cantidad) {",
        "        synchronized (this) {",
        "            synchronized (destino) {",
        "                if (this.saldo >= cantidad) {",
        "                    this.saldo -= cantidad;",
        "                    destino.saldo += cantidad;",
        "                }",
        "            }",
        "        }",
        "    }",
        "}"
      ],
      bugLines: [5, 6],
      symptom: "El programa se queda colgado para siempre (Deadlock / Interbloqueo). Ninguna de las dos transferencias termina.",
      explanation: "Reserva cruzada (Vídeo 3 [11:10] y Tema 2 pág. 27): El Hilo 1 ejecuta cuentaA.transferir(cuentaB) -> bloquea cuentaA (this) y espera cuentaB (destino). Al mismo tiempo, el Hilo 2 ejecuta cuentaB.transferir(cuentaA) -> bloquea cuentaB (this) y espera cuentaA (destino). Solución: ordenar siempre los bloqueos por numeroCuenta (bloquear primero la cuenta con menor número y luego la de mayor número).",
      fixedCode: `public void transferir(CuentaBancaria destino, int cantidad) {
    CuentaBancaria primera = (this.numeroCuenta < destino.numeroCuenta) ? this : destino;
    CuentaBancaria segunda = (this.numeroCuenta < destino.numeroCuenta) ? destino : this;

    synchronized (primera) {
        synchronized (segunda) {
            if (this.saldo >= cantidad) {
                this.saldo -= cantidad;
                destino.saldo += cantidad;
            }
        }
    }
}`
    },
    {
      id: "cr11",
      title: "11. Deadlock entre métodos synchronized que se llaman entre sí (Vídeo 4 [84:35])",
      category: "Interbloqueo / Deadlock",
      difficulty: "Explicado en Pizarra Vídeo 4",
      context: "El profesor dibujó este caso exacto en los últimos minutos de la tutoría (minuto 84:35) para demostrar el peligro de sincronizar métodos enteros.",
      code: [
        "class RecursoA {",
        "    public synchronized void metodoA(RecursoB b) {",
        "        System.out.println(\"Hilo en A intentando llamar a B...\");",
        "        b.metodoB(this);",
        "    }",
        "}",
        "class RecursoB {",
        "    public synchronized void metodoB(RecursoA a) {",
        "        System.out.println(\"Hilo en B intentando llamar a A...\");",
        "        a.metodoA(this);",
        "    }",
        "}"
      ],
      bugLines: [2, 4, 8, 10],
      symptom: "Si el Hilo 1 llama a objA.metodoA(objB) a la vez que el Hilo 2 llama a objB.metodoB(objA), ambos imprimen su mensaje y el programa se congela eternamente.",
      explanation: "En Java, un método 'synchronized' adquiere el bloqueo intrínseco de todo el objeto ('this'). Hilo 1 tiene bloqueado objA y necesita entrar en objB.metodoB() (bloqueado por Hilo 2). Hilo 2 tiene bloqueado objB y necesita entrar en objA.metodoA() (bloqueado por Hilo 1). Como dijo el profesor: 'Si cierro solo la parte crítica con un Lock parcial en vez de todo el método, evito que la llamada cruzada quede atrapada'.",
      fixedCode: `// Solución: No mantener el bloqueo durante la llamada externa (cierre parcial)
class RecursoA {
    private final ReentrantLock lock = new ReentrantLock();
    public void metodoA(RecursoB b) {
        lock.lock();
        try {
            System.out.println("Trabajo crítico en A terminado");
        } finally {
            lock.unlock(); // Soltamos A ANTES de llamar a B
        }
        b.accionSegura();
    }
}`
    },
    {
      id: "cr12",
      title: "12. Usar AtomicInteger pero romper la atomicidad con get() y set()",
      category: "AtomicInteger (Vídeo 4 y syncro-methods)",
      difficulty: "Trampa de Examen",
      context: "El alumno cambió int por AtomicInteger como explicó el profesor, pero escribió así el método incrementar:",
      code: [
        "import java.util.concurrent.atomic.AtomicInteger;",
        "class Counter {",
        "    private AtomicInteger count = new AtomicInteger(0);",
        "    public void increment() {",
        "        int actual = count.get();",
        "        count.set(actual + 1);",
        "    }",
        "}"
      ],
      bugLines: [5, 6],
      symptom: "Sigue habiendo condición de carrera exactamente igual que con un int normal.",
      explanation: "Aunque count sea AtomicInteger, si primero lees el valor en una instrucción (count.get()) y luego escribes en otra instrucción separada (count.set(actual + 1)), otro hilo puede meterse en medio entre el get() y el set(). Debes usar la operación atómica todo-en-uno del decorador: count.incrementAndGet().",
      fixedCode: `class Counter {
    private AtomicInteger count = new AtomicInteger(0);
    public void increment() {
        count.incrementAndGet(); // Operación atómica indivisible
    }
    public int getCount() {
        return count.get();
    }
}`
    },
    {
      id: "cr13",
      title: "13. Reparto por bloques que pierde elementos cuando N no es divisible entre M",
      category: "Reparto de Carga (Actividad 2.4)",
      difficulty: "Nota explícita del PDF 2.4",
      context: "En la Actividad 2.4 el usuario introduce N = 11 trabajos y M = 3 hilos. Mira cómo calculó el alumno los bloques:",
      code: [
        "int N = 11; // Total de trabajo (índices 0 al 10)",
        "int M = 3;  // Número de hilos",
        "int tamBloque = N / M; // 11 / 3 = 3 en división entera",
        "for (int id = 0; id < M; id++) {",
        "    int inicio = id * tamBloque;",
        "    int fin = inicio + tamBloque;",
        "    new Thread(new TareaBloque(id, inicio, fin)).start();",
        "}"
      ],
      bugLines: [6],
      symptom: "Hilo 0 procesa [0, 1, 2], Hilo 1 procesa [3, 4, 5], Hilo 2 procesa [6, 7, 8]. ¡Los números 9 y 10 NUNCA se procesan!",
      explanation: "Como 11 / 3 da 3 en división entera (sobran 2 elementos: 11 % 3 = 2), si pones 'fin = inicio + tamBloque' para todos los hilos, el último hilo termina en 9 (excluido) en vez de llegar hasta N (11). La forma más limpia en un examen a papel es: int fin = (id == M - 1) ? N : inicio + tamBloque; (el último hilo asume el resto hasta N).",
      fixedCode: `int tamBloque = N / M;
for (int id = 0; id < M; id++) {
    int inicio = id * tamBloque;
    int fin = (id == M - 1) ? N : inicio + tamBloque; // El último hilo llega hasta N
    new Thread(new TareaBloque(id, inicio, fin)).start();
}`
    },
    {
      id: "cr14",
      title: "14. Errores en creación de procesos con Runtime (Actividad 1.2 y Vídeo 4 [20:45])",
      category: "Multiproceso (Tema 1)",
      difficulty: "Básico Tema 1",
      context: "El alumno quiere listar los archivos en un ordenador con Windows usando la clase Runtime y esperar a que termine.",
      code: [
        "public class ListarArchivos {",
        "    public static void main(String[] args) {",
        "        Runtime rt = new Runtime();",
        "        Process p = rt.exec(\"ls -la\");",
        "        int codigo = p.join();",
        "    }",
        "}"
      ],
      bugLines: [3, 4, 5],
      symptom: "No compila en las líneas 3 y 5, y además fallaría en tiempo de ejecución en Windows en la línea 4.",
      explanation: "Tiene 3 fallos de examen: 1) No se puede hacer 'new Runtime()' porque Runtime es un Singleton; se obtiene con 'Runtime.getRuntime()'. 2) Como avisó el profesor en el Vídeo 4 [21:20], 'ls -la' es de Linux; en Windows hay que ejecutar 'cmd /c dir' (o 'notepad.exe'). 3) En Process el método para esperar a que termine no se llama join() (eso es de Thread), sino 'p.waitFor()', y todo debe ir dentro de un bloque try-catch (IOException | InterruptedException).",
      fixedCode: `try {
    Runtime rt = Runtime.getRuntime();
    Process p = rt.exec("cmd /c dir"); // En Linux sería "ls -la"
    int codigo = p.waitFor();
    System.out.println("Código de salida: " + codigo);
} catch (IOException | InterruptedException e) {
    e.printStackTrace();
}`
    }
  ],

  paperExercises: [
    {
      id: "pe1",
      title: "Ejercicio 1: El Contador de 3 Piezas con synchronized (El que el profesor escribió en la pizarra del Vídeo 4)",
      badge: "ESENCIAL EXAMEN",
      statement: "Escribe en Java (como si estuvieras en el folio del examen) un programa completo compuesto por 3 clases: \n1) Una clase `Counter` con un atributo entero privado inicializado a 0, un método sincronizado `increment()` que sume 1, y un getter `getCount()`.\n2) Una clase `TaskCount` que implemente la interfaz `Runnable`, reciba el objeto `Counter` compartido por constructor, y en su método `run()` incremente el contador 1.000 veces con un bucle.\n3) Una clase `Main` que cree UNA única instancia de `Counter`, lance 10 hilos en paralelo usando un array `Thread[]`, espere a que todos terminen con `join()` y muestre por pantalla el valor final del contador.",
      paperTips: [
        "En papel, empieza dejando claro el esquema de las 3 clases: 1º Recurso compartido (Counter), 2º Tarea (TaskCount implements Runnable), 3º Main.",
        "Como dijo el profesor en el Vídeo 4 [90:40]: si al escribir una clase dudas de si necesitarás un getter o un parámetro en el constructor, déjate 2 líneas de hueco en el papel para añadirlo luego sin tachar.",
        "No olvides que los dos bucles for del Main van separados: un for para .start() y otro for para .join()."
      ],
      hints: {
        step1: "Piezas necesarias:\n- Clase Counter: atributo `private int count = 0;` + métodos `public synchronized void increment()` y `public synchronized int getCount()`.\n- Clase TaskCount implements Runnable: atributo `private Counter counter;`, constructor `public TaskCount(Counter counter)` y método `@Override public void run()`.\n- Clase Main: `public static void main(String[] args)` con `Counter counter = new Counter();`, `Thread[] hilos = new Thread[10];`.",
        step2: "Firmas clave que debes recordar sin IntelliJ:\n- `class TaskCount implements Runnable`\n- `public void run()` (¡siempre public void y sin parámetros!)\n- `hilos[i] = new Thread(new TaskCount(counter));`\n- `try { h.join(); } catch (InterruptedException e) { e.printStackTrace(); }`"
      },
      rubric: [
        { text: "El atributo `count` en `Counter` es `private` (encapsulación, Vídeo 5).", regex: "private\\s+int\\s+\\w+" },
        { text: "El método `increment()` lleva la palabra clave `synchronized`.", regex: "synchronized\\s+(void|int)\\s+increment" },
        { text: "La clase de la tarea declara `implements Runnable`.", regex: "implements\\s+Runnable" },
        { text: "La tarea recibe la instancia de `Counter` en su constructor y la guarda en `this.counter`.", regex: "this\\.\\w+\\s*=\\s*\\w+" },
        { text: "Implementa `public void run()` con el bucle que llama a `increment()`.", regex: "public\\s+void\\s+run\\s*\\(\\s*\\)" },
        { text: "En `main` se crea UN SOLO `new Counter()` fuera del bucle de hilos.", regex: "new\\s+Counter\\s*\\(\\s*\\)" },
        { text: "Arranca los hilos llamando a `.start()` (y NO a `.run()`).", regex: "\\.start\\s*\\(\\s*\\)" },
        { text: "Espera a los hilos con `.join()` en un bucle separado y captura `InterruptedException`.", regex: "\\.join\\s*\\(\\s*\\)" }
      ],
      solution: `class Counter {
    private int count = 0;

    public synchronized void increment() {
        this.count++;
    }

    public synchronized int getCount() {
        return this.count;
    }
}

class TaskCount implements Runnable {
    private final Counter counter;

    public TaskCount(Counter counter) {
        this.counter = counter;
    }

    @Override
    public void run() {
        for (int i = 0; i < 1000; i++) {
            this.counter.increment();
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Counter counter = new Counter(); // Único recurso compartido
        Thread[] hilos = new Thread[10];

        // 1. Crear y arrancar todos los hilos en paralelo
        for (int i = 0; i < 10; i++) {
            hilos[i] = new Thread(new TaskCount(counter));
            hilos[i].start();
        }

        // 2. Esperar a que todos los hilos terminen
        for (Thread h : hilos) {
            try {
                h.join();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }

        System.out.println("Cuenta global final: " + counter.getCount());
    }
}`
    },
    {
      id: "pe2",
      title: "Ejercicio 2: Sincronización de Hilos en una Tienda (Actividad 2.5)",
      badge: "ACTIVIDAD 2.5",
      statement: "Escribe un programa en Java que simule una tienda con stock limitado y múltiples clientes comprando a la vez:\n1) La clase `Tienda` tendrá un atributo `private int stock` inicializado por constructor y un método sincronizado `comprarProducto(String nombreCliente, int cantidad)`. Si `cantidad <= stock`, se resta del stock y se muestra cuántos compró y el stock restante; si no, muestra que no hay suficiente stock.\n2) La clase `Cliente` implementará `Runnable` (o extenderá `Thread`), tendrá los atributos `tienda`, `nombre` y `cantidad`, y en su método `run()` llamará a `tienda.comprarProducto(...)`.\n3) La clase `PrincipalTienda` creará en `main` una `Tienda` con stock 10 y lanzará 3 hilos de clientes que intenten comprar 5, 8 y 3 productos respectivamente.",
      paperTips: [
        "Fíjate que la estructura es idéntica a la del Contador del Vídeo 4: Tienda = Recurso compartido, Cliente = Tarea (Runnable), PrincipalTienda = Main.",
        "La condición dentro de comprarProducto debe ser `if (cantidad <= stock)` (menor o igual, porque si quedan 5 y pides 5 sí puedes comprar)."
      ],
      hints: {
        step1: "Clases y atributos:\n- `class Tienda`: `private int stock;`, constructor `public Tienda(int stockInicial)` y `public synchronized void comprarProducto(String nombre, int cantidad)`.\n- `class Cliente implements Runnable`: `private Tienda tienda; private String nombre; private int cantidad;`.\n- `public class PrincipalTienda`: `Tienda tienda = new Tienda(10);` y 3 hilos.",
        step2: "Dentro de `comprarProducto`:\n`if (cantidad <= stock) { stock -= cantidad; System.out.println(...); } else { System.out.println(...); }`"
      },
      rubric: [
        { text: "Clase `Tienda` con atributo `private int stock`.", regex: "private\\s+int\\s+stock" },
        { text: "Método `comprarProducto` declarado con `synchronized`.", regex: "synchronized\\s+void\\s+comprarProducto" },
        { text: "Comprueba `cantidad <= stock` (o `stock >= cantidad`) y resta `stock -= cantidad`.", regex: "(cantidad\\s*<=\\s*stock|stock\\s*>=\\s*cantidad)" },
        { text: "Clase `Cliente` implementa `Runnable` (o extiende `Thread`) y recibe la instancia `Tienda` por constructor.", regex: "class\\s+Cliente\\s+(implements\\s+Runnable|extends\\s+Thread)" },
        { text: "Método `run()` de `Cliente` invoca `tienda.comprarProducto(...)`.", regex: "comprarProducto\\s*\\(" },
        { text: "En `main` se pasa la MISMA instancia de `Tienda` a los 3 clientes y se invoca `.start()`.", regex: "new\\s+Tienda\\s*\\(\\s*10\\s*\\)" }
      ],
      solution: `class Tienda {
    private int stock;

    public Tienda(int stockInicial) {
        this.stock = stockInicial;
    }

    public synchronized void comprarProducto(String nombreCliente, int cantidad) {
        if (cantidad <= stock) {
            stock -= cantidad;
            System.out.println(nombreCliente + " compró " + cantidad + " productos.");
            System.out.println("Stock disponible: " + stock);
        } else {
            System.out.println(nombreCliente + " intentó comprar " + cantidad + " productos, pero no hay suficiente stock.");
        }
    }
}

class Cliente implements Runnable {
    private final Tienda tienda;
    private final String nombre;
    private final int cantidad;

    public Cliente(Tienda tienda, String nombre, int cantidad) {
        this.tienda = tienda;
        this.nombre = nombre;
        this.cantidad = cantidad;
    }

    @Override
    public void run() {
        tienda.comprarProducto(nombre, cantidad);
    }
}

public class PrincipalTienda {
    public static void main(String[] args) {
        Tienda tienda = new Tienda(10);

        Thread c1 = new Thread(new Cliente(tienda, "Cliente 1", 5));
        Thread c2 = new Thread(new Cliente(tienda, "Cliente 2", 8));
        Thread c3 = new Thread(new Cliente(tienda, "Cliente 3", 3));

        c1.start();
        c2.start();
        c3.start();
    }
}`
    },
    {
      id: "pe3",
      title: "Ejercicio 3: Sincronización Parcial con Bloqueo Intrínseco Object lock (Vídeo 5 [08:50])",
      badge: "VÍDEO 5 PIZARRA",
      statement: "Escribe una clase `ContadorParcial` (o `Impresora` del Tema 2.5.3) donde el método `incrementar()` realice primero una tarea no crítica (por ejemplo imprimir un mensaje o simular trabajo pesado) y luego incremente la variable privada `cuenta` protegiendo ÚNICAMENTE la línea `cuenta++` mediante un bloqueo intrínseco con un objeto `private final Object lock = new Object();`.",
      paperTips: [
        "Recuerda la explicación del profesor en el Vídeo 5 [09:15]: todas las clases en Java heredan de `Object`, así que creamos `private final Object lock = new Object();` como atributo de la clase para que actúe como candado en memoria.",
        "La sintaxis en papel es: `synchronized (lock) { cuenta++; }`."
      ],
      hints: {
        step1: "Atributos de la clase:\n`private int cuenta = 0;`\n`private final Object lock = new Object();`",
        step2: "Dentro del método `public void incrementar()` (fíjate que la cabecera NO lleva synchronized):\n1. Código no crítico fuera.\n2. `synchronized (lock) { cuenta++; }`"
      },
      rubric: [
        { text: "Declara el candado como atributo de la clase: `private final Object lock = new Object();`.", regex: "Object\\s+\\w+\\s*=\\s*new\\s+Object\\s*\\(\\s*\\)" },
        { text: "La cabecera del método `incrementar()` NO lleva `synchronized` (para no bloquear el método entero).", regex: "public\\s+void\\s+increment\\w*\\s*\\(" },
        { text: "Usa el bloque `synchronized (lock) { ... }` rodeando solo la sección crítica.", regex: "synchronized\\s*\\(\\s*\\w+\\s*\\)" },
        { text: "Modifica el recurso compartido (`cuenta++`) dentro del bloque sincronizado.", regex: "\\+\\+" }
      ],
      solution: `public class ContadorParcial {
    private int cuenta = 0;
    private final Object lock = new Object(); // Objeto candado en memoria

    public void incrementar() {
        // Parte NO crítica: varios hilos pueden ejecutar esto en paralelo
        System.out.println(Thread.currentThread().getName() + " preparando operación...");

        // Sección crítica: solo un hilo a la vez puede entrar aquí
        synchronized (lock) {
            cuenta++;
        }
    }

    public int getCuenta() {
        synchronized (lock) {
            return cuenta;
        }
    }
}`
    },
    {
      id: "pe4",
      title: "Ejercicio 4: Sincronización con ReentrantLock y try / finally (Vídeo 5 [11:30])",
      badge: "VÍDEO 5 + SYNCRO-METHODS",
      statement: "Escribe la clase `CounterLock` utilizando un candado explícito `ReentrantLock` (`import java.util.concurrent.locks.ReentrantLock;`). Debe tener un atributo `private int cuenta = 0;`, un atributo `private final ReentrantLock lock = new ReentrantLock();` y el método `incrementar()` que adquiera el candado, incremente `cuenta` dentro de un bloque `try` y libere SIEMPRE el candado dentro del bloque `finally`.",
      paperTips: [
        "En el Vídeo 5 [13:02] el profesor insiste: si no pones `finally { lock.unlock(); }`, un error dejaría el recurso bloqueado en starvation para siempre.",
        "Si en el examen te piden que el reparto del candado sea justo (fairness), recuerda de `lock.md` que basta con pasar `true` al constructor: `new ReentrantLock(true)`."
      ],
      hints: {
        step1: "Atributos:\n`private int cuenta = 0;`\n`private final ReentrantLock lock = new ReentrantLock();`",
        step2: "Estructura en `incrementar()`:\n`lock.lock();`\n`try { cuenta++; } finally { lock.unlock(); }`"
      },
      rubric: [
        { text: "Declara e instancia `ReentrantLock` como atributo de la clase.", regex: "ReentrantLock\\s+\\w+\\s*=\\s*new\\s+ReentrantLock" },
        { text: "Adquiere el candado llamando a `lock.lock()`.", regex: "\\.lock\\s*\\(\\s*\\)" },
        { text: "Utiliza un bloque `try { ... } finally { ... }`.", regex: "try\\s*\\{[\\s\\S]*\\}\\s*finally\\s*\\{" },
        { text: "Libera el candado con `lock.unlock()` dentro del bloque `finally`.", regex: "finally\\s*\\{[\\s\\S]*\\.unlock\\s*\\(\\s*\\)" }
      ],
      solution: `import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class CounterLock {
    private int cuenta = 0;
    private final Lock lock = new ReentrantLock(); // o new ReentrantLock(true) para reparto justo

    public void incrementar() {
        lock.lock();
        try {
            cuenta++;
        } finally {
            lock.unlock(); // Obligatorio en finally para evitar bloqueo eterno
        }
    }

    public int getCuenta() {
        lock.lock();
        try {
            return cuenta;
        } finally {
            lock.unlock();
        }
    }
}`
    },
    {
      id: "pe5",
      title: "Ejercicio 5: Sincronización con AtomicInteger - Patrón Decorador (Vídeo 4 [73:22] y Vídeo 5)",
      badge: "PATRÓN DECORADOR",
      statement: "Reescribe la clase `Counter` (o la clase `Post` con `meGustas` y `rePublicaciones` de `Atomic.md`) utilizando el decorador `AtomicInteger` (`java.util.concurrent.atomic.AtomicInteger`) para que las operaciones de incremento sean atómicas sin usar `synchronized` ni `Lock`.",
      paperTips: [
        "Como explicó el profesor en el Vídeo 4 [78:25], al cambiar `int` por `AtomicInteger`, ya es un objeto decorador y NO puedes hacer `count++`. Tienes que llamar a su método `count.incrementAndGet()`.",
        "Para obtener el valor entero actual como `int`, usa `count.get()`."
      ],
      hints: {
        step1: "Atributo:\n`private AtomicInteger count = new AtomicInteger(0);`",
        step2: "Métodos:\n- En `increment()`: `count.incrementAndGet();`\n- En `getCount()`: `return count.get();`"
      },
      rubric: [
        { text: "Declara el atributo de tipo `AtomicInteger` y lo inicializa con `new AtomicInteger(0)`.", regex: "AtomicInteger\\s+\\w+\\s*=\\s*new\\s+AtomicInteger" },
        { text: "Usa el método atómico `incrementAndGet()` (y NO `++` ni `get() + 1`).", regex: "\\.incrementAndGet\\s*\\(\\s*\\)" },
        { text: "Devuelve el valor usando `.get()`.", regex: "\\.get\\s*\\(\\s*\\)" }
      ],
      solution: `import java.util.concurrent.atomic.AtomicInteger;

public class CounterAtomic {
    // Decorador alrededor de int que garantiza operaciones atómicas (indivisibles)
    private final AtomicInteger count = new AtomicInteger(0);

    public int increment() {
        return count.incrementAndGet();
    }

    public int decrement() {
        return count.decrementAndGet();
    }

    public int getCount() {
        return count.get();
    }
}`
    },
    {
      id: "pe6",
      title: "Ejercicio 6: Mis primeros hilos con Runnable vs Thread, sleep(1000) y join() (Actividad 2.1)",
      badge: "ACTIVIDAD 2.1",
      statement: "Escribe el programa de la Actividad 2.1:\n1) Crea una clase `MiTarea` que implemente `Runnable`. En su método `run()` debe haber un bucle que cuente del 1 al 5, mostrando el ID del hilo actual (`Thread.currentThread().getId()`) y el contador, con una pausa de 1 segundo (`Thread.sleep(1000)`) entre iteraciones.\n2) En `EjemploHilos.main`, crea y lanza 8 hilos que ejecuten `MiTarea`.\n3) En el hilo principal (`main`), haz también un bucle del 1 al 5 con pausa de 1 segundo.\n4) Después del bucle principal, usa `join()` para esperar a los 8 hilos y finalmente muestra `\"Programa finalizado\"`.",
      paperTips: [
        "Recuerda que `Thread.sleep(1000)` recibe milisegundos (1000 ms = 1 segundo) y lanza `InterruptedException`, por lo que SIEMPRE debe ir dentro de un `try { Thread.sleep(1000); } catch (InterruptedException e) { ... }`.",
        "Si en el examen te piden hacerlo con `extends Thread` en vez de `implements Runnable`, la única diferencia es poner `class MiTarea extends Thread` y en el main hacer `hilos[i] = new MiTarea(); hilos[i].start();`."
      ],
      hints: {
        step1: "En `MiTarea.run()`:\n`for (int i = 1; i <= 5; i++) { System.out.println(\"Hilo \" + Thread.currentThread().getId() + \": \" + i); try { Thread.sleep(1000); } catch (InterruptedException e) { e.printStackTrace(); } }`",
        step2: "En `main`:\n1. `Thread[] hilos = new Thread[8];` -> bucle `0..7` creando y haciendo `.start()`.\n2. Bucle `1..5` del hilo principal con `Thread.sleep(1000)`.\n3. Bucle `for (Thread h : hilos)` haciendo `h.join()`.\n4. `System.out.println(\"Programa finalizado\");`"
      },
      rubric: [
        { text: "Clase `MiTarea implements Runnable` con método `public void run()`.", regex: "implements\\s+Runnable" },
        { text: "Usa `Thread.currentThread().getId()` (o `.getName()`) dentro de `run()`.", regex: "Thread\\.currentThread\\(\\)\\.(getId|getName)\\(\\)" },
        { text: "Usa `Thread.sleep(1000)` dentro de un bloque `try / catch (InterruptedException e)`.", regex: "Thread\\.sleep\\s*\\(\\s*1000\\s*\\)" },
        { text: "Crea y arranca los 8 hilos en `main` con `.start()`.", regex: "\\.start\\s*\\(\\s*\\)" },
        { text: "Espera a que terminen los 8 hilos con `.join()` antes de imprimir el mensaje final.", regex: "\\.join\\s*\\(\\s*\\)" }
      ],
      solution: `class MiTarea implements Runnable {
    @Override
    public void run() {
        for (int i = 1; i <= 5; i++) {
            System.out.println("Hilo " + Thread.currentThread().getId() + ": Contador " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }
}

public class EjemploHilos {
    public static void main(String[] args) {
        Thread[] hilos = new Thread[8];

        // Crear y lanzar los 8 hilos
        for (int i = 0; i < 8; i++) {
            hilos[i] = new Thread(new MiTarea());
            hilos[i].start();
        }

        // Bucle en el hilo principal (main)
        for (int i = 1; i <= 5; i++) {
            System.out.println("Hilo principal: Contador " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }

        // Esperar a que todos los hilos terminen con join()
        for (Thread h : hilos) {
            try {
                h.join();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }

        System.out.println("Programa finalizado");
    }
}`
    },
    {
      id: "pe7",
      title: "Ejercicio 7: Algoritmo de Reparto Cíclico (Actividad 2.4 - Ejercicio 1)",
      badge: "ACTIVIDAD 2.4",
      statement: "Escribe un programa en Java que divida una cantidad total de trabajo `N` (ej. N = 11, índices del 0 al 10) entre `M` hilos (ej. M = 3) usando **Reparto Cíclico**. Cada hilo debe recibir su `idHilo` (0 a M-1), el total de trabajo `N` y el número de hilos `M`, y en su método `run()` debe recorrer únicamente los índices que le corresponden dando saltos de tamaño `M`, imprimiendo: `\"Soy el hilo X digo el num Y y el cuadrado es Z\"`.",
      paperTips: [
        "La fórmula de oro del Reparto Cíclico que debes tatuarte para el examen a papel es una sola línea de `for`: `for (int i = idHilo; i < N; i += M)`.",
        "Compruébalo mentalmente con N=11, M=3: el hilo 0 empieza en i=0 y suma 3 en cada vuelta -> 0, 3, 6, 9. El hilo 1 empieza en i=1 y suma 3 -> 1, 4, 7, 10. El hilo 2 empieza en i=2 y suma 3 -> 2, 5, 8. ¡No se pierde ningún elemento aunque la división no sea exacta!"
      ],
      hints: {
        step1: "Atributos en `TareaCiclica implements Runnable`:\n`private int idHilo, N, M;` recibidos por constructor.",
        step2: "Bucle en `run()`:\n`for (int i = idHilo; i < N; i += M) { System.out.println(\"Soy el hilo \" + idHilo + \" digo el num \" + i + \" y el cuadrado es \" + (i * i)); }`"
      },
      rubric: [
        { text: "La clase de la tarea recibe `idHilo`, `N` (total trabajo) y `M` (total hilos) en su constructor.", regex: "class\\s+\\w+\\s+(implements\\s+Runnable|extends\\s+Thread)" },
        { text: "El bucle `for` de `run()` empieza en `idHilo` (`int i = idHilo`).", regex: "for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*\\w+" },
        { text: "La condición del bucle es `i < N` y el incremento avanza de `M` en `M` (`i += M`).", regex: "\\+=\\s*\\w+" },
        { text: "En `main` lanza los `M` hilos pasándoles su índice `0 .. M-1` y espera con `join()`.", regex: "\\.start\\s*\\(\\s*\\)" }
      ],
      solution: `import java.util.Scanner;

class TareaCiclica implements Runnable {
    private final int idHilo;
    private final int N;
    private final int M;

    public TareaCiclica(int idHilo, int N, int M) {
        this.idHilo = idHilo;
        this.N = N;
        this.M = M;
    }

    @Override
    public void run() {
        // Reparto cíclico: empieza en idHilo y salta de M en M
        for (int i = idHilo; i < N; i += M) {
            System.out.println("Soy el hilo " + idHilo + " digo el num " + i + " y el cuadrado es " + (i * i));
        }
    }
}

public class RepartoCiclicoMain {
    public static void main(String[] args) {
        int N = 11; // Cantidad total de trabajo
        int M = 3;  // Número de hilos

        Thread[] hilos = new Thread[M];
        for (int id = 0; id < M; id++) {
            hilos[id] = new Thread(new TareaCiclica(id, N, M));
            hilos[id].start();
        }

        for (Thread h : hilos) {
            try {
                h.join();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
        System.out.println("FIN DEL PROGRAMA");
    }
}`
    },
    {
      id: "pe8",
      title: "Ejercicio 8: Algoritmo de Reparto por Bloques con División Inexacta (Actividades 2.2 y 2.4)",
      badge: "ACTIVIDAD 2.2 y 2.4",
      statement: "Escribe un programa en Java que divida `N` unidades de trabajo (ej. N = 11) entre `M` hilos (ej. M = 3) usando **Reparto por Bloques contiguos**. La clase `TareaBloque` debe recibir `idHilo`, `inicio` y `fin`, y recorrer `for (int i = inicio; i < fin; i++)` mostrando el número y su cuadrado. Asegúrate de que si `N` no es divisible exactamente entre `M`, no quede ningún elemento sin procesar.",
      paperTips: [
        "Hay dos formas aceptadas en examen para manejar la división inexacta en bloques:",
        "Forma A (la más corta para escribir a papel): `int tamBloque = N / M; int inicio = id * tamBloque; int fin = (id == M - 1) ? N : inicio + tamBloque;` (el último hilo llega hasta N). Con N=11, M=3: Hilo 0 hace 0..2 (3 elem), Hilo 1 hace 3..5 (3 elem), Hilo 2 hace 6..10 (5 elem).",
        "Forma B (reparto equitativo del resto `resto = N % M`, como en la salida de ejemplo del PDF 2.4 donde Hilo 0 hace 0..3 [4 elem], Hilo 1 hace 4..7 [4 elem] e Hilo 2 hace 8..10 [3 elem]): los primeros `resto` hilos llevan `tamBloque + 1` elementos y los demás llevan `tamBloque`. Te incluimos ambas en la solución comentada."
      ],
      hints: {
        step1: "En `TareaBloque implements Runnable`:\nAtributos `idHilo`, `inicio`, `fin`.\nEn `run()`:\n`for (int i = inicio; i < fin; i++) { System.out.println(...); }`",
        step2: "En `main` para calcular `inicio` y `fin` de cada hilo `id` (0 a M-1):\n`int tam = N / M;`\n`int inicio = id * tam;`\n`int fin = (id == M - 1) ? N : inicio + tam;`"
      },
      rubric: [
        { text: "La clase de la tarea recibe `inicio` y `fin` por constructor.", regex: "inicio[\\s\\S]*fin" },
        { text: "El bucle `run()` recorre el rango contiguo desde `inicio` hasta `fin`.", regex: "for\\s*\\(\\s*int\\s+\\w+\\s*=\\s*inicio" },
        { text: "Calcula el tamaño base del bloque con `N / M`.", regex: "\\/\\s*M" },
        { text: "Maneja el caso donde la división no es exacta (con `id == M - 1 ? N` o repartiendo `N % M`).", regex: "(M\\s*-\\s*1|%)" }
      ],
      solution: `class TareaBloque implements Runnable {
    private final int idHilo;
    private final int inicio;
    private final int fin;

    public TareaBloque(int idHilo, int inicio, int fin) {
        this.idHilo = idHilo;
        this.inicio = inicio;
        this.fin = fin;
    }

    @Override
    public void run() {
        for (int i = inicio; i < fin; i++) {
            System.out.println("Soy el hilo " + idHilo + " digo el num " + i + " y el cuadrado es " + (i * i));
        }
    }
}

public class RepartoBloquesMain {
    public static void main(String[] args) {
        int N = 11;
        int M = 3;

        Thread[] hilos = new Thread[M];
        int tamBase = N / M;   // 11 / 3 = 3
        int resto = N % M;     // 11 % 3 = 2 (los 2 primeros hilos reciben 1 elemento extra)
        int inicioActual = 0;

        for (int id = 0; id < M; id++) {
            int cantidadHilo = tamBase + (id < resto ? 1 : 0);
            int finActual = inicioActual + cantidadHilo;
            // (Alternativa rápida en papel: inicio = id * tamBase; fin = (id == M - 1) ? N : inicio + tamBase;)

            hilos[id] = new Thread(new TareaBloque(id, inicioActual, finActual));
            hilos[id].start();
            inicioActual = finActual;
        }

        for (Thread h : hilos) {
            try {
                h.join();
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        }
    }
}`
    },
    {
      id: "pe9",
      title: "Ejercicio 9: Evitar el Interbloqueo (Deadlock) en Transferencia Bancaria (Tema 2.5.4)",
      badge: "DEADLOCK CODE",
      statement: "Escribe el método `transferir(CuentaBancaria destino, int cantidad)` dentro de la clase `CuentaBancaria` (que tiene `private int saldo` y `private int numeroCuenta`) utilizando bloques `synchronized` anidados sobre las dos cuentas, pero **evitando que pueda producirse un interbloqueo (deadlock)** cuando dos hilos transfieren en sentidos opuestos al mismo tiempo.",
      paperTips: [
        "Recuerda la regla del Vídeo 3 [16:08]: el deadlock ocurre por reservar los recursos de forma cruzada (Hilo 1 reserva A->B e Hilo 2 reserva B->A).",
        "Para romper el ciclo, creamos dos variables locales `primeraCuenta` y `segundaCuenta` ordenadas siempre de menor a mayor `numeroCuenta`, y hacemos `synchronized (primeraCuenta) { synchronized (segundaCuenta) { ... } }`."
      ],
      hints: {
        step1: "Ordenar los recursos antes de bloquear:\n`CuentaBancaria primeraCuenta = (this.numeroCuenta < destino.numeroCuenta) ? this : destino;`\n`CuentaBancaria segundaCuenta = (this.numeroCuenta < destino.numeroCuenta) ? destino : this;`",
        step2: "Bloqueo en orden ascendente:\n`synchronized (primeraCuenta) { synchronized (segundaCuenta) { if (this.saldo >= cantidad) { this.saldo -= cantidad; destino.saldo += cantidad; } } }`"
      },
      rubric: [
        { text: "Compara `this.numeroCuenta` con `destino.numeroCuenta` para fijar un orden único.", regex: "numeroCuenta" },
        { text: "Asigna `primeraCuenta` (menor ID) y `segundaCuenta` (mayor ID).", regex: "(primera|menor)" },
        { text: "Hace `synchronized (primeraCuenta)` y dentro `synchronized (segundaCuenta)`.", regex: "synchronized\\s*\\([\\s\\S]*synchronized\\s*\\(" },
        { text: "Comprueba `saldo >= cantidad` antes de restar de `this` y sumar a `destino`.", regex: "saldo\\s*>=\\s*cantidad" }
      ],
      solution: `public class CuentaBancaria {
    private int saldo;
    private final int numeroCuenta;

    public CuentaBancaria(int saldoInicial, int numeroCuenta) {
        this.saldo = saldoInicial;
        this.numeroCuenta = numeroCuenta;
    }

    public int getNumeroCuenta() {
        return numeroCuenta;
    }

    public boolean transferir(CuentaBancaria destino, int cantidad) {
        CuentaBancaria primeraCuenta;
        CuentaBancaria segundaCuenta;

        // Ordenar siempre por número de cuenta ascendente para evitar reserva cruzada (Deadlock)
        if (this.numeroCuenta < destino.numeroCuenta) {
            primeraCuenta = this;
            segundaCuenta = destino;
        } else {
            primeraCuenta = destino;
            segundaCuenta = this;
        }

        synchronized (primeraCuenta) {
            synchronized (segundaCuenta) {
                if (this.saldo >= cantidad) {
                    this.saldo -= cantidad;
                    destino.saldo += cantidad;
                    return true;
                } else {
                    return false;
                }
            }
        }
    }
}`
    },
    {
      id: "pe10",
      title: "Ejercicio 10: Crear un subproceso externo con ProcessBuilder y esperar su código de salida (Actividad 1.2)",
      badge: "TEMA 1 PROCESOS",
      statement: "Escribe un programa en Java usando la clase `ProcessBuilder` que ejecute un comando del sistema (por ejemplo `\"ping\", \"8.8.8.8\"` o `\"cmd\", \"/c\", \"dir\"`), lea e imprima su salida línea a línea con `BufferedReader` y finalmente espere a que el proceso termine usando `waitFor()` mostrando su código de salida.",
      paperTips: [
        "Recuerda lo que dijo el profesor en el Vídeo 4 [22:55]: si en el examen no recuerdas al milímetro la cadena `new BufferedReader(new InputStreamReader(process.getInputStream()))`, pon la traza lo más aproximada posible porque `BufferedReader` es de Acceso a Datos y no te va a penalizar fuerte por eso.",
        "Lo que SÍ es de PSP y debes escribir perfecto es: `ProcessBuilder pb = new ProcessBuilder(...);`, `Process process = pb.start();` y `int exitCode = process.waitFor();`."
      ],
      hints: {
        step1: "Pasos de PSP:\n1. `ProcessBuilder pb = new ProcessBuilder(\"cmd\", \"/c\", \"dir\");`\n2. `Process process = pb.start();`\n3. Leer `process.getInputStream()` con `BufferedReader`.\n4. `int exitCode = process.waitFor();`",
        step2: "Bucle de lectura:\n`BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));`\n`String linea; while ((linea = reader.readLine()) != null) { System.out.println(linea); }`"
      },
      rubric: [
        { text: "Instancia `new ProcessBuilder(...)` pasando el comando y argumentos.", regex: "new\\s+ProcessBuilder\\s*\\(" },
        { text: "Inicia el proceso llamando a `.start()` y recoge el objeto `Process`.", regex: "\\.start\\s*\\(\\s*\\)" },
        { text: "Obtiene el flujo de salida del proceso con `process.getInputStream()`.", regex: "getInputStream\\s*\\(\\s*\\)" },
        { text: "Espera la finalización del proceso con `process.waitFor()`.", regex: "\\.waitFor\\s*\\(\\s*\\)" },
        { text: "Captura `IOException` e `InterruptedException`.", regex: "InterruptedException" }
      ],
      solution: `import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class EjemploProcessBuilder {
    public static void main(String[] args) {
        try {
            // 1. Configurar el proceso (en Windows: "cmd", "/c", "dir"; en Linux: "ls", "-l")
            ProcessBuilder pb = new ProcessBuilder("cmd", "/c", "dir");

            // 2. Iniciar el proceso
            Process process = pb.start();

            // 3. Leer la salida estándar del subproceso
            BufferedReader reader = new BufferedReader(
                new InputStreamReader(process.getInputStream())
            );
            String linea;
            while ((linea = reader.readLine()) != null) {
                System.out.println(linea);
            }

            // 4. Esperar a que termine y obtener el código de retorno (0 = OK)
            int exitCode = process.waitFor();
            System.out.println("El proceso terminó con código: " + exitCode);

        } catch (IOException | InterruptedException e) {
            e.printStackTrace();
        }
    }
}`
    }
  ],

  examQuestions: {
    mcq: [
      {
        id: "q1",
        points: 0.25,
        question: "Según la explicación del profesor en la tutoría de repaso (Vídeo 4), ¿qué ocurre si configuramos un Quantum demasiado pequeño o demasiado grande en el planificador de la CPU?",
        options: [
          "Si es muy pequeño los procesos se solapan entre sí; si es muy grande ocurre inanición.",
          "Si es muy pequeño el cambio de contexto ('las paredes') consume casi todo el tiempo útil; si es muy grande y el proceso termina antes, queda un hueco con la CPU ociosa sin hacer nada.",
          "Si es muy pequeño el cambio de contexto dura menos tiempo; si es muy grande el cambio de contexto dura más tiempo.",
          "El tamaño del quantum solo afecta cuando utilizamos el algoritmo de planificación por Prioridad."
        ],
        correct: 1,
        feedback: "¡Exacto! El cambio de contexto dura siempre lo mismo ('las paredes gordas'). Con un quantum muy pequeño pasas más tiempo cambiando de proceso que ejecutando trabajo útil; con un quantum muy grande, si el proceso termina antes de agotar su quantum, la CPU se queda ociosa en ese hueco."
      },
      {
        id: "q2",
        points: 0.25,
        question: "¿Qué diferencia fundamental señala el profesor en el Vídeo 4 entre la planificación por Prioridad y Round Robin?",
        options: [
          "En Round Robin solo se usa 1 proceso a la vez sin multitarea, mientras que en Prioridad se usan varios cores.",
          "En Prioridad ejecuta primero el de mayor prioridad pero los de baja prioridad pueden morir por inanición (starvation) si no se aplica envejecimiento; en Round Robin se reparte circularmente un quantum fijo por turnos evitando la inanición.",
          "En Prioridad Java garantiza al 100% el orden exacto de ejecución mediante MAX_PRIORITY (10), mientras que Round Robin es aleatorio.",
          "Round Robin no realiza cambios de contexto, por lo que no tiene sobrecarga."
        ],
        correct: 1,
        feedback: "Correcto. Es la pregunta de teoría que el profesor avisó literalmente en el minuto 19:18 del Vídeo 4."
      },
      {
        id: "q3",
        points: 0.25,
        question: "En la Actividad 2.3 (TIC-TAC), lanzamos un hilo con prioridad mínima (1) que imprime TIC y otro con prioridad máxima (10) que imprime TAC. ¿Se logra garantizar que salga TIC-TAC-TIC-TAC alternadamente?",
        options: [
          "Sí, porque la JVM alterna automáticamente entre MIN_PRIORITY y MAX_PRIORITY.",
          "Solo si usamos extends Thread en lugar de implements Runnable.",
          "No, porque la prioridad en Java es solo una sugerencia al planificador del sistema operativo y no sirve como mecanismo de sincronización ni garantiza el orden.",
          "Sí, siempre que pongamos h1.join() y h2.join() en el main."
        ],
        correct: 2,
        feedback: "Exacto (Vídeo 2 [02:25] y PDF Tema 2 pág. 14): la prioridad es solo una sugerencia al SO. Para coordinar turnos u orden hace falta sincronización."
      },
      {
        id: "q4",
        points: 0.25,
        question: "En la Actividad 2.2 (calcular los números primos del 1 al 400.000 con un bucle de 2 a numero-1), repartimos los rangos en 4 hilos: H1(1..100.000), H2(100.001..200.000), H3(200.001..300.000), H4(300.001..400.000). ¿Está bien balanceada la carga?",
        options: [
          "Sí, porque cada hilo analiza exactamente 100.000 números.",
          "No, porque comprobar si un número grande (300.001..400.000) es primo requiere muchas más divisiones que los números pequeños (1..100.000), por lo que el Hilo 4 tardará muchísimo más que el Hilo 1.",
          "No, porque el Hilo 1 siempre tiene mayor prioridad por crearse primero.",
          "Sí, el reparto por bloques siempre tarda exactamente lo mismo en cada hilo."
        ],
        correct: 1,
        feedback: "¡Brillante! Aunque cada hilo tiene 100.000 números, el coste computacional de esPrimo(n) crece con n. Para cargas crecientes, el Reparto Cíclico balancea mucho mejor los tiempos entre hilos."
      },
      {
        id: "q5",
        points: 0.25,
        question: "¿Qué diferencia hay entre un Mutex y un Semáforo según los apuntes del Tema 1 y el Vídeo 1?",
        options: [
          "Un Mutex permite que entren N procesos simultáneamente y un Semáforo solo 1.",
          "Un Mutex es binario (bloqueado/desbloqueado, 'la llave única de un baño') donde solo accede 1 proceso/hilo y solo quien lo bloquea lo libera; un Semáforo tiene un contador ('plazas de parking') que permite el acceso simultáneo de hasta N procesos/hilos.",
          "El Mutex solo existe para procesos en red y el Semáforo solo para hilos dentro de Java.",
          "Son exactamente lo mismo, solo cambia el nombre entre Windows y Linux."
        ],
        correct: 1,
        feedback: "Correcto. La analogía de la llave del baño (Mutex) vs el contador de plazas del parking / sala de cajeros (Semáforo) del Vídeo 1 [04:50] es perfecta para responder en el examen."
      },
      {
        id: "q6",
        points: 0.25,
        question: "Cuando el profesor explica AtomicInteger y ConcurrentHashMap en el Vídeo 4 [73:22], ¿con qué patrón de diseño los relaciona?",
        options: [
          "Patrón Singleton, porque solo puede existir un entero en memoria.",
          "Patrón Decorador (Wrapper), porque envuelven al tipo primitivo (int) o colección (HashMap) añadiéndole métodos que encapsulan la sincronización de forma atómica.",
          "Patrón Observer, porque avisan al main cuando ocurre un deadlock.",
          "Patrón Factory, porque fabrican hilos virtuales automáticamente."
        ],
        correct: 1,
        feedback: "¡Exacto! Igual que 'SoldadoConMagia' envuelve a 'Soldado' o 'Integer' envuelve al primitivo 'int' para añadirle métodos, 'AtomicInteger' es un decorador que añade operaciones atómicas thread-safe."
      }
    ],
    openTheory: [
      {
        id: "ot1",
        points: 0.5,
        question: "Explica con precisión (usando los conceptos que pide el profesor en el Vídeo 4 [42:22]) qué es una Condición de Carrera (Race Condition) y por qué ocurre al hacer `cuenta++` con dos hilos.",
        keyConcepts: ["memoria compartida", "leer", "incrementar", "escribir/guardar", "colisión / solapamiento"],
        modelAnswer: "Una condición de carrera ocurre cuando dos o más hilos acceden y modifican simultáneamente un mismo recurso en la **memoria compartida** del proceso sin sincronización.\n\nAl ejecutar `cuenta++`, aunque parezca una sola instrucción, internamente requiere **3 pasos**: **1) Leer** el valor actual de la memoria compartida (ej. 0), **2) Incrementar** ese valor en el registro del hilo (0 + 1 = 1), y **3) Escribir/guardar** el nuevo valor en memoria. Si el Hilo 1 y el Hilo 2 entran a la vez y ambos **leen** `0` antes de que el otro haya **escrito** su `1`, ambos calculan `0 + 1` y ambos **escriben** `1`, perdiéndose uno de los incrementos (el resultado final es 1 en lugar de 2)."
      },
      {
        id: "ot2",
        points: 0.5,
        question: "Explica la diferencia entre Exclusión Mutua e Interbloqueo (Deadlock), y pon un ejemplo de cómo dos hilos entran en Deadlock.",
        keyConcepts: ["sección crítica", "uno a la vez", "bloqueo mutuo / cruzado", "espera infinita"],
        modelAnswer: "- **Exclusión mutua**: Es el principio de sincronización que garantiza que solo un hilo pueda entrar en la **sección crítica** (recurso compartido) en cada instante; mientras un hilo lo tiene bloqueado, los demás esperan su turno normal hasta que lo libera.\n- **Interbloqueo (Deadlock)**: Es una situación patológica de bloqueo mutuo permanente donde dos o más hilos se quedan congelados para siempre esperando recursos que tiene el otro (**reserva cruzada**). Ejemplo: el **Hilo 1** bloquea el **Recurso A** y necesita el **Recurso B** para terminar, mientras que simultáneamente el **Hilo 2** bloquea el **Recurso B** y necesita el **Recurso A**. Ninguno puede avanzar ni liberar el recurso que posee."
      }
    ]
  }
};
