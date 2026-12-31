Build a complete, production-quality bilingual Christmas trivia web application called “Navidad Guanaca — A Salvadoran Christmas Trivia Night.”

PURPOSE
This application will be used during Christmas Eve by a Salvadoran family of approximately 7–8 people. A laptop will be connected to a television via HDMI, and one person will control the game.

The experience should be entertaining, culturally authentic, visually polished, and accessible to multiple generations.

TECH STACK
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- Local JSON question bank
- LocalStorage for persistent game progress

No backend, authentication, database, external APIs, or paid services.
The entire application must function offline after installation and building.
Bundle all required assets locally.

CHRISTMAS THEME AND VISUAL DESIGN

The entire application should feel like an immersive Christmas
Eve experience designed specifically for a Salvadoran family.

Create a warm, festive, premium Christmas atmosphere throughout
every screen.

VISUAL ELEMENTS

- Decorated Christmas trees on either side of the main board.
- Hanging Christmas ornaments representing selectable questions.
- Warm, glowing Christmas lights around the screen.
- Animated twinkling stars.
- Subtle falling snow.
- Christmas garlands framing the interface.
- Wrapped presents underneath Christmas trees.
- Gold ribbons and decorative bows.
- Subtle Salvadoran blue and white accents.
- A tasteful Christmas celebration when the game is completed.

COLOR PALETTE

- Evergreen: #123D32
- Christmas Red: #B22234
- Champagne Gold: #D4AF37
- Snow White: #FFFDF7
- Burgundy: #701C2E
- Salvadoran Blue: #0057B8

QUESTION SELECTION DESIGN

Each category should open a beautifully decorated Christmas
tree containing three large, interactive hanging ornaments.

Each ornament represents an individual question.

Ornament colors indicate difficulty:

Green ornaments:
Easy / Fácil

Gold ornaments:
Moderate / Intermedio

Red ornaments:
Hard / Difícil

Each difficulty contains one ornament.

Ornaments should:
- Gently sway when idle.
- Glow when hovered or keyboard-focused.
- Have realistic highlights and metallic finishes.
- Display bilingual difficulty labels.
- Include a small question number for identification.
- Animate smoothly when selected.
- Become frosted and display a checkmark once completed.
- Remain clearly distinguishable without relying solely on color.

When an ornament is selected, transition into a festive
question card framed by Christmas greenery and lights.

When the answer is revealed, use a subtle golden glow
and celebratory particle animation.

All animations must remain smooth and never interfere with
reading or navigation.

SALVADORAN CHRISTMAS IDENTITY

Incorporate tasteful references to Salvadoran Christmas
traditions throughout the visual experience.

Possible decorative illustrations include:
- Flores de pascua (poinsettias)
- Salvadoran tamales
- Panes con gallina
- Traditional Salvadoran Christmas decorations
- Salvadoran countryside and volcano silhouettes
- Blue and white ornaments inspired by El Salvador's flag

Keep the design cohesive, elegant and family-oriented.
Avoid making the interface look childish or overcrowded.

STRICT BILINGUAL REQUIREMENTS

The application must be 100% bilingual in English and
Salvadoran Spanish (es-SV).

Both languages must appear simultaneously throughout
the entire application.

Do not require users to switch languages.

Use natural Salvadoran Spanish, including appropriate
voseo where conversationally relevant.

Avoid unnatural literal translations, Spain-specific
terminology and excessive regional slang.

All of the following must be bilingual without exception:

- Application titles
- Welcome messages
- Category names
- Questions
- Answers
- Interesting facts
- Difficulty labels
- Navigation buttons
- Instructions
- Settings
- Timer controls
- Progress indicators
- Confirmation dialogs
- Error messages
- Tooltips
- Keyboard shortcut instructions
- Accessibility labels
- Completion messages

EXAMPLE INTERFACE TEXT

Christmas Trivia Night
Noche de Trivia Navideña

Choose a category
Elegí una categoría

Choose an ornament
Elegí una esfera navideña

