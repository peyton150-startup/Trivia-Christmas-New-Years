import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleHelp, Film, Globe2, Home, Landmark, Lightbulb, Map, Maximize, MessageCircle, Minimize, Mountain, Music2, Settings, Sparkles, Star, Utensils, X } from 'lucide-react';
import { categories, difficulties, questions, questionsPerCategory, totalQuestions, type Bilingual, type Question } from './content';
import { completeQuestion, durations, initialGame, restoreGame, storageKey, undoQuestion, type Game, type Duration } from './game';
import { t, type Message } from './locales';

type Screen = 'welcome' | 'categories' | 'ornaments' | 'question' | 'answer' | 'completion';
type Dialog = 'instructions' | 'settings' | 'reset' | 'replay' | null;
const icons = { landmark: Landmark, mountain: Mountain, book: BookOpen, globe: Globe2, utensils: Utensils, music: Music2, message: MessageCircle, film: Film, map: Map, lightbulb: Lightbulb };
const label = (value: Bilingual) => `${value.en} / ${value.es}`;

function Pair({ value, className = '' }: { value: Bilingual; className?: string }) {
  return <span className={`pair ${className}`}><span lang="en-US">{value.en}</span><span lang="es-SV">{value.es}</span></span>;
}

function Action({ message, onClick, icon, primary = false, disabled = false }: { message: Message; onClick: () => void; icon?: ReactNode; primary?: boolean; disabled?: boolean }) {
  return <button className={`action ${primary ? 'primary' : ''}`} onClick={onClick} disabled={disabled}>{icon}<Pair value={t(message)} /></button>;
}

function Tree({ children, side = false }: { children?: ReactNode; side?: boolean }) {
  return <div className={`tree ${side ? 'side-tree' : ''}`}>
    <div aria-hidden="true" className="tree-decoration">
      <Star className="tree-star" fill="currentColor" />
      <div className="trunk" />
      <div className="bough bough-bottom" /><div className="bough bough-middle" /><div className="bough bough-top" />
      {[0, 1, 2].map(row => <div key={row} className={`tree-garland garland-${row}`} />)}
      {Array.from({ length: 30 }, (_, i) => {
        const y = 22 + (i * 61 % 60);
        const width = (y - 9) * .42;
        return <i key={i} className="tree-light" style={{ left: `${50 + ((i * 37 % 100) / 50 - 1) * width}%`, top: `${y}%`, animationDelay: `${i * -.23}s` }} />;
      })}
      <div className="decorative-baubles">
        <i className="bauble red" /><i className="bauble gold" /><i className="bauble blue" />
        <i className="bauble gold" /><i className="bauble red" /><i className="bauble blue" />
        <i className="bauble gold" />
      </div>
      <div className="present present-one" /><div className="present present-two" /><div className="present present-three" />
    </div>
    {children}
  </div>;
}

function Scene() {
  return <div className="scene" aria-hidden="true">
    <div className="garland-frame" />
    <div className="string-lights">{Array.from({ length: 25 }, (_, i) => <i key={i} style={{ animationDelay: `${i * -.19}s` }} />)}</div>
    <div className="snow">{Array.from({ length: 30 }, (_, i) => <i key={i} style={{ left: `${i * 37 % 100}%`, animationDelay: `${-i * .7}s`, animationDuration: `${12 + i % 9}s` }} />)}</div>
    <div className="mountains" />
    <div className="left-tree"><Tree side /></div><div className="right-tree"><Tree side /></div>
  </div>;
}

function Modal({ title, children, close }: { title: Message; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => { dialog?.close(); };
  }, []);
  return <dialog ref={ref} className="modal" onCancel={event => { event.preventDefault(); close(); }} aria-label={label(t(title))}>
    <button className="modal-close" aria-label={label(t('closeDialog'))} onClick={close}><X /></button>
    <h2><Pair value={t(title)} /></h2>{children}
  </dialog>;
}

