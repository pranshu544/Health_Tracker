import React, { useState, useEffect, useMemo } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { ChevronLeft, ChevronRight, Calendar, Heart, Activity, Droplet } from 'lucide-react';
import { supabase } from './supabaseClient';
import HumanBodyModel from './HumanBodyModel';

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend
);

function useCountUp(target, duration = 1500, decimals = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = performance.now();
    let frame;
    const update = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setCount((ease * target) || 0);
      if (p < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return count.toFixed(decimals);
}

function ThemeToggle({ isDark, toggle }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ fontSize: '1.2rem' }}>{isDark ? '🌙' : '☀️'}</span>
      <div className={`theme-toggle ${isDark ? 'dark' : ''}`} onClick={toggle}>
        <div className="toggle-knob" />
      </div>
    </div>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [allDaily, setAllDaily] = useState([]);
  const [allMeals, setAllMeals] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    async function loadData() {
      try {
        // Fetch Daily Summary
        const { data: dDaily, error: errDaily } = await supabase.from('health_daily').select('*').order('date', { ascending: true });
        // Fetch Detailed Meals for dynamic macros computation
        const { data: dMeals, error: errMeals } = await supabase.from('health_meals').select('date, protein_g, carbs_g, fat_g, calories');
        
        if (errDaily) throw new Error(errDaily.message);
        if (errMeals) throw new Error(errMeals.message);

        if (dDaily && dDaily.length > 0) {
          setAllDaily(dDaily);
          setAllMeals(dMeals || []);
          setSelectedDate(dDaily[dDaily.length - 1].date);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setErrorMsg(err.message || String(err));
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Compute selected day state
  const currentIndex = allDaily.findIndex(d => d.date === selectedDate);
  const selectedDay = allDaily[currentIndex] || {};
  
  // Date handlers
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < allDaily.length - 1 && currentIndex !== -1;
  const handlePrev = () => { if (canPrev) setSelectedDate(allDaily[currentIndex - 1].date); }
  const handleNext = () => { if (canNext) setSelectedDate(allDaily[currentIndex + 1].date); }

  // Extract Macros
  const todaysMeals = useMemo(() => allMeals.filter(m => m.date === selectedDate), [allMeals, selectedDate]);
  const todaysProtein = useMemo(() => todaysMeals.reduce((acc, m) => acc + (Number(m.protein_g) || 0), 0), [todaysMeals]);
  const todaysCarbs = useMemo(() => todaysMeals.reduce((acc, m) => acc + (Number(m.carbs_g) || 0), 0), [todaysMeals]);
  const todaysFat = useMemo(() => todaysMeals.reduce((acc, m) => acc + (Number(m.fat_g) || 0), 0), [todaysMeals]);

  // Derived metrics for UI
  const totalDaysLog = allDaily.length;
  const bodyStatus = selectedDay.body_status || 'N/A';
  const overallBestBurn = Math.max(...allDaily.map(d => Number(d.calories_burned) || 0), 0);

  // Animated counters 
  const displayCal = useCountUp(Number(selectedDay.total_daily_calories) || 0, 1000);
  const displayBurn = useCountUp(Number(selectedDay.calories_burned) || 0, 1000);
  const displaySleep = selectedDay.sleep_hours ? Number(selectedDay.sleep_hours).toFixed(1) : '0.0';
  const displayWeight = useCountUp(Number(selectedDay.weight_kg) || 0, 1200, 2);
  const bmiVal = useCountUp((Number(selectedDay.weight_kg) || 60) / (1.7 * 1.7), 1200, 1);

  const displayProtein = useCountUp(todaysProtein, 800, 1);
  const displayCarbs = useCountUp(todaysCarbs, 1000, 1);
  const displayFat = useCountUp(todaysFat, 1200, 1);

  // Chart config generator based on theme
  const gc = isDark ? 'rgba(124,58,237,0.14)' : 'rgba(91,33,182,0.07)';
  const tc = isDark ? 'rgba(196,181,253,0.65)' : '#6b5fa8';

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: tc } } },
    scales: {
      x: { grid: { color: gc }, ticks: { color: tc } },
      y: { grid: { color: gc }, ticks: { color: tc } }
    }
  };

  if (loading) return <div style={{ color: tc, padding: 40, fontFamily: 'sans-serif' }}>Connecting to Supabase Database...</div>;
  if (errorMsg) return <div style={{ color: '#ef4444', padding: 40, fontFamily: 'sans-serif' }}><strong>Error fetching data:</strong> {errorMsg}</div>;

  return (
    <div className="app-container">
      {/* Navbar with Date Switcher */}
      <nav className="navbar" style={{ borderRadius: '14px', marginBottom: '20px', display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--text1)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Activity color="var(--p500)" /> FitMetrics Dynamics
        </div>
        
        {/* Date Selector component */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
           <button onClick={handlePrev} disabled={!canPrev} style={{ background: 'var(--p500)', border: 'none', color: '#fff', padding: '8px 12px', borderRadius: '8px', cursor: canPrev ? 'pointer' : 'not-allowed', opacity: canPrev ? 1 : 0.5 }}><ChevronLeft size={20} /></button>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--card2)', padding: '8px 16px', borderRadius: '8px', color: 'var(--text1)', fontWeight: 600 }}>
             <Calendar size={18} />
             {selectedDate || 'Select Date'}
           </div>
           <button onClick={handleNext} disabled={!canNext} style={{ background: 'var(--p500)', border: 'none', color: '#fff', padding: '8px 12px', borderRadius: '8px', cursor: canNext ? 'pointer' : 'not-allowed', opacity: canNext ? 1 : 0.5 }}><ChevronRight size={20} /></button>
        </div>

        <ThemeToggle isDark={isDark} toggle={() => setIsDark(!isDark)} />
      </nav>

      {/* KPI STRIP */}
      <div className="kpi-strip anim-slide-up" style={{ animationDelay: '0ms' }}>
        <div className="kpi-card"><div className="kpi-title">Database Logs</div><div className="kpi-val">{totalDaysLog} <span style={{fontSize:'1rem'}}>Days</span></div></div>
        <div className="kpi-card"><div className="kpi-title">Intake {selectedDate}</div><div className="kpi-val">{displayCal} <span style={{fontSize:'1rem'}}>kcal</span></div></div>
        <div className="kpi-card"><div className="kpi-title">Weight Log</div><div className="kpi-val">{displayWeight} <span style={{fontSize:'1rem'}}>kg</span></div></div>
        <div className="kpi-card"><div className="kpi-title">Workout Status</div><div className="kpi-val" style={{ fontSize: '1.4rem' }}>{selectedDay.workout_done === 'Yes' ? selectedDay.workout_type : 'Rest Day'}</div></div>
        <div className="kpi-card"><div className="kpi-title">Sleep Recorded</div><div className="kpi-val">{displaySleep} <span style={{fontSize:'1rem'}}>hrs</span></div></div>
      </div>

      <div className="page-grid">
        {/* ZONE A */}
        <div className="zone-a">
          <div className="glass-card anim-slide-up" style={{ animationDelay: '70ms' }}>
             <div className="card-title">Live BMI Check</div>
             <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--text1)' }}>{bmiVal}</div>
             <div style={{ background: 'var(--cyan)', color: '#fff', display: 'inline-block', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, marginTop: 8 }}>
                {bmiVal < 18.5 ? 'Underweight' : bmiVal > 25 ? 'Overweight' : 'Normal Range'}
             </div>
             <div style={{ marginTop: '14px', height: '6px', background: 'linear-gradient(to right, #06b6d4, #10b981, #f59e0b, #f43f5e)', borderRadius: '3px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: -4, left: `${Math.min(Math.max((bmiVal - 15) * 4, 0), 100)}%`, width: 14, height: 14, borderRadius: '50%', background: '#fff', border: '3px solid var(--p500)', transition: 'left 1s ease' }} />
             </div>
          </div>
          <div className="glass-card anim-slide-up" style={{ animationDelay: '140ms', flex: 1, minHeight: 300, position: 'relative' }}>
             <div className="anim-body" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--card2)' }}>
                <HumanBodyModel metrics={{
                   chest: '44.5',
                   waist: '34',
                   hip: '42.5'
                }} />
             </div>
          </div>
        </div>

        {/* ZONE B */}
        <div className="zone-b glass-card anim-slide-up" style={{ animationDelay: '210ms', display: 'flex', flexDirection: 'column' }}>
           <div className="card-title" style={{ marginBottom: 16 }}>Health Deep-Dive</div>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', flex: 1 }}>
             <div style={{ background: 'var(--card2)', padding: '16px', borderRadius: '16px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <div style={{ fontSize:'0.7rem', color:'var(--muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: 4 }}>High Burn</div>
               <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--green)' }}>{overallBestBurn} <span style={{fontSize: '0.8rem'}}>kcal</span></div>
             </div>
             <div style={{ background: 'var(--card2)', padding: '16px', borderRadius: '16px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <div style={{ fontSize:'0.7rem', color:'var(--muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: 4 }}>Energy</div>
               <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--cyan)' }}>{selectedDay.energy_level || 0} <span style={{fontSize: '0.8rem'}}>/ 4</span></div>
             </div>
             <div style={{ background: 'var(--card2)', padding: '16px', borderRadius: '16px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
               <div style={{ fontSize:'0.7rem', color:'var(--muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: 4 }}>Status</div>
               <div style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'capitalize', color: 'var(--p400)' }}>{bodyStatus}</div>
             </div>
           </div>
        </div>

        {/* ZONE C */}
        <div className="zone-c glass-card anim-slide-up" style={{ animationDelay: '280ms' }}>
           <div className="card-title">Net Caloric Surplus</div>
           <div style={{ fontSize: '2.8rem', fontWeight: 900, color: 'var(--text1)' }}>{(Number(selectedDay.net_surplus) || 0).toFixed(0)} <span style={{"fontSize":"1rem"}}>kcal</span></div>
           <div style={{ height: '50px', display: 'flex', alignItems: 'flex-end', gap: '4px', marginTop: '10px' }}>
              {[...allDaily].slice(-10).map((d, i) => {
                 const h = Math.min((Math.max(Number(d.net_surplus) || 0, 0) / 4000) * 100, 100);
                 const isSel = d.date === selectedDate;
                 return (
                   <div key={i} style={{ flex: 1, backgroundColor: isSel ? 'var(--cyan)' : 'var(--p500)', height: `${Math.max(10, h)}%`, borderRadius: '3px 3px 0 0', opacity: i > 7 ? 0.6 : 0.8 }} />
                 );
              })}
           </div>
           <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: 8 }}>Trend over last 10 tracked days</div>
        </div>

        {/* ZONE D */}
        <div className="zone-d glass-card anim-slide-up" style={{ animationDelay: '350ms', display: 'flex', flexDirection: 'column' }}>
           <div className="card-title" style={{ marginBottom: '16px' }}>Macro Tracker ({selectedDate})</div>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', flex: 1 }}>
              <div style={{ background: 'var(--card2)', borderRadius: '16px', border: '1px solid var(--border)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                 <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '4px solid var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                    <Heart color="var(--green)" size={24} />
                 </div>
                 <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text1)' }}>{displayProtein}g</div>
                 <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>TOTAL PROTEIN</div>
              </div>
              <div style={{ background: 'var(--card2)', borderRadius: '16px', border: '1px solid var(--border)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                 <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '4px solid #f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                    <Droplet color="#f59e0b" size={24} />
                 </div>
                 <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text1)' }}>{displayCarbs}g</div>
                 <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>TOTAL CARBS</div>
              </div>
              <div style={{ background: 'var(--card2)', borderRadius: '16px', border: '1px solid var(--border)', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                 <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '4px solid #ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                    <Activity color="#ef4444" size={24} />
                 </div>
                 <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text1)' }}>{displayFat}g</div>
                 <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>TOTAL FAT</div>
              </div>
           </div>
        </div>
      </div>

      {/* CHARTS GRID */}
      <div className="chart-grid">
         <div className="glass-card anim-slide-up" style={{ animationDelay: '420ms' }}>
            <div className="card-title">Calories Timeline (Intake vs. Burned)</div>
            <div style={{ height: 200, marginTop: 16 }}>
               <Line data={{
                 labels: allDaily.map(d=>(d.date || '').substring(5)),
                 datasets: [
                   { label: 'Intake', data: allDaily.map(d=>Number(d.total_daily_calories) || 0), borderColor: '#8b5cf6', backgroundColor: '#8b5cf6', tension: 0.4, pointRadius: allDaily.map(d => d.date === selectedDate ? 6 : 0) },
                   { label: 'Burned', data: allDaily.map(d=>Number(d.calories_burned) || 0), borderColor: '#06b6d4', backgroundColor: '#06b6d4', tension: 0.4, pointRadius: allDaily.map(d => d.date === selectedDate ? 6 : 0) }
                 ]
               }} options={commonOptions} />
            </div>
         </div>
         <div className="glass-card anim-slide-up" style={{ animationDelay: '490ms' }}>
            <div className="card-title">Weight Progress (kg)</div>
            <div style={{ height: 200, marginTop: 16 }}>
               <Line data={{
                 labels: allDaily.map(d=>(d.date || '').substring(5)),
                 datasets: [{ label: 'Weight', data: allDaily.map(d=>Number(d.weight_kg) || 0), borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.2)', fill: true, tension: 0.4, pointRadius: allDaily.map(d => d.date === selectedDate ? 6 : 0) }]
               }} options={commonOptions} />
            </div>
         </div>
      </div>
    </div>
  );
}
