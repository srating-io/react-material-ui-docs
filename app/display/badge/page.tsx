'use client';

import { Avatar, Badge, Button, CodeBlock, Divider, Tab, Typography, useTheme } from '@esmalley/react-material-ui';
import MailIcon from '@esmalley/react-material-icons/Mail';
import NotificationsIcon from '@esmalley/react-material-icons/Notifications';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const InboxTabs = () => {
  const [selected, setSelected] = useState('all');
  const [unread, setUnread] = useState(3);

  const select = (value: string) => {
    setSelected(value);
    if (value === 'unread') {
      setUnread(0);
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      <Tab title='All' value='all' selected={selected === 'all'} onClick={(e, value) => select(value as string)} />
      <Badge count={unread} style={{ top: 4, right: 8, transform: 'none' }}>
        <Tab title='Unread' value='unread' selected={selected === 'unread'} onClick={(e, value) => select(value as string)} />
      </Badge>
      <Tab title='Sent' value='sent' selected={selected === 'sent'} onClick={(e, value) => select(value as string)} />
    </div>
  );
};

export default function Page() {
  const theme = useTheme();

  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Badge</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A count or a dot on the corner of whatever it wraps. Use it on a Tab, a Button, an Avatar or anything else without a
        badge of its own. IconButton already has a <code>badge</code>{' '}prop, built on this one, so it does not need a
        wrapper.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Count</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        A count of 0 hides the badge. Anything over <code>max</code>{' '}shows as max+.
      </Typography>
      <div style={{ display: 'flex', gap: 32, padding: 10 }}>
        <Badge count={4}><MailIcon style={{ fontSize: 28 }} /></Badge>
        <Badge count={120}><MailIcon style={{ fontSize: 28 }} /></Badge>
        <Badge count={12} max={9}><MailIcon style={{ fontSize: 28 }} /></Badge>
        <Badge count={0}><MailIcon style={{ fontSize: 28 }} /></Badge>
      </div>
      <CodeBlock code={`
        import { Badge } from '@esmalley/react-material-ui';
        import MailIcon from '@esmalley/react-material-icons/Mail';

        <div style={{ display: 'flex', gap: 32, padding: 10 }}>
          <Badge count={4}><MailIcon style={{ fontSize: 28 }} /></Badge>
          <Badge count={120}><MailIcon style={{ fontSize: 28 }} /></Badge>
          <Badge count={12} max={9}><MailIcon style={{ fontSize: 28 }} /></Badge>
          <Badge count={0}><MailIcon style={{ fontSize: 28 }} /></Badge>
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Dot</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        For when there is something new and the number does not matter. A dot has no text, so give it an{' '}
        <code>ariaLabel</code>.
      </Typography>
      <div style={{ padding: 10 }}>
        <Badge dot ariaLabel='New notifications'><NotificationsIcon style={{ fontSize: 28 }} /></Badge>
      </div>
      <CodeBlock code={`
        import { Badge } from '@esmalley/react-material-ui';
        import NotificationsIcon from '@esmalley/react-material-icons/Notifications';

        <div style={{ padding: 10 }}>
          <Badge dot ariaLabel='New notifications'><NotificationsIcon style={{ fontSize: 28 }} /></Badge>
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Position and color</Typography>
      <div style={{ display: 'flex', gap: 32, padding: 10 }}>
        <Badge count={1} position='top-left'><MailIcon style={{ fontSize: 28 }} /></Badge>
        <Badge count={2} position='top-right' color='#1b5e20'><MailIcon style={{ fontSize: 28 }} /></Badge>
        <Badge count={3} position='bottom-left' color='#0d47a1'><MailIcon style={{ fontSize: 28 }} /></Badge>
        <Badge count={4} position='bottom-right' color='#ffd600'><MailIcon style={{ fontSize: 28 }} /></Badge>
      </div>
      <CodeBlock code={`
        import { Badge } from '@esmalley/react-material-ui';
        import MailIcon from '@esmalley/react-material-icons/Mail';

        <div style={{ display: 'flex', gap: 32, padding: 10 }}>
          <Badge count={1} position='top-left'><MailIcon style={{ fontSize: 28 }} /></Badge>
          <Badge count={2} position='top-right' color='#1b5e20'><MailIcon style={{ fontSize: 28 }} /></Badge>
          <Badge count={3} position='bottom-left' color='#0d47a1'><MailIcon style={{ fontSize: 28 }} /></Badge>
          <Badge count={4} position='bottom-right' color='#ffd600'><MailIcon style={{ fontSize: 28 }} /></Badge>
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>On a Tab</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        A count of what is waiting behind a tab. Opening the tab clears it here, and the tab keeps its place when the badge
        goes away. A Tab is wider than its label, so <code>style</code>{' '}moves the badge in from the corner.
      </Typography>
      <InboxTabs />
      <CodeBlock code={`
        import { useState } from 'react';
        import { Badge, Tab } from '@esmalley/react-material-ui';

        const InboxTabs = () => {
          const [selected, setSelected] = useState('all');
          const [unread, setUnread] = useState(3);

          const select = (value: string) => {
            setSelected(value);
            if (value === 'unread') {
              setUnread(0);
            }
          };

          return (
            <div style={{ display: 'flex' }}>
              <Tab title='All' value='all' selected={selected === 'all'} onClick={(e, value) => select(value as string)} />
              <Badge count={unread} style={{ top: 4, right: 8, transform: 'none' }}>
                <Tab title='Unread' value='unread' selected={selected === 'unread'} onClick={(e, value) => select(value as string)} />
              </Badge>
              <Tab title='Sent' value='sent' selected={selected === 'sent'} onClick={(e, value) => select(value as string)} />
            </div>
          );
        };

        <InboxTabs />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>On a Button</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        For a button with a label, such as one that opens a list. The badge passes clicks through to the button.
      </Typography>
      <div style={{ display: 'flex', gap: 24, padding: 10 }}>
        <Badge count={2} ariaLabel='2 picks to make'>
          <Button title='My picks' value='picks' onClick={() => console.log('picks')} />
        </Badge>
        <Badge dot color={theme.info.main} ariaLabel='New results'>
          <Button title='Results' value='results' outline onClick={() => console.log('results')} />
        </Badge>
      </div>
      <CodeBlock code={`
        import { Badge, Button, useTheme } from '@esmalley/react-material-ui';

        const theme = useTheme();

        <div style={{ display: 'flex', gap: 24, padding: 10 }}>
          <Badge count={2} ariaLabel='2 picks to make'>
            <Button title='My picks' value='picks' onClick={() => console.log('picks')} />
          </Badge>
          <Badge dot color={theme.info.main} ariaLabel='New results'>
            <Button title='Results' value='results' outline onClick={() => console.log('results')} />
          </Badge>
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>On an Avatar</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        A dot for someone&apos;s status. On a round avatar the corner of its box is outside the circle, so{' '}
        <code>transform: &apos;none&apos;</code>{' '}keeps the dot on the edge, and a ring in the page&apos;s background
        color separates the two. A count works on an avatar too.
      </Typography>
      <div style={{ display: 'flex', gap: 24, padding: 10 }}>
        <Badge
          dot
          position='bottom-right'
          color={theme.green[500]}
          ariaLabel='Online'
          style={{ transform: 'none', width: 12, height: 12, minWidth: 12, boxShadow: `0 0 0 2px ${theme.background.main}` }}
        >
          <Avatar name='Jordan Lee' />
        </Badge>
        <Badge
          dot
          position='bottom-right'
          color={theme.grey[500]}
          ariaLabel='Away'
          style={{ transform: 'none', width: 12, height: 12, minWidth: 12, boxShadow: `0 0 0 2px ${theme.background.main}` }}
        >
          <Avatar name='Sam Rivera' />
        </Badge>
        <Badge count={5} ariaLabel='5 new messages'>
          <Avatar name='Alex Kim' square />
        </Badge>
      </div>
      <CodeBlock code={`
        import { Avatar, Badge, useTheme } from '@esmalley/react-material-ui';

        const theme = useTheme();
        const status = { transform: 'none', width: 12, height: 12, minWidth: 12, boxShadow: \`0 0 0 2px \${theme.background.main}\` };

        <div style={{ display: 'flex', gap: 24, padding: 10 }}>
          <Badge dot position='bottom-right' color={theme.green[500]} ariaLabel='Online' style={status}>
            <Avatar name='Jordan Lee' />
          </Badge>
          <Badge dot position='bottom-right' color={theme.grey[500]} ariaLabel='Away' style={status}>
            <Avatar name='Sam Rivera' />
          </Badge>
          <Badge count={5} ariaLabel='5 new messages'>
            <Avatar name='Alex Kim' square />
          </Badge>
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='position is exported as BadgePosition.'
        rows={[
          { name: "children", type: "React.ReactNode", required: true, description: "What the badge sits on." },
          { name: "count", type: "number", default: "0", description: "The number to show. 0 hides the badge." },
          { name: "max", type: "number", default: "99", description: "Anything over this shows as max+." },
          { name: "dot", type: "boolean", default: "false", description: "A small dot in place of the count. Shown whatever the count is." },
          { name: "color", type: "string", default: "theme.red[800]", description: "Background color as a hex value. The text color is picked to contrast with it." },
          { name: "position", type: "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'", default: "'top-right'", description: "Which corner it sits on." },
          { name: "ariaLabel", type: "string", description: "What a screen reader says in place of the number, like '3 unread'." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the badge itself. Use it to move the badge, for example transform: 'none' to sit inside the corner." },
          { name: "containerStyle", type: "React.CSSProperties", default: "{}", description: "Merged into the wrapper around children." },
        ]}
      />
    </div>
  );
}
