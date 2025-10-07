import { useEffect, useState } from 'react';
import { syncService } from '../services/sync';

export const useSyncStatus = () => {
  const [isOnline, setIsOnline] = useState(syncService.isOnline);

  useEffect(() => {
    const unsubscribe = syncService.subscribe(() => {
      setIsOnline(syncService.isOnline);
    });

    return unsubscribe;
  }, []);

  return { isOnline };
};
