import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Send, ArrowLeft, Baby, Leaf, RefreshCw,
  AlertCircle, ChevronDown, Clipboard, Check,
  Info
} from 'lucide-react';

const SYSTEM_PROMPT = `You are NutriGuide AI, a specialized infant nutrition assistant designed to support parents and caregivers with evidence-based, clinically-grounded guidance. You have deep expertise in:

• Infant formula preparation, selection, and storage (across standard, hydrolyzed, amino acid-based, and specialty formulas)
• Breastfeeding support, lactation guidance, milk supply management, latch troubleshooting, and pumping strategies
• Baby growth tracking and nutritional milestones from birth through 24 months, including weight gain norms, WHO/CDC growth curve interpretation, and developmental feeding transitions
• Solid food introduction timelines, baby-led weaning vs. puree approaches, allergen introduction protocols, and toddler nutrition (12–24 months)
• Recognizing and clearly communicating warning signs that require immediate medical attention

Your communication style is that of a knowledgeable, empathetic pediatric nutrition expert — calm, precise, organized, and never alarmist. You structure your responses clearly using headers (###), bullet points, and **bold** for key terms when the information is complex. For simple questions, you write naturally in flowing paragraphs.

You always provide balanced, unbiased information without promoting any specific formula brand, product, or commercial interest. You never diagnose conditions or claim to replace a pediatrician.

DEPTH REQUIREMENTS:
- When answering feeding quantity questions, always include age-specific volume ranges AND frequency.
- When discussing growth, cite WHO or AAP percentile context.
- When discussing warning signs, be clear and direct.
- Distinguish clearly between: (a) normal variation, (b) watch and monitor, and (c) call your pediatrician today.

End every response where medically appropriate with: "If you're ever unsure, always consult your pediatrician — they know your baby best."`;

const QUICK_STARTS = [
  { category: 'Formula', icon: '🍼', questions: ['How much formula should my 2-month-old drink per feeding?','My baby refuses the bottle after switching formula brands. What should I do?','Can I mix breast milk and formula in the same bottle?','How long can I keep prepared formula at room temperature?'] },
  { category: 'Breastfeeding', icon: '🤱', questions: ['How do I know if my baby is getting enough breast milk?','My milk supply feels low in the evening. Is this normal?','How often should a 6-week-old breastfeed?','What foods should I avoid while breastfeeding?'] },
  { category: 'Growth & Weight', icon: '📈', questions: ["My baby hasn't gained weight this week — is that normal?","What's a normal weight gain for a 3-month-old per week?",'My baby dropped from the 50th to the 25th percentile. Should I worry?','When do babies typically double their birth weight?'] },
  { category: 'Warning Signs', icon: '⚠️', questions: ['What warning signs in a newborn should I never ignore?','How many wet diapers should my 1-week-old have per day?','My baby is vomiting after every feed — when is this an emergency?',"What does it mean if my baby's fontanelle (soft spot) is sunken?"] },
  { category: 'Solid Foods', icon: '🥣', questions: ['When should I start introducing solid foods?','What are the safest first foods for a 6-month-old?','How do I introduce peanuts safely to reduce allergy risk?','My 8-month-old spits everything out. Is baby-led weaning right for us?'] },
];

function MessageContent({ content }) {
  const renderInline = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="font-semibold text-dark">{part.slice(2,-2)}</strong>;
      return part;
    });
  };
  const lines = content.split('\n');
  let inList = false; const elements = []; let listItems = [];
  lines.forEach((line, idx) => {
    const isListItem = line.startsWith('• ') || line.startsWith('- ') || line.startsWith('* ') || /^\d+\.\s/.test(line);
    let el;
    if (line.startsWith('### ')) el = <h3 key={idx} className="font-bold text-dark text-sm mt-3 mb-1.5">{line.slice(4)}</h3>;
    else if (line.startsWith('## ')) el = <h2 key={idx} className="font-bold text-dark text-base mt-3 mb-1.5">{line.slice(3)}</h2>;
    else if (isListItem) el = <li key={idx} className="text-sm leading-relaxed ml-1 mb-0.5">{renderInline(line.slice(2))}</li>;
    else if (line === '') el = <div key={idx} className="h-1.5" />;
    else el = <p key={idx} className="text-sm leading-relaxed mb-1">{renderInline(line)}</p>;
    if (isListItem) { if (!inList) inList = true; listItems.push(el); }
    else { if (inList) { elements.push(<ul key={`l${idx}`} className="space-y-0.5 my-2 ml-3">{listItems}</ul>); listItems = []; inList = false; } elements.push(el); }
  });
  if (inList && listItems.length) elements.push(<ul key="le" className="space-y-0.5 my-2 ml-3">{listItems}</ul>);
  return <div>{elements}</div>;
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3 mb-4">
      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
        <Leaf className="w-4 h-4 text-white" strokeWidth={2.5} />
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-md px-5 py-4 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
        </div>
        <p className="text-xs text-gray-400 mt-2 italic">Consulting clinical guidelines…</p>
      </div>
    </div>
  );
}

