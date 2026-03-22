import { useState, useEffect } from 'react';
import './CountdownTimer.css';

export default function CountdownTimer({ expiryDate, expiryTime }) {
  const [timeLeft, setTimeLeft] = useState({});
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const expiryDateTime = new Date(`${expiryDate}T${expiryTime}`);
      const now = new Date();
      const difference = expiryDateTime - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
        setIsExpired(false);
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsExpired(true);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [expiryDate, expiryTime]);

  const formatTime = (value) => {
    return value.toString().padStart(2, '0');
  };

  const getTimeText = () => {
    if (isExpired) return 'انتهت الصلاحية';
    
    const { days, hours, minutes } = timeLeft;
    
    if (days > 0) return `متبقي ${days} يوم و${hours} ساعة`;
    if (hours > 0) return `متبقي ${hours} ساعة و${minutes} دقيقة`;
    if (minutes > 0) return `متبقي ${minutes} دقيقة`;
    return 'سينتهي قريباً';
  };

  const getTimerClass = () => {
    if (isExpired) return 'expired';
    const totalMinutes = timeLeft.hours * 60 + timeLeft.minutes;
    if (totalMinutes < 30) return 'urgent';
    if (totalMinutes < 120) return 'warning';
    return 'normal';
  };

  return (
    <div className={`countdown-timer ${getTimerClass()}`}>
      <div className="timer-display">
        {isExpired ? (
          <span className="expired-text">⏰ انتهت الصلاحية</span>
        ) : (
          <div className="time-units">
            {timeLeft.days > 0 && (
              <div className="time-unit">
                <span className="time-value">{formatTime(timeLeft.days)}</span>
                <span className="time-label">يوم</span>
              </div>
            )}
            <div className="time-unit">
              <span className="time-value">{formatTime(timeLeft.hours)}</span>
              <span className="time-label">ساعة</span>
            </div>
            <div className="time-unit">
              <span className="time-value">{formatTime(timeLeft.minutes)}</span>
              <span className="time-label">دقيقة</span>
            </div>
            <div className="time-unit">
              <span className="time-value">{formatTime(timeLeft.seconds)}</span>
              <span className="time-label">ثانية</span>
            </div>
          </div>
        )}
      </div>
      <div className="timer-text">
        {getTimeText()}
      </div>
    </div>
  );
}
