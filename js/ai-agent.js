/* =========================================================
   IT English Trainer — AI Agent (OpenRouter)
   ========================================================= */

window.AIAgent = {

  conversationHistory: [],

  /* --- Core API call ---
     Goes through our own serverless proxy (/api/ai) so the OpenRouter
     key stays on the server and is never shipped to the browser.
     Falls back to a direct call only if a local key is present
     (handy for offline/local development without `vercel dev`). */
  async call(messages, systemPrompt) {
    const allMessages = [
      { role: 'system', content: systemPrompt || window.AI_CONFIG.teacherPersona },
      ...messages
    ];
    const payload = {
      model: window.AI_CONFIG.model,
      messages: allMessages,
      max_tokens: window.AI_CONFIG.maxTokens,
      temperature: window.AI_CONFIG.temperature
    };

    try {
      let response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      // Local dev without the serverless function: fall back to a direct
      // call only if a key happens to be available in the browser.
      if (response.status === 404 && window.OPENROUTER_API_KEY) {
        response = await fetch(`${window.OPENROUTER_BASE_URL}/chat/completions`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${window.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': window.location.origin || 'http://localhost',
            'X-Title': 'English for Python'
          },
          body: JSON.stringify(payload)
        });
      }

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `API error ${response.status}`);
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content || 'No response received.';
    } catch (e) {
      console.error('AI call failed:', e);
      throw e;
    }
  },

  /* -------------------------------------------------------
     STUDENT CHAT — Virtual Teacher
  ------------------------------------------------------- */
  async chat(userMessage, context = {}) {
    const { lessonTitle = '', taskPrompt = '', docFragment = '', studentLevel = 'beginner' } = context;

    this.conversationHistory.push({ role: 'user', content: userMessage });

    const systemPrompt = `${window.AI_CONFIG.teacherPersona}

Current context:
- Lesson: ${lessonTitle}
- Task: ${taskPrompt}
- Student level: ${studentLevel}
- Documentation fragment available: ${docFragment ? 'Yes (student can see it)' : 'No'}

${docFragment ? `Documentation the student is working with:\n"""\n${docFragment}\n"""` : ''}

IMPORTANT RULES:
1. Do NOT give the direct answer to the task
2. Use guiding questions and hints
3. Keep response under 100 words unless more detail is needed
4. If student asks in Russian, respond bilingually (English + Russian)
5. Always refer student back to the documentation`;

    try {
      const reply = await this.call(this.conversationHistory, systemPrompt);
      this.conversationHistory.push({ role: 'assistant', content: reply });
      // Keep history manageable
      if (this.conversationHistory.length > 20) {
        this.conversationHistory = this.conversationHistory.slice(-16);
      }
      return reply;
    } catch (e) {
      return 'Sorry, I am having connection issues. Please try again in a moment. 🔌';
    }
  },

  /* Reset chat history for new lesson */
  resetChat() { this.conversationHistory = []; },

  /* -------------------------------------------------------
     JUDGE OPEN ANSWER — grade prose / writing by SUBSTANCE,
     not just keyword presence
  ------------------------------------------------------- */
  async judgeOpenAnswer({ prompt, answer, expectedKeywords = [], level = 'beginner' }) {
    const sys = `You are a strict but fair English teacher grading a student's written answer in an English-for-IT course. Your job is to decide whether the answer ACTUALLY responds to the prompt. A list of suggested keywords is provided, but be careful: a string of disconnected keywords with no real answer must score 0. The answer must address the question in real English sentences.`;

    const user = `Task prompt:\n"""\n${prompt}\n"""\n\nStudent answer:\n"""\n${answer}\n"""\n\nSuggested vocabulary (the answer ideally uses some of these): ${expectedKeywords.join(', ') || '(none)'}\nStudent level: ${level}\n\nReturn ONLY a JSON object — no prose, no markdown — with two fields:\n{\n  "score":     0-100  (0 = does not answer at all / mere word list, 40 = touches the topic, 70 = good, 100 = excellent),\n  "feedback":  "ONE short sentence in English explaining the grade"\n}`;

    try {
      const raw = await this.call(
        [{ role: 'user', content: user }],
        sys
      );
      const cleaned = (raw || '').replace(/```json\n?|\n?```/g, '').trim();
      const m = cleaned.match(/\{[\s\S]*\}/);
      if (!m) return null;
      const data = JSON.parse(m[0]);
      const score = Math.max(0, Math.min(100, Number(data.score) || 0));
      return {
        score,
        isCorrect: score >= 60,
        feedback: String(data.feedback || '').slice(0, 280)
      };
    } catch (e) {
      console.warn('judgeOpenAnswer failed', e);
      return null;
    }
  },

  /* -------------------------------------------------------
     TASK FEEDBACK — After student submits answer
  ------------------------------------------------------- */
  async generateFeedback(taskData, studentAnswer, isCorrect, studentLevel) {
    const prompt = `A student just completed a task in an IT English learning exercise.

Task type: ${taskData.type}
Task prompt: "${taskData.prompt}"
Student's answer: "${studentAnswer}"
Is correct: ${isCorrect}
Student level: ${studentLevel}

Generate encouraging, educational feedback (2-3 sentences):
1. ${isCorrect ? 'Confirm what they did right and explain why it matters in real IT work' : 'Explain the mistake clearly and point to the correct approach'}
2. Mention one key vocabulary word from the task
3. End with a motivating sentence

Keep it friendly, under 80 words. Return plain text only.`;

    try {
      return await this.call([{ role: 'user', content: prompt }], window.AI_CONFIG.teacherPersona);
    } catch {
      return isCorrect
        ? '✅ Correct! Great job reading the documentation carefully.'
        : '❌ Not quite right. Re-read the relevant section in the documentation and try again!';
    }
  },

  /* -------------------------------------------------------
     VOCABULARY HELPER — Word lookup
  ------------------------------------------------------- */
  async lookupWord(word, contextSentence, targetLanguage = 'ru') {
    const prompt = `You are a bilingual IT vocabulary assistant. Look up this word/phrase as used in IT documentation.

Word: "${word}"
Context: "${contextSentence}"

Return a JSON object with exactly these fields:
{
  "word": "${word}",
  "definition_en": "Clear definition in English (1 sentence, max 15 words)",
  "translation_ru": "Russian translation (1-3 words)",
  "example": "Short example sentence using the word in IT context",
  "phonetic": "phonetic transcription if it's a single word (optional)"
}

Return ONLY valid JSON, no extra text.`;

    try {
      const raw = await this.call([{ role: 'user', content: prompt }],
        'You are a bilingual IT vocabulary assistant. Always return valid JSON only.');
      const cleaned = raw.replace(/```json\n?|\n?```/g, '').trim();
      return JSON.parse(cleaned);
    } catch {
      return {
        word,
        definition_en: `A term used in IT documentation: ${word}`,
        translation_ru: word,
        example: contextSentence || `This term appears in technical documentation.`,
        phonetic: ''
      };
    }
  },

  /* -------------------------------------------------------
     TEACHER TOOLS — Analytics & Recommendations
  ------------------------------------------------------- */
  async generateStudentRecommendation(studentData) {
    const { name, level, avgScore, weakAreas, difficultWords, completedModules } = studentData;

    const prompt = `Generate a teacher recommendation for a student in an IT English course.

Student: ${name}
Current level: ${level}
Average score: ${avgScore}%
Completed modules: ${completedModules.join(', ')}
Weak areas: ${weakAreas.join(', ')}
Difficult vocabulary: ${difficultWords.join(', ')}

Write a professional recommendation (3-4 sentences) that:
1. Notes specific strengths
2. Identifies areas for improvement
3. Suggests 2-3 specific actions for the teacher
4. Uses supportive, constructive language

Return plain text only.`;

    try {
      return await this.call([{ role: 'user', content: prompt }],
        'You are an experienced IT English teacher writing professional student recommendations.');
    } catch {
      return `${name} has completed ${completedModules.length} module(s) with an average score of ${avgScore}%. Focus areas: ${weakAreas.join(', ')}.`;
    }
  },

  /* -------------------------------------------------------
     AI TASK GENERATOR — For teachers
  ------------------------------------------------------- */
  async generateTask(params) {
    const { taskType, level, docFragment, topic, studentName, exampleTask } = params;

    // If a course example is given, instruct the AI to make a SIMILAR variant
    const exampleBlock = exampleTask ? `
EXAMPLE EXERCISE from the course (same type "${taskType}"). Generate a NEW variant
that follows the SAME structure, difficulty and style, but with DIFFERENT content
(different prompt wording, different options/blanks/answers) so each student gets a
unique variant. Do NOT copy the example — produce a fresh, equivalent exercise.
"""
${JSON.stringify(exampleTask, null, 2)}
"""
` : '';

    const prompt = `Generate ONE educational task for an English-for-Python trainer.

Parameters:
- Task type: ${taskType}
- Difficulty level: ${level}
- Topic: ${topic}
- Student: ${studentName || 'a student'}
- Documentation fragment:
"""
${docFragment}
"""
${exampleBlock}
Create a unique task of type "${taskType}" based on this documentation.

Return ONLY valid JSON in this format:
{
  "prompt": "The task instruction for the student",
  "type": "${taskType}",
  "difficulty": "${level}",
  ${taskType === 'multiple-choice' ? `"options": [{"id":"a","text":"..."},{"id":"b","text":"..."},{"id":"c","text":"..."},{"id":"d","text":"..."}], "correct": "a|b|c|d",` : ''}
  ${taskType === 'fill-blank' ? `"template": "Sentence with [BLANK1] and [BLANK2]", "blanks": [{"id":"b1","answer":"..."},{"id":"b2","answer":"..."}],` : ''}
  "hints": [
    {"level": 1, "text": "First gentle hint"},
    {"level": 2, "text": "More specific hint"},
    {"level": 3, "text": "Direct hint pointing to the answer"}
  ],
  "feedback": {
    "correct": "Explanation when correct",
    "incorrect": "Guidance when incorrect"
  }
}

Return ONLY valid JSON, no markdown.`;

    try {
      const raw = await this.call([{ role: 'user', content: prompt }], window.AI_CONFIG.taskGeneratorPersona);
      const cleaned = raw.replace(/```json\n?|\n?```/g, '').trim();
      return { success: true, task: JSON.parse(cleaned) };
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  /* -------------------------------------------------------
     CLASS ANALYTICS SUMMARY
  ------------------------------------------------------- */
  async analyseClassProgress(classData) {
    const prompt = `Analyse this class performance data and provide a brief teacher report.

Class: ${classData.className}
Students: ${classData.studentCount}
Average score: ${classData.avgScore}%
Completion rate: ${classData.completionRate}%
Most difficult task types: ${classData.hardestTypes?.join(', ')}
Most difficult vocabulary: ${classData.hardestWords?.join(', ')}

Write a 3-sentence analysis for the teacher covering:
1. Overall class performance
2. Key problem areas
3. Recommended next steps

Return plain text only.`;

    try {
      return await this.call([{ role: 'user', content: prompt }],
        'You are an experienced educational data analyst helping teachers understand student progress.');
    } catch {
      return `The class has an average score of ${classData.avgScore}% with a ${classData.completionRate}% completion rate. Focus on reviewing: ${classData.hardestTypes?.join(', ')}.`;
    }
  },

  /* -------------------------------------------------------
     WORKSHEET GENERATOR
  ------------------------------------------------------- */
  async generateWorksheetIntro(moduleTitle, objectives, level) {
    const prompt = `Write a brief, engaging introduction paragraph for a student worksheet.

Module: "${moduleTitle}"
Level: ${level}
Learning objectives: ${objectives.join('; ')}

Write 2-3 sentences that:
1. Tell students what they will practise in this worksheet
2. Connect the topic to real IT work
3. Motivate them to engage seriously

Keep it under 60 words. Return plain text only.`;

    try {
      return await this.call([{ role: 'user', content: prompt }],
        'You are an IT English teacher creating engaging educational materials.');
    } catch {
      return `In this worksheet you will practise reading real IT documentation in English. These are the same skills used by professional software developers every day. Take your time and use the documentation to find your answers.`;
    }
  }
};