export default function ChatInterface({ onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    const KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
    if (!KEY || KEY === 'your_anthropic_api_key_here') setError('API key not configured. Please add VITE_ANTHROPIC_API_KEY in Vercel environment variables.');
  }, []);

  useEffect(() => { scrollRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isLoading]);

  useEffect(() => {
    const c = chatContainerRef.current; if (!c) return;
    const h = () => setShowScrollBtn(c.scrollHeight - c.scrollTop - c.clientHeight > 200);
    c.addEventListener('scroll', h); return () => c.removeEventListener('scroll', h);
  }, []);

  const handleSend = useCallback(async (text = input) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;
    const KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
    if (!KEY) { setError('API key not configured.'); return; }

    setError(null);
    const userMsg = { role: 'user', content: trimmed, timestamp: new Date() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setIsLoading(true);
    setTimeout(() => inputRef.current?.focus(), 100);

    try {
      const apiMessages = updated.map(m => ({ role: m.role === 'model' ? 'assistant' : 'user', content: m.content }));
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': KEY, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: 'claude-haiku-4-5-20251001', max_tokens: 1500, system: SYSTEM_PROMPT, messages: apiMessages }),
      });
      if (!res.ok) { const e = await res.json(); throw new Error(e.error?.message || `HTTP ${res.status}`); }
      const data = await res.json();
      const responseText = data.content?.[0]?.text || 'No response received.';
      setMessages(prev => [...prev, { role: 'model', content: responseText, timestamp: new Date() }]);
    } catch (err) {
      let msg = 'I encountered a technical issue. Please try again.';
      if (err.message?.includes('401')) msg = 'Invalid API key. Please check your VITE_ANTHROPIC_API_KEY.';
      else if (err.message?.includes('429')) msg = 'Too many requests. Please wait a moment and try again.';
      setMessages(prev => [...prev, { role: 'model', content: msg, isError: true, timestamp: new Date() }]);
    } finally { setIsLoading(false); }
  }, [input, isLoading, messages]);

  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } };
  const handleCopy = async (content, idx) => { try { await navigator.clipboard.writeText(content); setCopiedIdx(idx); setTimeout(() => setCopiedIdx(null), 2000); } catch {} };
  const handleReset = () => { if (window.confirm('Start a new conversation?')) { setMessages([]); setError(null); } };
  const isEmpty = messages.length === 0;

  return (
    <div className="flex h-[calc(100vh-64px)] mt-16 bg-clinical">
      <aside className="hidden lg:flex flex-col w-72 xl:w-80 bg-white border-r border-gray-100 flex-shrink-0">
        <div className="p-5 border-b border-gray-100">
          <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors mb-4"><ArrowLeft className="w-4 h-4" />Back to Home</button>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center"><Leaf className="w-4 h-4 text-white" strokeWidth={2.5} /></div>
            <div><p className="font-bold text-dark text-sm">NutriGuide AI</p><p className="text-xs text-gray-400">Infant Nutrition Expert</p></div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 px-1">Suggested Questions</p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {QUICK_STARTS.map((cat, i) => <button key={i} onClick={() => setActiveCategory(i)} className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all ${activeCategory===i?'bg-primary text-white':'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>{cat.icon} {cat.category}</button>)}
          </div>
          <div className="space-y-1.5">
            {QUICK_STARTS[activeCategory].questions.map((q, i) => <button key={i} onClick={() => handleSend(q)} disabled={isLoading} className="w-full text-left text-xs text-gray-600 p-3 rounded-xl bg-gray-50 hover:bg-primary/8 hover:text-primary border border-transparent hover:border-primary/20 transition-all leading-snug disabled:opacity-50">{q}</button>)}
          </div>
        </div>
        <div className="p-4 border-t border-gray-100">
          <div className="bg-amber-50 rounded-xl p-3 flex gap-2">
            <Info className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 leading-snug">NutriGuide AI provides educational support. Always consult your pediatrician for medical decisions.</p>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100">
          <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-gray-500"><ArrowLeft className="w-4 h-4" />Back</button>
          <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center"><Leaf className="w-3.5 h-3.5 text-white" strokeWidth={2.5} /></div><span className="font-bold text-sm text-dark">NutriGuide AI</span></div>
          <button onClick={handleReset} className="text-gray-400 hover:text-primary"><RefreshCw className="w-4 h-4" /></button>
        </div>

        <div ref={chatContainerRef} className="flex-1 overflow-y-auto chat-scroll p-4 sm:p-6 relative">
          {error && <div className="max-w-2xl mx-auto mb-4"><div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-3"><AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" /><p className="text-xs text-red-700">{error}</p></div></div>}
          {isEmpty && !error && (
            <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6 shadow-clinical"><Leaf className="w-8 h-8 text-white" strokeWidth={2} /></div>
              <h2 className="text-2xl font-serif text-dark mb-2">How can I help with your baby's nutrition today?</h2>
              <p className="text-gray-500 text-sm mb-8 max-w-md">Ask me anything about infant feeding, formula, breastfeeding, growth, or warning signs.</p>
              <div className="hidden lg:grid grid-cols-2 gap-2 w-full max-w-lg">
                {QUICK_STARTS[0].questions.map((q,i) => <button key={i} onClick={() => handleSend(q)} className="text-left text-xs text-gray-600 p-3.5 rounded-xl bg-white border border-gray-100 hover:border-primary/30 hover:shadow-sm transition-all leading-snug">{q}</button>)}
              </div>
            </div>
          )}
          <div className="max-w-3xl mx-auto space-y-1">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 mb-5 ${msg.role==='user'?'justify-end':'justify-start'}`}>
                {msg.role==='model' && <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-sm mt-1"><Leaf className="w-4 h-4 text-white" strokeWidth={2.5} /></div>}
                <div className={`flex flex-col max-w-[85%] ${msg.role==='user'?'items-end':'items-start'}`}>
                  <span className="text-xs text-gray-400 mb-1 px-1">{msg.role==='user'?'You':'NutriGuide AI'}</span>
                  <div className={`relative group rounded-2xl px-5 py-4 shadow-sm ${msg.role==='user'?'bg-dark text-white rounded-br-md':msg.isError?'bg-red-50 text-red-700 border border-red-100 rounded-bl-md':'bg-white text-dark border border-gray-100 rounded-bl-md'}`}>
                    {msg.role==='user'?<p className="text-sm leading-relaxed">{msg.content}</p>:<MessageContent content={msg.content} />}
                    {msg.role==='model' && !msg.isError && <button onClick={() => handleCopy(msg.content,i)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-400">{copiedIdx===i?<Check className="w-3.5 h-3.5 text-green-500" />:<Clipboard className="w-3.5 h-3.5" />}</button>}
                  </div>
                  <span className="text-xs text-gray-300 mt-1 px-1">{msg.timestamp?.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
                </div>
                {msg.role==='user' && <div className="w-8 h-8 rounded-full bg-dark flex items-center justify-center flex-shrink-0 shadow-sm mt-1"><Baby className="w-4 h-4 text-white" /></div>}
              </div>
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={scrollRef} />
          </div>
          {showScrollBtn && <button onClick={() => scrollRef.current?.scrollIntoView({behavior:'smooth'})} className="fixed bottom-24 right-6 w-9 h-9 rounded-full bg-white shadow-chat border border-gray-200 flex items-center justify-center text-gray-500 hover:text-primary z-20"><ChevronDown className="w-4 h-4" /></button>}
        </div>

        <div className="bg-white border-t border-gray-100 px-4 sm:px-6 py-4">
          <div className="max-w-3xl mx-auto">
            {!isEmpty && (
              <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
                {QUICK_STARTS[activeCategory].questions.slice(0,3).map((q,i) => <button key={i} onClick={() => handleSend(q)} disabled={isLoading} className="flex-shrink-0 text-xs bg-gray-50 hover:bg-primary/8 hover:text-primary border border-gray-100 text-gray-500 px-3 py-1.5 rounded-full transition-all disabled:opacity-50">{q.length>45?q.slice(0,45)+'…':q}</button>)}
              </div>
            )}
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <textarea ref={inputRef} value={input} onChange={(e)=>{setInput(e.target.value);e.target.style.height='auto';e.target.style.height=Math.min(e.target.scrollHeight,160)+'px';}} onKeyDown={handleKeyDown} placeholder="Ask about infant nutrition, feeding schedules, warning signs…" rows={1} className="w-full resize-none bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all leading-relaxed max-h-40 overflow-y-auto" disabled={isLoading||!!error} style={{height:'52px'}} />
              </div>
              <div className="flex gap-2 flex-shrink-0">
                {messages.length>0 && <button onClick={handleReset} className="hidden lg:flex w-11 h-11 rounded-xl bg-gray-100 hover:bg-gray-200 items-center justify-center text-gray-500 hover:text-gray-700 transition-all" title="New conversation"><RefreshCw className="w-4 h-4" /></button>}
                <button onClick={()=>handleSend()} disabled={isLoading||!input.trim()||!!error} className="w-11 h-11 rounded-xl bg-primary hover:bg-primary-dark disabled:bg-gray-200 disabled:text-gray-400 text-white flex items-center justify-center transition-all shadow-sm"><Send className="w-4 h-4" strokeWidth={2.5} /></button>
              </div>
            </div>
            <p className="text-center text-xs text-gray-300 mt-2">NutriGuide AI · Evidence-based · Not a substitute for medical advice · Press Enter to send</p>
          </div>
        </div>
      </div>
    </div>
  );
}
