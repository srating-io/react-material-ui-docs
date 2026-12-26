'use client';

import { Button, CodeBlock, Divider, Info, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const Dismissible = () => {
  const [open, setOpen] = useState(true);

  if (!open) {
    return <Button title='Show it again' value='show' onClick={() => setOpen(true)} />;
  }

  return <Info type='success' onClose={() => setOpen(false)}>Your picks are saved.</Info>;
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Info</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A message that belongs to the page and stays there. For news that should go away on its own, use a Toast.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Types</Typography>
      <div style={{ display: 'grid', gap: 10 }}>
        <Info>Scores update every minute.</Info>
        <Info type='success'>Your picks are saved.</Info>
        <Info type='warning'>Picks lock in 10 minutes.</Info>
        <Info type='error'>The scores could not be loaded.</Info>
      </div>
      <CodeBlock code={`
        import { Info } from '@esmalley/react-material-ui';

        <div style={{ display: 'grid', gap: 10 }}>
          <Info>Scores update every minute.</Info>
          <Info type='success'>Your picks are saved.</Info>
          <Info type='warning'>Picks lock in 10 minutes.</Info>
          <Info type='error'>The scores could not be loaded.</Info>
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Title and action</Typography>
      <Info
        type='error'
        title='The scores could not be loaded'
        action={<Button title='Try again' value='retry' ink onClick={() => console.log('retry')} />}
      >
        Check your connection. Your picks are safe.
      </Info>
      <CodeBlock code={`
        import { Button, Info } from '@esmalley/react-material-ui';

        <Info
          type='error'
          title='The scores could not be loaded'
          action={<Button title='Try again' value='retry' ink onClick={() => console.log('retry')} />}
        >
          Check your connection. Your picks are safe.
        </Info>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Closing it</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        <code>onClose</code>{' '}adds the close button. Info does not hide itself, so the caller can remember that it was
        closed.
      </Typography>
      <Dismissible />
      <CodeBlock code={`
        import { Button, Info } from '@esmalley/react-material-ui';

        const Dismissible = () => {
          const [open, setOpen] = useState(true);

          if (!open) {
            return <Button title='Show it again' value='show' onClick={() => setOpen(true)} />;
          }

          return <Info type='success' onClose={() => setOpen(false)}>Your picks are saved.</Info>;
        };

        <Dismissible />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Without an icon</Typography>
      <Info icon={null}>Scores update every minute.</Info>
      <CodeBlock code={`
        import { Info } from '@esmalley/react-material-ui';

        <Info icon={null}>Scores update every minute.</Info>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='type is exported as InfoType.'
        rows={[
          { name: "type", type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: "Sets the color and the icon. A warning or an error is read out at once, the others wait for a pause." },
          { name: "title", type: "string", description: "A bold first line." },
          { name: "children", type: "React.ReactNode", description: "The message. Plain text is styled for you." },
          { name: "icon", type: "React.JSX.Element | null", description: "Replaces the icon of the type. null removes it." },
          { name: "action", type: "React.ReactNode", description: "A Button or a link, on the right." },
          { name: "onClose", type: "() => void", description: "Shows a close button. Hiding it is up to you." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the container." },
        ]}
      />
    </div>
  );
}