Reveal Answer
Mostrar respuesta

Next Question
Siguiente pregunta

Back to Categories
Volver a las categorías

Time's Up!
¡Se acabó el tiempo!

Did You Know?
¿Sabías que...?

Merry Christmas, Family!
¡Feliz Navidad, familia!

BILINGUAL LAYOUT

- Give both languages equal visual prominence.
- Display English and Spanish together.
- Clearly separate languages using spacing and gold dividers.
- Never hide translations behind buttons or menus.
- Automatically accommodate longer Spanish sentences.
- Never truncate either language.
- Ensure translations do not accidentally reveal answers.
- Maintain television readability from 10–15 feet away.

BILINGUAL VALIDATION

Implement a centralized translation system using en-US and
es-SV locale dictionaries.

Do not hardcode user-facing strings inside components.

Create automated validation that fails if:
- Any translation is missing.
- Any translation is empty.
- Translation keys do not match between languages.
- Any question, answer or interesting fact lacks either language.

Perform a final manual linguistic review for natural
Salvadoran Spanish and accurate English.

FINAL DESIGN EXPECTATION

The finished application should feel like a professionally
designed Christmas television game show created specifically
for a bilingual Salvadoran family.

The Christmas tree and interactive ornaments should be the
central visual identity of the entire experience.

Preserve all original gameplay, offline functionality,
question requirements and reliability requirements.


GAME STRUCTURE

Create exactly 10 categories:

1. Salvadoran History
   Historia de El Salvador

2. Salvadoran Geography
   Geografía de El Salvador

3. Christmas History
   Historia de la Navidad

4. Christmas Traditions Around the World
   Tradiciones Navideñas del Mundo

5. Salvadoran Cuisine
   Gastronomía Salvadoreña

6. Latin Music and Artists
   Música y Artistas Latinos

7. Salvadoran Slang and Sayings
   Caliche y Dichos Salvadoreños

8. Christmas Movies and Songs
   Películas y Canciones Navideñas

9. Central American History
   Historia de Centroamérica

10. General Knowledge
    Cultura General

DIFFICULTY

Each category contains three questions:

- 1 Easy / Fácil
- 1 Moderate / Intermedio
- 1 Hard / Difícil

Total: 30 original, fully bilingual questions. Estimated gameplay: 30–45 minutes.

There is NO point system, leaderboard, team management,
wagering, or automatic answer grading.

The family will manage participation verbally.

QUESTION REQUIREMENTS

Integrate the 30 approved bilingual questions and answers from the final family brief, with two- or three-sentence bilingual explanations and verified links. Preserve the approved bachata and Central American federation explanations and include accepted alternatives. Spanish questions omit opening question marks while preserving accents and ñ.

Do not use placeholder content.

- Questions should appeal to adults and multiple generations.
- Easy questions should be accessible.
- Moderate questions should require some thought.
- Hard questions should genuinely challenge knowledgeable adults.
- Avoid overly obscure or unnecessarily technical questions.
- Avoid duplicate questions and answers.
- Avoid ambiguous wording.
- Verify historical and cultural facts using reliable sources.
- Store source references in the question data for future review.
- Avoid unnecessarily graphic or divisive historical content.
- Ensure translations preserve meaning without revealing answers.
- Accept regional variations where appropriate.
- Use open-ended questions rather than multiple choice.
- Include a short bilingual interesting fact with each answer.

DATA STRUCTURE

Use a strongly typed JSON question bank following this structure:

{
  "id": "salvador-history-independence",
  "category": "salvador-history",
  "difficulty": "easy",
  "question": {
    "en": "Which country did El Salvador gain independence from?",
    "es": "De qué país se independizó El Salvador?"
  },
  "answer": {
    "en": "Spain",
    "es": "España"
  },
  "fact": {
    "en": "Independence Day is celebrated on September 15.",
    "es": "El Día de la Independencia se celebra el 15 de septiembre."
  },
  "sources": []
}

