import { useEffect, useState } from 'react';
import './LoadingPage.css';

const LoadingPage = ({timer=true}) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (timer){
        const t = setInterval(() => {
        setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(t);
    }
  }, []);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="loading-overlay">
      <div className="loading-box">
        <div className="loading-content">
          <div>
            <img src="/assets/images/logo.png" className="system-icon" />
          </div>          
          {/* <ProgressSpinner /> */}          
          <div>
            <div className="loader"></div>
          </div>          
        </div>
        <div className="loading-timer">
          {formatTime(seconds)}
        </div>
      </div>
    </div>
  );
};

export default LoadingPage;
