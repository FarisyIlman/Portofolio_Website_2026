import { Familjen_Grotesk } from 'next/font/google';

const familjen = Familjen_Grotesk({ subsets: ['latin'], variable: '--font-familjen', display: 'swap' });

export const fontClasses = familjen.variable;