The final bank must contain actual source references for every question.

APPLICATION SCREENS

1. WELCOME SCREEN

Display:
- Navidad Guanaca
- Christmas Family Trivia
- Trivia Navideña Familiar
- Start Game / Iniciar juego
- Resume Game / Continuar juego
- Instructions / Instrucciones
- Fullscreen control

2. CATEGORY SELECTION

Display all 10 categories in a balanced grid of large cards.

Each card should include:
- Relevant visual icon
- English category name
- Spanish category name
- Progress indicator showing questions completed
- Distinct completed state

Display overall game progress.

Allow the host to select any available category in any order.

3. DIFFICULTY SELECTION

Display a decorated Christmas tree with three interactive hanging ornaments grouped by difficulty.

Easy / Fácil
- Question

Moderate / Intermedio
- Question

Hard / Difícil
- Question

Use distinct colors for each difficulty.

Completed questions should be clearly marked and unavailable
unless the host intentionally chooses to replay them.

4. QUESTION SCREEN

Display:
- Category
- Difficulty
- Large English question
- Large Spanish question
- Optional countdown timer
- Reveal Answer / Mostrar respuesta
- Back / Volver

Never expose the answer before the host requests it.

5. ANSWER SCREEN

Display:
- Original bilingual question
- Correct bilingual answer prominently
- Short bilingual interesting fact
- Return to Categories / Volver a categorías
- Next Question / Siguiente pregunta

Mark a question completed when its answer is revealed.

6. COMPLETION SCREEN

When all questions have been completed, display a festive
celebration with subtle confetti and the following messages:

Merry Christmas!
¡Feliz Navidad!

Include options to review questions or start a new game.

HOST CONTROLS

Implement keyboard shortcuts:

- Spacebar: Reveal answer
- Enter: Continue
- Escape: Exit fullscreen or return to previous screen
- F: Toggle fullscreen
- T: Start or pause timer
- R: Reset current timer
- B: Return to category board

Prevent accidental double inputs and unintended navigation.

TIMER

- Optional and disabled by default
- Configurable 15, 30, 45 or 60 seconds
- Manual start, pause and reset
- Visual countdown
- Subtle warning during final five seconds
- Never automatically reveal the answer
- Never automatically advance the game

PERSISTENCE AND RELIABILITY

- Save progress automatically after every completed question.
- Restore progress after refreshing or closing the browser.
- Preserve settings between sessions.
- Require confirmation before resetting the entire game.
- Handle corrupted LocalStorage gracefully.
- Ensure questions cannot accidentally be completed twice.
- Include an undo option for accidental answer reveals that
  restores the question's availability.
- Prevent keyboard shortcuts from firing inside settings dialogs.

QUALITY ASSURANCE

Before declaring completion:

- Verify exactly 30 unique questions exist.
- Verify every category has three questions.
- Verify every difficulty has one question per category.
- Verify all bilingual fields are populated.
- Verify all source references are populated and reviewed.
- Test navigation and keyboard controls.
- Test progress persistence and restoration.
- Test timer functionality.
- Test fullscreen behavior.
- Test game completion and reset.
- Test offline functionality.
- Check for text overflow at all supported resolutions.
- Run TypeScript checks, automated tests and production build.
- Fix any errors discovered.

DELIVERABLES

Provide:
- Complete working source code
- Fully populated question bank
- Automated tests
- README with Windows setup instructions
- Simple Windows launcher for starting the game locally
- Instructions for connecting the laptop to a TV
- Instructions for adding or editing questions

Do not stop after generating a prototype or implementation plan.
Build the complete application, test it, and report any remaining
limitations honestly.

Prioritize reliability, visual quality, cultural authenticity,
and ease of use. Avoid unnecessary architectural complexity.

DOCKER CI
Run deterministic automated validation, TypeScript checks, unit and browser end-to-end tests, and production build in Docker CI. Provide Dockerfile, Docker Compose configuration and CI workflow. Confirm results and document any environment blockers honestly.
