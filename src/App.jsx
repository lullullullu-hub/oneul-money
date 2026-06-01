import { useState, useEffect } from 'react';

function App() {
  const [rate, setRate] = useState(null);
  const [status, setStatus] = useState('불러오는 중...');

  useEffect(() => {
    fetch('https://api.frankfurter.dev/v1/latest?base=USD&symbols=KRW')
      .then((res) => res.json())
      .then((data) => {
        setRate(data.rates.KRW);
        setStatus('정상');
      })
      .catch(() => {
        setStatus('불러오기 실패');
      });
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f1115',
      color: 'white',
      fontFamily: 'sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: '60px'
    }}>
      <h1 style={{ fontSize: '28px', marginBottom: '4px' }}>오늘의 돈</h1>
      <p style={{ color: '#888', marginBottom: '40px' }}>
        지금 돈이 어디로 움직이는지, 1초 만에.
      </p>

      <div style={{
        background: '#1a1d24',
        borderRadius: '16px',
        padding: '24px 32px',
        minWidth: '220px',
        textAlign: 'center'
      }}>
        <div style={{ color: '#888', fontSize: '14px' }}>달러 / 원</div>
        <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '8px' }}>
          {rate ? rate.toLocaleString('ko-KR', { maximumFractionDigits: 2 }) : '—'}
        </div>
        <div style={{ color: '#4ade80', fontSize: '14px', marginTop: '4px' }}>
          {status}
        </div>
      </div>
    </div>
  );
}

export default App;