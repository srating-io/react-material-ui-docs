'use client';

import { Avatar, Button, CodeBlock, Divider, List, ListItem, Typography } from '@esmalley/react-material-ui';
import ChevronRightIcon from '@esmalley/react-material-icons/ChevronRight';
import SettingsIcon from '@esmalley/react-material-icons/Settings';
import NotificationsIcon from '@esmalley/react-material-icons/Notifications';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const Selecting = () => {
  const [picked, setPicked] = useState('settings');

  return (
    <List ariaLabel='Pages'>
      <ListItem primary='Settings' leading={<SettingsIcon />} selected={picked === 'settings'} onClick={() => setPicked('settings')} />
      <ListItem primary='Notifications' leading={<NotificationsIcon />} trailing='3' selected={picked === 'notifications'} onClick={() => setPicked('notifications')} />
      <ListItem primary='Disabled' disabled onClick={() => {}} />
    </List>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>List</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        Rows of text with room for something at either end. A <code>List</code>{' '}holds <code>ListItem</code>s.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Lines and slots</Typography>
      <div style={{ maxWidth: 480 }}>
        <List>
          <ListItem primary='One line' />
          <ListItem primary='Two lines' secondary='With supporting text' leading={<Avatar name='Two Lines' />} trailing={<ChevronRightIcon style={{ fontSize: 24 }} />} />
          <ListItem overline='Overline' primary='Three lines' secondary='With a button that is not part of the row' actions={<Button title='View' value='view' ink onClick={() => {}} />} />
        </List>
      </div>
      <CodeBlock code={`
        import { Avatar, Button, List, ListItem } from '@esmalley/react-material-ui';

        <List>
          <ListItem primary='One line' />
          <ListItem primary='Two lines' secondary='With supporting text' leading={<Avatar name='Two Lines' />} trailing={<ChevronRightIcon style={{ fontSize: 24 }} />} />
          <ListItem overline='Overline' primary='Three lines' secondary='With a button that is not part of the row' actions={<Button title='View' value='view' ink onClick={onClick} />} />
        </List>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Clicking and selecting</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        With <code>onClick</code>{' '}the row is a button, up to its <code>actions</code>.
      </Typography>
      <div style={{ maxWidth: 480 }}>
        <Selecting />
      </div>
      <CodeBlock code={`
        <List ariaLabel='Pages'>
          <ListItem primary='Settings' leading={<SettingsIcon />} selected={picked === 'settings'} onClick={() => setPicked('settings')} />
          <ListItem primary='Notifications' leading={<NotificationsIcon />} trailing='3' selected={picked === 'notifications'} onClick={() => setPicked('notifications')} />
          <ListItem primary='Disabled' disabled onClick={() => {}} />
        </List>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>ListItem props</Typography>
      <PropsTable
        rows={[
          { name: 'primary', type: 'React.ReactNode', required: true, description: 'The main line.' },
          { name: 'secondary', type: 'React.ReactNode', description: 'Supporting text under it.' },
          { name: 'overline', type: 'React.ReactNode', description: 'A small line above it.' },
          { name: 'leading', type: 'React.ReactNode', description: 'An icon, drawn at 24px, or an Avatar.' },
          { name: 'trailing', type: 'React.ReactNode', description: 'Text or an icon at the end. Part of what onClick covers, so no buttons here.' },
          { name: 'actions', type: 'React.ReactNode', description: 'Buttons at the end. Pressing one does not call onClick.' },
          { name: 'selected', type: 'boolean', default: 'false', description: 'Fills the row, and marks it as current for a screen reader when it is clickable.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dims the row and blocks onClick.' },
          { name: 'onClick', type: '(e: React.SyntheticEvent) => void', description: 'Turns the row into a button.' },
          { name: 'style', type: 'React.CSSProperties', default: '{}', description: 'Merged into the row.' },
        ]}
      />
      <Typography type='h6' style={{ marginBottom: 10 }}>List props</Typography>
      <PropsTable
        rows={[
          { name: 'children', type: 'React.ReactNode', required: true, description: 'The ListItems.' },
          { name: 'ariaLabel', type: 'string', description: 'Names the list for a screen reader.' },
          { name: 'style', type: 'React.CSSProperties', default: '{}', description: 'Merged into the list.' },
        ]}
      />
    </div>
  );
}
