import styles from './Main.module.css';
import logo from '../../assets/img/logo.png';
import img from '../../assets/img/smile-icon.svg';
import Title from '../Title/Title';
import Button from '../Button/Button';

const Main = () => {
  return (
    <>
      <img src={logo} alt="logo" className={styles.logo} />
      <Title>Game name</Title>
      <img src={img} alt="img" className={styles.img} />
      <Button to="/rules" link={true}>Play</Button>
    </>
  );
};

export default Main;