export default function App() {
  const [game, setGame] = useState<Game>(() => {
    try { return restoreGame(localStorage.getItem(storageKey)); } catch { return initialGame; }
  });
  const [screen, setScreen] = useState<Screen>('welcome');
  const [categoryId, setCategoryId] = useState<string>(categories[0].id);
  const [current, setCurrent] = useState<Question | null>(null);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [replayTarget, setReplayTarget] = useState<Question | null>(null);
  const [wasCompleted, setWasCompleted] = useState(false);
  const [remaining, setRemaining] = useState<number>(game.duration);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [notice, setNotice] = useState<Message | null>(null);
  const category = categories.find(item => item.id === categoryId)!;
  const done = game.completed.length === totalQuestions;
  const categoryQuestions = questions.filter(question => question.category === categoryId);
  const nextQuestion = categoryQuestions.find(question => !game.completed.includes(question.id));
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(game)); } catch { setNotice('storageError'); }
  }, [game]);
  useEffect(() => { titleRef.current?.focus(); }, [screen, categoryId]);
  useEffect(() => {
    const handle = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handle);
    return () => document.removeEventListener('fullscreenchange', handle);
  }, []);
  useEffect(() => {
    if (deadline === null) return;
    function tick() {
      const left = Math.max(0, Math.ceil((deadline! - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) setDeadline(null);
    }
    tick();
    const interval = window.setInterval(tick, 100);
    return () => window.clearInterval(interval);
  }, [deadline]);

  function navigate(next: Screen) {
    setDeadline(null);
    setScreen(next);
  }
  function openBoard() {
    setGame(previous => ({ ...previous, started: true }));
    navigate('categories');
  }
  function openQuestion(question: Question) {
    setWasCompleted(game.completed.includes(question.id));
    setCurrent(question);
    setRemaining(game.duration);
    navigate('question');
  }
  function selectQuestion(question: Question) {
    if (game.completed.includes(question.id)) {
      setReplayTarget(question);
      setDialog('replay');
    } else openQuestion(question);
  }
  function reveal() {
    if (screen !== 'question' || !current) return;
    setGame(previous => completeQuestion(previous, current.id));
    navigate('answer');
  }
  function undo() {
    if (!current || wasCompleted) return;
    setGame(previous => undoQuestion(previous, current.id));
    setRemaining(game.duration);
    navigate('question');
  }
  function advance() {
    if (done) navigate('completion');
    else if (nextQuestion) openQuestion(nextQuestion);
    else openBoard();
  }
  function back() {
    if (screen === 'question' || screen === 'answer') navigate('ornaments');
    else if (screen === 'ornaments' || screen === 'completion') openBoard();
    else if (screen === 'categories') navigate('welcome');
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { setNotice('fullscreenError'); }
  }
  function toggleTimer() {
    if (!game.timerEnabled || screen !== 'question' || remaining === 0) return;
    if (deadline !== null) {
      setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
      setDeadline(null);
    } else setDeadline(Date.now() + remaining * 1000);
  }
  function resetTimer() { setDeadline(null); setRemaining(game.duration); }
  function resetGame() {
    setGame(previous => ({ ...previous, completed: [], started: true }));
    setDialog(null);
    openBoard();
  }
  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if (dialog || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof HTMLElement && event.target.matches('input, select, textarea, [contenteditable]')) return;
      const key = event.key.toLowerCase();
      if ((key === ' ' || key === 'enter') && event.target instanceof HTMLButtonElement) return;
      switch (key) {
        case ' ': if (screen === 'question') { event.preventDefault(); reveal(); } break;
        case 'enter': if (screen === 'answer') { event.preventDefault(); advance(); } break;
        case 'escape': if (!document.fullscreenElement) back(); break;
        case 'f': event.preventDefault(); void toggleFullscreen(); break;
        case 't': toggleTimer(); break;
        case 'r': if (screen === 'question') resetTimer(); break;
        case 'b': if (screen !== 'welcome') openBoard(); break;
      }
    }
    window.addEventListener('keydown', keyboard);
    return () => window.removeEventListener('keydown', keyboard);
  });

  return <div className={`app screen-${screen}`}>
    <Scene />
    <header className="topbar">
      <button className="brand" onClick={() => navigate('welcome')} aria-label={label(t('home'))}><Sparkles /><span>Navidad Guanaca</span></button>
      <div className="utilities">
        <Action message="instructions" onClick={() => setDialog('instructions')} icon={<CircleHelp />} />
        <Action message="settings" onClick={() => { setDeadline(null); setDialog('settings'); }} icon={<Settings />} />
        <Action message={fullscreen ? 'exitFullscreen' : 'fullscreen'} onClick={() => void toggleFullscreen()} icon={fullscreen ? <Minimize /> : <Maximize />} />
      </div>
    </header>
    <main className="stage">
      {screen === 'welcome' && <section className="welcome">
        <div className="welcome-star"><Star fill="currentColor" /></div>
        <h1 ref={titleRef} tabIndex={-1}>Navidad<br /><em>Guanaca</em></h1>
        <Pair value={t('subtitle')} className="subtitle" />
        <div className="gold-divider" />
        <Pair value={t('welcome')} className="welcome-greeting" />
        <div className="actions">
          <Action message={game.started ? 'resume' : 'start'} onClick={openBoard} primary icon={<ArrowRight />} />
          {game.started && <Action message="resetGame" onClick={() => setDialog('reset')} />}
          <Action message="instructions" onClick={() => setDialog('instructions')} />
        </div>
        {questions.length < totalQuestions && <p className="bank-note"><Pair value={t('waiting')} /> <span>{questions.length}/{totalQuestions}</span></p>}
      </section>}
      {screen === 'categories' && <section className="board">
        <h1 ref={titleRef} tabIndex={-1}><Pair value={t('categories')} /></h1>
        <div className="progress-row"><Pair value={t('progress')} /><strong>{game.completed.length} / {totalQuestions}</strong><progress aria-label={label(t('progress'))} value={game.completed.length} max={totalQuestions} /></div>
        <div className="category-grid">{categories.map(item => {
          const Icon = icons[item.icon];
          const count = questions.filter(question => question.category === item.id && game.completed.includes(question.id)).length;
          return <button key={item.id} className={`category-card ${count === questionsPerCategory ? 'finished' : ''}`} onClick={() => { setCategoryId(item.id); navigate('ornaments'); }}>
            <Icon className="category-icon" strokeWidth={1.5} />
            <Pair value={item} />
            <span className="category-progress" aria-label={`${label(t('progress'))} ${count}/${questionsPerCategory}`}>{Array.from({ length: questionsPerCategory }, (_, i) => <i key={i} className={i < count ? 'filled' : ''} />)} <span>{count}/{questionsPerCategory}</span>{count === questionsPerCategory && <Check size={18} />}</span>
          </button>;
        })}</div>
      </section>}
      {screen === 'ornaments' && <section className="ornament-screen">
        <h1 ref={titleRef} tabIndex={-1}><Pair value={category} /></h1><Pair value={t('ornaments')} className="section-hint" />
        <Tree>
          <div className="ornament-grid">{difficulties.map((difficulty, index) => {
            const question = categoryQuestions.find(item => item.difficulty === difficulty);
            const isCompleted = question && game.completed.includes(question.id);
            return <button key={difficulty} className={`ornament ${difficulty} ${isCompleted ? 'frosted' : ''}`} disabled={!question}
              style={{ '--sway-delay': `${-index * .6}s` } as CSSProperties}
              aria-label={`${label(t(difficulty))} · ${label(t('question'))} ${index + 1} · ${label(t(isCompleted ? 'completed' : question ? 'available' : 'coming'))}`}
              onClick={() => question && selectQuestion(question)}>
              <span className="ornament-ball">
                <span className="ornament-cap" /><span className="ornament-number">{isCompleted ? <Check /> : index + 1}</span>
                <Pair value={t(difficulty)} /><span className="ornament-state"><Pair value={t(isCompleted ? 'completed' : question ? 'available' : 'coming')} /></span>
              </span>
            </button>;
          })}</div>
        </Tree>
        <Action message="board" onClick={openBoard} icon={<ArrowLeft />} />
      </section>}
      {(screen === 'question' || screen === 'answer') && current && <section className={`question-card ${screen === 'answer' ? 'revealed' : ''}`}>
        <div className="question-meta"><Pair value={category} /><span className={`difficulty-tag ${current.difficulty}`}><Pair value={t(current.difficulty)} /></span></div>
        <h1 ref={titleRef} tabIndex={-1}><Pair value={current.question} /></h1>
        {screen === 'question' && <>
          {game.timerEnabled && <div className={`timer ${remaining <= 5 ? 'warning' : ''}`}>
            <strong role="timer" aria-label={label(t('timer'))}>{remaining}</strong>
            {remaining === 0 && <Pair value={t('timeUp')} />}
            <Action message={deadline !== null ? 'timerPause' : 'timerStart'} onClick={toggleTimer} disabled={remaining === 0} />
            <Action message="timerReset" onClick={resetTimer} />
          </div>}
          <div className="actions"><Action message="back" onClick={back} icon={<ArrowLeft />} /><Action message="reveal" onClick={reveal} primary icon={<Sparkles />} /></div>
        </>}
        {screen === 'answer' && <>
          <div className={`answer-panel ${Math.max(current.answer.en.length, current.answer.es.length) > 32 ? 'long-answer' : ''}`}><Pair value={t('answer')} className="answer-heading" /><Pair value={current.answer} />
            {!!current.alternatives?.length && <div className="alternatives"><Pair value={t('alternatives')} />{current.alternatives.map(alternative => <Pair key={alternative.en} value={alternative} />)}</div>}
          </div>
          <div className="fact"><Pair value={t('fact')} className="fact-heading" /><Pair value={current.fact} /></div>
          <div className="actions">{(done || nextQuestion) && <Action message="board" onClick={openBoard} icon={<ArrowLeft />} />}{!wasCompleted && <Action message="undo" onClick={undo} />}<Action message={done || nextQuestion ? 'next' : 'board'} onClick={advance} primary icon={<ArrowRight />} /></div>
        </>}
      </section>}
      {screen === 'completion' && <section className="welcome completion">
        <div className="completion-confetti" aria-hidden="true">{Array.from({ length: 24 }, (_, index) =>
          <i key={index} style={{ left: `${(index * 37) % 100}%`, animationDelay: `${(index % 8) * .12}s`, animationDuration: `${2.6 + (index % 5) * .2}s` }} />
        )}</div>
        <Sparkles size={80} className="celebration" /><h1 ref={titleRef} tabIndex={-1}><Pair value={t('done')} /></h1>
        <Pair value={t('doneBody')} className="subtitle" /><div className="actions"><Action message="review" onClick={openBoard} /><Action message="resetGame" onClick={() => setDialog('reset')} primary /></div>
      </section>}
    </main>
    <footer className="footer"><span className="flag" aria-hidden="true" /><span>El Salvador</span><span className="footer-progress"><strong>{game.completed.length}/{totalQuestions}</strong><Pair value={t('progress')} /></span>{notice && <Pair value={t(notice)} />}</footer>
    {dialog && <Modal title={dialog === 'reset' ? 'resetTitle' : dialog === 'replay' ? 'replayTitle' : dialog} close={() => setDialog(null)}>
      {dialog === 'instructions' && <><p><Pair value={t('instructionsBody')} /></p><h3><Pair value={t('shortcutTitle')} /></h3><div className="shortcuts">{([['Space', 'shortcutSpace'], ['Enter', 'shortcutEnter'], ['Esc', 'shortcutEsc'], ['F', 'shortcutF'], ['T', 'shortcutT'], ['R', 'shortcutR'], ['B', 'shortcutB']] as const).map(([key, message]) => <div key={key}><kbd>{key}</kbd><Pair value={t(message)} /></div>)}</div><Action message="close" onClick={() => setDialog(null)} primary /></>}
      {dialog === 'settings' && <div className="settings-fields"><label><input type="checkbox" checked={game.timerEnabled} onChange={event => setGame(previous => ({ ...previous, timerEnabled: event.target.checked }))} /><Pair value={t('timerEnabled')} /></label><label><Pair value={t('duration')} /><select value={game.duration} onChange={event => {
        const duration = Number(event.target.value) as Duration;
        setGame(previous => ({ ...previous, duration })); setRemaining(duration);
      }}>{durations.map(duration => <option key={duration} value={duration}>{duration} {label(t('seconds'))}</option>)}</select></label><div className="actions"><Action message="resetGame" onClick={() => setDialog('reset')} /><Action message="close" onClick={() => setDialog(null)} primary /></div></div>}
      {dialog === 'reset' && <><p><Pair value={t('resetBody')} /></p><div className="actions"><Action message="cancel" onClick={() => setDialog(null)} /><Action message="confirm" onClick={resetGame} primary /></div></>}
      {dialog === 'replay' && <div className="actions"><Action message="cancel" onClick={() => setDialog(null)} /><Action message="replay" onClick={() => { if (replayTarget) openQuestion(replayTarget); setDialog(null); }} primary /></div>}
    </Modal>}
  </div>;
}
