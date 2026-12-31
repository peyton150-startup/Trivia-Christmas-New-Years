import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleHelp, Film, Globe2, Landmark, Lightbulb, Map, Maximize, MessageCircle, Minimize, Mountain, Music2, Settings, Sparkles, Utensils, X } from 'lucide-react';
import { categories, questions, totalQuestions, type Bilingual, type Question } from './content';
import { completeQuestion, initialGame, restoreGame, storageKey, undoQuestion, type Game } from './game';
import { t, type Message } from './locales';
import { animation, animationQualities, CelebrationHeader, Firework, Scene, type AnimationQuality } from './celebration';

type Screen = 'welcome' | 'categories' | 'fireworks' | 'question' | 'answer' | 'completion';
type Dialog = 'instructions' | 'settings' | 'reset' | 'replay' | null;
const icons = { landmark: Landmark, mountain: Mountain, book: BookOpen, globe: Globe2, utensils: Utensils, music: Music2, message: MessageCircle, film: Film, map: Map, lightbulb: Lightbulb };
const label = (value: Bilingual) => `${value.en} / ${value.es}`;

function Pair({ value, className = '' }: { value: Bilingual; className?: string }) {
  return <span className={`pair ${className}`}><span lang="en-US">{value.en}</span><span lang="es-SV">{value.es}</span></span>;
}

