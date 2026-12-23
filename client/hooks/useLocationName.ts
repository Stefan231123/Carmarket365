import { useCallback } from 'react';
import { getLocationName } from '@shared/locations';
import { useTranslation } from './useTranslation';

/** Shows a stored city ("Kochani") in the current language ("Кочани"). */
export function useLocationName() {
  const { currentLanguage } = useTranslation();
  return useCallback((value?: string | null) => getLocationName(value, currentLanguage), [currentLanguage]);
}
