'use client';

import { Badge, CodeBlock, Divider, Typography } from '@esmalley/react-material-ui';
import MailIcon from '@esmalley/react-material-icons/Mail';
import NotificationsIcon from '@esmalley/react-material-icons/Notifications';
import PropsTable from '../../../components/PropsTable';

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Badge</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A count or a dot on the corner of whatever it wraps. IconButton has its own <code>badge</code>{' '}prop, so it does not
        need one of these.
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
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the badge itself, not the wrapper." },
        ]}
      />
    </div>
  );
}
