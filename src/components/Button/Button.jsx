import styles from './Button.module.css';
import { Link } from 'react-router-dom';

const Button = ({ link, handleClick, children, ...props }) => {
  return link ? (
    <Link className={styles.button} {...props}>{children}</Link>
  ) : (
    <button className={styles.button} onClick={handleClick}>
      {children}
    </button>
  );
};

export default Button;
