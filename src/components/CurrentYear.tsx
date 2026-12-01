'use client';

import { useEffect, useState } from 'react';

/**
 * Renders the current year. The static HTML carries the build-time year,
 * then the client updates it so the copyright never goes stale between deploys.
 */
const CurrentYear = () => {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
};

export default CurrentYear;
