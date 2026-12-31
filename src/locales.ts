import type { Bilingual } from './content';

export const enUS = {
  subtitle: "New Year's Trivia", welcome: 'Celebrate together',
  start: 'Start Game', resume: 'Resume Game', instructions: 'Instructions', fullscreen: 'Fullscreen',
  exitFullscreen: 'Exit fullscreen', settings: 'Settings', animationQuality: 'Animation quality', off: 'Off', low: 'Low', standard: 'Standard', high: 'High', home: 'Home', categories: 'Choose a category',
  chooseQuestion: 'Choose a question', completed: 'Completed', available: 'Available', coming: 'Awaiting question',
  progress: 'Questions completed', easy: 'Easy', moderate: 'Moderate', hard: 'Hard', question: 'Question',
  hint: 'Hint', showHint: 'Show Hint', reveal: 'Reveal Answer', back: 'Back', answer: 'Correct Answer', fact: 'Did You Know?', alternatives: 'Also accepted', next: 'Next Question',
  board: 'Back to Categories', undo: 'Undo reveal', replay: 'Replay question', replayTitle: 'Replay this completed question?',
  cancel: 'Cancel', confirm: 'Confirm', resetGame: 'Start a new game', resetTitle: 'Reset the game?',
  resetBody: 'All completed questions will become available again.', timer: 'Timer', timerEnabled: 'Enable countdown',
  duration: 'Countdown duration', seconds: 'seconds', timerStart: 'Start timer', timerPause: 'Pause timer',
  timerReset: 'Reset timer', timeUp: 'Time’s up!', close: 'Close', done: 'Happy New Year!',
  finale: 'Celebrate 2027', skipFinale: 'Return to categories', doneBody: 'Every question has been completed. Thank you for playing!', review: 'Review questions',
  instructionsBody: 'Choose any category and question. Discuss the question together, then reveal the answer. Keep playing in any order.',
  shortcutTitle: 'Keyboard shortcuts', shortcutSpace: 'Reveal answer', shortcutEnter: 'Continue',
  shortcutEsc: 'Go back or exit fullscreen', shortcutF: 'Toggle fullscreen', shortcutT: 'Start or pause timer',
  shortcutR: 'Reset timer', shortcutB: 'Return to category board',
  waiting: 'The question bank is being prepared.', bankReady: 'Questions available', noMore: 'All available questions completed',
  storageError: 'Progress may not be saved in this browser.', fullscreenError: 'Fullscreen is unavailable.',
  continueGame: 'Continue', closeDialog: 'Close dialog', selectQuestion: 'Select question',
} as const;

export const esSV: Record<keyof typeof enUS, string> = {
  subtitle: 'Trivia de Año Nuevo', welcome: 'Celebremos en familia',
  start: 'Iniciar juego', resume: 'Continuar juego', instructions: 'Instrucciones', fullscreen: 'Pantalla completa',
  exitFullscreen: 'Salir de pantalla completa', settings: 'Configuración', animationQuality: 'Calidad de las animaciones', off: 'Desactivadas', low: 'Bajas', standard: 'Estándar', high: 'Altas', home: 'Inicio', categories: 'Elegí una categoría',
  chooseQuestion: 'Elegí una pregunta', completed: 'Completada', available: 'Disponible', coming: 'Pregunta pendiente',
  progress: 'Preguntas completadas', easy: 'Fácil', moderate: 'Intermedio', hard: 'Difícil', question: 'Pregunta',
  hint: 'Pista', showHint: 'Ver pista', reveal: 'Mostrar respuesta', back: 'Volver', answer: 'Respuesta correcta', fact: 'Sabías que?', alternatives: 'También se acepta', next: 'Siguiente pregunta',
  board: 'Volver a las categorías', undo: 'Deshacer respuesta', replay: 'Repetir pregunta', replayTitle: '¿Querés repetir esta pregunta completada?',
  cancel: 'Cancelar', confirm: 'Confirmar', resetGame: 'Iniciar un nuevo juego', resetTitle: '¿Reiniciar el juego?',
  resetBody: 'Todas las preguntas completadas volverán a estar disponibles.', timer: 'Temporizador', timerEnabled: 'Activar cuenta regresiva',
  duration: 'Duración de la cuenta regresiva', seconds: 'segundos', timerStart: 'Iniciar temporizador', timerPause: 'Pausar temporizador',
  timerReset: 'Reiniciar temporizador', timeUp: '¡Se acabó el tiempo!', close: 'Cerrar', done: '¡Feliz Año Nuevo!',
  finale: 'Celebremos el 2027', skipFinale: 'Volver a las categorías', doneBody: '¡Completaron todas las preguntas! Gracias por jugar.', review: 'Repasar preguntas',
  instructionsBody: 'Elegí una categoría y una pregunta. Conversen sobre la pregunta y después mostrá la respuesta. Pueden jugar en cualquier orden.',
  shortcutTitle: 'Atajos de teclado', shortcutSpace: 'Mostrar respuesta', shortcutEnter: 'Continuar',
  shortcutEsc: 'Volver o salir de pantalla completa', shortcutF: 'Alternar pantalla completa', shortcutT: 'Iniciar o pausar temporizador',
  shortcutR: 'Reiniciar temporizador', shortcutB: 'Volver a las categorías',
  waiting: 'Estamos preparando el banco de preguntas.', bankReady: 'Preguntas disponibles', noMore: 'Completaron todas las preguntas disponibles',
  storageError: 'Es posible que este navegador no guarde el progreso.', fullscreenError: 'La pantalla completa no está disponible.',
  continueGame: 'Continuar', closeDialog: 'Cerrar diálogo', selectQuestion: 'Elegir pregunta',
};

export type Message = keyof typeof enUS;
export function t(key: Message): Bilingual {
  return { en: enUS[key], es: esSV[key] };
}
