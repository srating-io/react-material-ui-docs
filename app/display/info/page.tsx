'use client';

import { Button, CodeBlock, Divider, Info, Typography, useTheme } from '@esmalley/react-material-ui';
import CampaignIcon from '@esmalley/react-material-icons/Campaign';
import EmojiEventsIcon from '@esmalley/react-material-icons/EmojiEvents';
import LightbulbIcon from '@esmalley/react-material-icons/Lightbulb';
import { Color } from '@esmalley/ts-utils';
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
  const theme = useTheme();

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

      <Typography type='h6' style={{ marginBottom: 10 }}>Filled</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        The default is <code>outlined</code>, a light tint with a border. <code>variant=&apos;filled&apos;</code> uses
        the solid color of the type, for a message that has to stand out.
      </Typography>
      <div style={{ display: 'grid', gap: 10 }}>
        <Info variant='filled'>Scores update every minute.</Info>
        <Info variant='filled' type='success'>Your picks are saved.</Info>
        <Info variant='filled' type='warning'>Picks lock in 10 minutes.</Info>
        <Info variant='filled' type='error' title='The scores could not be loaded'>Check your connection. Your picks are safe.</Info>
      </div>
      <CodeBlock code={`
        import { Info } from '@esmalley/react-material-ui';

        <div style={{ display: 'grid', gap: 10 }}>
          <Info variant='filled'>Scores update every minute.</Info>
          <Info variant='filled' type='success'>Your picks are saved.</Info>
          <Info variant='filled' type='warning'>Picks lock in 10 minutes.</Info>
          <Info variant='filled' type='error' title='The scores could not be loaded'>Check your connection. Your picks are safe.</Info>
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

      <Typography type='h6' style={{ marginBottom: 10 }}>Custom colors</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        <code>style</code>{' '}is applied last, so it wins over the type&apos;s colors. Set <code>backgroundColor</code>,{' '}
        <code>borderColor</code>{' '}and <code>color</code>{' '}for the box and its text. A filled icon follows the text
        color. An outlined icon keeps the type&apos;s color, so give your own <code>icon</code>{' '}its color as well.
      </Typography>

      <Typography type='subtitle2' style={{ marginBottom: 10 }}>A solid color of your own</Typography>
      <Info
        variant='filled'
        icon={<CampaignIcon style={{ fontSize: 22 }} />}
        style={{ backgroundColor: theme.deepPurple[600], borderColor: theme.deepPurple[600], color: theme.grey[50] }}
      >
        Bracket picks open on Sunday.
      </Info>
      <CodeBlock code={`
        import { Info, useTheme } from '@esmalley/react-material-ui';
        import CampaignIcon from '@esmalley/react-material-icons/Campaign';

        const theme = useTheme();

        <Info
          variant='filled'
          icon={<CampaignIcon style={{ fontSize: 22 }} />}
          style={{ backgroundColor: theme.deepPurple[600], borderColor: theme.deepPurple[600], color: theme.grey[50] }}
        >
          Bracket picks open on Sunday.
        </Info>
      `} />

      <Typography type='subtitle2' style={{ marginBottom: 10, marginTop: 20 }}>A tint of your own</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        To match the outlined look in another color, use the same mix it uses: the color at 12% for the background and 50%
        for the border.
      </Typography>
      <Info
        title='Tip'
        icon={<LightbulbIcon style={{ fontSize: 22, color: theme.teal[500] }} />}
        style={{
          backgroundColor: Color.alphaColor(theme.teal[500], 0.12),
          borderColor: Color.alphaColor(theme.teal[500], 0.5),
        }}
      >
        Sort any column by clicking its header.
      </Info>
      <CodeBlock code={`
        import { Info, useTheme } from '@esmalley/react-material-ui';
        import LightbulbIcon from '@esmalley/react-material-icons/Lightbulb';
        import { Color } from '@esmalley/ts-utils';

        const theme = useTheme();

        <Info
          title='Tip'
          icon={<LightbulbIcon style={{ fontSize: 22, color: theme.teal[500] }} />}
          style={{
            backgroundColor: Color.alphaColor(theme.teal[500], 0.12),
            borderColor: Color.alphaColor(theme.teal[500], 0.5),
          }}
        >
          Sort any column by clicking its header.
        </Info>
      `} />

      <Typography type='subtitle2' style={{ marginBottom: 10, marginTop: 20 }}>A gradient</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        <code>background</code>{' '}takes anything CSS does, a gradient included. Drop the border with{' '}
        <code>border: &apos;none&apos;</code>.
      </Typography>
      <Info
        variant='filled'
        title='Champions'
        icon={<EmojiEventsIcon style={{ fontSize: 22 }} />}
        style={{
          background: `linear-gradient(90deg, ${theme.indigo[600]}, ${theme.pink[500]})`,
          border: 'none',
          color: theme.grey[50],
        }}
      >
        Your bracket finished in the top 1%.
      </Info>
      <CodeBlock code={`
        import { Info, useTheme } from '@esmalley/react-material-ui';
        import EmojiEventsIcon from '@esmalley/react-material-icons/EmojiEvents';

        const theme = useTheme();

        <Info
          variant='filled'
          title='Champions'
          icon={<EmojiEventsIcon style={{ fontSize: 22 }} />}
          style={{
            background: \`linear-gradient(90deg, \${theme.indigo[600]}, \${theme.pink[500]})\`,
            border: 'none',
            color: theme.grey[50],
          }}
        >
          Your bracket finished in the top 1%.
        </Info>
      `} />

      <Typography type='subtitle2' style={{ marginBottom: 10, marginTop: 20 }}>Shape and spacing</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Everything else on the box can change too, such as the corners, the padding or a single accent border.
      </Typography>
      <Info
        type='warning'
        style={{
          border: 'none',
          borderLeft: `4px solid ${theme.warning.main}`,
          borderRadius: 0,
          padding: '14px 16px',
        }}
      >
        Two games were moved to Saturday.
      </Info>
      <CodeBlock code={`
        import { Info, useTheme } from '@esmalley/react-material-ui';

        const theme = useTheme();

        <Info
          type='warning'
          style={{
            border: 'none',
            borderLeft: \`4px solid \${theme.warning.main}\`,
            borderRadius: 0,
            padding: '14px 16px',
          }}
        >
          Two games were moved to Saturday.
        </Info>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='type is exported as InfoType and variant as InfoVariant.'
        rows={[
          { name: "type", type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: "Sets the color and the icon. A warning or an error is read out at once, the others wait for a pause." },
          { name: "variant", type: "'outlined' | 'filled'", default: "'outlined'", description: "outlined is a light tint with a border. filled is the solid color of the type." },
          { name: "title", type: "string", description: "A bold first line." },
          { name: "children", type: "React.ReactNode", description: "The message. Plain text is styled for you." },
          { name: "icon", type: "React.JSX.Element | null", description: "Replaces the icon of the type. null removes it." },
          { name: "action", type: "React.ReactNode", description: "A Button or a link, on the right." },
          { name: "onClose", type: "() => void", description: "Shows a close button. Hiding it is up to you." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the container last, so it wins over the colors of the type and variant." },
        ]}
      />
    </div>
  );
}
