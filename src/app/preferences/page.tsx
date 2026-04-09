export const dynamic = 'force-dynamic';

import React from 'react';
import PreferencesClient from '@/components/preferences/PreferencesClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vos Préférences | UrbanPulse',
  description: 'Personnalisez vos préférences musicales et vestimentaires pour des recommandations adaptées à vos goûts.',
}

export default function PreferencesPage() {
  return <PreferencesClient />
}
