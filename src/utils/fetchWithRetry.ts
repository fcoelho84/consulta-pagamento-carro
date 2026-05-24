
export const fetchWithRetry = async (
  url: string,
  retries = 4,
  delay = 1000,
  currentAttempt = 1
): Promise<Response> => {
  try {
    const response = await fetch(url);

    if (response.status >= 400 && retries > 1) {
      console.warn('Retry attempt for url:', url, 'attempt:', currentAttempt);
      await new Promise(resolve => setTimeout(resolve, 1000 * currentAttempt));
      return fetchWithRetry(url, retries - 1, delay, currentAttempt + 1);
    }

    return response;
  } catch (error) {
    if (retries > 1) {
      console.warn('Retry attempt for url:', url, 'attempt:', currentAttempt);
      await new Promise(resolve => setTimeout(resolve, 1000 * currentAttempt));
      return fetchWithRetry(url, retries - 1, delay, currentAttempt + 1);
    }
    throw error;
  }
};
