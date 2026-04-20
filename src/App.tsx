import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, RotateCcw, AlertCircle, Heart } from 'lucide-react';
import { Howl } from 'howler';
import { CARDS, type Card } from './data';

type GameState = 'start' | 'mood' | 'playing' | 'finished';

const BASE_COLORS: Record<number, string> = {
  1: 'rose-soft',
  2: 'purple-electric',
  3: 'crimson-deep',
  4: 'gold-amber',
};

const BASE_LABELS: Record<number, string> = {
  1: 'Base 1: Tease',
  2: 'Base 2: Foreplay',
  3: 'Base 3: Intimacy',
  4: 'Base 4: Peak',
};

// Sound effects URLs
const SFX = {
  flip: 'https://www.soundjay.com/misc/sounds/page-flip-01a.mp3',
  draw: 'https://www.soundjay.com/misc/sounds/card-shuffle-1.mp3',
  punish: 'https://www.soundjay.com/buttons/sounds/button-10.mp3',
  levelup: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
  click: 'https://www.soundjay.com/buttons/sounds/button-16.mp3',
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentBase, setCurrentBase] = useState<number>(1);
  const [conditionCard, setConditionCard] = useState<Card | null>(null);
  const [deck, setDeck] = useState<Record<string, Card[]>>({});
  const [currentCard, setCurrentCard] = useState<Card | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardsDrawnInBase, setCardsDrawnInBase] = useState(0);
  const [punishmentCard, setPunishmentCard] = useState<Card | null>(null);

  // Sound instances
  const sounds = useRef<Record<string, Howl | null>>({});

  useEffect(() => {
    Object.entries(SFX).forEach(([key, url]) => {
      sounds.current[key] = new Howl({ src: [url], volume: 0.5 });
    });
    return () => {
      Object.keys(sounds.current).forEach((key) => {
        sounds.current[key]?.unload();
      });
    };
  }, []);

  const playSound = (name: keyof typeof SFX) => {
    sounds.current[name]?.play();
  };

  const triggerHaptic = (pattern: number | number[] = 10) => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(pattern);
    }
  };

  // Shuffle algorithm
  const shuffle = useCallback((array: Card[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }, []);

  const startGame = () => {
    playSound('click');
    triggerHaptic(20);
    const initializedDeck: Record<string, Card[]> = {
      'Condition': shuffle(CARDS.filter(c => c.category === 'Condition')),
      'Base 1: Tease': shuffle(CARDS.filter(c => c.category === 'Base 1: Tease')),
      'Base 2: Foreplay': shuffle(CARDS.filter(c => c.category === 'Base 2: Foreplay')),
      'Base 3: Intimacy': shuffle(CARDS.filter(c => c.category === 'Base 3: Intimacy')),
      'Base 4: Peak': shuffle(CARDS.filter(c => c.category === 'Base 4: Peak')),
      'Punishment': shuffle(CARDS.filter(c => c.category === 'Punishment')),
    };
    setDeck(initializedDeck);
    setGameState('mood');
    setCurrentBase(1);
    setCardsDrawnInBase(0);
    setCurrentCard(null);
    setConditionCard(null);
  };

  const setMood = () => {
    playSound('draw');
    triggerHaptic(30);
    const moodCard = deck['Condition'][0];
    setConditionCard(moodCard);
    setGameState('playing');
  };

  const drawCard = () => {
    playSound('draw');
    triggerHaptic(15);
    const category = BASE_LABELS[currentBase];
    const cards = deck[category];
    
    if (cards.length === 0) return;

    const nextCard = cards[0];
    const newCards = cards.slice(1);
    
    setDeck(prev => ({ ...prev, [category]: newCards }));
    setCurrentCard(nextCard);
    setIsFlipped(false);
    setCardsDrawnInBase(prev => prev + 1);
  };

  const toggleFlip = () => {
    playSound('flip');
    triggerHaptic(10);
    setIsFlipped(!isFlipped);
  };

  const levelUp = () => {
    playSound('levelup');
    triggerHaptic([50, 20, 50]);
    if (currentBase < 4) {
      setCurrentBase(prev => prev + 1);
      setCardsDrawnInBase(0);
      setCurrentCard(null);
      setIsFlipped(false);
    } else {
      setGameState('finished');
    }
  };

  const triggerPunishment = () => {
    playSound('punish');
    triggerHaptic([100, 50, 100]);
    const punishments = deck['Punishment'];
    const randomIdx = Math.floor(Math.random() * punishments.length);
    setPunishmentCard(punishments[randomIdx]);
  };

  // User asked for "Level Up" after 4 cards.
  const canLevelUp = cardsDrawnInBase >= 4;

  return (
    <div className="min-h-screen radial-bg text-white font-sans selection:bg-purple-electric/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-electric/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-soft/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Sticky Condition Header */}
      {conditionCard && gameState === 'playing' && (
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="sticky top-4 z-50 p-4 bg-glass backdrop-blur-2xl border border-gold-amber/40 rounded-2xl shadow-gold-glow max-w-md mx-auto w-[calc(100%-2rem)]"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-amber font-bold mb-1 italic">Active Condition</p>
              <p className="text-base font-serif italic text-white/90 leading-tight">"{conditionCard.description}"</p>
            </div>
            <Sparkles className="w-5 h-5 text-gold-amber flex-shrink-0 animate-pulse" />
          </div>
        </motion.div>
      )}

      <main className="relative z-10 max-w-md mx-auto p-6 flex flex-col items-center justify-center min-h-screen">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="text-center space-y-12"
            >
              <div className="relative inline-block">
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 10, repeat: Infinity }}
                  className="absolute -inset-12 bg-rose-soft/10 blur-[60px] rounded-full"
                />
                <h1 className="text-7xl font-serif font-bold italic tracking-tighter text-white drop-shadow-2xl">
                  Midnight<br/><span className="text-rose-soft">Spark</span>
                </h1>
              </div>
              <p className="text-white/50 font-serif italic text-lg max-w-xs mx-auto">Explore the depths of intimacy through curated moments of connection.</p>
              <button 
                onClick={startGame}
                className="group relative px-12 py-5 bg-white text-midnight font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-2xl hover:shadow-rose-soft/20"
              >
                <span className="relative z-10 flex items-center gap-3 font-serif italic text-lg">
                  Ignite the Night <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-rose-soft to-purple-electric transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
              </button>
            </motion.div>
          )}

          {gameState === 'mood' && (
            <motion.div 
              key="mood"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center space-y-10 px-4"
            >
              <h2 className="text-4xl font-serif italic font-bold text-gold-amber leading-tight">Setting the Rules</h2>
              <p className="text-white/60 leading-relaxed font-serif italic text-lg">The evening begins with a single constraint. Face it together as you progress through the night.</p>
              <button 
                onClick={setMood}
                className="w-full py-6 rounded-2xl bg-navy-dark border border-gold-amber/40 text-gold-amber font-serif italic text-xl hover:bg-gold-amber/10 transition-all shadow-gold-glow"
              >
                Reveal the Fate
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div 
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full flex flex-col items-center gap-12"
            >
              {/* Header Title for Base */}
              <div className="text-center space-y-3">
                <p className="text-xs uppercase tracking-[0.4em] font-bold opacity-70 italic" 
                   style={{ color: `var(--color-${BASE_COLORS[currentBase]})` }}>
                  {BASE_LABELS[currentBase]}
                </p>
                <div className="flex gap-2 justify-center">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div 
                      key={i} 
                      className="h-[3px] w-8 rounded-full"
                      animate={{ 
                        backgroundColor: i <= cardsDrawnInBase ? `var(--color-${BASE_COLORS[currentBase]})` : 'rgba(255,255,255,0.1)',
                        opacity: i <= cardsDrawnInBase ? 1 : 0.3
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  ))}
                </div>
              </div>

              {/* Card Container */}
              <div className="relative w-full aspect-[3/4.2] max-w-[340px] perspective-[1200px]">
                <AnimatePresence mode="wait">
                  {currentCard ? (
                    <motion.div
                      key={currentCard.id}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      onDragEnd={(e, info) => {
                        if (Math.abs(info.offset.x) > 100) drawCard();
                      }}
                      initial={{ rotateY: 180, opacity: 0, scale: 0.8 }}
                      animate={{ 
                        rotateY: isFlipped ? 0 : 180, 
                        opacity: 1, 
                        scale: 1,
                        y: [0, -10, 0] // Subtle pop effect
                      }}
                      exit={{ x: 500, rotate: 25, opacity: 0 }}
                      transition={{ 
                        rotateY: { type: 'spring', damping: 20, stiffness: 80 },
                        y: { type: 'tween', duration: 0.4, ease: "easeOut" },
                        default: { type: 'spring', damping: 25, stiffness: 120 }
                      }}
                      className="w-full h-full relative cursor-grab active:cursor-grabbing preserve-3d"
                      onClick={toggleFlip}
                    >
                      {/* Front of Card (Text side) */}
                      <div className="absolute inset-0 bg-navy-dark rounded-[32px] p-10 flex flex-col border border-white/10 shadow-2xl card-face"
                           style={{ 
                             transform: 'rotateY(0deg)',
                             boxShadow: `0 30px 60px rgba(0,0,0,0.6), 0 0 30px var(--color-${BASE_COLORS[currentBase]}33)`
                           }}>
                        <p className="text-[10px] font-bold uppercase tracking-[0.4em] mb-10 opacity-40 italic" style={{ color: `var(--color-${BASE_COLORS[currentBase]})` }}>
                          Intimacy Action
                        </p>
                        <p className="text-2xl font-serif italic leading-relaxed text-white/95 mb-8">
                          "{currentCard.description}"
                        </p>
                        
                        <div className="mt-auto flex justify-center opacity-30 animate-pulse">
                          <Heart className="w-8 h-8" style={{ color: `var(--color-${BASE_COLORS[currentBase]})` }} />
                        </div>
                      </div>

                      {/* Back of Card (B side) */}
                      <div className="absolute inset-0 bg-navy-dark rounded-[32px] flex items-center justify-center border border-white/10 shadow-2xl card-face"
                           style={{ 
                             transform: 'rotateY(180deg)'
                           }}>
                         <div className="w-28 h-28 rounded-full border border-white/5 flex items-center justify-center relative overflow-hidden" 
                              style={{ borderColor: `var(--color-${BASE_COLORS[currentBase]}33)` }}>
                           <div className="absolute inset-0 radial-bg opacity-40" />
                           <span className="text-6xl font-serif font-bold italic tracking-tighter relative z-10" style={{ color: `var(--color-${BASE_COLORS[currentBase]})` }}>B</span>
                         </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="deck"
                      className="w-full h-full bg-navy-dark/40 border-2 border-white/5 rounded-[32px] flex flex-col items-center justify-center cursor-pointer hover:bg-navy-dark/60 transition-all border-dashed"
                      onClick={drawCard}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <RotateCcw className="w-12 h-12 text-white/10 mb-6" />
                      <p className="text-white/20 font-serif italic text-xl">Reach for the next moment...</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="w-full flex gap-4 px-4">
                {currentCard && !canLevelUp && (
                   <button 
                     onClick={drawCard}
                     className="flex-1 py-5 rounded-2xl bg-navy-dark border border-white/5 font-serif italic text-lg hover:bg-white/5 transition-all active:scale-95"
                   >
                     Continue
                   </button>
                )}

                {canLevelUp && (
                  <motion.button 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={levelUp}
                    className="flex-1 py-5 rounded-2xl font-serif italic text-xl shadow-2xl transition-all font-bold"
                    style={{ 
                      backgroundColor: `var(--color-${BASE_COLORS[currentBase]})`,
                      color: currentBase === 4 ? '#000' : '#fff',
                      boxShadow: `0 10px 40px var(--color-${BASE_COLORS[currentBase]}4d)`
                    }}
                  >
                    {currentBase < 4 ? 'Step it Up' : 'The Climax'}
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}

          {gameState === 'finished' && (
            <motion.div 
              key="finished"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-10"
            >
              <div className="w-32 h-32 border border-gold-amber/40 rounded-full flex items-center justify-center mx-auto mb-4 bg-gold-amber/5 shadow-gold-glow ring-8 ring-gold-amber/5">
                <Sparkles className="w-14 h-14 text-gold-amber" />
              </div>
              <h2 className="text-5xl font-serif font-bold italic text-white leading-tight">The Peak Reached</h2>
              <p className="text-white/50 font-serif italic text-xl">The encounter is complete. Deepen the connection in the moments that follow.</p>
              <button 
                onClick={startGame}
                className="px-10 py-4 rounded-full border border-white/20 text-white/50 hover:text-white hover:border-white transition-all font-serif italic text-lg"
              >
                Restart the Journey
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Punishment FAB */}
      {gameState === 'playing' && (
        <button 
          onClick={triggerPunishment}
          className="fixed bottom-10 right-8 w-16 h-16 bg-neon-red text-white rounded-2xl shadow-punish-glow flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-[60] border-none rotate-3 hover:rotate-0"
        >
          <AlertCircle className="w-8 h-8" />
        </button>
      )}

      {/* Punishment Modal */}
      <AnimatePresence>
        {punishmentCard && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-midnight/95 backdrop-blur-3xl"
            onClick={() => setPunishmentCard(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, rotate: -3 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0, rotate: 3 }}
              className="bg-navy-dark border-2 border-neon-red/40 p-12 rounded-[40px] max-w-sm w-full text-center space-y-8 shadow-punish-glow"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xs uppercase tracking-[0.5em] text-neon-red font-black italic">The Consequence</h3>
              <p className="text-2xl font-serif italic font-light leading-relaxed text-white">"{punishmentCard.description}"</p>
              <button 
                onClick={() => setPunishmentCard(null)}
                className="w-full py-5 bg-neon-red text-white font-serif italic font-bold text-lg rounded-2xl active:scale-95 transition-transform"
              >
                Accept Penalty
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Progress Bar */}
      {gameState === 'playing' && (
        <div className="fixed bottom-0 left-0 right-0 h-1 bg-white/5">
          <motion.div 
            className="h-full"
            style={{ 
              background: `linear-gradient(90deg, var(--color-rose-soft), var(--color-${BASE_COLORS[currentBase]}))`
            }}
            initial={{ width: 0 }}
            animate={{ width: `${(currentBase / 4) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
