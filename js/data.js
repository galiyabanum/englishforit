/* =========================================================
   English for Python — Course Content & Data
   8 Modules (0–7), 33 Units. Source: docs.python.org/3
   Each unit follows Pre-text / Text / Post-text structure:
     Pre-text  = exercises 1–2  (stage: 'pre-text')
     Text      = exercises 3–7  (stage: 'text')
     Post-text = exercises 8–9  (stage: 'post-text')
   Levels: 1 Basic · 2 Intermediate · 3 Advanced
   ========================================================= */

window.CourseData = {

  MODULES: [

  /* =====================================================
     MODULE 0 — Introduction to Python
     ===================================================== */
  {
    id: 'mod0',
    title: 'Module 0: Introduction to Python',
    level: 'beginner',
    icon: '🐍',
    color: '#3776AB',
    description: 'A general orientation to Python, its execution environment, and how to set it up. Source: official Python documentation.',
    learningObjectives: [
      'Understand what Python is and its key features',
      'Recognise Python program structure and indentation',
      'Know the interpreter, IDE, debugger and installation',
      'Build core IT vocabulary for talking about Python'
    ],
    lessons: [
      /* ---------- Unit 0.1 ---------- */
      {
        id: 'u0-1',
        title: 'Unit 0.1: What is Python?',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python FAQ — What is Python?',
          url: 'https://docs.python.org/3/faq/general.html#what-is-python',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>What is Python?</h2>
<p>Python is an <strong>interpreted</strong>, interactive, <strong>object-oriented</strong> programming language. It incorporates modules, exceptions, dynamic typing, very high level dynamic data types, and classes. It supports multiple programming paradigms beyond object-oriented programming, such as procedural and functional programming. Python combines remarkable power with very clear <strong>syntax</strong>.</p>
<p>It has interfaces to many system calls and <strong>libraries</strong>, as well as to various window systems, and is <strong>extensible</strong> in C or C++. It is also usable as an extension language for applications that need a programmable interface.</p>
<p>Finally, Python is <strong>portable</strong>: it runs on many Unix variants including Linux and macOS, and on Windows.</p>
<p>Python is developed under an OSI-approved <strong>open source</strong> license, making it freely usable and distributable, even for commercial use. Python's license is administered by the Python Software Foundation.</p>`
        },
        vocabulary: [
          { word: 'interpreted', ru: 'интерпретируемый', def: 'Run line-by-line by another program, not compiled into a separate file first', example: 'Python is an interpreted language.' },
          { word: 'object-oriented', ru: 'объектно-ориентированный', def: 'A style of programming based on objects that combine data and behaviour', example: 'Python supports object-oriented programming.' },
          { word: 'syntax', ru: 'синтаксис', def: 'The rules for how to write code correctly', example: 'Python has very clear syntax.' },
          { word: 'library', ru: 'библиотека', def: 'A collection of ready-made code you can import and use', example: 'Python has a large standard library.' },
          { word: 'extensible', ru: 'расширяемый', def: 'Able to be added to or expanded', example: 'Python is extensible in C or C++.' },
          { word: 'portable', ru: 'переносимый', def: 'Able to run on many different systems', example: 'Python is portable across operating systems.' },
          { word: 'open source', ru: 'открытый исходный код', def: 'Software whose source code is freely available under accepted rules', example: 'Python is open source software.' }
        ],
        tasks: [
          { id: 't0-1-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: What do you think a programming language is used for?',
            instruction: 'Before you read — answer from your own experience.',
            options: [
              { id: 'a', text: 'Playing games only' },
              { id: 'b', text: 'Telling a computer what to do' },
              { id: 'c', text: 'Writing emails' },
              { id: 'd', text: 'Drawing pictures only' }
            ],
            correct: 'b',
            feedback: { correct: 'Right — a programming language is a way to give instructions to a computer.', incorrect: 'Think bigger: a programming language is a tool for instructing a computer.' } },

          { id: 't0-1-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Pre-reading prediction: The text contains the words "interpreted, object-oriented, open source, portable, libraries, syntax". Which topic will the text most likely cover?',
            instruction: 'Look at the keywords and predict the content.',
            options: [
              { id: 'a', text: 'The history of Python\'s creator' },
              { id: 'b', text: 'What kind of language Python is and where it runs' },
              { id: 'c', text: 'A comparison with cooking recipes' },
              { id: 'd', text: 'Python\'s price in different countries' }
            ],
            correct: 'b',
            feedback: { correct: 'Good prediction — the keywords describe Python\'s nature and features.', incorrect: 'The keywords are technical features — they point to a description of the language.' } },

          { id: 't0-1-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming for gist: Read the text quickly. Choose the best one-sentence summary.',
            instruction: 'Read in about 90 seconds, then choose.',
            options: [
              { id: 'a', text: 'Python is a difficult language used mainly in big companies.' },
              { id: 'b', text: 'Python is a free, portable language with clear syntax that supports several programming styles.' },
              { id: 'c', text: 'Python only works on Windows computers.' },
              { id: 'd', text: 'Python is a tool for designing websites.' }
            ],
            correct: 'b',
            feedback: { correct: 'Exactly — that captures the whole passage.', incorrect: 'Re-skim: the text stresses "free", "portable", "clear syntax" and "multiple paradigms".' } },

          { id: 't0-1-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: Name three operating systems on which Python runs, according to the text.',
            instruction: 'Scan the text quickly for the answer.',
            correctKeywords: ['linux', 'macos', 'windows'],
            feedback: { correct: 'Correct — Linux, macOS and Windows.', incorrect: 'Look at the sentence about Python being "portable".' } },

          { id: 't0-1-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True / False / Not Given: "Python is the most popular programming language in the world."',
            instruction: 'Decide based ONLY on the text.',
            options: [
              { id: 'a', text: 'True' },
              { id: 'b', text: 'False' },
              { id: 'c', text: 'Not Given' }
            ],
            correct: 'c',
            feedback: { correct: 'Right — the text never mentions popularity.', incorrect: 'The text does not say anything about how popular Python is — so it is Not Given.' } },

          { id: 't0-1-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: "extensible in C or C++" means Python…',
            instruction: 'Choose the option that matches the meaning in the text.',
            options: [
              { id: 'a', text: 'is written entirely in C' },
              { id: 'b', text: 'can be added to by writing parts in C or C++' },
              { id: 'c', text: 'cannot work without C' }
            ],
            correct: 'b',
            feedback: { correct: 'Correct — "extensible" means you can extend it with C/C++ code.', incorrect: '"Extensible" = able to be extended/added to.' } },

          { id: 't0-1-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each word from the text to its definition.',
            instruction: 'Click a term on the left, then its definition on the right.',
            pairs: [
              { term: 'interpreted', def: 'run line-by-line, not compiled into a separate file first' },
              { term: 'portable', def: 'able to run on many different systems' },
              { term: 'extensible', def: 'able to be added to or expanded' },
              { term: 'library', def: 'something you import to add ready-made functions' }
            ],
            feedback: { correct: 'Well done — these four words are the core vocabulary of this unit.', incorrect: 'Re-read the definitions and try again.' } },

          { id: 't0-1-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: A friend asks "Why should I learn Python?" Write a short answer (40–60 words) using at least FOUR of these words: interpreted, portable, open source, libraries, syntax, object-oriented.',
            instruction: 'Write in English. Use the target vocabulary.',
            correctKeywords: ['python', 'syntax', 'portable', 'library'],
            feedback: { correct: 'Great — you used the key vocabulary in real sentences.', incorrect: 'Try to include at least four target words from the list.' } },

          { id: 't0-1-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: Which one is NOT mentioned in the text as a feature of Python?',
            instruction: 'Final check of your reading.',
            options: [
              { id: 'a', text: 'dynamic typing' },
              { id: 'b', text: 'classes' },
              { id: 'c', text: 'graphical user interfaces' },
              { id: 'd', text: 'exceptions' }
            ],
            correct: 'c',
            feedback: { correct: 'Correct — "graphical user interfaces" is not in the text.', incorrect: 'Scan the first paragraph again — three of these are listed there.' } }
        ]
      },

      /* ---------- Unit 0.2 ---------- */
      {
        id: 'u0-2',
        title: 'Unit 0.2: Program Structure',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — First Steps Towards Programming',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#first-steps-towards-programming',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>First Steps Towards Programming</h2>
<p>Of course, we can use Python for more complicated tasks than adding two and two together. For instance, we can write an initial sub-sequence of the Fibonacci series as follows:</p>
<pre><code>&gt;&gt;&gt; # Fibonacci series:
&gt;&gt;&gt; # the sum of two elements defines the next
&gt;&gt;&gt; a, b = 0, 1
&gt;&gt;&gt; while a &lt; 10:
...     print(a)
...     a, b = b, a+b
...
0
1
1
2
3
5
8</code></pre>
<p>This example introduces several new features.</p>
<p>The first line contains a <strong>multiple assignment</strong>: the variables <code>a</code> and <code>b</code> simultaneously get the new values 0 and 1.</p>
<p>The body of the loop is <strong>indented</strong>: <strong>indentation</strong> is Python's way of grouping <strong>statements</strong>. All decent text editors have an auto-indent facility. When a compound statement is entered interactively, it must be followed by a blank line to indicate completion.</p>`
        },
        vocabulary: [
          { word: 'indentation', ru: 'отступ', def: 'Leaving spaces at the start of a line to group code', example: 'Python uses indentation to group statements.' },
          { word: 'statement', ru: 'инструкция / оператор', def: 'A single instruction in a program', example: 'Each line is a statement.' },
          { word: 'loop', ru: 'цикл', def: 'A block of code that runs many times', example: 'The while loop repeats the code.' },
          { word: 'assignment', ru: 'присваивание', def: 'Giving a value to a variable', example: 'a, b = 0, 1 is a multiple assignment.' },
          { word: 'interactive prompt', ru: 'интерактивная строка ввода', def: 'The place where you type Python code line-by-line and see results', example: 'Type the code at the interactive prompt.' },
          { word: 'compound statement', ru: 'составной оператор', def: 'A statement that contains other statements, such as a loop', example: 'A while loop is a compound statement.' }
        ],
        tasks: [
          { id: 't0-2-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: In your maths notebook, how do you usually show that one line of work belongs to a bigger problem?',
            instruction: 'Think before you read.',
            options: [
              { id: 'a', text: 'I draw a box around it' },
              { id: 'b', text: 'I move it to the right (indent it)' },
              { id: 'c', text: 'I underline it' },
              { id: 'd', text: 'I leave a blank line' }
            ],
            correct: 'b',
            feedback: { correct: 'Good — Python uses the same idea: indentation shows what belongs together.', incorrect: 'Python groups code by moving lines to the right — indentation.' } },

          { id: 't0-2-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: Look at the code in the text. Why are the last two lines moved to the right (indented)?',
            instruction: 'Predict before reading the explanation.',
            options: [
              { id: 'a', text: 'Because they are less important' },
              { id: 'b', text: 'Because they belong to the while-loop above them' },
              { id: 'c', text: 'Because Python likes a pretty appearance' },
              { id: 'd', text: 'By mistake' }
            ],
            correct: 'b',
            feedback: { correct: 'Correct — indentation shows the lines are inside the loop.', incorrect: 'Indented lines belong to the block above — here, the while loop.' } },

          { id: 't0-2-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Choose the best title for the text.',
            instruction: 'Read the whole passage, then choose.',
            options: [
              { id: 'a', text: 'How to install a text editor' },
              { id: 'b', text: 'Introduction to Python program structure: variables, loops, and indentation' },
              { id: 'c', text: 'The complete history of the Fibonacci sequence' },
              { id: 'd', text: 'Errors and bugs in Python' }
            ],
            correct: 'b',
            feedback: { correct: 'Right — the text is about program structure.', incorrect: 'The text explains assignment, the loop, and indentation.' } },

          { id: 't0-2-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: What does Python use to group statements together?',
            instruction: 'Find the exact word in the text.',
            correctKeywords: ['indentation', 'indent'],
            feedback: { correct: 'Correct — indentation.', incorrect: 'Look for the word that means "moving lines to the right".' } },

          { id: 't0-2-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "Indentation in Python is just for style — it does not change how the code runs."',
            instruction: 'Decide True or False from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — indentation is meaningful, not decoration.', incorrect: 'The text says indentation is Python\'s way of grouping statements — it matters.' } },

          { id: 't0-2-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: In "a, b = b, a+b", what are the NEW values of a and b after the FIRST run, starting from a=0, b=1?',
            instruction: 'Apply what the text says about multiple assignment.',
            code: 'a, b = 0, 1\na, b = b, a+b',
            options: [
              { id: 'a', text: 'a=1, b=0' },
              { id: 'b', text: 'a=1, b=1' },
              { id: 'c', text: 'a=0, b=1' },
              { id: 'd', text: 'a=2, b=3' }
            ],
            correct: 'b',
            feedback: { correct: 'Correct — a becomes b (1), b becomes a+b (0+1=1).', incorrect: 'Both right-hand values are computed first: b=1 and a+b=1.' } },

          { id: 't0-2-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the programming terms.',
            pairs: [
              { term: 'indentation', def: 'leaving spaces at the start of a line to group code' },
              { term: 'statement', def: 'a single instruction in a program' },
              { term: 'loop', def: 'a block of code that runs many times' },
              { term: 'interactive prompt', def: 'where you type Python code line-by-line and see results' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the definitions and try again.' } },

          { id: 't0-2-8', type: 'code-fix', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: The code below has NO indentation. Re-write it correctly so the loop body is indented.',
            instruction: 'Add indentation (4 spaces) to the lines that belong inside the loop.',
            buggyCode: 'n = 5\nwhile n > 0:\nprint(n)\nn = n - 1\nprint(\'Finished\')',
            correctCode: 'n = 5\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint(\'Finished\')',
            feedback: { correct: 'Perfect — print(n) and n = n - 1 are inside the loop; print(\'Finished\') is outside.', incorrect: 'The two lines after "while" should be indented; the last print is NOT indented.' } },

          { id: 't0-2-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: Which is the BEST description of indentation in Python?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'A way to make code look pretty' },
              { id: 'b', text: 'Python\'s way of grouping statements' },
              { id: 'c', text: 'Optional — you can skip it' }
            ],
            correct: 'b',
            feedback: { correct: 'Correct!', incorrect: 'Indentation is structural — it groups statements.' } }
        ]
      },

      /* ---------- Unit 0.3 ---------- */
      {
        id: 'u0-3',
        title: 'Unit 0.3: The Interpreter, IDE, and Compiler',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — Using the Python Interpreter',
          url: 'https://docs.python.org/3/tutorial/interpreter.html',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Using the Python Interpreter</h2>
<p>The Python <strong>interpreter</strong> is usually installed as <code>/usr/local/bin/python3.13</code> on those machines where it is available; putting <code>/usr/local/bin</code> in your Unix <strong>shell</strong>'s search path makes it possible to start it by typing the <strong>command</strong>:</p>
<pre><code>python3.13</code></pre>
<p>to the shell. On Windows machines where you have installed Python from the Microsoft Store, the <code>python3.13</code> command will be available. If you have the <code>py.exe</code> launcher installed, you can use the <code>py</code> command.</p>
<p>Typing an end-of-file character (Control-D on Unix, Control-Z on Windows) at the primary <strong>prompt</strong> causes the interpreter to exit with a zero exit status. If that doesn't work, you can exit the interpreter by typing the command: <code>quit()</code>.</p>
<p>When called with standard input connected to a tty device, it reads and executes commands interactively; when called with a file name argument or with a file as standard input, it reads and executes a <strong>script</strong> from that file.</p>`
        },
        vocabulary: [
          { word: 'interpreter', ru: 'интерпретатор', def: 'The program that reads and runs Python code line-by-line', example: 'Start the Python interpreter.' },
          { word: 'shell', ru: 'командная оболочка', def: 'The program where you type commands (Terminal, Command Prompt)', example: 'Type the command in the shell.' },
          { word: 'command', ru: 'команда', def: 'An instruction you type for the computer to run', example: 'The python3 command starts Python.' },
          { word: 'prompt', ru: 'приглашение ко вводу', def: 'The symbol or text that asks you to type something', example: 'Type at the primary prompt.' },
          { word: 'script', ru: 'скрипт', def: 'A saved file with code in it', example: 'Python runs a script from a file.' },
          { word: 'execute', ru: 'выполнять', def: 'To run a program or command', example: 'The interpreter executes the commands.' }
        ],
        tasks: [
          { id: 't0-3-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: When you double-click a program (a game or a browser), what happens inside?',
            instruction: 'Think before reading.',
            options: [
              { id: 'a', text: 'The computer reads it all before running' },
              { id: 'b', text: 'Something runs the instructions one by one' },
              { id: 'c', text: 'The screen turns on' },
              { id: 'd', text: 'Nothing — you must type a command' }
            ],
            correct: 'b',
            feedback: { correct: 'Good — programs are run instruction by instruction.', incorrect: 'A program is run step by step by software.' } },

          { id: 't0-3-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The text contains "interpreter, shell, command, prompt, exit, script". Which topic will it cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How to write a website with Python' },
              { id: 'b', text: 'How to start, use and exit the Python interpreter' },
              { id: 'c', text: 'How to install a video game' },
              { id: 'd', text: 'How to draw a circle in Python' }
            ],
            correct: 'b',
            feedback: { correct: 'Right.', incorrect: 'The keywords are all about running the interpreter from a shell.' } },

          { id: 't0-3-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Choose the best summary.',
            instruction: 'Read quickly, then choose.',
            options: [
              { id: 'a', text: 'How to download Python from the internet' },
              { id: 'b', text: 'How to start, use, and exit the Python interpreter on different systems' },
              { id: 'c', text: 'The differences between Python 2 and Python 3' },
              { id: 'd', text: 'How to write your first program' }
            ],
            correct: 'b',
            feedback: { correct: 'Correct.', incorrect: 'The text covers starting and exiting the interpreter.' } },

          { id: 't0-3-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: Which key combination exits the interpreter on Windows?',
            instruction: 'Scan for the answer.',
            correctKeywords: ['control-z', 'ctrl-z', 'control z', 'ctrl z'],
            feedback: { correct: 'Correct — Control-Z on Windows.', incorrect: 'Look at the sentence about the end-of-file character.' } },

          { id: 't0-3-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True / False / Not Given: "The location of the Python interpreter is always the same on every computer."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' }, { id: 'c', text: 'Not Given' } ],
            correct: 'b',
            feedback: { correct: 'Correct — the text says other places are possible.', incorrect: 'The text says the directory is an installation option, so it varies.' } },

          { id: 't0-3-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: "with a file name argument" means…',
            instruction: 'Choose the best meaning.',
            options: [
              { id: 'a', text: 'you pass the file\'s name to the python command' },
              { id: 'b', text: 'you argue with the file' },
              { id: 'c', text: 'the file is named "argument"' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — an argument is a value you pass to a command.', incorrect: 'An "argument" here is a value given to the command.' } },

          { id: 't0-3-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its meaning.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'interpreter', def: 'the program that reads and runs Python code line-by-line' },
              { term: 'shell', def: 'the program where you type commands (Terminal, Command Prompt)' },
              { term: 'prompt', def: 'the symbol or text that asks you to type something' },
              { term: 'script', def: 'a saved file with code in it' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't0-3-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Write a short instruction (40–60 words) for a younger student called "How to start and exit Python". Use at least FOUR of: interpreter, shell, command, prompt, exit, script.',
            instruction: 'Write in English using the target vocabulary.',
            correctKeywords: ['interpreter', 'command', 'exit', 'shell'],
            feedback: { correct: 'Great instruction!', incorrect: 'Use at least four target words.' } },

          { id: 't0-3-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: Match the system to the exit key — which pair is correct?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'Unix → Control-D, Windows → Control-Z' },
              { id: 'b', text: 'Unix → Control-Z, Windows → Control-D' },
              { id: 'c', text: 'Both use Control-C' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct!', incorrect: 'Unix uses Control-D; Windows uses Control-Z.' } }
        ]
      },

      /* ---------- Unit 0.4 ---------- */
      {
        id: 'u0-4',
        title: 'Unit 0.4: The Python Debugger (pdb)',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Library — pdb, The Python Debugger',
          url: 'https://docs.python.org/3/library/pdb.html',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>pdb — The Python Debugger</h2>
<p>The module <code>pdb</code> defines an interactive source code <strong>debugger</strong> for Python programs. It supports setting (conditional) <strong>breakpoints</strong> and single <strong>stepping</strong> at the source line level, inspection of <strong>stack frames</strong>, source code listing, and evaluation of arbitrary Python code in the context of any stack frame.</p>
<p>It also supports <strong>post-mortem debugging</strong> and can be called under program control.</p>
<p>The debugger is extensible — it is actually defined as the class <code>Pdb</code>. The extension interface uses the modules <code>bdb</code> and <code>cmd</code>.</p>`
        },
        vocabulary: [
          { word: 'debugger', ru: 'отладчик', def: 'A tool that helps you find and fix errors in code', example: 'pdb is the Python debugger.' },
          { word: 'breakpoint', ru: 'точка останова', def: 'A marked place where the program pauses so you can inspect it', example: 'Set a breakpoint at line 10.' },
          { word: 'step', ru: 'шаг (пошаговое выполнение)', def: 'To run a program one line at a time', example: 'Step through the code line by line.' },
          { word: 'stack frame', ru: 'кадр стека', def: 'The data about one active function call', example: 'Inspect the current stack frame.' },
          { word: 'post-mortem debugging', ru: 'посмертная отладка', def: 'Examining a program after it has crashed', example: 'pdb supports post-mortem debugging.' }
        ],
        tasks: [
          { id: 't0-4-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: Your program does not work correctly. What is the most useful first step?',
            instruction: 'Think before reading.',
            options: [
              { id: 'a', text: 'Delete the whole program' },
              { id: 'b', text: 'Stop it at certain points and check the values' },
              { id: 'c', text: 'Restart the computer' },
              { id: 'd', text: 'Change the screen colour' }
            ],
            correct: 'b',
            feedback: { correct: 'Good — that is exactly what a debugger does.', incorrect: 'A debugger lets you pause and inspect — that is the useful step.' } },

          { id: 't0-4-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "debugger, breakpoint, stepping, stack frame". What will the text describe?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'A tool for finding and fixing errors in programs' },
              { id: 'b', text: 'A way to make games' },
              { id: 'c', text: 'A photo editor' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'These are all debugging terms.' } },

          { id: 't0-4-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary of the text?',
            instruction: 'Read quickly, then choose.',
            options: [
              { id: 'a', text: 'pdb is an interactive debugger that lets you set breakpoints and step through code.' },
              { id: 'b', text: 'pdb is a game engine.' },
              { id: 'c', text: 'pdb deletes errors automatically.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text describes the features of the pdb debugger.' } },

          { id: 't0-4-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: What is the name of the class that defines the debugger?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['pdb'],
            feedback: { correct: 'Correct — the class is called Pdb.', incorrect: 'Look for "defined as the class …".' } },

          { id: 't0-4-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "pdb can be called under program control."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — the text says exactly that.', incorrect: 'Re-read paragraph 2.' } },

          { id: 't0-4-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: "single stepping at the source line level" means…',
            instruction: 'Choose the best meaning.',
            options: [
              { id: 'a', text: 'running the program one line of code at a time' },
              { id: 'b', text: 'taking one physical step' },
              { id: 'c', text: 'deleting one line at a time' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — stepping = running line by line.', incorrect: '"Stepping" means executing one line at a time.' } },

          { id: 't0-4-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each debugging term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'debugger', def: 'a tool that helps find and fix errors' },
              { term: 'breakpoint', def: 'a marked place where the program pauses' },
              { term: 'step', def: 'to run a program one line at a time' },
              { term: 'stack frame', def: 'the data about one active function call' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't0-4-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: In 40–60 words, explain to a classmate what a debugger is and why it is useful. Use at least THREE of: debugger, breakpoint, step, inspect, error.',
            instruction: 'Write in English.',
            correctKeywords: ['debugger', 'error', 'breakpoint'],
            feedback: { correct: 'Great explanation!', incorrect: 'Use at least three target words.' } },

          { id: 't0-4-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: A breakpoint is used to…',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'pause the program at a chosen line so you can inspect it' },
              { id: 'b', text: 'break the computer' },
              { id: 'c', text: 'stop Python forever' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct!', incorrect: 'A breakpoint pauses execution at a chosen place.' } }
        ]
      },

      /* ---------- Unit 0.5 ---------- */
      {
        id: 'u0-5',
        title: 'Unit 0.5: Installing Python',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python — Using Python on Windows (Installation)',
          url: 'https://docs.python.org/3/using/windows.html#installation-steps',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Installation Steps</h2>
<p>Four Python 3.13 <strong>installers</strong> are available for <strong>download</strong> — two each for the 32-bit and 64-bit versions of the interpreter.</p>
<p>The <strong>web installer</strong> is a small initial download, and it will automatically download the required <strong>components</strong> as necessary.</p>
<p>The <strong>offline installer</strong> includes the components necessary for a default installation and only requires an internet connection for optional features.</p>
<p>Other kinds of installation packages may be available from python.org.</p>`
        },
        vocabulary: [
          { word: 'installer', ru: 'установщик', def: 'A program that puts software onto your computer', example: 'Run the Python installer.' },
          { word: 'download', ru: 'скачивать / загрузка', def: 'To copy a file from the internet to your computer', example: 'Download the installer first.' },
          { word: 'component', ru: 'компонент', def: 'One part of a larger piece of software', example: 'The installer downloads the required components.' },
          { word: 'web installer', ru: 'веб-установщик', def: 'A small installer that downloads parts as needed', example: 'The web installer is a small initial download.' },
          { word: 'offline installer', ru: 'автономный установщик', def: 'An installer that already contains everything needed', example: 'The offline installer works without internet.' },
          { word: 'default installation', ru: 'установка по умолчанию', def: 'The standard set of options chosen automatically', example: 'A default installation includes the basics.' }
        ],
        tasks: [
          { id: 't0-5-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: You want to put a new program on your computer. What do you usually run?',
            instruction: 'Think before reading.',
            options: [
              { id: 'a', text: 'An installer' },
              { id: 'b', text: 'A browser only' },
              { id: 'c', text: 'A calculator' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — an installer sets the software up.', incorrect: 'An installer is the program that sets up software.' } },

          { id: 't0-5-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "installer, download, components, web, offline". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Different ways to install Python' },
              { id: 'b', text: 'How to write a loop' },
              { id: 'c', text: 'The history of Windows' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are all about installation.' } },

          { id: 't0-5-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Python offers several installers — web and offline — for 32-bit and 64-bit systems.' },
              { id: 'b', text: 'Python can only be installed on Linux.' },
              { id: 'c', text: 'You cannot install Python without paying.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text describes the available installers.' } },

          { id: 't0-5-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: How many Python 3.13 installers are available for download?',
            instruction: 'Scan the first sentence.',
            correctKeywords: ['four', '4'],
            feedback: { correct: 'Correct — four installers.', incorrect: 'Look at the very first sentence.' } },

          { id: 't0-5-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "The offline installer needs the internet for every feature."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — it only needs the internet for OPTIONAL features.', incorrect: 'The offline installer only needs the internet for optional features.' } },

          { id: 't0-5-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: The main difference between the web installer and the offline installer is that…',
            instruction: 'Choose the best answer.',
            options: [
              { id: 'a', text: 'the web installer downloads components as needed; the offline one already contains them' },
              { id: 'b', text: 'the web installer is only for Linux' },
              { id: 'c', text: 'the offline installer cannot install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'Compare the two paragraphs about each installer.' } },

          { id: 't0-5-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'installer', def: 'a program that puts software onto your computer' },
              { term: 'download', def: 'to copy a file from the internet to your computer' },
              { term: 'component', def: 'one part of a larger piece of software' },
              { term: 'default installation', def: 'the standard set of options chosen automatically' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't0-5-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: In 40–60 words, advise a friend with slow internet which installer to choose and why. Use: installer, download, offline, components.',
            instruction: 'Write in English.',
            correctKeywords: ['offline', 'installer', 'download'],
            feedback: { correct: 'Good advice!', incorrect: 'Recommend the offline installer and use the target words.' } },

          { id: 't0-5-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: A friend has no stable internet. Which installer should they choose?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'The offline installer' },
              { id: 'b', text: 'The web installer' },
              { id: 'c', text: 'Neither — Python needs constant internet' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — the offline installer already contains everything.', incorrect: 'The offline installer works without a constant connection.' } }
        ]
      }
    ]
  },

  /* =====================================================
     MODULE 1 — Getting Started with Python
     ===================================================== */
  {
    id: 'mod1',
    title: 'Module 1: Getting Started with Python',
    level: 'beginner',
    icon: '🔢',
    color: '#1a7f37',
    description: 'Variables, numbers, data types, arithmetic, input/output and reading error messages.',
    learningObjectives: [
      'Use variables and recognise int and float types',
      'Apply arithmetic operators including // and %',
      'Use input() and print() correctly',
      'Read and understand Python error messages'
    ],
    lessons: [
      /* ---------- Unit 1.1 ---------- */
      {
        id: 'u1-1',
        title: 'Unit 1.1: Variables, Numbers, and Data Types',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — Numbers',
          url: 'https://docs.python.org/3/tutorial/introduction.html#numbers',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Numbers</h2>
<p>The interpreter acts as a simple calculator: you can type an <strong>expression</strong> at it and it will write the value. Expression syntax is straightforward: the <strong>operators</strong> <code>+</code>, <code>-</code>, <code>*</code> and <code>/</code> work just like in most other languages; parentheses <code>()</code> can be used for grouping.</p>
<pre><code>&gt;&gt;&gt; 2 + 2
4
&gt;&gt;&gt; 50 - 5*6
20
&gt;&gt;&gt; (50 - 5*6) / 4
5.0
&gt;&gt;&gt; 8 / 5  # division always returns a floating point number
1.6</code></pre>
<p>The integer numbers (e.g. 2, 4, 20) have type <code>int</code>, the ones with a fractional part (e.g. 5.0, 1.6) have type <code>float</code>.</p>
<p>The equal sign <code>=</code> is used to assign a value to a <strong>variable</strong>. Afterwards, no result is displayed before the next interactive prompt.</p>`
        },
        vocabulary: [
          { word: 'variable', ru: 'переменная', def: 'A name that stores a value', example: 'x = 5 creates a variable x.' },
          { word: 'expression', ru: 'выражение', def: 'A combination of values and operators that produces a value', example: '2 + 2 is an expression.' },
          { word: 'operator', ru: 'оператор', def: 'A symbol that performs an operation, such as + or *', example: 'The + operator adds numbers.' },
          { word: 'integer', ru: 'целое число', def: 'A whole number with no fractional part', example: '20 is an integer (int).' },
          { word: 'float', ru: 'число с плавающей точкой', def: 'A number with a fractional part', example: '1.6 is a float.' },
          { word: 'assign', ru: 'присваивать', def: 'To give a value to a variable', example: 'The = sign assigns a value.' }
        ],
        tasks: [
          { id: 't1-1-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: In maths, what is 7 ÷ 2?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: '3.5' }, { id: 'b', text: '3' }, { id: 'c', text: '14' } ],
            correct: 'a',
            feedback: { correct: 'Right — and Python agrees: 7 / 2 gives 3.5.', incorrect: '7 ÷ 2 = 3.5.' } },

          { id: 't1-1-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "expression, operator, int, float, variable". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How Python works with numbers and variables' },
              { id: 'b', text: 'How to draw shapes' },
              { id: 'c', text: 'The history of mathematics' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'These keywords are all about numbers and variables.' } },

          { id: 't1-1-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Python can act as a calculator; numbers are int or float, and = assigns values to variables.' },
              { id: 'b', text: 'Python cannot do maths.' },
              { id: 'c', text: 'All numbers in Python are integers.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text covers expressions, int/float, and assignment.' } },

          { id: 't1-1-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: What type do numbers with a fractional part have?',
            instruction: 'Scan for the type name.',
            correctKeywords: ['float'],
            feedback: { correct: 'Correct — float.', incorrect: 'Look for the type of 5.0 and 1.6.' } },

          { id: 't1-1-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "8 / 5 returns an integer in Python."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — division always returns a float (1.6).', incorrect: 'The text says division always returns a floating point number.' } },

          { id: 't1-1-6', type: 'fill-blank', stage: 'text', difficulty: 'beginner',
            prompt: 'Output prediction: Complete the results of these expressions.',
            instruction: 'Fill each blank with the value Python would print.',
            template: '2 + 2  →  [BLANK1]\n50 - 5*6  →  [BLANK2]\n8 / 5  →  [BLANK3]',
            blanks: [
              { id: 'b1', answer: '4' },
              { id: 'b2', answer: '20' },
              { id: 'b3', answer: '1.6' }
            ],
            feedback: { correct: 'Perfect arithmetic!', incorrect: 'Remember: * before -, and / always gives a float.' } },

          { id: 't1-1-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'variable', def: 'a name that stores a value' },
              { term: 'expression', def: 'a combination of values and operators that produces a value' },
              { term: 'operator', def: 'a symbol such as + or * that performs an operation' },
              { term: 'float', def: 'a number with a fractional part' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't1-1-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Write three lines of Python: assign 12 to a variable "apples", assign 4 to "boxes", and print apples / boxes. Then write ONE English sentence saying what type the result will be.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['apples', 'boxes', 'float'],
            feedback: { correct: 'Great — and yes, the result is a float (3.0).', incorrect: 'Use the variable names and note the result is a float.' } },

          { id: 't1-1-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: Which value is a float?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: '20' }, { id: 'b', text: '5.0' }, { id: 'c', text: '4' } ],
            correct: 'b',
            feedback: { correct: 'Correct — 5.0 has a fractional part.', incorrect: 'A float has a decimal point: 5.0.' } }
        ]
      },

      /* ---------- Unit 1.2 ---------- */
      {
        id: 'u1-2',
        title: 'Unit 1.2: Arithmetic Operators and Integer Division',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — Numbers (Division)',
          url: 'https://docs.python.org/3/tutorial/introduction.html#numbers',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Division and Other Operators</h2>
<p>Division (<code>/</code>) always returns a <strong>float</strong>. To do <strong>floor division</strong> and get an integer result you can use the <code>//</code> operator; to calculate the <strong>remainder</strong> you can use <code>%</code>:</p>
<pre><code>&gt;&gt;&gt; 17 / 3    # classic division returns a float
5.666666666666667
&gt;&gt;&gt; 17 // 3   # floor division discards the fractional part
5
&gt;&gt;&gt; 17 % 3    # the % operator returns the remainder of the division
2
&gt;&gt;&gt; 5 * 3 + 2 # floored quotient * divisor + remainder
17</code></pre>
<p>With Python, it is possible to use the <code>**</code> operator to calculate <strong>powers</strong>:</p>
<pre><code>&gt;&gt;&gt; 5 ** 2  # 5 squared
25
&gt;&gt;&gt; 2 ** 7  # 2 to the power of 7
128</code></pre>`
        },
        vocabulary: [
          { word: 'floor division', ru: 'целочисленное деление', def: 'Division that discards the fractional part, using //', example: '17 // 3 gives 5.' },
          { word: 'remainder', ru: 'остаток', def: 'What is left after division, found with %', example: '17 % 3 gives 2.' },
          { word: 'quotient', ru: 'частное', def: 'The result of a division', example: 'The floored quotient of 17 // 3 is 5.' },
          { word: 'power', ru: 'степень', def: 'A number multiplied by itself a number of times, using **', example: '5 ** 2 is 5 to the power 2.' },
          { word: 'discard', ru: 'отбрасывать', def: 'To throw away or not keep', example: 'Floor division discards the fractional part.' }
        ],
        tasks: [
          { id: 't1-2-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: You have 17 sweets to share equally among 3 friends. How many whole sweets does each get, and how many are left over?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: '5 each, 2 left over' },
              { id: 'b', text: '6 each, 0 left over' },
              { id: 'c', text: '3 each, 8 left over' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — 5 each with 2 remaining. That is // and %.', incorrect: '17 ÷ 3 = 5 with remainder 2.' } },

          { id: 't1-2-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "floor division, remainder, quotient, power". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Special division operators and the power operator' },
              { id: 'b', text: 'How to print text' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'These keywords describe arithmetic operators.' } },

          { id: 't1-2-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Python has // for floor division, % for remainder, and ** for powers.' },
              { id: 'b', text: 'Python can only do addition.' },
              { id: 'c', text: 'Division in Python always gives an integer.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text introduces //, % and **.' } },

          { id: 't1-2-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: Which operator returns the remainder of a division?',
            instruction: 'Scan for the symbol.',
            correctKeywords: ['%'],
            feedback: { correct: 'Correct — the % operator.', incorrect: 'Look for the operator used in "17 % 3".' } },

          { id: 't1-2-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "17 // 3 keeps the fractional part of the answer."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — floor division DISCARDS the fractional part.', incorrect: 'Floor division discards the fractional part — the result is 5.' } },

          { id: 't1-2-6', type: 'fill-blank', stage: 'text', difficulty: 'beginner',
            prompt: 'Output prediction: Complete the results.',
            instruction: 'Fill each blank with what Python would print.',
            template: '17 // 3  →  [BLANK1]\n17 % 3  →  [BLANK2]\n5 ** 2  →  [BLANK3]\n2 ** 7  →  [BLANK4]',
            blanks: [
              { id: 'b1', answer: '5' },
              { id: 'b2', answer: '2' },
              { id: 'b3', answer: '25' },
              { id: 'b4', answer: '128' }
            ],
            feedback: { correct: 'Perfect!', incorrect: '// keeps the whole part, % gives the remainder, ** is power.' } },

          { id: 't1-2-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each operator to its meaning.',
            instruction: 'Match operators to meanings.',
            pairs: [
              { term: '/', def: 'classic division — always returns a float' },
              { term: '//', def: 'floor division — discards the fractional part' },
              { term: '%', def: 'returns the remainder of the division' },
              { term: '**', def: 'raises a number to a power' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the code examples.' } },

          { id: 't1-2-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: 100 minutes is how many whole hours and how many minutes? Write Python code using // and % to print both numbers, then ONE English sentence explaining the result.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['//', '%'],
            feedback: { correct: 'Great — 100 // 60 = 1 hour, 100 % 60 = 40 minutes.', incorrect: 'Use 100 // 60 for hours and 100 % 60 for minutes.' } },

          { id: 't1-2-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: What does 20 % 6 return?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: '2' }, { id: 'b', text: '3' }, { id: 'c', text: '14' } ],
            correct: 'a',
            feedback: { correct: 'Correct — 20 = 6×3 + 2, so the remainder is 2.', incorrect: '20 ÷ 6 = 3 remainder 2.' } }
        ]
      },

      /* ---------- Unit 1.3 ---------- */
      {
        id: 'u1-3',
        title: 'Unit 1.3: Input and Output: input() and print()',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Library — input() and print()',
          url: 'https://docs.python.org/3/library/functions.html#input',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>input() and print()</h2>
<p><code>input([prompt])</code></p>
<p>If the <strong>prompt</strong> argument is present, it is written to standard output without a trailing newline. The function then reads a line from input, converts it to a <strong>string</strong> (stripping a trailing newline), and returns that. When EOF is read, <code>EOFError</code> is raised.</p>
<pre><code>&gt;&gt;&gt; s = input('--> ')
--> Monty Python's Flying Circus
&gt;&gt;&gt; s
"Monty Python's Flying Circus"</code></pre>
<p><code>print(*objects, sep=' ', end='\\n', file=None, flush=False)</code></p>
<p>Print objects to the text stream file, separated by <code>sep</code> and followed by <code>end</code>. Both <code>sep</code> and <code>end</code> must be strings.</p>`
        },
        vocabulary: [
          { word: 'input', ru: 'ввод', def: 'Data the user types into a program', example: 'input() reads a line from the user.' },
          { word: 'output', ru: 'вывод', def: 'Data the program shows to the user', example: 'print() produces output.' },
          { word: 'prompt', ru: 'подсказка ко вводу', def: 'A message shown to ask the user to type something', example: 'input(\'--> \') shows a prompt.' },
          { word: 'string', ru: 'строка', def: 'A sequence of characters', example: 'input() returns a string.' },
          { word: 'newline', ru: 'перевод строки', def: 'A character that ends a line of text', example: 'print() adds a newline at the end.' },
          { word: 'separator', ru: 'разделитель', def: 'A character placed between printed items (sep)', example: 'print uses a space as the default separator.' }
        ],
        tasks: [
          { id: 't1-3-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: A program needs your name. What must it do first?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Ask you and read what you type' },
              { id: 'b', text: 'Guess your name' },
              { id: 'c', text: 'Close itself' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — that is what input() does.', incorrect: 'A program reads what the user types — that is input.' } },

          { id: 't1-3-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "input, output, prompt, string, separator". What two things will the text explain?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How to read user input and how to print output' },
              { id: 'b', text: 'How to sort a list' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about input() and print().' } },

          { id: 't1-3-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'input() reads a line as a string; print() shows objects separated by sep and ended by end.' },
              { id: 'b', text: 'input() draws pictures.' },
              { id: 'c', text: 'print() reads from the user.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text describes what input() and print() do.' } },

          { id: 't1-3-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: What type of value does input() return?',
            instruction: 'Scan the first paragraph.',
            correctKeywords: ['string', 'str'],
            feedback: { correct: 'Correct — input() returns a string.', incorrect: 'The text says input() "converts it to a string".' } },

          { id: 't1-3-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "By default, print() separates objects with a comma."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — the default separator is a space (sep=\' \').', incorrect: 'Look at print()\'s signature: sep=\' \' — a space.' } },

          { id: 't1-3-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: input() returns the value of "42" typed by the user as…',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'the string "42", not the number 42' },
              { id: 'b', text: 'the number 42' },
              { id: 'c', text: 'a float 42.0' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — input() always returns a string.', incorrect: 'input() converts the line to a string — so "42" is text.' } },

          { id: 't1-3-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'input', def: 'data the user types into a program' },
              { term: 'output', def: 'data the program shows to the user' },
              { term: 'prompt', def: 'a message asking the user to type something' },
              { term: 'separator', def: 'a character placed between printed items' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't1-3-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Write Python that asks the user for their name with a prompt and then prints "Hello, <name>!". Then write ONE sentence explaining why you might need int() if you ask for a number.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['input', 'print'],
            feedback: { correct: 'Great — and yes, input() returns a string, so int() converts it to a number.', incorrect: 'Use input() with a prompt and print() with the name.' } },

          { id: 't1-3-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: What does the "end" argument of print() control?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'What is printed after all the objects (default: a newline)' },
              { id: 'b', text: 'The colour of the text' },
              { id: 'c', text: 'How fast the text appears' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'end is what follows the printed objects — by default a newline.' } }
        ]
      },

      /* ---------- Unit 1.4 ---------- */
      {
        id: 'u1-4',
        title: 'Unit 1.4: Reading Error Messages',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — Errors and Exceptions',
          url: 'https://docs.python.org/3/tutorial/errors.html',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Errors and Exceptions</h2>
<p>There are (at least) two distinguishable kinds of errors: <strong>syntax errors</strong> and <strong>exceptions</strong>.</p>
<h3>Syntax Errors</h3>
<p>Syntax errors, also known as <strong>parsing errors</strong>, are perhaps the most common kind of complaint you get while you are still learning Python:</p>
<pre><code>&gt;&gt;&gt; while True print('Hello world')
  File "&lt;stdin&gt;", line 1
    while True print('Hello world')
               ^^^^^
SyntaxError: invalid syntax</code></pre>
<p>The <strong>parser</strong> repeats the offending line and displays a little <strong>arrow</strong> pointing at the token where the error was detected.</p>
<h3>Exceptions</h3>
<p>Even if a statement is syntactically correct, it may cause an error when an attempt is made to execute it. Errors detected during execution are called exceptions.</p>`
        },
        vocabulary: [
          { word: 'syntax error', ru: 'синтаксическая ошибка', def: 'An error in the way code is written', example: 'A missing colon causes a syntax error.' },
          { word: 'exception', ru: 'исключение', def: 'An error detected while the program runs', example: 'Dividing by zero raises an exception.' },
          { word: 'parser', ru: 'синтаксический анализатор', def: 'The part of Python that reads and checks code structure', example: 'The parser found an error.' },
          { word: 'traceback', ru: 'трассировка', def: 'The report Python shows when an error happens', example: 'Read the traceback to find the line.' },
          { word: 'raise', ru: 'возбуждать (исключение)', def: 'To cause an exception to happen', example: 'EOFError is raised at end of file.' }
        ],
        tasks: [
          { id: 't1-4-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: Your program stops and shows red text. What is the BEST first reaction?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Read the message carefully — it tells you what is wrong' },
              { id: 'b', text: 'Close the program immediately' },
              { id: 'c', text: 'Ignore it' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — error messages are help, not punishment.', incorrect: 'Error messages explain the problem — always read them.' } },

          { id: 't1-4-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "syntax error, exception, parser, arrow". What will the text explain?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'The kinds of errors Python reports and how to read them' },
              { id: 'b', text: 'How to colour your code' },
              { id: 'c', text: 'The history of Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about error messages.' } },

          { id: 't1-4-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Python has two kinds of errors: syntax errors (bad writing) and exceptions (problems while running).' },
              { id: 'b', text: 'Python never produces errors.' },
              { id: 'c', text: 'All Python errors are syntax errors.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text distinguishes syntax errors from exceptions.' } },

          { id: 't1-4-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: What is another name for syntax errors, given in the text?',
            instruction: 'Scan the "Syntax Errors" paragraph.',
            correctKeywords: ['parsing error', 'parsing errors'],
            feedback: { correct: 'Correct — parsing errors.', incorrect: 'Look for "also known as …".' } },

          { id: 't1-4-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "An exception happens only when code is syntactically WRONG."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — exceptions happen even when syntax is correct.', incorrect: 'The text says exceptions can occur even if a statement is syntactically correct.' } },

          { id: 't1-4-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: In the error example, what does the little arrow (^^^^^) point at?',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'The token where the error was detected' },
              { id: 'b', text: 'The fastest line of code' },
              { id: 'c', text: 'The end of the file' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The arrow points at the token where the error was detected.' } },

          { id: 't1-4-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'syntax error', def: 'an error in the way code is written' },
              { term: 'exception', def: 'an error detected while the program runs' },
              { term: 'parser', def: 'the part of Python that checks code structure' },
              { term: 'raise', def: 'to cause an exception to happen' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't1-4-8', type: 'error-analysis', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Look at this error message. What kind of error is it, and what is most likely wrong?',
            instruction: 'Read the traceback and choose the best answer.',
            errorMessage: 'File "<stdin>", line 1\n    while True print(\'Hello world\')\n               ^^^^^\nSyntaxError: invalid syntax',
            options: [
              { id: 'a', text: 'A syntax error — a colon (:) is missing after "while True"' },
              { id: 'b', text: 'An exception — the file does not exist' },
              { id: 'c', text: 'No error at all' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — "while True" needs a colon before the body.', incorrect: 'It says SyntaxError; the while line needs a colon.' } },

          { id: 't1-4-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: Which is an EXCEPTION rather than a syntax error?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'Trying to divide a number by zero while the program runs' },
              { id: 'b', text: 'Forgetting a closing bracket when writing code' },
              { id: 'c', text: 'Forgetting a colon after "if"' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — dividing by zero is detected during execution.', incorrect: 'Exceptions appear while running; the others are written-code mistakes.' } }
        ]
      }
    ]
  },

  /* =====================================================
     MODULE 2 — Making Decisions
     ===================================================== */
  {
    id: 'mod2',
    title: 'Module 2: Making Decisions',
    level: 'beginner',
    icon: '🔀',
    color: '#9a6700',
    description: 'Conditional execution with if/elif/else, Boolean logic and comparison operators.',
    learningObjectives: [
      'Write if statements for conditional execution',
      'Use elif and else for multiple branches',
      'Apply Boolean operators and, or, not',
      'Build compound conditions with comparison operators'
    ],
    lessons: [
      /* ---------- Unit 2.1 ---------- */
      {
        id: 'u2-1',
        title: 'Unit 2.1: The if Statement',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — if Statements',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#if-statements',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>if Statements</h2>
<p>Perhaps the most well-known statement type is the <strong>if</strong> statement. For example:</p>
<pre><code>&gt;&gt;&gt; x = int(input("Please enter an integer: "))
Please enter an integer: 42
&gt;&gt;&gt; if x &lt; 0:
...     x = 0
...     print('Negative changed to zero')
... elif x == 0:
...     print('Zero')
... elif x == 1:
...     print('Single')
... else:
...     print('More')
...
More</code></pre>
<p>There can be zero or more <strong>elif</strong> parts, and the <strong>else</strong> part is optional. The keyword <code>elif</code> is short for <strong>'else if'</strong>, and is useful to avoid excessive indentation. An if … elif … elif … sequence is a substitute for the switch or case statements found in other languages.</p>`
        },
        vocabulary: [
          { word: 'condition', ru: 'условие', def: 'An expression that is either true or false', example: 'The condition x < 0 is checked first.' },
          { word: 'branch', ru: 'ветвь', def: 'One possible path the program can take', example: 'The else branch runs if nothing matched.' },
          { word: 'keyword', ru: 'ключевое слово', def: 'A word reserved by the language, such as if or else', example: 'elif is a Python keyword.' },
          { word: 'conditional execution', ru: 'условное выполнение', def: 'Running code only when a condition is true', example: 'if gives conditional execution.' },
          { word: 'optional', ru: 'необязательный', def: 'Something you may include or leave out', example: 'The else part is optional.' }
        ],
        tasks: [
          { id: 't2-1-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: In real life, "If it rains, take an umbrella." What decides whether you take the umbrella?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Whether the condition (it rains) is true' },
              { id: 'b', text: 'The colour of the umbrella' },
              { id: 'c', text: 'Nothing — you always take it' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — a condition decides. That is exactly how if works.', incorrect: 'The condition "it rains" decides the action.' } },

          { id: 't2-1-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "if, elif, else, condition, branch". What will the text explain?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How a program makes decisions' },
              { id: 'b', text: 'How to install Python' },
              { id: 'c', text: 'How to print colours' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'These keywords are about decisions and branches.' } },

          { id: 't2-1-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'The if statement runs code conditionally; elif and else add more branches.' },
              { id: 'b', text: 'The if statement repeats code many times.' },
              { id: 'c', text: 'if is only used to print numbers.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text is about conditional execution with if/elif/else.' } },

          { id: 't2-1-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: What is the keyword "elif" short for?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['else if'],
            feedback: { correct: 'Correct — "else if".', incorrect: 'Look for "elif is short for …".' } },

          { id: 't2-1-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "An if statement must always have an else part."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — the else part is optional.', incorrect: 'The text says the else part is optional.' } },

          { id: 't2-1-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: In the example, the user entered 42. Why did the program print "More"?',
            instruction: 'Apply what the text shows.',
            options: [
              { id: 'a', text: '42 is not < 0, not == 0, not == 1, so the else branch ran' },
              { id: 'b', text: '42 is negative' },
              { id: 'c', text: 'The program always prints "More"' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — none of the conditions matched, so else ran.', incorrect: '42 fails every if/elif test, so the else branch runs.' } },

          { id: 't2-1-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'condition', def: 'an expression that is either true or false' },
              { term: 'branch', def: 'one possible path the program can take' },
              { term: 'keyword', def: 'a word reserved by the language' },
              { term: 'optional', def: 'something you may include or leave out' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't2-1-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Write an if/else statement that reads an integer "age" and prints "Adult" if age is 18 or more, otherwise "Minor". Then write ONE sentence describing what your condition checks.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['if', 'else', 'age'],
            feedback: { correct: 'Great — you used a clear condition and two branches.', incorrect: 'Use if age >= 18: … else: … with print statements.' } },

          { id: 't2-1-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: How many elif parts can an if statement have?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'Zero or more' },
              { id: 'b', text: 'Exactly one' },
              { id: 'c', text: 'Exactly two' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — zero or more elif parts are allowed.', incorrect: 'The text says "zero or more elif parts".' } }
        ]
      },

      /* ---------- Unit 2.2 ---------- */
      {
        id: 'u2-2',
        title: 'Unit 2.2: elif and else — Multiple Branches',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Reference — The if statement',
          url: 'https://docs.python.org/3/reference/compound_stmts.html#the-if-statement',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>The if statement</h2>
<p>The if statement is used for <strong>conditional execution</strong>:</p>
<pre><code>if_stmt ::=  "if" assignment_expression ":" suite
             ("elif" assignment_expression ":" suite)*
             ["else" ":" suite]</code></pre>
<p>It selects exactly one of the <strong>suites</strong> by <strong>evaluating</strong> the expressions one by one until one is found to be <strong>true</strong>; then that suite is executed. If all expressions are false, the suite of the else <strong>clause</strong>, if present, is executed.</p>`
        },
        vocabulary: [
          { word: 'suite', ru: 'блок (тело)', def: 'A group of statements that form the body of a clause', example: 'Each branch has its own suite.' },
          { word: 'evaluate', ru: 'вычислять', def: 'To work out the value of an expression', example: 'Python evaluates the conditions one by one.' },
          { word: 'clause', ru: 'часть оператора', def: 'One named part of a statement, such as the else clause', example: 'The else clause runs if nothing matched.' },
          { word: 'true', ru: 'истина', def: 'A value meaning the condition holds', example: 'The first true condition is chosen.' },
          { word: 'false', ru: 'ложь', def: 'A value meaning the condition does not hold', example: 'If all conditions are false, else runs.' }
        ],
        tasks: [
          { id: 't2-2-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: A grading system gives A, B, C or F. How many of those grades does ONE student get?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Exactly one' },
              { id: 'b', text: 'All of them' },
              { id: 'c', text: 'None' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — exactly one. if/elif/else picks exactly one branch.', incorrect: 'A student gets exactly one grade — like if/elif/else.' } },

          { id: 't2-2-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "suite, evaluate, clause, true, false". What will the text be about?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How Python chooses which branch of an if statement to run' },
              { id: 'b', text: 'How to make a website' },
              { id: 'c', text: 'How to sort numbers' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords describe how if statements are evaluated.' } },

          { id: 't2-2-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'An if statement evaluates conditions one by one and runs exactly one suite.' },
              { id: 'b', text: 'An if statement runs every suite.' },
              { id: 'c', text: 'An if statement runs no suites.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'It selects EXACTLY ONE suite.' } },

          { id: 't2-2-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: How many suites does the if statement select?',
            instruction: 'Scan the second paragraph.',
            correctKeywords: ['one', 'exactly one'],
            feedback: { correct: 'Correct — exactly one.', incorrect: 'Look for "selects exactly one of the suites".' } },

          { id: 't2-2-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "If all conditions are false and there is no else clause, no suite is executed."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — the else clause runs "if present"; without it, nothing runs.', incorrect: 'The else clause runs only "if present" — otherwise nothing runs.' } },

          { id: 't2-2-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: Python evaluates the conditions…',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'one by one, until one is found to be true' },
              { id: 'b', text: 'all at the same time' },
              { id: 'c', text: 'starting from the last one' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text says conditions are evaluated one by one.' } },

          { id: 't2-2-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'suite', def: 'a group of statements forming the body of a clause' },
              { term: 'evaluate', def: 'to work out the value of an expression' },
              { term: 'clause', def: 'one named part of a statement' },
              { term: 'false', def: 'a value meaning the condition does not hold' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't2-2-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Write an if/elif/else that reads a "score" and prints "High" for 80+, "Medium" for 50–79, and "Low" for less than 50. Then write ONE sentence about why order matters.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['if', 'elif', 'else', 'score'],
            feedback: { correct: 'Great — and order matters because the first true condition wins.', incorrect: 'Use if score >= 80 … elif score >= 50 … else …' } },

          { id: 't2-2-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: When does the else clause run?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'When all the if/elif conditions are false' },
              { id: 'b', text: 'Always, before the if' },
              { id: 'c', text: 'Never' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'else runs only when every other condition is false.' } }
        ]
      },

      /* ---------- Unit 2.3 ---------- */
      {
        id: 'u2-3',
        title: 'Unit 2.3: Boolean Logic — and, or, not',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Library — Boolean Operations',
          url: 'https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Boolean Operations — and, or, not</h2>
<p>These are the <strong>Boolean operations</strong>, ordered by ascending <strong>priority</strong>:</p>
<pre><code>x or y    if x is false, then y, else x
x and y   if x is false, then x, else y
not x     if x is false, then True, else False</code></pre>
<p>Notes:</p>
<ul>
<li><code>or</code> is a <strong>short-circuit operator</strong>, so it only evaluates the second argument if the first one is false.</li>
<li><code>and</code> is also a short-circuit operator, so it only evaluates the second argument if the first one is true.</li>
<li><code>not</code> has a lower priority than non-Boolean operators.</li>
</ul>`
        },
        vocabulary: [
          { word: 'Boolean', ru: 'логический', def: 'A value or expression that is either true or false', example: 'and, or, not are Boolean operators.' },
          { word: 'priority', ru: 'приоритет', def: 'The order in which operators are applied', example: 'not has a lower priority.' },
          { word: 'short-circuit', ru: 'короткое замыкание', def: 'Stopping evaluation as soon as the result is known', example: 'or is a short-circuit operator.' },
          { word: 'argument', ru: 'аргумент', def: 'A value given to an operator or function', example: 'or evaluates the second argument only if needed.' },
          { word: 'operand', ru: 'операнд', def: 'A value an operator works on', example: 'x and y has two operands.' }
        ],
        tasks: [
          { id: 't2-3-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: "You can enter IF you have a ticket AND you are over 12." How many conditions must be true?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Both of them' },
              { id: 'b', text: 'Only one' },
              { id: 'c', text: 'None' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — "and" needs both conditions true.', incorrect: '"and" requires both conditions to be true.' } },

          { id: 't2-3-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "Boolean, priority, short-circuit, argument". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How the operators and, or, not work' },
              { id: 'b', text: 'How to read a file' },
              { id: 'c', text: 'How to draw a triangle' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords describe Boolean operators.' } },

          { id: 't2-3-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'and, or, not are Boolean operators; and/or are short-circuit operators.' },
              { id: 'b', text: 'Boolean operators add numbers.' },
              { id: 'c', text: 'not always returns a number.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text describes the three Boolean operators.' } },

          { id: 't2-3-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: Which operator only evaluates its second argument when the first one is TRUE?',
            instruction: 'Scan the notes.',
            correctKeywords: ['and'],
            feedback: { correct: 'Correct — "and".', incorrect: 'Look at the note about "and".' } },

          { id: 't2-3-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "or evaluates the second argument even when the first one is true."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — or short-circuits: if the first is true it stops.', incorrect: 'or only evaluates the second argument if the first is false.' } },

          { id: 't2-3-6', type: 'fill-blank', stage: 'text', difficulty: 'beginner',
            prompt: 'Output prediction: Complete each Boolean result (True or False).',
            instruction: 'Fill each blank with True or False.',
            template: 'True and False  →  [BLANK1]\nTrue or False  →  [BLANK2]\nnot True  →  [BLANK3]',
            blanks: [
              { id: 'b1', answer: 'False' },
              { id: 'b2', answer: 'True' },
              { id: 'b3', answer: 'False' }
            ],
            feedback: { correct: 'Perfect Boolean logic!', incorrect: 'and needs both true; or needs one true; not flips the value.' } },

          { id: 't2-3-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'Boolean', def: 'a value that is either true or false' },
              { term: 'priority', def: 'the order in which operators are applied' },
              { term: 'short-circuit', def: 'stopping evaluation as soon as the result is known' },
              { term: 'operand', def: 'a value an operator works on' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't2-3-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Write an if statement that prints "Allowed" only when "has_ticket" is True AND "age" is 12 or more. Then write ONE sentence explaining what "and" requires.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['and', 'if'],
            feedback: { correct: 'Great — "and" requires both conditions to be true.', incorrect: 'Use: if has_ticket and age >= 12:' } },

          { id: 't2-3-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: What does "not False" evaluate to?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' }, { id: 'c', text: '0' } ],
            correct: 'a',
            feedback: { correct: 'Correct — not flips False to True.', incorrect: 'not reverses the value: not False is True.' } }
        ]
      },

      /* ---------- Unit 2.4 ---------- */
      {
        id: 'u2-4',
        title: 'Unit 2.4: Comparison Operators and Compound Conditions',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python Tutorial — More on Conditions',
          url: 'https://docs.python.org/3/tutorial/datastructures.html#more-on-conditions',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>More on Conditions</h2>
<p>The conditions used in while and if statements can contain any operators, not just comparisons.</p>
<p>The comparison operators <code>in</code> and <code>not in</code> are <strong>membership tests</strong> that determine whether a value is in (or not in) a <strong>container</strong>. The operators <code>is</code> and <code>is not</code> compare whether two objects are really the same object.</p>
<p>All comparison operators have the same priority, which is lower than that of all numerical operators.</p>
<p>Comparisons can be <strong>chained</strong>. For example, <code>a &lt; b == c</code> tests whether <code>a</code> is less than <code>b</code> and moreover <code>b</code> equals <code>c</code>.</p>`
        },
        vocabulary: [
          { word: 'comparison operator', ru: 'оператор сравнения', def: 'An operator like <, >, == that compares two values', example: 'a < b uses a comparison operator.' },
          { word: 'membership test', ru: 'проверка принадлежности', def: 'A check of whether a value is inside a container, using in / not in', example: 'x in list is a membership test.' },
          { word: 'container', ru: 'контейнер', def: 'An object that holds other values, such as a list or string', example: 'A list is a container.' },
          { word: 'chained comparison', ru: 'цепочка сравнений', def: 'Writing several comparisons in one expression, like a < b < c', example: 'a < b == c is a chained comparison.' },
          { word: 'identity', ru: 'тождественность', def: 'Whether two names refer to the very same object (is)', example: 'is checks identity, not equality.' }
        ],
        tasks: [
          { id: 't2-4-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: To check "is this number between 1 and 10?", how many comparisons do you naturally make?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Two — greater than 1 AND less than 10' },
              { id: 'b', text: 'One' },
              { id: 'c', text: 'None' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — two comparisons. Python can chain them: 1 < n < 10.', incorrect: 'You compare against both ends — two comparisons.' } },

          { id: 't2-4-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: The keywords are "comparison operator, membership test, container, chained". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Comparison operators and how to combine conditions' },
              { id: 'b', text: 'How to install packages' },
              { id: 'c', text: 'How to print images' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about comparisons and conditions.' } },

          { id: 't2-4-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Conditions can use in/not in, is/is not, and chained comparisons.' },
              { id: 'b', text: 'Conditions can only use numbers.' },
              { id: 'c', text: 'Comparisons cannot be combined.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text covers membership tests, identity and chaining.' } },

          { id: 't2-4-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: Which two operators are membership tests?',
            instruction: 'Scan paragraph 2.',
            correctKeywords: ['in', 'not in'],
            feedback: { correct: 'Correct — in and not in.', incorrect: 'Look for "membership tests".' } },

          { id: 't2-4-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "Comparison operators have a HIGHER priority than numerical operators."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — they have a LOWER priority than numerical operators.', incorrect: 'The text says their priority is LOWER than numerical operators.' } },

          { id: 't2-4-6', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Detailed comprehension: What does "a < b == c" test?',
            instruction: 'Apply what the text says about chaining.',
            options: [
              { id: 'a', text: 'a is less than b, AND b equals c' },
              { id: 'b', text: 'a is less than b only' },
              { id: 'c', text: 'a equals c' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — chained comparisons combine with "and".', incorrect: 'A chained comparison tests both parts together.' } },

          { id: 't2-4-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'membership test', def: 'a check of whether a value is in a container' },
              { term: 'container', def: 'an object that holds other values' },
              { term: 'chained comparison', def: 'several comparisons in one expression' },
              { term: 'identity', def: 'whether two names refer to the same object' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't2-4-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: Write an if statement that prints "In range" when an integer "n" is between 1 and 100 inclusive, using a chained comparison. Then write ONE sentence about why chaining is clearer than two separate comparisons.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['if', 'n'],
            feedback: { correct: 'Great — 1 <= n <= 100 is clear and concise.', incorrect: 'Use: if 1 <= n <= 100:' } },

          { id: 't2-4-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: Which expression checks if "apple" is one of the items in the list "fruits"?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: '"apple" in fruits' },
              { id: 'b', text: '"apple" == fruits' },
              { id: 'c', text: 'fruits is "apple"' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — "in" is the membership test.', incorrect: 'Use the membership operator "in".' } }
        ]
      }
    ]
  },

  /* =====================================================
     MODULE 3 — Repeating Actions: Loops
     ===================================================== */
  {
    id: 'mod3',
    title: 'Module 3: Repeating Actions — Loops',
    level: 'beginner',
    icon: '🔁',
    color: '#bf3989',
    description: 'for and while loops, the range() function, and loop control with break, continue and else.',
    learningObjectives: [
      'Use the for statement to iterate over sequences',
      'Generate number sequences with range()',
      'Write while loops with correct conditions',
      'Control loops with break, continue and else'
    ],
    lessons: [
      /* ---------- Unit 3.1 ---------- */
      {
        id: 'u3-1',
        title: 'Unit 3.1: The for Statement',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — for Statements',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#for-statements',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>for Statements</h2>
<p>The <strong>for</strong> statement in Python differs a bit from what you may be used to in C or Pascal. Rather than always <strong>iterating</strong> over an arithmetic progression of numbers, Python's for statement iterates over the items of any <strong>sequence</strong> (a list or a string), in the order that they appear in the sequence.</p>
<pre><code>&gt;&gt;&gt; # Measure some strings:
&gt;&gt;&gt; words = ['cat', 'window', 'defenestrate']
&gt;&gt;&gt; for w in words:
...     print(w, len(w))
...
cat 3
window 6
defenestrate 12</code></pre>
<p>Code that modifies a collection while iterating over that same collection can be tricky to get right. Instead, it is usually more straightforward to loop over a copy of the collection or to create a new collection.</p>`
        },
        vocabulary: [
          { word: 'iterate', ru: 'перебирать', def: 'To go through items one by one', example: 'The for loop iterates over the list.' },
          { word: 'sequence', ru: 'последовательность', def: 'An ordered collection such as a list or string', example: 'A string is a sequence of characters.' },
          { word: 'item', ru: 'элемент', def: 'One value in a sequence', example: 'Each item of the list is printed.' },
          { word: 'collection', ru: 'коллекция', def: 'A group of values stored together', example: 'A list is a collection.' },
          { word: 'loop variable', ru: 'переменная цикла', def: 'The variable that takes each item in turn', example: 'In "for w in words", w is the loop variable.' }
        ],
        tasks: [
          { id: 't3-1-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: You have a list of names and must greet each one. What do you do?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Go through the names one by one' },
              { id: 'b', text: 'Greet only the first name' },
              { id: 'c', text: 'Greet nobody' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — going through items one by one is iteration.', incorrect: 'You handle each name in turn — that is iteration.' } },

          { id: 't3-1-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "for, iterate, sequence, item". What will the text explain?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How the for loop goes through items of a sequence' },
              { id: 'b', text: 'How to install Python' },
              { id: 'c', text: 'How to handle errors' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about the for loop.' } },

          { id: 't3-1-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Python\'s for loop iterates over the items of any sequence in order.' },
              { id: 'b', text: 'Python\'s for loop only counts numbers.' },
              { id: 'c', text: 'The for loop runs once.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The for loop goes over items of any sequence.' } },

          { id: 't3-1-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: In the example, what two things are printed for each word?',
            instruction: 'Scan the code example.',
            correctKeywords: ['word', 'length', 'len'],
            feedback: { correct: 'Correct — the word and its length.', incorrect: 'Look at print(w, len(w)) — the word and its length.' } },

          { id: 't3-1-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "Python\'s for loop can only iterate over numbers."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — it iterates over ANY sequence, e.g. a list or string.', incorrect: 'The text says for iterates over the items of any sequence.' } },

          { id: 't3-1-6', type: 'fill-blank', stage: 'text', difficulty: 'beginner',
            prompt: 'Output prediction: Complete the output of the example loop.',
            instruction: 'Fill each blank with the length printed.',
            template: 'cat → [BLANK1]\nwindow → [BLANK2]\ndefenestrate → [BLANK3]',
            blanks: [
              { id: 'b1', answer: '3' },
              { id: 'b2', answer: '6' },
              { id: 'b3', answer: '12' }
            ],
            feedback: { correct: 'Perfect — you counted the characters correctly.', incorrect: 'Count the letters in each word.' } },

          { id: 't3-1-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'iterate', def: 'to go through items one by one' },
              { term: 'sequence', def: 'an ordered collection such as a list or string' },
              { term: 'item', def: 'one value in a sequence' },
              { term: 'loop variable', def: 'the variable that takes each item in turn' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't3-1-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Write a for loop that goes through the list ["apple", "banana", "cherry"] and prints each fruit in upper case. Then write ONE sentence naming your loop variable.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['for', 'in', 'upper'],
            feedback: { correct: 'Great — your for loop iterates over the fruit list.', incorrect: 'Use: for fruit in [...]: print(fruit.upper())' } },

          { id: 't3-1-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: In "for c in \'Python\':", what does c take on each pass?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'Each character of the string in turn' },
              { id: 'b', text: 'The whole string each time' },
              { id: 'c', text: 'A number from 0 to 5' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — a string is a sequence of characters.', incorrect: 'A for loop over a string gives one character at a time.' } }
        ]
      },

      /* ---------- Unit 3.2 ---------- */
      {
        id: 'u3-2',
        title: 'Unit 3.2: The range() Function',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — The range() Function',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#the-range-function',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>The range() Function</h2>
<p>If you do need to iterate over a sequence of numbers, the built-in function <strong>range()</strong> comes in handy. It <strong>generates</strong> arithmetic progressions:</p>
<pre><code>&gt;&gt;&gt; for i in range(5):
...     print(i)
...
0
1
2
3
4</code></pre>
<p>The given <strong>end point</strong> is never part of the generated sequence; <code>range(10)</code> generates 10 values, the legal <strong>indices</strong> for items of a sequence of length 10. It is possible to let the range <strong>start</strong> at another number, or to specify a different <strong>increment</strong> (even negative):</p>
<pre><code>range(5, 10)      # 5, 6, 7, 8, 9
range(0, 10, 3)   # 0, 3, 6, 9
range(-10, -100, -30)   # -10, -40, -70</code></pre>`
        },
        vocabulary: [
          { word: 'range', ru: 'диапазон', def: 'A built-in function that generates a sequence of numbers', example: 'range(5) gives 0,1,2,3,4.' },
          { word: 'generate', ru: 'порождать', def: 'To produce values one after another', example: 'range() generates numbers.' },
          { word: 'end point', ru: 'конечная точка', def: 'The stopping value, which is not included', example: 'The end point is never part of the sequence.' },
          { word: 'increment', ru: 'шаг / приращение', def: 'How much the value goes up each step', example: 'range(0,10,3) uses an increment of 3.' },
          { word: 'index', ru: 'индекс', def: 'The position number of an item in a sequence', example: 'range gives the legal indices.' }
        ],
        tasks: [
          { id: 't3-2-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: You want to do something 5 times. What do you need?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'A way to count from 0 to 4' },
              { id: 'b', text: 'Five separate programs' },
              { id: 'c', text: 'A list of names' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — counting is exactly what range() gives you.', incorrect: 'You need a counter — range() provides it.' } },

          { id: 't3-2-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "range, generate, end point, increment". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How range() produces sequences of numbers' },
              { id: 'b', text: 'How to read a file' },
              { id: 'c', text: 'How to define a class' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords describe the range() function.' } },

          { id: 't3-2-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'range() generates number sequences; the end point is excluded and you can set start and increment.' },
              { id: 'b', text: 'range() reads from the user.' },
              { id: 'c', text: 'range() only makes the number 5.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text explains range() with start, stop and step.' } },

          { id: 't3-2-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: Is the end point of a range included in the generated sequence? (yes / no)',
            instruction: 'Scan paragraph 2.',
            correctKeywords: ['no'],
            feedback: { correct: 'Correct — the end point is never part of the sequence.', incorrect: 'The text says the end point is NEVER part of the sequence.' } },

          { id: 't3-2-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "range(10) generates the numbers 1 to 10."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — range(10) gives 0 to 9 (ten values).', incorrect: 'range(10) generates 0..9 — it starts at 0 and excludes 10.' } },

          { id: 't3-2-6', type: 'fill-blank', stage: 'text', difficulty: 'beginner',
            prompt: 'Output prediction: Write the first and last numbers each range generates.',
            instruction: 'Fill in the blanks.',
            template: 'range(5)  →  first: [BLANK1], last: [BLANK2]\nrange(5, 10)  →  first: [BLANK3], last: [BLANK4]\nrange(0, 10, 3)  →  last: [BLANK5]',
            blanks: [
              { id: 'b1', answer: '0' },
              { id: 'b2', answer: '4' },
              { id: 'b3', answer: '5' },
              { id: 'b4', answer: '9' },
              { id: 'b5', answer: '9' }
            ],
            feedback: { correct: 'Perfect — you understand start, stop and step.', incorrect: 'Remember the stop value is excluded.' } },

          { id: 't3-2-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'range', def: 'a function that generates a sequence of numbers' },
              { term: 'generate', def: 'to produce values one after another' },
              { term: 'end point', def: 'the stopping value, which is not included' },
              { term: 'increment', def: 'how much the value goes up each step' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't3-2-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Write a for loop using range() that prints all even numbers from 0 to 10. Then write ONE sentence explaining the increment you used.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['range', 'for'],
            feedback: { correct: 'Great — range(0, 11, 2) uses an increment of 2.', incorrect: 'Use range(0, 11, 2) — start 0, stop 11, step 2.' } },

          { id: 't3-2-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: How many values does range(3) generate?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: '3 (0, 1, 2)' }, { id: 'b', text: '4 (0, 1, 2, 3)' }, { id: 'c', text: '2 (1, 2)' } ],
            correct: 'a',
            feedback: { correct: 'Correct — 0, 1, 2.', incorrect: 'range(3) starts at 0 and excludes 3 → 0,1,2.' } }
        ]
      },

      /* ---------- Unit 3.3 ---------- */
      {
        id: 'u3-3',
        title: 'Unit 3.3: The while Loop',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — The while Loop',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#first-steps-towards-programming',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>The while Loop</h2>
<p>We can write an initial sub-sequence of the Fibonacci series as follows:</p>
<pre><code>&gt;&gt;&gt; a, b = 0, 1
&gt;&gt;&gt; while a &lt; 10:
...     print(a)
...     a, b = b, a+b
...
0
1
1
2
3
5
8</code></pre>
<p>The <strong>while</strong> loop executes as long as the <strong>condition</strong> (here: <code>a &lt; 10</code>) remains <strong>true</strong>. In Python, like in C, any non-zero integer value is true; zero is false. The condition may also be a string or list value — anything with a non-zero length is true, empty sequences are false. The <strong>body</strong> of the loop is indented.</p>`
        },
        vocabulary: [
          { word: 'while loop', ru: 'цикл while', def: 'A loop that repeats as long as a condition is true', example: 'The while loop runs until a >= 10.' },
          { word: 'condition', ru: 'условие', def: 'The expression checked before each pass of the loop', example: 'The condition a < 10 controls the loop.' },
          { word: 'body', ru: 'тело (цикла)', def: 'The indented statements inside the loop', example: 'The body of the loop is indented.' },
          { word: 'true', ru: 'истина', def: 'A value that keeps the loop running', example: 'A non-zero value is true.' },
          { word: 'infinite loop', ru: 'бесконечный цикл', def: 'A loop whose condition never becomes false', example: 'Forgetting to change the variable causes an infinite loop.' }
        ],
        tasks: [
          { id: 't3-3-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: "Keep stirring while the soup is cold." When do you stop stirring?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'When the soup is no longer cold' },
              { id: 'b', text: 'Never' },
              { id: 'c', text: 'Immediately' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — you stop when the condition becomes false. Same as while.', incorrect: 'You stop when the condition (soup is cold) is no longer true.' } },

          { id: 't3-3-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "while, condition, body, true". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How a while loop repeats code while a condition is true' },
              { id: 'b', text: 'How to define functions' },
              { id: 'c', text: 'How to sort a list' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords describe the while loop.' } },

          { id: 't3-3-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'A while loop repeats its body as long as the condition stays true.' },
              { id: 'b', text: 'A while loop runs exactly once.' },
              { id: 'c', text: 'A while loop never stops.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The while loop runs WHILE the condition is true.' } },

          { id: 't3-3-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: In Python, is zero considered true or false?',
            instruction: 'Scan the text.',
            correctKeywords: ['false'],
            feedback: { correct: 'Correct — zero is false.', incorrect: 'The text says zero is false; non-zero is true.' } },

          { id: 't3-3-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "An empty list is considered true in a while condition."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — empty sequences are false.', incorrect: 'The text says empty sequences are false.' } },

          { id: 't3-3-6', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Detailed comprehension: Why does the loop "while a < 10" eventually stop?',
            instruction: 'Apply what you read.',
            options: [
              { id: 'a', text: 'Because a grows each pass until it is no longer less than 10' },
              { id: 'b', text: 'Because Python loops always stop after 7 times' },
              { id: 'c', text: 'Because print() ends the loop' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — a increases until the condition becomes false.', incorrect: 'a keeps growing; when a >= 10 the condition is false and the loop ends.' } },

          { id: 't3-3-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'while loop', def: 'a loop that repeats as long as a condition is true' },
              { term: 'condition', def: 'the expression checked before each pass' },
              { term: 'body', def: 'the indented statements inside the loop' },
              { term: 'infinite loop', def: 'a loop whose condition never becomes false' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't3-3-8', type: 'code-fix', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: This while loop runs forever (infinite loop). Fix it so it counts down from 5 and stops.',
            instruction: 'Add the missing line that changes the variable.',
            buggyCode: 'n = 5\nwhile n > 0:\n    print(n)',
            correctCode: 'n = 5\nwhile n > 0:\n    print(n)\n    n = n - 1',
            feedback: { correct: 'Perfect — now n decreases until the condition is false.', incorrect: 'You must change n inside the loop, e.g. n = n - 1.' } },

          { id: 't3-3-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: What causes an infinite loop?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'A condition that never becomes false' },
              { id: 'b', text: 'Using print() inside the loop' },
              { id: 'c', text: 'Indenting the loop body' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'An infinite loop happens when the condition never turns false.' } }
        ]
      },

      /* ---------- Unit 3.4 ---------- */
      {
        id: 'u3-4',
        title: 'Unit 3.4: Loop Control — break, continue, and else',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python Tutorial — break, continue and else on Loops',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#break-and-continue-statements-and-else-clauses-on-loops',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>break, continue, and else Clauses on Loops</h2>
<p>The <strong>break</strong> statement breaks out of the innermost enclosing for or while loop.</p>
<p>The <strong>continue</strong> statement continues with the next <strong>iteration</strong> of the loop.</p>
<p>A for or while loop can include an <strong>else clause</strong>. In a for loop, the else clause is executed after the loop reaches its final iteration. In a while loop, it is executed after the loop's condition becomes false.</p>
<p>In either kind of loop, the else clause is <strong>NOT</strong> executed if the loop was <strong>terminated</strong> by a break.</p>`
        },
        vocabulary: [
          { word: 'break', ru: 'прервать (break)', def: 'A statement that exits the loop immediately', example: 'break stops the loop early.' },
          { word: 'continue', ru: 'продолжить (continue)', def: 'A statement that skips to the next iteration', example: 'continue jumps to the next pass.' },
          { word: 'iteration', ru: 'итерация', def: 'One single pass through the loop body', example: 'continue starts the next iteration.' },
          { word: 'else clause', ru: 'else-часть цикла', def: 'A loop part that runs when the loop finishes normally', example: 'The else clause runs if there was no break.' },
          { word: 'terminate', ru: 'завершать', def: 'To end or stop something', example: 'break terminates the loop.' }
        ],
        tasks: [
          { id: 't3-4-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: You are searching a shelf for one book. You find it on the third try. What do you do?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Stop searching immediately' },
              { id: 'b', text: 'Keep checking every book' },
              { id: 'c', text: 'Start again from the beginning' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — you stop early. That is what break does.', incorrect: 'Once found, you stop — that is break.' } },

          { id: 't3-4-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: The keywords are "break, continue, iteration, else clause". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How to control the flow of a loop' },
              { id: 'b', text: 'How to install Python' },
              { id: 'c', text: 'How to format strings' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords describe loop control.' } },

          { id: 't3-4-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'break exits a loop; continue skips to the next iteration; else runs if there was no break.' },
              { id: 'b', text: 'break and continue do the same thing.' },
              { id: 'c', text: 'Loops cannot be controlled in Python.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text describes break, continue and the else clause.' } },

          { id: 't3-4-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: Which statement continues with the NEXT iteration of the loop?',
            instruction: 'Scan paragraph 2.',
            correctKeywords: ['continue'],
            feedback: { correct: 'Correct — continue.', incorrect: 'Look for the statement that "continues with the next iteration".' } },

          { id: 't3-4-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "If a loop is terminated by break, its else clause still runs."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — the else clause is NOT executed after a break.', incorrect: 'The text says else is NOT executed if the loop was terminated by break.' } },

          { id: 't3-4-6', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Detailed comprehension: In a while loop, when does the else clause run?',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'After the loop\'s condition becomes false (with no break)' },
              { id: 'b', text: 'Before the loop starts' },
              { id: 'c', text: 'Every iteration' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'In a while loop, else runs after the condition becomes false.' } },

          { id: 't3-4-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'break', def: 'a statement that exits the loop immediately' },
              { term: 'continue', def: 'a statement that skips to the next iteration' },
              { term: 'iteration', def: 'one single pass through the loop body' },
              { term: 'else clause', def: 'a loop part that runs if the loop finished without a break' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't3-4-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: Write a for loop over range(1, 20) that prints the first number divisible by 7, then uses break to stop. Then write ONE sentence about why break is useful here.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['for', 'break', '%'],
            feedback: { correct: 'Great — break stops the search as soon as the answer is found.', incorrect: 'Use: if i % 7 == 0: print(i); break' } },

          { id: 't3-4-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: What is the difference between break and continue?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'break exits the loop; continue skips to the next iteration' },
              { id: 'b', text: 'They are identical' },
              { id: 'c', text: 'continue exits the loop; break repeats it' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'break leaves the loop; continue jumps to the next pass.' } }
        ]
      }
    ]
  },

  /* =====================================================
     MODULE 4 — Working with Strings
     ===================================================== */
  {
    id: 'mod4',
    title: 'Module 4: Working with Strings',
    level: 'intermediate',
    icon: '🔤',
    color: '#8250df',
    description: 'String basics, indexing, slicing, common string methods and f-string formatting.',
    learningObjectives: [
      'Index strings with positive and negative indices',
      'Extract substrings using slicing',
      'Apply common string methods',
      'Format text with f-strings'
    ],
    lessons: [
      /* ---------- Unit 4.1 ---------- */
      {
        id: 'u4-1',
        title: 'Unit 4.1: String Basics and Indexing',
        unitLevel: 1,
        duration: '20 min',
        xpReward: 60,
        docSource: {
          title: 'Python Tutorial — Strings',
          url: 'https://docs.python.org/3/tutorial/introduction.html#strings',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Strings</h2>
<p>Besides numbers, Python can also manipulate <strong>strings</strong>, which can be expressed in several ways. They can be enclosed in <strong>single quotes</strong> ('...') or <strong>double quotes</strong> ("...") with the same result. <code>\\</code> can be used to <strong>escape</strong> quotes.</p>
<p>Strings can be <strong>indexed</strong> (subscripted), with the first <strong>character</strong> having <strong>index</strong> 0. There is no separate character type; a character is simply a string of size one:</p>
<pre><code>&gt;&gt;&gt; word = 'Python'
&gt;&gt;&gt; word[0]   # character in position 0
'P'
&gt;&gt;&gt; word[5]   # character in position 5
'n'</code></pre>
<p>Indices may also be negative numbers, to start counting from the right:</p>
<pre><code>&gt;&gt;&gt; word[-1]   # last character
'n'
&gt;&gt;&gt; word[-2]   # second-last character
'o'</code></pre>
<p>Note that since -0 is the same as 0, negative indices start from -1.</p>`
        },
        vocabulary: [
          { word: 'string', ru: 'строка', def: 'A sequence of characters', example: '\'Python\' is a string.' },
          { word: 'index', ru: 'индекс', def: 'The position number of a character in a string', example: 'word[0] uses index 0.' },
          { word: 'character', ru: 'символ', def: 'One letter, digit or symbol', example: 'A character is a string of size one.' },
          { word: 'negative index', ru: 'отрицательный индекс', def: 'An index that counts from the end of the string', example: 'word[-1] is the last character.' },
          { word: 'escape', ru: 'экранировать', def: 'To put \\ before a quote so it does not end the string', example: 'Use \\ to escape a quote.' }
        ],
        tasks: [
          { id: 't4-1-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Lead-in: Look at the word "Python". Which letter would you call the FIRST one?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: 'P' }, { id: 'b', text: 'y' }, { id: 'c', text: 't' } ],
            correct: 'a',
            feedback: { correct: 'Right — and in Python it has index 0.', incorrect: 'The first letter of "Python" is P.' } },

          { id: 't4-1-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'beginner',
            prompt: 'Prediction: The keywords are "string, single quote, double quote, index, negative index". What will this text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Writing strings and accessing characters by position' },
              { id: 'b', text: 'Saving strings to a file' },
              { id: 'c', text: 'Translating strings' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about strings and indexing.' } },

          { id: 't4-1-3', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Strings use single or double quotes; characters are accessed by index, including negative indices.' },
              { id: 'b', text: 'Strings are mainly for storing numbers.' },
              { id: 'c', text: 'Indices in Python start at 1.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text is about quotes and indexing.' } },

          { id: 't4-1-4', type: 'free-text', stage: 'text', difficulty: 'beginner',
            prompt: 'Scanning: What index does the FIRST character of a string have?',
            instruction: 'Scan paragraph 2.',
            correctKeywords: ['0', 'zero'],
            feedback: { correct: 'Correct — index 0.', incorrect: 'The first character has index 0.' } },

          { id: 't4-1-5', type: 'multiple-choice', stage: 'text', difficulty: 'beginner',
            prompt: 'True or False: "word[0] gives the SECOND letter of the string."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — word[0] gives the FIRST letter.', incorrect: 'Index 0 is the first character.' } },

          { id: 't4-1-6', type: 'fill-blank', stage: 'text', difficulty: 'beginner',
            prompt: 'Output prediction: Given word = \'Python\', predict each result.',
            instruction: 'Fill each blank with the character Python prints.',
            template: 'word[0]  →  [BLANK1]\nword[1]  →  [BLANK2]\nword[5]  →  [BLANK3]\nword[-1]  →  [BLANK4]\nword[-3]  →  [BLANK5]',
            blanks: [
              { id: 'b1', answer: 'P' },
              { id: 'b2', answer: 'y' },
              { id: 'b3', answer: 'n' },
              { id: 'b4', answer: 'n' },
              { id: 'b5', answer: 'h' }
            ],
            feedback: { correct: 'Perfect indexing!', incorrect: 'P-y-t-h-o-n: index 0..5; negative counts from the right.' } },

          { id: 't4-1-7', type: 'match', stage: 'text', difficulty: 'beginner',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'string', def: 'a sequence of characters' },
              { term: 'index', def: 'a position number in a string' },
              { term: 'character', def: 'one letter, digit or symbol' },
              { term: 'escape', def: 'to put \\ before a quote so it does not end the string' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't4-1-8', type: 'free-text', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Production: Given s = \'computer\', write code that prints the first letter, the last letter and the third-from-last letter, using positive AND negative indices. Then write ONE sentence explaining the difference between s[2] and s[-2].',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['s[0]', 's[-1]'],
            feedback: { correct: 'Great — s[2] counts from the left, s[-2] counts from the right.', incorrect: 'Use s[0], s[-1] and s[-3], plus a sentence on the difference.' } },

          { id: 't4-1-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'beginner',
            prompt: 'Review: For word = \'hello\', what does word[-1] give?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: '\'o\'' }, { id: 'b', text: '\'h\'' }, { id: 'c', text: '\'l\'' } ],
            correct: 'a',
            feedback: { correct: 'Correct — index -1 is the last character.', incorrect: 'word[-1] is the last letter — \'o\'.' } }
        ]
      },

      /* ---------- Unit 4.2 ---------- */
      {
        id: 'u4-2',
        title: 'Unit 4.2: String Slicing',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python Tutorial — Strings (Slicing)',
          url: 'https://docs.python.org/3/tutorial/introduction.html#strings',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>String Slicing</h2>
<p>In addition to indexing, <strong>slicing</strong> is also supported. While indexing is used to obtain individual characters, slicing allows you to obtain a <strong>substring</strong>:</p>
<pre><code>&gt;&gt;&gt; word = 'Python'
&gt;&gt;&gt; word[0:2]   # characters from position 0 (included) to 2 (excluded)
'Py'
&gt;&gt;&gt; word[2:5]   # characters from position 2 (included) to 5 (excluded)
'tho'</code></pre>
<p>Slice indices have useful <strong>defaults</strong>; an omitted first index defaults to zero, an omitted second index defaults to the size of the string:</p>
<pre><code>&gt;&gt;&gt; word[:2]    'Py'
&gt;&gt;&gt; word[4:]    'on'
&gt;&gt;&gt; word[-2:]   'on'</code></pre>
<p>Python strings cannot be changed — they are <strong>immutable</strong>. Assigning to an indexed position results in an error.</p>`
        },
        vocabulary: [
          { word: 'slice', ru: 'срез', def: 'A part of a string from one index to another', example: 'word[0:2] is a slice.' },
          { word: 'substring', ru: 'подстрока', def: 'A part of a string', example: '\'Py\' is a substring of \'Python\'.' },
          { word: 'default', ru: 'значение по умолчанию', def: 'The value used when nothing is given', example: 'The first slice index defaults to 0.' },
          { word: 'immutable', ru: 'неизменяемый', def: 'Cannot be changed after it is created', example: 'Python strings are immutable.' },
          { word: 'omit', ru: 'опускать', def: 'To leave something out', example: 'You can omit the first slice index.' }
        ],
        tasks: [
          { id: 't4-2-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: From the word "Python", what would you call the part "Py"?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: 'A part / substring' }, { id: 'b', text: 'A single letter' }, { id: 'c', text: 'A number' } ],
            correct: 'a',
            feedback: { correct: 'Right — "Py" is a substring.', incorrect: '"Py" is a part of the string — a substring.' } },

          { id: 't4-2-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: The keywords are "slice, substring, default, immutable". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Taking parts of a string and whether strings can be changed' },
              { id: 'b', text: 'Connecting to the internet' },
              { id: 'c', text: 'Printing colours' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about slicing and immutability.' } },

          { id: 't4-2-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Slicing gives you a substring; strings cannot be modified in place.' },
              { id: 'b', text: 'Slicing always gives the last letter.' },
              { id: 'c', text: 'Python strings can be changed letter by letter.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'Slicing extracts substrings; strings are immutable.' } },

          { id: 't4-2-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: If you omit the SECOND index of a slice, what is the default?',
            instruction: 'Scan paragraph 2.',
            correctKeywords: ['size', 'length', 'end'],
            feedback: { correct: 'Correct — the size (length) of the string.', incorrect: 'An omitted second index defaults to the size of the string.' } },

          { id: 't4-2-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "word[:2] and word[0:2] give the same result."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — an omitted first index defaults to 0.', incorrect: 'word[:2] is the same as word[0:2] — the default first index is 0.' } },

          { id: 't4-2-6', type: 'fill-blank', stage: 'text', difficulty: 'intermediate',
            prompt: 'Output prediction: Given word = \'Python\', predict each slice.',
            instruction: 'Fill each blank with the substring Python prints.',
            template: 'word[0:2]  →  [BLANK1]\nword[2:5]  →  [BLANK2]\nword[4:]  →  [BLANK3]\nword[-2:]  →  [BLANK4]',
            blanks: [
              { id: 'b1', answer: 'Py' },
              { id: 'b2', answer: 'tho' },
              { id: 'b3', answer: 'on' },
              { id: 'b4', answer: 'on' }
            ],
            feedback: { correct: 'Perfect slicing!', incorrect: 'Remember: start is included, end is excluded.' } },

          { id: 't4-2-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'slice', def: 'a part of a string from one index to another' },
              { term: 'substring', def: 'a part of a string' },
              { term: 'default', def: 'the value used when nothing is given' },
              { term: 'immutable', def: 'cannot be changed after it is created' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't4-2-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: Given email = \'student@school.edu\', write code that prints the username (before @) and the domain (after @) using slicing or find(). Then write ONE sentence explaining what slicing does.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['email', 'print'],
            feedback: { correct: 'Great — slicing extracts a substring between two indices.', incorrect: 'Slice the string around the @ position.' } },

          { id: 't4-2-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: Which statement about Python strings is TRUE?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'They are immutable, and a slice end-index is excluded' },
              { id: 'b', text: 'They are mutable, and a slice end-index is included' },
              { id: 'c', text: 'They cannot be sliced' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'Strings are immutable; the slice end-index is excluded.' } }
        ]
      },

      /* ---------- Unit 4.3 ---------- */
      {
        id: 'u4-3',
        title: 'Unit 4.3: Common String Methods',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python Library — String Methods',
          url: 'https://docs.python.org/3/library/stdtypes.html#string-methods',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Common String Methods</h2>
<pre><code>str.upper()
  Return a copy of the string with all cased characters converted to uppercase.

str.lower()
  Return a copy of the string with all cased characters converted to lowercase.

str.find(sub)
  Return the lowest index where substring sub is found. Return -1 if sub is not found.

str.count(sub)
  Return the number of non-overlapping occurrences of substring sub.

str.replace(old, new)
  Return a copy of the string with all occurrences of old replaced by new.

str.split(sep=None)
  Return a list of the words in the string, using sep as the delimiter.</code></pre>
<p>Each method returns a NEW string (or list); the original string is not changed.</p>`
        },
        vocabulary: [
          { word: 'method', ru: 'метод', def: 'A function that belongs to an object', example: 'upper() is a string method.' },
          { word: 'argument', ru: 'аргумент', def: 'A value given to a method or function', example: 'find() takes a substring argument.' },
          { word: 'occurrence', ru: 'вхождение', def: 'One time something appears', example: 'count() counts occurrences.' },
          { word: 'delimiter', ru: 'разделитель', def: 'A character that separates parts of a string', example: 'split() uses a delimiter.' },
          { word: 'return', ru: 'возвращать', def: 'To give back a value as a result', example: 'find() returns an index.' }
        ],
        tasks: [
          { id: 't4-3-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: You receive a message in CAPITAL LETTERS. To read it more easily, what would you do?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Make it all small letters' },
              { id: 'b', text: 'Delete it' },
              { id: 'c', text: 'Translate it' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — that is what lower() does.', incorrect: 'Converting to small letters is the lower() method.' } },

          { id: 't4-3-2', type: 'match', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: Match each method name to what you THINK it does.',
            instruction: 'Guess before reading — then check while you read.',
            pairs: [
              { term: 'upper()', def: 'make a string ALL CAPITALS' },
              { term: 'find()', def: 'say at what position something is' },
              { term: 'count()', def: 'say how many times something appears' },
              { term: 'replace()', def: 'put a different word in place of another' }
            ],
            feedback: { correct: 'Good predictions — now confirm them in the text.', incorrect: 'Try again — use the method names as clues.' } },

          { id: 't4-3-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'The text lists useful string methods and what each one returns.' },
              { id: 'b', text: 'The text is about reading files.' },
              { id: 'c', text: 'Python has only one string method.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text describes several string methods.' } },

          { id: 't4-3-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: What does str.find() return if the substring is NOT found?',
            instruction: 'Scan the find() entry.',
            correctKeywords: ['-1'],
            feedback: { correct: 'Correct — it returns -1.', incorrect: 'find() returns -1 when the substring is not found.' } },

          { id: 't4-3-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "replace() changes the original string."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — it returns a NEW string; the original is unchanged.', incorrect: 'Each method returns a new string — the original is not changed.' } },

          { id: 't4-3-6', type: 'fill-blank', stage: 'text', difficulty: 'intermediate',
            prompt: 'Output prediction: Predict the output of each method call.',
            instruction: 'Fill each blank.',
            template: "'Python'.upper()  →  [BLANK1]\n'hello world'.find('world')  →  [BLANK2]\n'banana'.count('a')  →  [BLANK3]\n'one two three'.split()  →  list with [BLANK4] items",
            blanks: [
              { id: 'b1', answer: 'PYTHON' },
              { id: 'b2', answer: '6' },
              { id: 'b3', answer: '3' },
              { id: 'b4', answer: '3' }
            ],
            feedback: { correct: 'Perfect!', incorrect: 'upper() capitalises; find() gives an index; count() counts; split() makes a word list.' } },

          { id: 't4-3-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'method', def: 'a function that belongs to an object' },
              { term: 'argument', def: 'a value given to a method or function' },
              { term: 'occurrence', def: 'one time something appears' },
              { term: 'delimiter', def: 'a character that separates parts of a string' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't4-3-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: Given text = \'Python is fun. Python is powerful.\', write code that prints how many times \'Python\' appears and the text in upper case. Then write ONE sentence saying whether the original text variable changes.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['count', 'upper'],
            feedback: { correct: 'Great — and no, the original text is not changed.', incorrect: 'Use text.count(\'Python\') and text.upper(); the original stays the same.' } },

          { id: 't4-3-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: What does \'Hello\'.find(\'z\') return?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: '-1' }, { id: 'b', text: '0' }, { id: 'c', text: 'an error' } ],
            correct: 'a',
            feedback: { correct: 'Correct — -1 means "not found".', incorrect: 'find() returns -1 when the substring is missing.' } }
        ]
      },

      /* ---------- Unit 4.4 ---------- */
      {
        id: 'u4-4',
        title: 'Unit 4.4: String Formatting with f-strings',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python Tutorial — Formatted String Literals',
          url: 'https://docs.python.org/3/tutorial/inputoutput.html#formatted-string-literals',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Formatted String Literals (f-strings)</h2>
<p><strong>Formatted string literals</strong> (also called <strong>f-strings</strong>) let you include the value of Python <strong>expressions</strong> inside a string by prefixing the string with <code>f</code> and writing expressions as <code>{expression}</code>.</p>
<p>An optional <strong>format specifier</strong> can follow the expression. The following example rounds pi to three places after the decimal:</p>
<pre><code>&gt;&gt;&gt; import math
&gt;&gt;&gt; print(f'The value of pi is approximately {math.pi:.3f}.')
The value of pi is approximately 3.142.</code></pre>
<p>Passing an integer after the ':' will cause that field to be a minimum number of characters <strong>wide</strong>. This is useful for making columns line up.</p>`
        },
        vocabulary: [
          { word: 'f-string', ru: 'f-строка', def: 'A string with an f prefix that can include expressions in braces', example: "f'Hello {name}' is an f-string." },
          { word: 'format specifier', ru: 'спецификатор формата', def: 'Instructions after : that control how a value is shown', example: '{pi:.3f} uses a format specifier.' },
          { word: 'expression', ru: 'выражение', def: 'A piece of code that produces a value', example: '{2 + 2} is an expression in an f-string.' },
          { word: 'width', ru: 'ширина (поля)', def: 'The minimum number of characters a field takes', example: '{name:10} sets a width of 10.' },
          { word: 'decimal places', ru: 'знаки после запятой', def: 'The number of digits shown after the decimal point', example: '.3f means three decimal places.' }
        ],
        tasks: [
          { id: 't4-4-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: You want to print "My name is Alice and I am 12 years old", where the name and age come from variables. What is the easiest way?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Place the variables inside the string with special marks' },
              { id: 'b', text: 'Write everything by hand each time' },
              { id: 'c', text: 'It is impossible' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — that is exactly what f-strings do.', incorrect: 'f-strings let you insert variables directly into text.' } },

          { id: 't4-4-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: The keywords are "f-string, expression, format specifier, decimal places". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Putting variables into strings and controlling how numbers look' },
              { id: 'b', text: 'Downloading a file' },
              { id: 'c', text: 'Deleting a string' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about f-strings and formatting.' } },

          { id: 't4-4-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'f-strings insert expression values into text and can control formatting.' },
              { id: 'b', text: 'f-strings delete text.' },
              { id: 'c', text: 'f-strings only work with numbers.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'f-strings embed expressions and support format specifiers.' } },

          { id: 't4-4-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: Which letter do you put before the string to make it an f-string?',
            instruction: 'Scan paragraph 1.',
            correctKeywords: ['f'],
            feedback: { correct: 'Correct — the letter f.', incorrect: 'You prefix the string with f.' } },

          { id: 't4-4-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "{math.pi:.3f} shows pi with three digits after the decimal point."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — .3f means three decimal places.', incorrect: 'The example shows 3.142 — three decimal places.' } },

          { id: 't4-4-6', type: 'fill-blank', stage: 'text', difficulty: 'intermediate',
            prompt: 'Output prediction: name = \'Alice\', age = 12. Complete the output of each f-string.',
            instruction: 'Fill each blank.',
            template: "f'Hi {name}'  →  Hi [BLANK1]\nf'{age} years'  →  [BLANK2] years\nf'{age + 1}'  →  [BLANK3]",
            blanks: [
              { id: 'b1', answer: 'Alice' },
              { id: 'b2', answer: '12' },
              { id: 'b3', answer: '13' }
            ],
            feedback: { correct: 'Perfect — f-strings can even compute expressions.', incorrect: 'The expression inside { } is evaluated and inserted.' } },

          { id: 't4-4-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'f-string', def: 'a string with an f prefix that can include expressions' },
              { term: 'format specifier', def: 'instructions after : that control how a value is shown' },
              { term: 'expression', def: 'a piece of code that produces a value' },
              { term: 'width', def: 'the minimum number of characters a field takes' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't4-4-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: Given name = \'Sam\' and score = 87.5, write an f-string that prints "Sam scored 87.50 points" (two decimal places). Then write ONE sentence explaining the format specifier you used.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['f\'', 'name', 'score'],
            feedback: { correct: 'Great — {score:.2f} shows two decimal places.', incorrect: 'Use f\'{name} scored {score:.2f} points\'.' } },

          { id: 't4-4-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: In an f-string, what goes inside the curly braces { }?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'A Python expression whose value is inserted into the text' },
              { id: 'b', text: 'Only plain letters' },
              { id: 'c', text: 'Nothing — braces are decoration' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'Braces hold an expression that is evaluated and inserted.' } }
        ]
      }
    ]
  },

  /* =====================================================
     MODULE 5 — Lists and Data Collections
     ===================================================== */
  {
    id: 'mod5',
    title: 'Module 5: Lists and Data Collections',
    level: 'intermediate',
    icon: '📋',
    color: '#0969da',
    description: 'Creating and indexing lists, list methods, iteration techniques and list comprehensions.',
    learningObjectives: [
      'Create and index lists',
      'Use list methods: append, insert, remove, pop',
      'Iterate over lists with enumerate and zip',
      'Write list comprehensions'
    ],
    lessons: [
      /* ---------- Unit 5.1 ---------- */
      {
        id: 'u5-1',
        title: 'Unit 5.1: Lists — Creation and Indexing',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python Tutorial — Lists',
          url: 'https://docs.python.org/3/tutorial/introduction.html#lists',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Lists</h2>
<p>Python knows a number of <strong>compound data types</strong>, used to group together other values. The most versatile is the <strong>list</strong>, which can be written as a list of comma-separated values (<strong>items</strong>) between <strong>square brackets</strong>. Lists might contain items of different types, but usually the items all have the same type.</p>
<pre><code>&gt;&gt;&gt; squares = [1, 4, 9, 16, 25]
&gt;&gt;&gt; squares
[1, 4, 9, 16, 25]</code></pre>
<p>Like strings, lists can be indexed and sliced:</p>
<pre><code>&gt;&gt;&gt; squares[0]    1
&gt;&gt;&gt; squares[-1]   25
&gt;&gt;&gt; squares[-3:]  [9, 16, 25]</code></pre>
<p>Unlike strings, which are immutable, lists are a <strong>mutable</strong> type — it is possible to change their content.</p>`
        },
        vocabulary: [
          { word: 'list', ru: 'список', def: 'An ordered, changeable collection of items', example: '[1, 4, 9] is a list.' },
          { word: 'item', ru: 'элемент', def: 'One value stored in a list', example: 'Each item is separated by a comma.' },
          { word: 'square brackets', ru: 'квадратные скобки', def: 'The symbols [ ] used to write a list', example: 'A list is written between square brackets.' },
          { word: 'mutable', ru: 'изменяемый', def: 'Able to be changed after it is created', example: 'Lists are mutable.' },
          { word: 'compound data type', ru: 'составной тип данных', def: 'A type that groups several values together', example: 'A list is a compound data type.' }
        ],
        tasks: [
          { id: 't5-1-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: You want to store the names of all students in your class. What do you need?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'One collection that holds many values' },
              { id: 'b', text: 'A separate variable for each student' },
              { id: 'c', text: 'A single number' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — a list holds many values together.', incorrect: 'A list is one collection holding many values.' } },

          { id: 't5-1-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: The keywords are "list, item, square brackets, mutable". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How to create lists and access their items' },
              { id: 'b', text: 'How to write functions' },
              { id: 'c', text: 'How to read error messages' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about lists.' } },

          { id: 't5-1-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'A list groups values in square brackets; it can be indexed, sliced, and is mutable.' },
              { id: 'b', text: 'A list can only hold one value.' },
              { id: 'c', text: 'Lists are immutable like strings.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text covers creating, indexing and changing lists.' } },

          { id: 't5-1-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: What brackets are used to write a list?',
            instruction: 'Scan paragraph 1.',
            correctKeywords: ['square', '[]', '[ ]'],
            feedback: { correct: 'Correct — square brackets [ ].', incorrect: 'Lists use square brackets.' } },

          { id: 't5-1-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "Lists are immutable, just like strings."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — lists are MUTABLE; you can change their content.', incorrect: 'Unlike strings, lists are mutable.' } },

          { id: 't5-1-6', type: 'fill-blank', stage: 'text', difficulty: 'intermediate',
            prompt: 'Output prediction: Given squares = [1, 4, 9, 16, 25], predict each result.',
            instruction: 'Fill each blank.',
            template: 'squares[0]  →  [BLANK1]\nsquares[-1]  →  [BLANK2]\nsquares[1]  →  [BLANK3]\nsquares[-3:]  →  [BLANK4], 16, 25',
            blanks: [
              { id: 'b1', answer: '1' },
              { id: 'b2', answer: '25' },
              { id: 'b3', answer: '4' },
              { id: 'b4', answer: '9' }
            ],
            feedback: { correct: 'Perfect — list indexing works just like strings.', incorrect: 'Index 0 is the first item; -1 is the last.' } },

          { id: 't5-1-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'list', def: 'an ordered, changeable collection of items' },
              { term: 'item', def: 'one value stored in a list' },
              { term: 'mutable', def: 'able to be changed after creation' },
              { term: 'compound data type', def: 'a type that groups several values together' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't5-1-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: Create a list called "marks" with five numbers. Print the first mark, the last mark, and the last three marks using slicing. Then write ONE sentence saying why a list is better than five separate variables.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['marks', '[', 'print'],
            feedback: { correct: 'Great — one list is easier to manage than many variables.', incorrect: 'Create marks = [...] then index and slice it.' } },

          { id: 't5-1-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: For nums = [10, 20, 30], what does nums[-1] give?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: '30' }, { id: 'b', text: '10' }, { id: 'c', text: 'an error' } ],
            correct: 'a',
            feedback: { correct: 'Correct — -1 is the last item.', incorrect: 'nums[-1] is the last item — 30.' } }
        ]
      },

      /* ---------- Unit 5.2 ---------- */
      {
        id: 'u5-2',
        title: 'Unit 5.2: List Methods — append, insert, remove, pop',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python Tutorial — More on Lists',
          url: 'https://docs.python.org/3/tutorial/datastructures.html#more-on-lists',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>More on Lists</h2>
<pre><code>list.append(x)
  Add an item to the end of the list.

list.insert(i, x)
  Insert an item at a given position. The first argument is the index of the
  element before which to insert.

list.remove(x)
  Remove the first item from the list whose value is equal to x.
  It raises a ValueError if there is no such item.

list.pop([i])
  Remove the item at the given position in the list, and return it.
  If no index is specified, pop() removes and returns the last item.</code></pre>`
        },
        vocabulary: [
          { word: 'append', ru: 'добавить в конец', def: 'To add an item to the end of a list', example: 'append() adds to the end.' },
          { word: 'insert', ru: 'вставить', def: 'To add an item at a chosen position', example: 'insert(0, x) adds at the front.' },
          { word: 'remove', ru: 'удалить (по значению)', def: 'To delete the first item with a given value', example: 'remove(x) deletes the first x.' },
          { word: 'pop', ru: 'извлечь (и вернуть)', def: 'To remove an item by position and return it', example: 'pop() removes the last item.' },
          { word: 'position', ru: 'позиция', def: 'The index where an item is located', example: 'insert() needs a position.' }
        ],
        tasks: [
          { id: 't5-2-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: You add a new name to the END of a class list. Which everyday word describes this?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: 'append (add to the end)' }, { id: 'b', text: 'delete' }, { id: 'c', text: 'sort' } ],
            correct: 'a',
            feedback: { correct: 'Right — adding to the end is "append".', incorrect: 'Adding to the end of a list is called append.' } },

          { id: 't5-2-2', type: 'match', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: Match each method name to what you THINK it does.',
            instruction: 'Guess before reading.',
            pairs: [
              { term: 'append', def: 'add an item to the end' },
              { term: 'insert', def: 'add an item at a chosen position' },
              { term: 'remove', def: 'delete an item by its value' },
              { term: 'pop', def: 'take an item out and give it back' }
            ],
            feedback: { correct: 'Good predictions — confirm them in the text.', incorrect: 'Try again — the method names are clues.' } },

          { id: 't5-2-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'The text describes four list methods for adding and removing items.' },
              { id: 'b', text: 'The text is about sorting only.' },
              { id: 'c', text: 'Lists cannot be changed.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text covers append, insert, remove and pop.' } },

          { id: 't5-2-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: Which method removes an item AND returns it?',
            instruction: 'Scan the method list.',
            correctKeywords: ['pop'],
            feedback: { correct: 'Correct — pop().', incorrect: 'pop() removes and returns an item.' } },

          { id: 't5-2-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "remove(x) raises a ValueError if x is not in the list."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — the text says exactly that.', incorrect: 'remove() raises a ValueError if there is no such item.' } },

          { id: 't5-2-6', type: 'fill-blank', stage: 'text', difficulty: 'intermediate',
            prompt: 'Output prediction: Start with nums = [1, 2, 3]. After each operation, give the new list.',
            instruction: 'Fill each blank with the resulting list (use commas).',
            template: 'nums.append(4)  →  [1, 2, 3, [BLANK1]]\nnums.insert(0, 0)  →  [[BLANK2], 1, 2, 3, 4]\nnums.pop()  →  removes and returns [BLANK3]',
            blanks: [
              { id: 'b1', answer: '4' },
              { id: 'b2', answer: '0' },
              { id: 'b3', answer: '4' }
            ],
            feedback: { correct: 'Perfect — you tracked the list correctly.', incorrect: 'append adds to the end; insert(0,..) adds at the front; pop() removes the last.' } },

          { id: 't5-2-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'append', def: 'to add an item to the end of a list' },
              { term: 'insert', def: 'to add an item at a chosen position' },
              { term: 'remove', def: 'to delete the first item with a given value' },
              { term: 'pop', def: 'to remove an item by position and return it' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't5-2-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: Start with a list shopping = [\'bread\', \'milk\']. Write code that appends \'eggs\', inserts \'butter\' at the front, and removes \'milk\'. Then write ONE sentence describing the final list.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['append', 'insert', 'remove'],
            feedback: { correct: 'Great — final list: [\'butter\', \'bread\', \'eggs\'].', incorrect: 'Use append, insert(0, ...) and remove.' } },

          { id: 't5-2-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: What does pop() return if you call it with no index?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'The last item of the list' },
              { id: 'b', text: 'The first item of the list' },
              { id: 'c', text: 'Nothing' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'With no index, pop() removes and returns the last item.' } }
        ]
      },

      /* ---------- Unit 5.3 ---------- */
      {
        id: 'u5-3',
        title: 'Unit 5.3: Iterating Over Lists',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python Tutorial — Looping Techniques',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#looping-techniques',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Looping Techniques</h2>
<p>When looping through a sequence, the position <strong>index</strong> and corresponding value can be retrieved at the same time using the <strong>enumerate()</strong> function.</p>
<pre><code>&gt;&gt;&gt; for i, v in enumerate(['tic', 'tac', 'toe']):
...     print(i, v)
...
0 tic
1 tac
2 toe</code></pre>
<p>To loop over two or more sequences at the same time, the entries can be <strong>paired</strong> with the <strong>zip()</strong> function.</p>
<pre><code>&gt;&gt;&gt; questions = ['name', 'quest', 'color']
&gt;&gt;&gt; answers = ['lancelot', 'the grail', 'blue']
&gt;&gt;&gt; for q, a in zip(questions, answers):
...     print(q, '->', a)</code></pre>
<p>To loop over a sequence in <strong>reverse</strong>, use the <strong>reversed()</strong> function.</p>`
        },
        vocabulary: [
          { word: 'enumerate', ru: 'перечислять (с индексом)', def: 'A function giving both the index and the value while looping', example: 'enumerate() gives index and value.' },
          { word: 'zip', ru: 'объединять попарно', def: 'A function that pairs items from several sequences', example: 'zip() pairs two lists.' },
          { word: 'reversed', ru: 'в обратном порядке', def: 'A function that loops over a sequence backwards', example: 'reversed() goes from last to first.' },
          { word: 'pair', ru: 'пара / соединять в пары', def: 'To join two items together', example: 'zip() pairs the entries.' },
          { word: 'retrieve', ru: 'получать', def: 'To get a value out', example: 'enumerate() retrieves the index and value.' }
        ],
        tasks: [
          { id: 't5-3-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: You read out a list and also say each item\'s number ("1 — apple, 2 — banana"). What do you need besides the value?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: 'The position number (index)' }, { id: 'b', text: 'The colour' }, { id: 'c', text: 'Nothing extra' } ],
            correct: 'a',
            feedback: { correct: 'Right — you also need the index. enumerate() gives both.', incorrect: 'You need the position number — the index.' } },

          { id: 't5-3-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: The keywords are "enumerate, zip, reversed, pair". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Useful ways to loop over sequences' },
              { id: 'b', text: 'How to install Python' },
              { id: 'c', text: 'How to format numbers' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are looping techniques.' } },

          { id: 't5-3-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'enumerate() gives index+value, zip() pairs sequences, reversed() loops backwards.' },
              { id: 'b', text: 'Loops can only go forwards over one list.' },
              { id: 'c', text: 'zip() sorts a list.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text describes enumerate, zip and reversed.' } },

          { id: 't5-3-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: Which function lets you loop over TWO sequences at the same time?',
            instruction: 'Scan paragraph 2.',
            correctKeywords: ['zip'],
            feedback: { correct: 'Correct — zip().', incorrect: 'zip() pairs entries from several sequences.' } },

          { id: 't5-3-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "enumerate() gives only the value, not the index."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — enumerate() gives BOTH the index and the value.', incorrect: 'enumerate() gives the index AND the value.' } },

          { id: 't5-3-6', type: 'fill-blank', stage: 'text', difficulty: 'intermediate',
            prompt: 'Output prediction: Complete the output of "for i, v in enumerate([\'tic\', \'tac\', \'toe\'])".',
            instruction: 'Fill each blank.',
            template: 'i=[BLANK1] v=tic\ni=1 v=[BLANK2]\ni=[BLANK3] v=toe',
            blanks: [
              { id: 'b1', answer: '0' },
              { id: 'b2', answer: 'tac' },
              { id: 'b3', answer: '2' }
            ],
            feedback: { correct: 'Perfect — enumerate starts the index at 0.', incorrect: 'enumerate() pairs index 0,1,2 with each value.' } },

          { id: 't5-3-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'enumerate', def: 'gives both the index and the value while looping' },
              { term: 'zip', def: 'pairs items from several sequences' },
              { term: 'reversed', def: 'loops over a sequence backwards' },
              { term: 'retrieve', def: 'to get a value out' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't5-3-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: You have names = [\'Ann\', \'Bo\'] and ages = [12, 13]. Write a for loop with zip() that prints "Ann is 12" and "Bo is 13". Then write ONE sentence explaining what zip() did.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['zip', 'for'],
            feedback: { correct: 'Great — zip() paired each name with its age.', incorrect: 'Use: for name, age in zip(names, ages):' } },

          { id: 't5-3-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: Which function would you use to loop over a list from last item to first?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: 'reversed()' }, { id: 'b', text: 'enumerate()' }, { id: 'c', text: 'zip()' } ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'reversed() loops over a sequence backwards.' } }
        ]
      },

      /* ---------- Unit 5.4 ---------- */
      {
        id: 'u5-4',
        title: 'Unit 5.4: List Comprehensions',
        unitLevel: 3,
        duration: '30 min',
        xpReward: 80,
        docSource: {
          title: 'Python Tutorial — List Comprehensions',
          url: 'https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>List Comprehensions</h2>
<p><strong>List comprehensions</strong> provide a <strong>concise</strong> way to create lists. Common applications are to make new lists where each <strong>element</strong> is the result of some operations applied to each member of another sequence, or to create a subsequence of those elements that satisfy a certain <strong>condition</strong>.</p>
<p>For example, to create a list of squares:</p>
<pre><code>&gt;&gt;&gt; squares = []
&gt;&gt;&gt; for x in range(10):
...     squares.append(x**2)</code></pre>
<p>We can obtain the same result with a list comprehension:</p>
<pre><code>&gt;&gt;&gt; squares = [x**2 for x in range(10)]
[0, 1, 4, 9, 16, 25, 36, 49, 64, 81]</code></pre>
<p>A list comprehension consists of brackets containing an <strong>expression</strong> followed by a <code>for</code> clause, then zero or more <code>for</code> or <code>if</code> clauses.</p>`
        },
        vocabulary: [
          { word: 'list comprehension', ru: 'списковое включение', def: 'A short way to build a list in one expression', example: '[x**2 for x in range(10)] is a list comprehension.' },
          { word: 'concise', ru: 'краткий', def: 'Short and clear, with no extra words', example: 'A comprehension is a concise form.' },
          { word: 'element', ru: 'элемент', def: 'One value in a list', example: 'Each element is the result of an operation.' },
          { word: 'expression', ru: 'выражение', def: 'The part that produces each value', example: 'x**2 is the expression.' },
          { word: 'condition', ru: 'условие', def: 'A test that decides which elements are kept', example: 'An if clause adds a condition.' }
        ],
        tasks: [
          { id: 't5-4-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Lead-in: You must build a list of the squares 0,1,4,9,… A long way uses a loop with append. What might a SHORTER way look like?',
            instruction: 'Quick warm-up — think.',
            options: [
              { id: 'a', text: 'A single line that builds the whole list' },
              { id: 'b', text: 'Ten separate print statements' },
              { id: 'c', text: 'It is impossible to make it shorter' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — a list comprehension does it in one line.', incorrect: 'A comprehension builds the list in one concise line.' } },

          { id: 't5-4-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Prediction: The keywords are "list comprehension, concise, element, condition". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'A short way to build lists with an expression and optional condition' },
              { id: 'b', text: 'How to install Python' },
              { id: 'c', text: 'How to read a file' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords describe list comprehensions.' } },

          { id: 't5-4-3', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'A list comprehension builds a list concisely from an expression and a for clause, with optional if clauses.' },
              { id: 'b', text: 'A list comprehension deletes a list.' },
              { id: 'c', text: 'Comprehensions only work with strings.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'A comprehension = brackets + expression + for clause (+ optional if).' } },

          { id: 't5-4-4', type: 'free-text', stage: 'text', difficulty: 'advanced',
            prompt: 'Scanning: What clause must always follow the expression in a list comprehension?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['for'],
            feedback: { correct: 'Correct — a for clause.', incorrect: 'The expression is followed by a for clause.' } },

          { id: 't5-4-5', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'True or False: "A list comprehension can include an if clause to keep only some elements."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — optional if clauses filter the elements.', incorrect: 'The text says zero or more for OR if clauses can follow.' } },

          { id: 't5-4-6', type: 'fill-blank', stage: 'text', difficulty: 'advanced',
            prompt: 'Output prediction: Predict the lists these comprehensions build.',
            instruction: 'Fill each blank.',
            template: '[x**2 for x in range(4)]  →  [0, 1, [BLANK1], 9]\n[x for x in range(6) if x % 2 == 0]  →  [0, [BLANK2], 4]',
            blanks: [
              { id: 'b1', answer: '4' },
              { id: 'b2', answer: '2' }
            ],
            feedback: { correct: 'Perfect — you can read comprehensions correctly.', incorrect: 'Apply the expression to each x; the if clause keeps only matching values.' } },

          { id: 't5-4-7', type: 'match', stage: 'text', difficulty: 'advanced',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'list comprehension', def: 'a short way to build a list in one expression' },
              { term: 'concise', def: 'short and clear, with no extra words' },
              { term: 'element', def: 'one value in a list' },
              { term: 'condition', def: 'a test that decides which elements are kept' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't5-4-8', type: 'free-text', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Production: Write a list comprehension that builds a list of the cubes (x**3) of the numbers 1 to 5. Then write ONE sentence explaining why a comprehension is more concise than a loop.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['for', 'range', '**'],
            feedback: { correct: 'Great — [x**3 for x in range(1, 6)] does it in one line.', incorrect: 'Use: [x**3 for x in range(1, 6)].' } },

          { id: 't5-4-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Review: What does [n for n in range(10) if n > 5] produce?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: '[6, 7, 8, 9]' },
              { id: 'b', text: '[0, 1, 2, 3, 4, 5]' },
              { id: 'c', text: '[5, 6, 7, 8, 9]' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — only values greater than 5.', incorrect: 'The if clause keeps n > 5: that is 6,7,8,9.' } }
        ]
      }
    ]
  },

  /* =====================================================
     MODULE 6 — Sorting Data
     ===================================================== */
  {
    id: 'mod6',
    title: 'Module 6: Sorting Data',
    level: 'intermediate',
    icon: '📊',
    color: '#bc4c00',
    description: 'Sorting with sorted() and list.sort(), ascending/descending order, key functions and sort stability.',
    learningObjectives: [
      'Sort data with sorted() and list.sort()',
      'Control ascending and descending order',
      'Use key functions for custom sorting',
      'Understand sort stability'
    ],
    lessons: [
      /* ---------- Unit 6.1 ---------- */
      {
        id: 'u6-1',
        title: 'Unit 6.1: Sorting Basics — sorted() and list.sort()',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python HOWTO — Sorting',
          url: 'https://docs.python.org/3/howto/sorting.html',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Sorting HOW TO</h2>
<p>Python lists have a built-in <code>list.sort()</code> method that modifies the list <strong>in-place</strong>. There is also a <strong>sorted()</strong> built-in function that builds a new <strong>sorted</strong> list from an <strong>iterable</strong>.</p>
<p>A simple <strong>ascending</strong> sort is very easy — just call the sorted() function. It returns a new sorted list:</p>
<pre><code>&gt;&gt;&gt; sorted([5, 2, 3, 1, 4])
[1, 2, 3, 4, 5]</code></pre>
<p>You can also use the <code>list.sort()</code> method. It modifies the list in-place (and returns <strong>None</strong> to avoid confusion). Usually it is less convenient than sorted() — but if you do not need the original list, it is slightly more efficient.</p>`
        },
        vocabulary: [
          { word: 'sort', ru: 'сортировать', def: 'To arrange items in order', example: 'sorted() sorts a list.' },
          { word: 'in-place', ru: 'на месте', def: 'Changing the original object directly', example: 'list.sort() sorts in-place.' },
          { word: 'iterable', ru: 'итерируемый объект', def: 'Anything you can loop over, such as a list', example: 'sorted() accepts any iterable.' },
          { word: 'ascending', ru: 'по возрастанию', def: 'Going from smallest to largest', example: 'sorted() does an ascending sort.' },
          { word: 'None', ru: 'None (ничто)', def: 'A special value meaning "no value"', example: 'list.sort() returns None.' }
        ],
        tasks: [
          { id: 't6-1-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: You have exam marks in random order and want them from lowest to highest. What do you do?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: 'Sort them' }, { id: 'b', text: 'Delete them' }, { id: 'c', text: 'Add them' } ],
            correct: 'a',
            feedback: { correct: 'Right — arranging in order is sorting.', incorrect: 'Putting numbers in order is sorting.' } },

          { id: 't6-1-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: The keywords are "sort, in-place, iterable, ascending, None". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Two ways to sort data in Python' },
              { id: 'b', text: 'How to write functions' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about sorting.' } },

          { id: 't6-1-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'sorted() returns a new sorted list; list.sort() sorts in-place and returns None.' },
              { id: 'b', text: 'sorted() and list.sort() both delete the list.' },
              { id: 'c', text: 'Python cannot sort lists.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text contrasts sorted() and list.sort().' } },

          { id: 't6-1-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: What value does list.sort() return?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['none'],
            feedback: { correct: 'Correct — None.', incorrect: 'list.sort() returns None.' } },

          { id: 't6-1-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "sorted() changes the original list."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — sorted() builds a NEW list; list.sort() changes the original.', incorrect: 'sorted() returns a new list and leaves the original unchanged.' } },

          { id: 't6-1-6', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Detailed comprehension: When is list.sort() slightly more efficient than sorted()?',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'When you do not need to keep the original list' },
              { id: 'b', text: 'When the list is empty' },
              { id: 'c', text: 'It is never more efficient' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'list.sort() is more efficient if you do not need the original list.' } },

          { id: 't6-1-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'sort', def: 'to arrange items in order' },
              { term: 'in-place', def: 'changing the original object directly' },
              { term: 'iterable', def: 'anything you can loop over' },
              { term: 'None', def: 'a special value meaning "no value"' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't6-1-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: You have nums = [5, 2, 8, 1]. Write code that prints a NEW sorted list without changing nums, then write ONE sentence saying which function you used and why.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['sorted', 'nums'],
            feedback: { correct: 'Great — sorted(nums) keeps the original list unchanged.', incorrect: 'Use sorted(nums) — it returns a new list.' } },

          { id: 't6-1-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: You want to keep the original list AND get a sorted version. Which do you use?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: 'sorted()' }, { id: 'b', text: 'list.sort()' }, { id: 'c', text: 'Neither works' } ],
            correct: 'a',
            feedback: { correct: 'Correct — sorted() returns a new list and leaves the original.', incorrect: 'sorted() keeps the original; list.sort() changes it.' } }
        ]
      },

      /* ---------- Unit 6.2 ---------- */
      {
        id: 'u6-2',
        title: 'Unit 6.2: Sort Order — Ascending and Descending',
        unitLevel: 2,
        duration: '25 min',
        xpReward: 70,
        docSource: {
          title: 'Python HOWTO — Ascending and Descending',
          url: 'https://docs.python.org/3/howto/sorting.html#ascending-and-descending',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Ascending and Descending</h2>
<p>Both <code>list.sort()</code> and <code>sorted()</code> accept a <strong>reverse</strong> <strong>parameter</strong> with a <strong>boolean</strong> value. This is used to flag <strong>descending</strong> sorts.</p>
<pre><code>&gt;&gt;&gt; sorted([1, 5, 3, 4, 2])
[1, 2, 3, 4, 5]
&gt;&gt;&gt; sorted([1, 5, 3, 4, 2], reverse=True)
[5, 4, 3, 2, 1]</code></pre>
<p>By <strong>default</strong>, the reverse parameter is False, so the sort is ascending. Setting <code>reverse=True</code> produces a descending order.</p>`
        },
        vocabulary: [
          { word: 'descending', ru: 'по убыванию', def: 'Going from largest to smallest', example: 'reverse=True gives a descending sort.' },
          { word: 'parameter', ru: 'параметр', def: 'A named option you pass to a function', example: 'reverse is a parameter of sorted().' },
          { word: 'boolean', ru: 'логическое значение', def: 'A value that is either True or False', example: 'reverse takes a boolean value.' },
          { word: 'reverse', ru: 'обратный (порядок)', def: 'The parameter that flips the sort order', example: 'reverse=True flips the order.' },
          { word: 'default', ru: 'значение по умолчанию', def: 'The value used when you do not give one', example: 'The default of reverse is False.' }
        ],
        tasks: [
          { id: 't6-2-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Lead-in: A leaderboard shows the highest score first. Is that ascending or descending order?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: 'Descending (largest first)' }, { id: 'b', text: 'Ascending (smallest first)' }, { id: 'c', text: 'No order' } ],
            correct: 'a',
            feedback: { correct: 'Right — largest first is descending.', incorrect: 'Highest first means descending order.' } },

          { id: 't6-2-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'intermediate',
            prompt: 'Prediction: The keywords are "descending, parameter, boolean, reverse, default". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How to choose ascending or descending sort order' },
              { id: 'b', text: 'How to read a file' },
              { id: 'c', text: 'How to define a class' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about sort order.' } },

          { id: 't6-2-3', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'The reverse parameter (a boolean) chooses descending order; the default is ascending.' },
              { id: 'b', text: 'You cannot sort in descending order in Python.' },
              { id: 'c', text: 'reverse takes a number.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text explains the reverse parameter.' } },

          { id: 't6-2-4', type: 'free-text', stage: 'text', difficulty: 'intermediate',
            prompt: 'Scanning: What is the default value of the reverse parameter?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['false'],
            feedback: { correct: 'Correct — False.', incorrect: 'The default of reverse is False.' } },

          { id: 't6-2-5', type: 'multiple-choice', stage: 'text', difficulty: 'intermediate',
            prompt: 'True or False: "Setting reverse=True produces an ascending sort."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — reverse=True gives a DESCENDING sort.', incorrect: 'reverse=True produces descending order.' } },

          { id: 't6-2-6', type: 'fill-blank', stage: 'text', difficulty: 'intermediate',
            prompt: 'Output prediction: Predict each result.',
            instruction: 'Fill each blank with the resulting list (use commas and brackets).',
            template: 'sorted([3, 1, 2])  →  [1, [BLANK1], 3]\nsorted([3, 1, 2], reverse=True)  →  [[BLANK2], 2, 1]',
            blanks: [
              { id: 'b1', answer: '2' },
              { id: 'b2', answer: '3' }
            ],
            feedback: { correct: 'Perfect — default is ascending, reverse=True is descending.', incorrect: 'Default ascending: 1,2,3; reverse=True descending: 3,2,1.' } },

          { id: 't6-2-7', type: 'match', stage: 'text', difficulty: 'intermediate',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'descending', def: 'going from largest to smallest' },
              { term: 'parameter', def: 'a named option you pass to a function' },
              { term: 'boolean', def: 'a value that is either True or False' },
              { term: 'default', def: 'the value used when you do not give one' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't6-2-8', type: 'free-text', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Production: You have scores = [42, 88, 15, 70]. Write code that prints the scores from highest to lowest. Then write ONE sentence naming the parameter you used.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['sorted', 'reverse'],
            feedback: { correct: 'Great — sorted(scores, reverse=True) gives highest first.', incorrect: 'Use sorted(scores, reverse=True).' } },

          { id: 't6-2-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'intermediate',
            prompt: 'Review: Which call sorts a list from largest to smallest?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'sorted(data, reverse=True)' },
              { id: 'b', text: 'sorted(data)' },
              { id: 'c', text: 'sorted(data, reverse=0)' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'reverse=True gives descending order.' } }
        ]
      },

      /* ---------- Unit 6.3 ---------- */
      {
        id: 'u6-3',
        title: 'Unit 6.3: Custom Sorting with Key Functions',
        unitLevel: 3,
        duration: '30 min',
        xpReward: 80,
        docSource: {
          title: 'Python HOWTO — Key Functions',
          url: 'https://docs.python.org/3/howto/sorting.html#key-functions',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Key Functions</h2>
<p>Both <code>list.sort()</code> and <code>sorted()</code> have a <strong>key</strong> parameter to specify a function (or other <strong>callable</strong>) to be called on each list element <strong>prior to</strong> making comparisons.</p>
<p>For example, here is a case-insensitive string comparison:</p>
<pre><code>&gt;&gt;&gt; sorted("This is a test string from Andrew".split(), key=str.lower)
['a', 'Andrew', 'from', 'is', 'string', 'test', 'This']</code></pre>
<p>The value of the key parameter should be a function that takes a single <strong>argument</strong> and returns a key to use for sorting purposes. This technique is fast because the key function is called <strong>exactly once</strong> for each input record.</p>`
        },
        vocabulary: [
          { word: 'key function', ru: 'функция-ключ', def: 'A function used to compute a sorting value for each element', example: 'key=str.lower is a key function.' },
          { word: 'callable', ru: 'вызываемый объект', def: 'Anything that can be called like a function', example: 'The key must be a callable.' },
          { word: 'case-insensitive', ru: 'без учёта регистра', def: 'Treating uppercase and lowercase as the same', example: 'str.lower gives a case-insensitive sort.' },
          { word: 'argument', ru: 'аргумент', def: 'A value passed to a function', example: 'The key function takes one argument.' },
          { word: 'prior to', ru: 'до / перед', def: 'Before something happens', example: 'The key is applied prior to comparison.' }
        ],
        tasks: [
          { id: 't6-3-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Lead-in: You sort words but want "Apple" and "apple" treated the same. What must you ignore?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: 'The letter case (upper/lower)' }, { id: 'b', text: 'The first letter' }, { id: 'c', text: 'The word length' } ],
            correct: 'a',
            feedback: { correct: 'Right — ignore case. A key function does this.', incorrect: 'You ignore the letter case — that is case-insensitive sorting.' } },

          { id: 't6-3-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Prediction: The keywords are "key function, callable, case-insensitive, argument". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How to customise the way items are sorted' },
              { id: 'b', text: 'How to print images' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about custom sorting with key functions.' } },

          { id: 't6-3-3', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'The key parameter takes a function applied to each element before comparison.' },
              { id: 'b', text: 'The key parameter deletes elements.' },
              { id: 'c', text: 'You cannot customise sorting.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The key parameter customises sorting via a function.' } },

          { id: 't6-3-4', type: 'free-text', stage: 'text', difficulty: 'advanced',
            prompt: 'Scanning: How many times is the key function called for each input record?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['once', 'exactly once', '1'],
            feedback: { correct: 'Correct — exactly once.', incorrect: 'The key function is called exactly once per record.' } },

          { id: 't6-3-5', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'True or False: "The key function should take several arguments."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — it takes a SINGLE argument.', incorrect: 'The key function takes one single argument.' } },

          { id: 't6-3-6', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Detailed comprehension: What does key=str.lower do when sorting words?',
            instruction: 'Apply what the text shows.',
            options: [
              { id: 'a', text: 'It sorts the words ignoring uppercase/lowercase differences' },
              { id: 'b', text: 'It deletes the uppercase words' },
              { id: 'c', text: 'It reverses the words' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — a case-insensitive sort.', incorrect: 'str.lower makes the comparison case-insensitive.' } },

          { id: 't6-3-7', type: 'match', stage: 'text', difficulty: 'advanced',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'key function', def: 'a function used to compute a sorting value for each element' },
              { term: 'callable', def: 'anything that can be called like a function' },
              { term: 'case-insensitive', def: 'treating uppercase and lowercase as the same' },
              { term: 'prior to', def: 'before something happens' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't6-3-8', type: 'free-text', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Production: You have words = [\'banana\', \'Apple\', \'cherry\']. Write code that sorts them ignoring case. Then write ONE sentence explaining what the key function does.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['sorted', 'key', 'lower'],
            feedback: { correct: 'Great — key=str.lower compares lowercase versions.', incorrect: 'Use sorted(words, key=str.lower).' } },

          { id: 't6-3-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Review: To sort a list of words by their LENGTH, what key would you use?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'key=len' },
              { id: 'b', text: 'key=str.lower' },
              { id: 'c', text: 'reverse=True' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — key=len sorts by length.', incorrect: 'key=len computes the length of each word for comparison.' } }
        ]
      },

      /* ---------- Unit 6.4 ---------- */
      {
        id: 'u6-4',
        title: 'Unit 6.4: Sort Stability',
        unitLevel: 3,
        duration: '30 min',
        xpReward: 80,
        docSource: {
          title: 'Python HOWTO — Sort Stability',
          url: 'https://docs.python.org/3/howto/sorting.html#sort-stability-and-complex-sorts',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Sort Stability and Complex Sorts</h2>
<p>Sorts are guaranteed to be <strong>stable</strong>. That means that when multiple <strong>records</strong> have the same <strong>key</strong>, their original order is <strong>preserved</strong>.</p>
<pre><code>&gt;&gt;&gt; data = [('red', 1), ('blue', 1), ('red', 2), ('blue', 2)]
&gt;&gt;&gt; sorted(data, key=lambda r: r[0])
[('blue', 1), ('blue', 2), ('red', 1), ('red', 2)]</code></pre>
<p>Notice how the two records for blue <strong>retain</strong> their original order so that ('blue', 1) is guaranteed to <strong>precede</strong> ('blue', 2).</p>
<p>This property lets you build complex sorts in a series of sorting steps.</p>`
        },
        vocabulary: [
          { word: 'stable sort', ru: 'устойчивая сортировка', def: 'A sort that keeps the original order of equal items', example: 'Python sorts are stable.' },
          { word: 'record', ru: 'запись', def: 'One item of data, often a group of values', example: 'Each record has a key.' },
          { word: 'key', ru: 'ключ', def: 'The value used to compare records', example: 'Records with the same key keep their order.' },
          { word: 'preserve', ru: 'сохранять', def: 'To keep something unchanged', example: 'A stable sort preserves the original order.' },
          { word: 'precede', ru: 'предшествовать', def: 'To come before something', example: '(blue,1) precedes (blue,2).' }
        ],
        tasks: [
          { id: 't6-4-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Lead-in: Two students have the SAME score. After sorting by score, what order should they keep?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'The order they were in before' },
              { id: 'b', text: 'A random order' },
              { id: 'c', text: 'Reverse alphabetical' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — keeping the original order of equal items is "stability".', incorrect: 'A stable sort keeps equal items in their original order.' } },

          { id: 't6-4-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Prediction: The keywords are "stable sort, record, key, preserve, precede". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How Python keeps the order of equal items when sorting' },
              { id: 'b', text: 'How to draw a graph' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about sort stability.' } },

          { id: 't6-4-3', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Python sorts are stable: records with the same key keep their original order.' },
              { id: 'b', text: 'Python sorts shuffle equal items randomly.' },
              { id: 'c', text: 'Sorting always reverses the list.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text says sorts are stable.' } },

          { id: 't6-4-4', type: 'free-text', stage: 'text', difficulty: 'advanced',
            prompt: 'Scanning: What is preserved when multiple records have the same key?',
            instruction: 'Scan paragraph 1.',
            correctKeywords: ['original order', 'order'],
            feedback: { correct: 'Correct — their original order.', incorrect: 'The original order of equal records is preserved.' } },

          { id: 't6-4-5', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'True or False: "In a stable sort, equal items may appear in any order."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — equal items keep their ORIGINAL order.', incorrect: 'Stability means equal items keep their original order.' } },

          { id: 't6-4-6', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Detailed comprehension: In the example, why does ("blue", 1) come before ("blue", 2)?',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'They have the same key, so the original order is kept' },
              { id: 'b', text: 'Because 1 is less than 2 and that was sorted' },
              { id: 'c', text: 'By random chance' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — the sort key is r[0] (\'blue\'), equal for both, so original order holds.', incorrect: 'The key was r[0]; both are \'blue\', so stability keeps the original order.' } },

          { id: 't6-4-7', type: 'match', stage: 'text', difficulty: 'advanced',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'stable sort', def: 'a sort that keeps the original order of equal items' },
              { term: 'record', def: 'one item of data, often a group of values' },
              { term: 'preserve', def: 'to keep something unchanged' },
              { term: 'precede', def: 'to come before something' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't6-4-8', type: 'free-text', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Production: In 40–60 words, explain to a classmate what a "stable sort" means and give one real-life example where stability matters.',
            instruction: 'Write in English.',
            correctKeywords: ['stable', 'order'],
            feedback: { correct: 'Great explanation of stability!', incorrect: 'Explain that equal items keep their original order, with an example.' } },

          { id: 't6-4-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Review: Why is sort stability useful?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'It lets you build complex sorts in a series of steps' },
              { id: 'b', text: 'It makes sorting slower' },
              { id: 'c', text: 'It deletes duplicate records' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'Stability lets you sort by one key, then another, step by step.' } }
        ]
      }
    ]
  },

  /* =====================================================
     MODULE 7 — Functions and Decomposition
     ===================================================== */
  {
    id: 'mod7',
    title: 'Module 7: Functions and Decomposition',
    level: 'advanced',
    icon: '⚙️',
    color: '#1f883d',
    description: 'Defining and calling functions, parameters and arguments, return values, and default/keyword arguments.',
    learningObjectives: [
      'Define and call functions with def',
      'Distinguish parameters from arguments',
      'Use return values',
      'Apply default and keyword arguments'
    ],
    lessons: [
      /* ---------- Unit 7.1 ---------- */
      {
        id: 'u7-1',
        title: 'Unit 7.1: Defining and Calling Functions',
        unitLevel: 3,
        duration: '30 min',
        xpReward: 80,
        docSource: {
          title: 'Python Tutorial — Defining Functions',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Defining Functions</h2>
<p>We can create a <strong>function</strong> that writes the Fibonacci series to an arbitrary boundary:</p>
<pre><code>&gt;&gt;&gt; def fib(n):    # write Fibonacci series less than n
...     """Print a Fibonacci series less than n."""
...     a, b = 0, 1
...     while a &lt; n:
...         print(a, end=' ')
...         a, b = b, a+b
...     print()
...
&gt;&gt;&gt; fib(2000)
0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 1597</code></pre>
<p>The keyword <strong>def</strong> introduces a function <strong>definition</strong>. It must be followed by the function <strong>name</strong> and the parenthesised list of formal <strong>parameters</strong>. The first statement of the function body can optionally be a string literal — this is the function's <strong>docstring</strong>.</p>`
        },
        vocabulary: [
          { word: 'function', ru: 'функция', def: 'A named block of code that performs a task', example: 'fib is a function.' },
          { word: 'def', ru: 'def (определение)', def: 'The keyword that starts a function definition', example: 'def introduces a function.' },
          { word: 'definition', ru: 'определение', def: 'The code that describes what a function does', example: 'A function definition starts with def.' },
          { word: 'call', ru: 'вызывать', def: 'To run a function by writing its name with ()', example: 'fib(2000) calls the function.' },
          { word: 'docstring', ru: 'строка документации', def: 'A string at the start of a function describing it', example: 'The docstring documents the function.' }
        ],
        tasks: [
          { id: 't7-1-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Lead-in: You repeat the same five lines of code in three places. What is the smart solution?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Put the code in a function and call it three times' },
              { id: 'b', text: 'Copy the lines everywhere' },
              { id: 'c', text: 'Delete the code' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — a function lets you write code once and reuse it.', incorrect: 'A function lets you write the code once and call it many times.' } },

          { id: 't7-1-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Prediction: The keywords are "function, def, definition, call, docstring". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How to define and call functions' },
              { id: 'b', text: 'How to sort a list' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about functions.' } },

          { id: 't7-1-3', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'def creates a function with a name and parameters; you call it by name; a docstring can describe it.' },
              { id: 'b', text: 'Functions cannot have names.' },
              { id: 'c', text: 'def deletes a function.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text explains defining and calling functions.' } },

          { id: 't7-1-4', type: 'free-text', stage: 'text', difficulty: 'advanced',
            prompt: 'Scanning: Which keyword introduces a function definition?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['def'],
            feedback: { correct: 'Correct — def.', incorrect: 'The keyword is def.' } },

          { id: 't7-1-5', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'True or False: "The docstring is the first statement of the function body and is optional."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — the text says exactly that.', incorrect: 'The docstring is an optional string literal at the start of the body.' } },

          { id: 't7-1-6', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Detailed comprehension: What must come immediately after the keyword def?',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'The function name and a list of parameters in parentheses' },
              { id: 'b', text: 'A number' },
              { id: 'c', text: 'The word "return"' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'def is followed by the function name and parameter list.' } },

          { id: 't7-1-7', type: 'match', stage: 'text', difficulty: 'advanced',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'function', def: 'a named block of code that performs a task' },
              { term: 'def', def: 'the keyword that starts a function definition' },
              { term: 'call', def: 'to run a function by writing its name with ()' },
              { term: 'docstring', def: 'a string at the start of a function describing it' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't7-1-8', type: 'free-text', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Production: Define a function "greet" that takes a name and prints "Hello, <name>!". Include a one-line docstring. Then call greet with your own name. Write ONE sentence on why a docstring is useful.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['def', 'greet', 'print'],
            feedback: { correct: 'Great — your function is defined, documented and called.', incorrect: 'Use def greet(name): with a docstring and print, then call it.' } },

          { id: 't7-1-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Review: How do you CALL a function named "start"?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'start()' },
              { id: 'b', text: 'def start' },
              { id: 'c', text: 'call start' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — write the name followed by ().', incorrect: 'You call a function by writing its name with parentheses: start().' } }
        ]
      },

      /* ---------- Unit 7.2 ---------- */
      {
        id: 'u7-2',
        title: 'Unit 7.2: Parameters and Arguments',
        unitLevel: 3,
        duration: '30 min',
        xpReward: 80,
        docSource: {
          title: 'Python Tutorial — Defining Functions (Scope)',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Parameters, Arguments, and Scope</h2>
<p>The execution of a function introduces a new <strong>symbol table</strong> used for the <strong>local variables</strong> of the function. More precisely, all variable assignments in a function store the value in the local symbol table.</p>
<p>Variable references first look in the local symbol table, then in the local symbol tables of enclosing functions, then in the <strong>global</strong> symbol table, and finally in the table of built-in names.</p>
<p>The actual <strong>parameters</strong> (<strong>arguments</strong>) to a function call are introduced in the local symbol table of the called function when it is called; thus, arguments are passed using <strong>call by value</strong> (where the value is always an object reference).</p>`
        },
        vocabulary: [
          { word: 'parameter', ru: 'параметр', def: 'A name listed in a function definition', example: 'In def f(x), x is a parameter.' },
          { word: 'argument', ru: 'аргумент', def: 'The actual value passed when calling a function', example: 'f(5) passes 5 as an argument.' },
          { word: 'local variable', ru: 'локальная переменная', def: 'A variable that exists only inside a function', example: 'Variables assigned in a function are local.' },
          { word: 'global', ru: 'глобальный', def: 'Belonging to the whole program, not one function', example: 'Global variables are in the global symbol table.' },
          { word: 'scope', ru: 'область видимости', def: 'The region of code where a name is visible', example: 'A local variable has function scope.' }
        ],
        tasks: [
          { id: 't7-2-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Lead-in: A recipe says "add SUGAR". When you actually cook, you add a real amount, e.g. 100g. Which is the "parameter" and which is the "argument"?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: '"SUGAR" is the parameter; "100g" is the argument' },
              { id: 'b', text: '"100g" is the parameter; "SUGAR" is the argument' },
              { id: 'c', text: 'They are the same thing' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — the name is the parameter, the real value is the argument.', incorrect: 'The placeholder name is the parameter; the real value is the argument.' } },

          { id: 't7-2-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Prediction: The keywords are "parameter, argument, local variable, global, scope". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How values are passed to functions and where variables are visible' },
              { id: 'b', text: 'How to format strings' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about parameters, arguments and scope.' } },

          { id: 't7-2-3', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'A function has its own local symbol table; arguments are passed into it; name lookup goes local → enclosing → global → built-in.' },
              { id: 'b', text: 'All variables in Python are global.' },
              { id: 'c', text: 'Functions cannot use variables.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text explains local symbol tables and name lookup order.' } },

          { id: 't7-2-4', type: 'free-text', stage: 'text', difficulty: 'advanced',
            prompt: 'Scanning: Where are the values of variable ASSIGNMENTS in a function stored?',
            instruction: 'Scan paragraph 1.',
            correctKeywords: ['local symbol table', 'local'],
            feedback: { correct: 'Correct — in the local symbol table.', incorrect: 'Assignments in a function store values in the local symbol table.' } },

          { id: 't7-2-5', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'True or False: "When looking up a variable, Python checks the global table FIRST."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'b',
            feedback: { correct: 'Correct — it checks the LOCAL table first.', incorrect: 'Python looks local first, then enclosing, then global, then built-in.' } },

          { id: 't7-2-6', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Detailed comprehension: In what order does Python look up a variable name?',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'local → enclosing functions → global → built-in' },
              { id: 'b', text: 'global → local → built-in' },
              { id: 'c', text: 'built-in → global → local' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The order is local → enclosing → global → built-in.' } },

          { id: 't7-2-7', type: 'match', stage: 'text', difficulty: 'advanced',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'parameter', def: 'a name listed in a function definition' },
              { term: 'argument', def: 'the actual value passed when calling a function' },
              { term: 'local variable', def: 'a variable that exists only inside a function' },
              { term: 'scope', def: 'the region of code where a name is visible' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't7-2-8', type: 'free-text', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Production: Define a function "area(width, height)" that prints width * height. Call it with the arguments 4 and 5. Then write ONE sentence naming the parameters and the arguments.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['def', 'area', 'width'],
            feedback: { correct: 'Great — width/height are parameters; 4 and 5 are arguments.', incorrect: 'Define area(width, height) and call area(4, 5).' } },

          { id: 't7-2-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Review: In def f(x): … and the call f(10), which is the ARGUMENT?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: '10' }, { id: 'b', text: 'x' }, { id: 'c', text: 'f' } ],
            correct: 'a',
            feedback: { correct: 'Correct — 10 is the argument; x is the parameter.', incorrect: 'The value passed in the call, 10, is the argument.' } }
        ]
      },

      /* ---------- Unit 7.3 ---------- */
      {
        id: 'u7-3',
        title: 'Unit 7.3: Return Values',
        unitLevel: 3,
        duration: '30 min',
        xpReward: 80,
        docSource: {
          title: 'Python Tutorial — Return Values',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Return Values</h2>
<p>It is simple to write a function that <strong>returns</strong> a list of the numbers of the Fibonacci series, instead of printing it:</p>
<pre><code>&gt;&gt;&gt; def fib2(n):  # return Fibonacci series up to n
...     """Return a list containing the Fibonacci series up to n."""
...     result = []
...     a, b = 0, 1
...     while a &lt; n:
...         result.append(a)
...         a, b = b, a+b
...     return result
...
&gt;&gt;&gt; f100 = fib2(100)
&gt;&gt;&gt; f100
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]</code></pre>
<p>The <strong>return</strong> statement returns with a value from a function. <code>return</code> without an expression argument returns <code>None</code>. Falling off the end of a function also returns None.</p>`
        },
        vocabulary: [
          { word: 'return', ru: 'возвращать', def: 'To send a value back from a function', example: 'return result sends the list back.' },
          { word: 'return value', ru: 'возвращаемое значение', def: 'The value a function gives back', example: 'The return value is a list.' },
          { word: 'None', ru: 'None (ничто)', def: 'The value returned when there is no value', example: 'A function with no return gives None.' },
          { word: 'result', ru: 'результат', def: 'The value produced by a computation', example: 'The function builds a result list.' },
          { word: 'fall off the end', ru: 'дойти до конца', def: 'To reach the end of a function with no return', example: 'Falling off the end returns None.' }
        ],
        tasks: [
          { id: 't7-3-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Lead-in: A calculator function adds two numbers. Should it PRINT the answer or GIVE it back so you can use it later?',
            instruction: 'Quick warm-up.',
            options: [
              { id: 'a', text: 'Give it back, so the result can be used elsewhere' },
              { id: 'b', text: 'Only print it' },
              { id: 'c', text: 'Throw the answer away' }
            ],
            correct: 'a',
            feedback: { correct: 'Right — returning a value lets you reuse the result. That is "return".', incorrect: 'Returning the value lets you use it later — better than just printing.' } },

          { id: 't7-3-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Prediction: The keywords are "return, return value, None, result". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'How a function sends a value back to the caller' },
              { id: 'b', text: 'How to read a file' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about return values.' } },

          { id: 't7-3-3', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'The return statement sends a value back; with no value, or by falling off the end, a function returns None.' },
              { id: 'b', text: 'Functions can never return a value.' },
              { id: 'c', text: 'return always prints the value.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text explains return and the None default.' } },

          { id: 't7-3-4', type: 'free-text', stage: 'text', difficulty: 'advanced',
            prompt: 'Scanning: What does a function return if you write "return" with no expression?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['none'],
            feedback: { correct: 'Correct — None.', incorrect: 'return with no expression returns None.' } },

          { id: 't7-3-5', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'True or False: "Falling off the end of a function returns None."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — the text says exactly that.', incorrect: 'Falling off the end also returns None.' } },

          { id: 't7-3-6', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Detailed comprehension: In fib2(100), what does the function give back?',
            instruction: 'Apply what the code shows.',
            options: [
              { id: 'a', text: 'A list of Fibonacci numbers up to 100' },
              { id: 'b', text: 'Nothing — it only prints' },
              { id: 'c', text: 'The number 100' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — it returns the result list.', incorrect: 'fib2 builds and returns a list of Fibonacci numbers.' } },

          { id: 't7-3-7', type: 'match', stage: 'text', difficulty: 'advanced',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'return', def: 'to send a value back from a function' },
              { term: 'return value', def: 'the value a function gives back' },
              { term: 'None', def: 'the value returned when there is no value' },
              { term: 'result', def: 'the value produced by a computation' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't7-3-8', type: 'free-text', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Production: Define a function "square(n)" that RETURNS n*n (does not print). Call it and store the result in a variable, then print that variable. Write ONE sentence explaining the difference between printing and returning.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['def', 'return', 'square'],
            feedback: { correct: 'Great — returning lets you reuse the value; printing just shows it.', incorrect: 'Use return n*n, store the result, then print it.' } },

          { id: 't7-3-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Review: A function has no return statement. What does it return?',
            instruction: 'Final check.',
            options: [ { id: 'a', text: 'None' }, { id: 'b', text: '0' }, { id: 'c', text: 'An error' } ],
            correct: 'a',
            feedback: { correct: 'Correct — it returns None.', incorrect: 'With no return, a function returns None.' } }
        ]
      },

      /* ---------- Unit 7.4 ---------- */
      {
        id: 'u7-4',
        title: 'Unit 7.4: Default and Keyword Arguments',
        unitLevel: 3,
        duration: '30 min',
        xpReward: 80,
        docSource: {
          title: 'Python Tutorial — More on Defining Functions',
          url: 'https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions',
          siteName: 'docs.python.org',
          favicon: '🐍',
          fragment: `<h2>Default and Keyword Arguments</h2>
<p>The most useful form is to specify a <strong>default value</strong> for one or more arguments. This creates a function that can be called with fewer arguments than it is defined to allow:</p>
<pre><code>def ask_ok(prompt, retries=4, reminder='Please try again!'):
    ...</code></pre>
<p>This function can be called in several ways: giving only the mandatory argument <code>ask_ok('OK?')</code>, or giving one of the optional arguments <code>ask_ok('OK?', 2)</code>.</p>
<p>Functions can also be called using <strong>keyword arguments</strong> of the form <code>kwarg=value</code>. In a function call, keyword arguments must follow <strong>positional arguments</strong>.</p>`
        },
        vocabulary: [
          { word: 'default value', ru: 'значение по умолчанию', def: 'A value an argument takes if none is given', example: 'retries=4 is a default value.' },
          { word: 'keyword argument', ru: 'именованный аргумент', def: 'An argument passed by name, as name=value', example: 'reminder=\'Hi\' is a keyword argument.' },
          { word: 'positional argument', ru: 'позиционный аргумент', def: 'An argument matched by its position', example: 'The first value is a positional argument.' },
          { word: 'mandatory', ru: 'обязательный', def: 'Required — must be given', example: 'prompt is a mandatory argument.' },
          { word: 'optional', ru: 'необязательный', def: 'May be left out', example: 'retries is optional because it has a default.' }
        ],
        tasks: [
          { id: 't7-4-1', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Lead-in: An online form has "Country: [Russia]" already filled in. What is that pre-filled value called?',
            instruction: 'Quick warm-up.',
            options: [ { id: 'a', text: 'A default value' }, { id: 'b', text: 'An error' }, { id: 'c', text: 'A keyword' } ],
            correct: 'a',
            feedback: { correct: 'Right — a pre-filled value is a default value.', incorrect: 'A pre-filled value is a default value.' } },

          { id: 't7-4-2', type: 'multiple-choice', stage: 'pre-text', difficulty: 'advanced',
            prompt: 'Prediction: The keywords are "default value, keyword argument, positional argument, mandatory". What will the text cover?',
            instruction: 'Predict from the keywords.',
            options: [
              { id: 'a', text: 'Flexible ways to pass arguments to functions' },
              { id: 'b', text: 'How to sort a list' },
              { id: 'c', text: 'How to install Python' }
            ],
            correct: 'a',
            feedback: { correct: 'Right.', incorrect: 'The keywords are about default and keyword arguments.' } },

          { id: 't7-4-3', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Skimming: Best summary?',
            instruction: 'Read, then choose.',
            options: [
              { id: 'a', text: 'Default values let functions be called with fewer arguments; keyword arguments are passed by name and must follow positional ones.' },
              { id: 'b', text: 'All arguments must always be given.' },
              { id: 'c', text: 'Keyword arguments must come first.' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct.', incorrect: 'The text explains default values and keyword arguments.' } },

          { id: 't7-4-4', type: 'free-text', stage: 'text', difficulty: 'advanced',
            prompt: 'Scanning: In a function call, keyword arguments must follow which kind of argument?',
            instruction: 'Scan the last paragraph.',
            correctKeywords: ['positional'],
            feedback: { correct: 'Correct — positional arguments.', incorrect: 'Keyword arguments must follow positional arguments.' } },

          { id: 't7-4-5', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'True or False: "A default value lets you call a function with fewer arguments than it defines."',
            instruction: 'Decide from the text.',
            options: [ { id: 'a', text: 'True' }, { id: 'b', text: 'False' } ],
            correct: 'a',
            feedback: { correct: 'Correct — the text says exactly that.', incorrect: 'Default values allow calls with fewer arguments.' } },

          { id: 't7-4-6', type: 'multiple-choice', stage: 'text', difficulty: 'advanced',
            prompt: 'Detailed comprehension: For def ask_ok(prompt, retries=4, reminder=\'…\'), which argument is mandatory?',
            instruction: 'Apply what the text says.',
            options: [
              { id: 'a', text: 'prompt' },
              { id: 'b', text: 'retries' },
              { id: 'c', text: 'reminder' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — prompt has no default, so it is mandatory.', incorrect: 'prompt has no default value, so it must always be given.' } },

          { id: 't7-4-7', type: 'match', stage: 'text', difficulty: 'advanced',
            prompt: 'Language focus: Match each term to its definition.',
            instruction: 'Match the terms.',
            pairs: [
              { term: 'default value', def: 'a value an argument takes if none is given' },
              { term: 'keyword argument', def: 'an argument passed by name, as name=value' },
              { term: 'positional argument', def: 'an argument matched by its position' },
              { term: 'mandatory', def: 'required — must be given' }
            ],
            feedback: { correct: 'Well done!', incorrect: 'Re-read the text and try again.' } },

          { id: 't7-4-8', type: 'free-text', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Production: Define a function "power(base, exp=2)" that returns base ** exp. Call it once using the default and once with a keyword argument exp=3. Write ONE sentence on why a default value is convenient.',
            instruction: 'Write code and one sentence.',
            correctKeywords: ['def', 'power', 'exp'],
            feedback: { correct: 'Great — the default exp=2 lets you call power(5) for squaring.', incorrect: 'Use def power(base, exp=2): return base ** exp.' } },

          { id: 't7-4-9', type: 'multiple-choice', stage: 'post-text', difficulty: 'advanced',
            prompt: 'Review: Which function call uses a KEYWORD argument?',
            instruction: 'Final check.',
            options: [
              { id: 'a', text: 'ask_ok(\'OK?\', reminder=\'Hurry\')' },
              { id: 'b', text: 'ask_ok(\'OK?\', 2)' },
              { id: 'c', text: 'ask_ok(\'OK?\')' }
            ],
            correct: 'a',
            feedback: { correct: 'Correct — reminder=\'Hurry\' is a keyword argument.', incorrect: 'A keyword argument has the form name=value.' } }
        ]
      }
    ]
  }

  ],

  /* =========================================================
     ACCESS HELPERS
     ========================================================= */
  getModule(id) {
    return this.MODULES.find(m => m.id === id);
  },

  getLesson(lessonId) {
    for (const mod of this.MODULES) {
      const lesson = mod.lessons.find(l => l.id === lessonId);
      if (lesson) return { module: mod, lesson };
    }
    return null;
  },

  getAllTasks() {
    return this.MODULES.flatMap(m => m.lessons.flatMap(l => l.tasks));
  },

  getAllLessons() {
    return this.MODULES.flatMap(m => m.lessons.map(l => ({ ...l, moduleId: m.id, moduleTitle: m.title })));
  },

  getStages(lesson) {
    return {
      pre:  lesson.tasks.filter(t => t.stage === 'pre-text'),
      text: lesson.tasks.filter(t => t.stage === 'text'),
      post: lesson.tasks.filter(t => t.stage === 'post-text')
    };
  },

  /* alias used by Task Engine v3 */
  getUnit(unitId) {
    const r = this.getLesson(unitId);
    return r ? { module: r.module, unit: r.lesson, lesson: r.lesson } : null;
  }
};
