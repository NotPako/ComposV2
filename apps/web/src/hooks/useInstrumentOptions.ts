import { useTranslation } from 'react-i18next';
import { Instrument } from '@/graphql/generated/graphql';

const ALL_INSTRUMENTS: Instrument[] = [
  Instrument.Singer,
  Instrument.Drummer,
  Instrument.Guitarrist,
  Instrument.Bassist,
  Instrument.Pianist,
  Instrument.Other,
];

export const useInstrumentOptions = () => {
  const { t } = useTranslation();
  return ALL_INSTRUMENTS.map((value) => ({
    value,
    label: t(`instrument.${value}`),
  }));
};
