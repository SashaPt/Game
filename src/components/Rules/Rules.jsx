import styles from './Rules.module.css';
import Title from '../Title/Title';
import Button from '../Button/Button';

const Rules = () => {
  const items = [
    { id: 1, text: 'rule 1 rule 1 rule 1' },
    { id: 2, text: 'rule 2 rule 1 rule 1' },
    { id: 3, text: 'rule 3 rule 1 rule 1' },
    { id: 4, text: 'rule 4 rule 1 rule 1' },
    { id: 5, text: 'rule 5 rule 1 rule 1' },
  ];
  return (
    <>
      <Title>Rules</Title>
      <ul className={styles.list}>
        {items.map(({ id, text }) => (
          <li key={id}>{text}</li>
        ))}
      </ul>
      <Button to="/game" link={true}>
        Start
      </Button>
    </>
  );
};

export default Rules;
