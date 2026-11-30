import { useEffect, useState } from 'react';
import { StyleProp, TextStyle } from 'react-native';

import { Text } from '@/components/text';

/** Types, holds, deletes and cycles through `texts`, like the web's closing section. */
export function Typewriter({ texts, style }: { texts: string[]; style?: StyleProp<TextStyle> }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const target = texts[index];
    let delay = 80;
    let step = () => setText(target.slice(0, text.length + 1));

    if (!deleting && text === target) {
      delay = 2500;
      step = () => setDeleting(true);
    } else if (deleting) {
      delay = 40;
      step = () => {
        if (text.length > 1) {
          setText(text.slice(0, -1));
          return;
        }
        // Last character removed: move on to the next phrase.
        setText('');
        setDeleting(false);
        setIndex((i) => (i + 1) % texts.length);
      };
    }

    const timeout = setTimeout(step, delay);
    return () => clearTimeout(timeout);
  }, [text, deleting, index, texts]);

  useEffect(() => {
    const interval = setInterval(() => setCursorOn((on) => !on), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <Text style={style}>
      {text}
      <Text style={{ opacity: cursorOn ? 1 : 0 }}>|</Text>
    </Text>
  );
}
