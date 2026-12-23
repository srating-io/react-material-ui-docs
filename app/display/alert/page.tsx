'use client';

import { Alert, Button, CodeBlock, Divider, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const Dismissible = () => {
  const [open, setOpen] = useState(true);

  if (!open) {
    return <Button title='Show it again' value='show' onClick={() => setOpen(true)} />;
  }

  return <Alert type='success' onClose={() => setOpen(false)}>Your picks are saved.</Alert>;
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Alert</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A message that belongs to the page and stays there. For news that should go away on its own, use a Toast.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Types</Typography>
      <div style={{ display: 'grid', gap: 10 }}>
        <Alert>Scores update every minute.</Alert>
        <Alert type='success'>Your picks are saved.</Alert>
        <Alert type='warning'>Picks lock in 10 minutes.</Alert>
        <Alert type='error'>The scores could not be loaded.</Alert>
      </div>
      <CodeBlock code={`
        import { Alert } from '@esmalley/react-material-ui';

        <div style={{ display: 'grid', gap: 10 }}>
          <Alert>Scores update every minute.</Alert>
          <Alert type='success'>Your picks are saved.</Alert>
          <Alert type='warning'>Picks lock in 10 minutes.</Alert>
          <Alert type='error'>The scores could not be loaded.</Alert>
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Title and action</Typography>
      <Alert
        type='error'
        title='The scores could not be loaded'
        action={<Button title='Try again' value='retry' ink onClick={() => console.log('retry')} />}
      >
        Check your connection. Your picks are safe.
      </Alert>
      <CodeBlock code={`
        import { Alert, Button } from '@esmalley/react-material-ui';

        <Alert
          type='error'
          title='The scores could not be loaded'
          action={<Button title='Try again' value='retry' ink onClick={() => console.log('retry')} />}
        >
          Check your connection. Your picks are safe.
        </Alert>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Closing it</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        <code>onClose</code>{' '}adds the close button. The alert does not hide itself, so the caller can remember that it was
        closed.
      </Typography>
      <Dismissible />
      <CodeBlock code={`
        import { Alert, Button } from '@esmalley/react-material-ui';

        const Dismissible = () => {
          const [open, setOpen] = useState(true);

          if (!open) {
            return <Button title='Show it again' value='show' onClick={() => setOpen(true)} />;
          }

          return <Alert type='success' onClose={() => setOpen(false)}>Your picks are saved.</Alert>;
        };

        <Dismissible />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Without an icon</Typography>
      <Alert icon={null}>Scores update every minute.</Alert>
      <CodeBlock code={`
        import { Alert } from '@esmalley/react-material-ui';

        <Alert icon={null}>Scores update every minute.</Alert>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='type is exported as AlertType.'
        rows={[
          { name: "type", type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: "Sets the color and the icon. A warning or an error is read out at once, the others wait for a pause." },
          { name: "title", type: "string", description: "A bold first line." },
          { name: "children", type: "React.ReactNode", description: "The message. Plain text is styled for you." },
          { name: "icon", type: "React.JSX.Element | null", description: "Replaces the icon of the type. null removes it." },
          { name: "action", type: "React.ReactNode", description: "A Button or a link, on the right." },
          { name: "onClose", type: "() => void", description: "Shows a close button. Hiding the alert is up to you." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the container." },
        ]}
      />
    </div>
  );
}