function Action({ message, onClick, icon, primary = false, disabled = false }: { message: Message; onClick: () => void; icon?: ReactNode; primary?: boolean; disabled?: boolean }) {
  return <button className={`action ${primary ? 'primary' : ''}`} onClick={onClick} disabled={disabled}>{icon}<Pair value={t(message)} /></button>;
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
  const [hintVisible, setHintVisible] = useState(false);
  const [wasCompleted, setWasCompleted] = useState(false);
  const [selecting, setSelecting] = useState<string | null>(null);
  const selectionRef = useRef<number | null>(null);
  const [hidden, setHidden] = useState(document.hidden);
  const [fullscreen, setFullscreen] = useState(false);
  const [notice, setNotice] = useState<Message | null>(null);
  const category = categories.find(item => item.id === categoryId)!;
  const done = totalQuestions > 0 && game.completed.length === totalQuestions;
  const categoryQuestions = questions.filter(question => question.category === categoryId);
  const nextQuestion = categoryQuestions.find(question => !game.completed.includes(question.id));
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(game)); } catch { setNotice('storageError'); }
  }, [game]);
  useLayoutEffect(() => { titleRef.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }, [screen, categoryId, current?.id]);
  useEffect(() => {
    const handle = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handle);
    return () => document.removeEventListener('fullscreenchange', handle);
  }, []);
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  useEffect(() => () => { if (selectionRef.current !== null) window.clearTimeout(selectionRef.current); }, []);

  function navigate(next: Screen) {
    if (selectionRef.current !== null) window.clearTimeout(selectionRef.current);
    selectionRef.current = null;
    setSelecting(null);
    setScreen(next);
  }
  function openBoard() {
    setGame(previous => ({ ...previous, started: true }));
    navigate('categories');
  }
  function openQuestion(question: Question) {
    setWasCompleted(game.completed.includes(question.id));
    setCurrent(question);
    setHintVisible(false);
    navigate('question');
  }
  function selectQuestion(question: Question) {
    if (game.completed.includes(question.id)) {
      setReplayTarget(question);
      setDialog('replay');
    } else if (selectionRef.current === null) {
      setSelecting(question.id);
      if (game.quality === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) openQuestion(question);
      else selectionRef.current = window.setTimeout(() => openQuestion(question), animation.selection);
    }
  }
  function reveal() {
    if (screen !== 'question' || !current) return;
    setGame(previous => completeQuestion(previous, current.id));
    navigate('answer');
  }
  function undo() {
    if (!current || wasCompleted) return;
    setGame(previous => undoQuestion(previous, current.id));
    navigate('question');
  }
  function advance() {
    if (done && !wasCompleted) navigate('completion');
    else if (nextQuestion) openQuestion(nextQuestion);
    else openBoard();
  }
  function back() {
    if (screen === 'question' || screen === 'answer') navigate('fireworks');
    else if (screen === 'fireworks' || screen === 'completion') openBoard();
    else if (screen === 'categories') navigate('welcome');
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { setNotice('fullscreenError'); }
  }
  function resetGame() {
    setGame(previous => ({ ...previous, completed: [], started: true }));
    setHintVisible(false);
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
        case 'b': if (screen !== 'welcome') openBoard(); break;
      }
    }
    window.addEventListener('keydown', keyboard);
    return () => window.removeEventListener('keydown', keyboard);
  });

  return <div className={`app screen-${screen} quality-${game.quality} ${hidden ? 'is-hidden' : ''}`}>
    <Scene balloons={['welcome', 'categories', 'completion'].includes(screen)} clocks={screen === 'fireworks'} quality={game.quality} ambient={screen === 'welcome' || screen === 'completion' ? 'title' : screen === 'categories' || screen === 'fireworks' ? 'category' : 'none'} />
    <header className="topbar">
      <button className="brand" onClick={() => navigate('welcome')} aria-label={label(t('home'))}><Sparkles /><span>New Year’s Trivia</span></button>
      <div className="utilities">
        <Action message="instructions" onClick={() => setDialog('instructions')} icon={<CircleHelp />} />
        <Action message="settings" onClick={() => setDialog('settings')} icon={<Settings />} />
        <Action message={fullscreen ? 'exitFullscreen' : 'fullscreen'} onClick={() => void toggleFullscreen()} icon={fullscreen ? <Minimize /> : <Maximize />} />
      </div>
    </header>
    <main className="stage">
      {screen === 'welcome' && <section className="welcome">
        <CelebrationHeader quality={game.quality}/>
        <h1 ref={titleRef} tabIndex={-1}><Pair value={t('done')} /></h1>
        <Pair value={t('subtitle')} className="subtitle" />
        <div className="gold-divider" />
        <div className="actions">
          <Action message={game.started ? 'resume' : 'start'} onClick={openBoard} primary icon={<ArrowRight />} />
          {game.started && <Action message="resetGame" onClick={() => setDialog('reset')} />}
        </div>
      </section>}
      {screen === 'categories' && <section className="board">
        <CelebrationHeader quality={game.quality}/>
        <h1 ref={titleRef} tabIndex={-1}><Pair value={t('categories')} /></h1>
        <div className="progress-row"><Pair value={t('progress')} /><strong>{game.completed.length} / {totalQuestions}</strong><progress aria-label={label(t('progress'))} value={game.completed.length} max={totalQuestions} /></div>
        <div className="category-grid">{categories.map(item => {
          const Icon = icons[item.icon];
          const items = questions.filter(question => question.category === item.id);
          const count = items.filter(question => game.completed.includes(question.id)).length;
          const questionsPerCategory = items.length;
          return <button key={item.id} className={`category-card ${count === questionsPerCategory ? 'finished' : ''}`} onClick={() => { setCategoryId(item.id); navigate('fireworks'); }}>
            <Icon className="category-icon" strokeWidth={1.5} />
            <Pair value={item} />
            <span className="category-progress" aria-label={`${label(t('progress'))} ${count}/${questionsPerCategory}`}>{Array.from({ length: questionsPerCategory }, (_, i) => <i key={i} className={i < count ? 'filled' : ''} />)} <span>{count}/{questionsPerCategory}</span>{count === questionsPerCategory && <Check size={18} />}</span>
          </button>;
        })}</div>
      </section>}
      {screen === 'fireworks' && <section className="firework-screen">
        <div className="small-year">2027 · <Pair value={t('subtitle')} /></div><h1 ref={titleRef} tabIndex={-1}><Pair value={category} /></h1><Pair value={t('chooseQuestion')} className="section-hint" />
        <div className={`firework-grid ${categoryQuestions.every(question => game.completed.includes(question.id)) ? 'category-complete' : ''}`}>{categoryQuestions.map((question, index) => {
          const isCompleted = game.completed.includes(question.id);
          return <button key={question.id} className={`firework ${question.difficulty} ${isCompleted ? 'completed' : ''} ${selecting === question.id ? 'burst' : ''}`}
            style={{ '--spark-phase': `${-(index * .73)}s`, '--spark-cycle': `${4 + index % 4}s` } as CSSProperties} disabled={selecting !== null} aria-label={`${label(t(question.difficulty))} · ${label(t('question'))} ${index + 1} · ${label(t(isCompleted ? 'completed' : 'available'))}`}
            onClick={() => selectQuestion(question)}>
            <span className="firework-visual"><Firework seed={index * 11}/><span className="firework-number">{isCompleted ? <Check/> : index + 1}</span></span>
            <Pair value={t(question.difficulty)}/>
            {isCompleted && <span className="completed-label" aria-hidden="true">✓</span>}
          </button>;
        })}</div>
        <Action message="board" onClick={openBoard} icon={<ArrowLeft />} />
      </section>}
      {(screen === 'question' || screen === 'answer') && current && <section className={`question-card ${screen === 'answer' ? 'revealed' : ''}`}>
        <div className="question-meta"><Pair value={category} /><span className={`difficulty-tag ${current.difficulty}`}><Pair value={t(current.difficulty)} /></span></div>
        <div className="question-layout">
          <h1 ref={titleRef} tabIndex={-1}><Pair value={current.question} /></h1>
          {(screen === 'question' || hintVisible) && <aside className="hint-panel" aria-label={label(t('hint'))}>
            <div className="hint-heading"><Lightbulb aria-hidden="true"/><Pair value={t('hint')}/></div>
            {hintVisible ? <><div className="hint-copy" role="status"><Pair value={current.hint}/></div>{screen === 'question' && <div className="reveal-sparkles" aria-hidden="true"><Firework seed={14}/><Firework seed={19}/></div>}</> : <Action message="showHint" onClick={() => setHintVisible(true)} />}
          </aside>}
        </div>
        {screen === 'question' && <>
          <div className="actions"><Action message="back" onClick={back} icon={<ArrowLeft />} /><Action message="reveal" onClick={reveal} primary icon={<Sparkles />} /></div>
        </>}
        {screen === 'answer' && <>
          <div className={`answer-panel ${Math.max(current.answer.en.length, current.answer.es.length) > 32 ? 'long-answer' : ''}`}><Pair value={t('answer')} className="answer-heading" /><Pair value={current.answer} />
            {!!current.alternatives?.length && <div className="alternatives"><Pair value={t('alternatives')} />{current.alternatives.map(alternative => <Pair key={alternative.en} value={alternative} />)}</div>}
          </div>
          <div className="reveal-sparkles" aria-hidden="true"><Firework seed={4}/><Firework seed={9}/></div><div className="fact"><Pair value={t('fact')} className="fact-heading" /><Pair value={current.fact} />{current.reviewNote && <Pair value={current.reviewNote} className="review-note" />}</div>
          <div className="actions">{(!done && nextQuestion) && <Action message="board" onClick={openBoard} icon={<ArrowLeft />} />}{!wasCompleted && <Action message="undo" onClick={undo} />}<Action message={done && !wasCompleted ? 'finale' : nextQuestion ? 'next' : 'board'} onClick={advance} primary icon={<ArrowRight />} /></div>
        </>}
      </section>}
      {screen === 'completion' && <section className="welcome completion">
        <CelebrationHeader finale quality={game.quality}/><h1 ref={titleRef} tabIndex={-1}><Pair value={t('done')} /></h1>
        <Pair value={t('doneBody')} className="subtitle" /><div className="actions"><Action message="skipFinale" onClick={openBoard} /><Action message="resetGame" onClick={() => setDialog('reset')} primary /></div>
      </section>}
    </main>
    <footer className="footer"><span className="flag" aria-hidden="true" /><span>El Salvador</span><span className="footer-progress"><strong>{game.completed.length}/{totalQuestions}</strong><Pair value={t('progress')} /></span>{notice && <Pair value={t(notice)} />}</footer>
    {dialog && <Modal title={dialog === 'reset' ? 'resetTitle' : dialog === 'replay' ? 'replayTitle' : dialog} close={() => setDialog(null)}>
      {dialog === 'instructions' && <><p><Pair value={t('instructionsBody')} /></p><h3><Pair value={t('shortcutTitle')} /></h3><div className="shortcuts">{([['Space', 'shortcutSpace'], ['Enter', 'shortcutEnter'], ['Esc', 'shortcutEsc'], ['F', 'shortcutF'], ['B', 'shortcutB']] as const).map(([key, message]) => <div key={key}><kbd>{key}</kbd><Pair value={t(message)} /></div>)}</div><Action message="close" onClick={() => setDialog(null)} primary /></>}
      {dialog === 'settings' && <div className="settings-fields"><label><Pair value={t('animationQuality')}/><select value={game.quality} onChange={event=>setGame(previous=>({...previous,quality:event.target.value as AnimationQuality}))}>{animationQualities.map(quality=><option key={quality} value={quality}>{label(t(quality))}</option>)}</select></label><div className="actions"><Action message="resetGame" onClick={() => setDialog('reset')} /><Action message="close" onClick={() => setDialog(null)} primary /></div></div>}
      {dialog === 'reset' && <><p><Pair value={t('resetBody')} /></p><div className="actions"><Action message="cancel" onClick={() => setDialog(null)} /><Action message="confirm" onClick={resetGame} primary /></div></>}
      {dialog === 'replay' && <div className="actions"><Action message="cancel" onClick={() => setDialog(null)} /><Action message="replay" onClick={() => { if (replayTarget) openQuestion(replayTarget); setDialog(null); }} primary /></div>}
    </Modal>}
  </div>;
}
