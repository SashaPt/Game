import styles from './Timer.module.css';
import { useEffect, useState } from 'react';
import { GameContext } from '../../context/GameContext';
import { useFormatNumber } from '../../hooks/useFormat';

const Timer = () => {
  const [timer, setTimer] = useState(40);
  const minutes = useFormatNumber(Math.floor(timer / 60));
  const seconds = useFormatNumber(timer - Math.floor(timer / 60) * 60);

  useEffect(() => {
    if (timer) {
      setTimeout(() => {
        setTimer(timer - 1);
      }, 999);
    }
  }, [timer]);
  return (
    <GameContext.Provider value={timer}>
      <div className={styles.timer}>
        <span>{minutes}</span>:<span>{seconds}</span>
      </div>
    </GameContext.Provider>
  );
};

export default Timer;
