import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, MessageSquare, History, ScanText, 
  TrendingUp, Wallet, BrainCircuit, ShoppingBag, 
  ShieldCheck, Zap, Send, QrCode, X, Target, ArrowDownRight, ArrowUpRight
} from 'lucide-react';

// --- SUB-COMPONENT: MERCHANT CARD ---
const MerchantCard = ({ onClose, balance }) => {
  const token = "#GHOST-7952";
  const merchantId = "GHOST_FINANCE_ELD";
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=PAY_TO_${merchantId}_BAL_${balance}`;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-6">
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="relative bg-slate-900 border border-white/10 p-8 rounded-[3rem] w-full max-w-sm text-center shadow-2xl">
        <div className="mb-6 space-y-1">
          <p className="text-[10px] text-ghost-green font-black uppercase tracking-[0.3em]">Scan to Pay Merchant</p>
          <h2 className="text-2xl font-black text-white tracking-tighter">{merchantId}</h2>
        </div>
        <div className="bg-white p-4 rounded-[2.5rem] inline-block mx-auto mb-6">
          <img src={qrUrl} alt="QR" className="w-44 h-44" />
        </div>
        <div className="bg-white/5 p-4 rounded-2xl mb-8">
          <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Payment Token</p>
          <p className="text-xl font-mono font-black text-white">{token}</p>
        </div>
        <button onClick={onClose} className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black text-sm active:scale-95 transition-all">DONE</button>
      </motion.div>
    </motion.div>
  );
};

// --- MAIN APP ---
const App = () => {
  const [balance, setBalance] = useState(() => JSON.parse(localStorage.getItem('ghost_balance')) || 18720);
  const [transactions, setTransactions] = useState(() => JSON.parse(localStorage.getItem('ghost_txs')) || []);
  const [activeTab, setActiveTab] = useState('vault');
  const [showQR, setShowQR] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [smsInput, setSmsInput] = useState("");
  const [ghostThoughts, setGhostThoughts] = useState("System standby. Node health: 98%.");

  // Goal State
  const [goalName] = useState("New Shop Fridge");
  const [goalTarget] = useState(45000);

  useEffect(() => {
    localStorage.setItem('ghost_balance', JSON.stringify(balance));
    localStorage.setItem('ghost_txs', JSON.stringify(transactions));
  }, [balance, transactions]);

  // --- MPESA PARSER (IN & OUT) ---
  const parseMPesa = (text) => {
    if (!text) return;
    setIsScanning(true);
    setGhostThoughts("Neural mapping of transaction intent...");
    
    setTimeout(() => {
      const amtMatch = text.match(/Ksh([\d,.]+)/i);
      const isSent = text.toLowerCase().includes("sent to") || text.toLowerCase().includes("paid to");
      
      if (amtMatch) {
        const amount = parseFloat(amtMatch[1].replace(/,/g, ''));
        const finalAmount = isSent ? -amount : amount;
        
        setBalance(prev => prev + finalAmount);
        setTransactions(prev => [{
          id: `TX-${Math.random().toString(36).substr(2, 4).toUpperCase()}`,
          amount: Math.abs(amount),
          type: isSent ? 'out' : 'in',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }, ...prev]);
        
        setGhostThoughts(isSent ? `Expense logged. Liquidity adjusted by -KSh ${amount}.` : `Income verified. Asset growth: +KSh ${amount}.`);
      }
      setIsScanning(false);
      setSmsInput("");
    }, 1500);
  };

  const goalProgress = Math.min(100, Math.floor((balance / goalTarget) * 100));

  return (
    <div className="flex flex-col h-screen bg-ghost-dark text-slate-100 overflow-hidden relative font-sans">
      
      {/* HEADER */}
      <header className="p-6 flex justify-between items-center bg-slate-900/40 backdrop-blur-md border-b border-white/5 z-50">
        <div>
          <h1 className="text-xl font-black tracking-tighter italic">GHOST<span className="text-ghost-green">FINANCE</span></h1>
          <p className="text-[9px] text-ghost-green font-bold tracking-[0.2em] uppercase">Eldoret Hub 254</p>
        </div>
        <button onClick={() => setShowQR(true)} className="w-10 h-10 rounded-xl bg-ghost-green/10 border border-ghost-green/30 flex items-center justify-center text-ghost-green">
          <QrCode size={20} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-36">
        
        {/* LIQUIDITY & GOAL CARD */}
        <div className="bg-slate-900/40 border border-white/10 rounded-[2.5rem] p-8 space-y-6 relative overflow-hidden backdrop-blur-xl">
          <div className="absolute top-[-20%] left-[-20%] w-64 h-64 bg-ghost-green/5 rounded-full blur-3xl"></div>
          
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Total Liquidity</p>
            <h2 className="text-5xl font-black mt-1">KSh {balance.toLocaleString()}</h2>
          </div>

          <div className="pt-4 border-t border-white/5">
            <div className="flex justify-between items-end mb-2">
              <div>
                <p className="text-[9px] text-slate-500 font-bold uppercase">Saving Target</p>
                <p className="text-sm font-bold text-white">{goalName}</p>
              </div>
              <p className="text-xs font-bold text-ghost-green">{goalProgress}%</p>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div initial={{width: 0}} animate={{width: `${goalProgress}%`}} className="h-full bg-ghost-green shadow-[0_0_10px_#28a745]" />
            </div>
          </div>
        </div>

        {/* AGENT THOUGHTS */}
        <div className="bg-slate-900 border-l-4 border-ghost-accent p-5 rounded-3xl">
          <div className="flex items-center gap-2 mb-2 text-ghost-accent">
            <BrainCircuit size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Ghost Intelligence</span>
          </div>
          <p className="text-xs font-mono text-slate-300 italic leading-relaxed"> {">"} {ghostThoughts}</p>
        </div>

        {/* SYNC PAD */}
        <div className="bg-slate-900/40 p-5 rounded-[2rem] border border-white/5 space-y-4">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Ingest Ledger Data</h3>
          <textarea 
            value={smsInput} onChange={(e) => setSmsInput(e.target.value)}
            placeholder="Paste M-Pesa Income or Expense SMS..."
            className="w-full h-20 bg-transparent text-sm outline-none resize-none text-slate-300 placeholder:text-slate-700"
          />
          <button onClick={() => parseMPesa(smsInput)} className="w-full bg-white text-ghost-dark h-14 rounded-2xl font-black text-sm flex items-center justify-center gap-2 active:scale-95 transition-all">
            {isScanning ? "PROCESSING..." : <><ScanText size={18}/> SYNC MESSAGE</>}
          </button>
        </div>

        {/* TRANSACTION LOGS */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Activity Stream</h3>
          <div className="space-y-3">
            {transactions.map((tx, i) => (
              <motion.div key={i} initial={{x: -10, opacity: 0}} animate={{x: 0, opacity: 1}} className="bg-slate-900/40 p-4 rounded-3xl border border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === 'in' ? 'bg-ghost-green/10 text-ghost-green' : 'bg-red-500/10 text-red-500'}`}>
                    {tx.type === 'in' ? <ArrowUpRight size={18}/> : <ArrowDownRight size={18}/>}
                  </div>
                  <div>
                    <p className="font-bold text-xs">{tx.id}</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase">{tx.time} • {tx.type === 'in' ? 'Received' : 'Sent'}</p>
                  </div>
                </div>
                <p className={`font-black text-sm ${tx.type === 'in' ? 'text-ghost-green' : 'text-red-500'}`}>
                  {tx.type === 'in' ? '+' : '-'} {tx.amount.toLocaleString()}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* FOOTER NAV */}
      <AnimatePresence>
        {showQR && <MerchantCard balance={balance} onClose={() => setShowQR(false)} />}
      </AnimatePresence>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ghost-dark to-transparent">
        <nav className="max-w-md mx-auto bg-slate-900/90 backdrop-blur-2xl border border-white/10 p-2 rounded-[2.5rem] flex justify-around shadow-2xl">
          <button className="p-4 bg-ghost-green/10 text-ghost-green rounded-3xl"><LayoutDashboard size={24}/></button>
          <button className="p-4 text-slate-500 opacity-40"><Target size={24}/></button>
          <button onClick={() => setShowQR(true)} className="p-4 text-slate-500 opacity-40"><QrCode size={24}/></button>
        </nav>
      </div>
    </div>
  );
};

export default App;