// Speech synthesis and recognition helpers

export function speakText(text: string, langCode: string = 'en-US', onEnd?: () => void) {
  if (!('speechSynthesis' in window)) {
    console.warn('Text-to-speech is not supported in this browser.');
    if (onEnd) onEnd();
    return;
  }

  try {
    // Cancel any ongoing speech safely
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langCode;
    utterance.rate = 0.95; // Slightly calmer pace for accessibility

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = (err: any) => {
      // Soft-handle interrupted or not-allowed speech events cleanly
      if (err?.error === 'interrupted' || err?.error === 'canceled' || err?.error === 'not-allowed') {
        console.log('Speech synthesis ended:', err?.error);
      } else {
        console.warn('Speech synthesis status:', err?.error || err);
      }
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn('Speech synthesis call failed:', e);
    if (onEnd) onEnd();
  }
}

export function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechRecognitionSupported(): boolean {
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
}

export function createSpeechRecognizer(
  langCode: string,
  onResult: (text: string) => void,
  onError: (err: any) => void,
  onEnd: () => void
) {
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) {
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.lang = langCode;

  recognition.onresult = (event: any) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    onResult(transcript);
  };

  recognition.onerror = (event: any) => {
    onError(event.error);
  };

  recognition.onend = () => {
    onEnd();
  };

  return recognition;
}
