'use client';

import { CodeBlock, Divider, TabOption, Tabs, Typography, useTheme } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const views: TabOption<string>[] = [
  { label: 'Schedule', value: 'schedule' },
  { label: 'Stats', value: 'stats' },
  { label: 'Trends', value: 'trends' },
  { label: 'Archive', value: 'archive', disabled: true },
];

const Views = () => {
  const [view, setView] = useState('schedule');

  return (
    <>
      <Tabs options={views} value={view} onChange={setView} panelId='view-panel' ariaLabel='Team views' />
      <div id='view-panel' role='tabpanel' aria-label={view} style={{ padding: 16 }}>
        <Typography type='body1'>Showing {view}</Typography>
      </div>
    </>
  );
};

const weeks = Array.from({ length: 20 }, (_, i) => ({ label: `Week ${i + 1}`, value: i + 1 }));

const Weeks = () => {
  const [week, setWeek] = useState(12);

  return <Tabs options={weeks} value={week} onChange={setWeek} ariaLabel='Week' />;
};

const Inbox = () => {
  const [folder, setFolder] = useState('all');
  const [unread, setUnread] = useState(3);

  const folders = [
    { label: 'All', value: 'all' },
    { label: 'Unread', value: 'unread', badge: unread },
    { label: 'Sent', value: 'sent' },
  ];

  const open = (value: string) => {
    setFolder(value);
    if (value === 'unread') {
      setUnread(0);
    }
  };

  return <Tabs options={folders} value={folder} onChange={open} ariaLabel='Inbox' />;
};

const Bar = () => {
  const theme = useTheme();
  const [view, setView] = useState('schedule');
  const backgroundColor = theme.header.main;

  return (
    <Tabs
      options={views}
      value={view}
      onChange={setView}
      style={{ backgroundColor, justifyContent: 'safe center' }}
      tabStyle={{ backgroundColor }}
    />
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Tabs</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A row of tabs from an array of options. It handles what a row of single Tab components leaves to you: arrow keys,
        scrolling when the row is too wide, and the roles a screen reader needs.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Tab reaches the row once. The left and right arrows move between tabs, Home and End go to the ends, and Enter or
        Space picks one. Moving does not pick, so a view that loads something is not loaded on the way past.
      </Typography>
      <Views />
      <CodeBlock code={`
        import { TabOption, Tabs, Typography } from '@esmalley/react-material-ui';

        const views: TabOption<string>[] = [
          { label: 'Schedule', value: 'schedule' },
          { label: 'Stats', value: 'stats' },
          { label: 'Trends', value: 'trends' },
          { label: 'Archive', value: 'archive', disabled: true },
        ];

        const Views = () => {
          const [view, setView] = useState('schedule');

          return (
            <>
              <Tabs options={views} value={view} onChange={setView} panelId='view-panel' ariaLabel='Team views' />
              <div id='view-panel' role='tabpanel' aria-label={view} style={{ padding: 16 }}>
                <Typography type='body1'>Showing {view}</Typography>
              </div>
            </>
          );
        };

        <Views />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>More than fits</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        The row scrolls sideways, and the picked tab is brought to the middle.
      </Typography>
      <div style={{ maxWidth: 500 }}>
        <Weeks />
      </div>
      <CodeBlock code={`
        import { Tabs } from '@esmalley/react-material-ui';

        const weeks = Array.from({ length: 20 }, (_, i) => ({ label: \`Week \${i + 1}\`, value: i + 1 }));

        const Weeks = () => {
          const [week, setWeek] = useState(12);

          return <Tabs options={weeks} value={week} onChange={setWeek} ariaLabel='Week' />;
        };

        <div style={{ maxWidth: 500 }}>
          <Weeks />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>With a count</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Give an option a <code>badge</code>{' '}to show how much is waiting behind it. A count of 0 hides it, so opening
        Unread clears it here.
      </Typography>
      <Inbox />
      <CodeBlock code={`
        import { useState } from 'react';
        import { Tabs } from '@esmalley/react-material-ui';

        const Inbox = () => {
          const [folder, setFolder] = useState('all');
          const [unread, setUnread] = useState(3);

          const folders = [
            { label: 'All', value: 'all' },
            { label: 'Unread', value: 'unread', badge: unread },
            { label: 'Sent', value: 'sent' },
          ];

          const open = (value: string) => {
            setFolder(value);
            if (value === 'unread') {
              setUnread(0);
            }
          };

          return <Tabs options={folders} value={folder} onChange={open} ariaLabel='Inbox' />;
        };

        <Inbox />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>On a colored bar</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Set the background on <code>tabStyle</code>{' '}as well, so the text color is picked to contrast with it. Center
        with <code>safe center</code>, which keeps the first tab reachable once the row has to scroll.
      </Typography>
      <Bar />
      <CodeBlock code={`
        import { Tabs, useTheme } from '@esmalley/react-material-ui';

        const Bar = () => {
          const theme = useTheme();
          const [view, setView] = useState('schedule');
          const backgroundColor = theme.header.main;

          return (
            <Tabs
              options={views}
              value={view}
              onChange={setView}
              style={{ backgroundColor, justifyContent: 'safe center' }}
              tabStyle={{ backgroundColor }}
            />
          );
        };

        <Bar />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        rows={[
          { name: "options", type: "TabOption[]", required: true, description: "The tabs, in order." },
          { name: "value", type: "string | number | null | undefined", required: true, description: "The picked tab." },
          { name: "onChange", type: "(value) => void", required: true, description: "Called with the value of a newly picked tab. Clicking the picked one does nothing." },
          { name: "panelId", type: "string", description: "Id of the element the tabs switch. Give that element role='tabpanel'." },
          { name: "ariaLabel", type: "string", description: "Names the row for a screen reader." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the row." },
          { name: "tabStyle", type: "React.CSSProperties", default: "{}", description: "Merged into each tab, as its containerStyle." },
          { name: "buttonStyle", type: "React.CSSProperties", default: "{}", description: "Merged into the button of each tab." },
        ]}
      />
      <Typography type='h6' style={{ marginBottom: 10 }}>TabOption</Typography>
      <PropsTable
        rows={[
          { name: "label", type: "string", required: true, description: "Text of the tab." },
          { name: "value", type: "string | number", required: true, description: "What onChange is called with." },
          { name: "disabled", type: "boolean", default: "false", description: "Greys the tab out. The arrow keys skip it." },
          { name: "badge", type: "number", default: "0", description: "A count after the label. 0 hides it, and anything over 99 shows as 99+." },
        ]}
      />
    </div>
  );
}
