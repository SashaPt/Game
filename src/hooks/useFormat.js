import { useMemo } from 'react';

export const useFormatNumber = (number) => {
  return useMemo(() => (number > 9 ? `${number}` : `0${number}`), [number]);
};
