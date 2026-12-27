import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/lato/latin-400.css';
import '@fontsource/lato/latin-700.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://elizabetefabri.github.io/SAP012-bestmoviedataverse/'),
  title: 'Best Movies - Dataverse',
  description: 'Os 24 filmes mais bem avaliados, com filtros por gênero, década e direção.',
  authors: [{ name: 'Elizabete Fabri', url: 'https://elizabetesousafabri.com.br' }],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
