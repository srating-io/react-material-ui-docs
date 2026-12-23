'use client';

import { Accordion, CodeBlock, Divider, Paper, Typography } from '@esmalley/react-material-ui';
import SettingsIcon from '@esmalley/react-material-icons/Settings';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const questions = [
  { id: 'scoring', title: 'How does scoring work?', body: 'Every correct pick is worth one point.' },
  { id: 'deadline', title: 'When do picks lock?', body: 'At the start of the first game of the day.' },
  { id: 'ties', title: 'What breaks a tie?', body: 'The earlier entry wins.' },
];

const Group = () => {
  const [openId, setOpenId] = useState<string | null>('scoring');

  return (
    <Paper style={{ padding: 8 }}>
      {questions.map((question, index) => (
        <div key={question.id}>
          {index ? <Divider /> : ''}
          <Accordion
            title={question.title}
            open={openId === question.id}
            onToggle={(open) => setOpenId(open ? question.id : null)}
          >
            <Typography type='body2'>{question.body}</Typography>
          </Accordion>
        </div>
      ))}
    </Paper>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Accordion</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A section that opens and closes, for detail not everyone needs. The header is a real button, so Tab, Enter and Space
        all work.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Accordion title='How is the rating worked out?'>
        <Typography type='body2'>It starts from the result and adjusts for the strength of the opponent.</Typography>
      </Accordion>
      <CodeBlock code={`
        import { Accordion, Typography } from '@esmalley/react-material-ui';

        <Accordion title='How is the rating worked out?'>
          <Typography type='body2'>It starts from the result and adjusts for the strength of the opponent.</Typography>
        </Accordion>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>One open at a time</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Each Accordion is one section and knows nothing about the others. Keep the open one in the parent, and pass{' '}
        <code>open</code>.
      </Typography>
      <Group />
      <CodeBlock code={`
        import { Accordion, Divider, Paper, Typography } from '@esmalley/react-material-ui';

        const questions = [
          { id: 'scoring', title: 'How does scoring work?', body: 'Every correct pick is worth one point.' },
          { id: 'deadline', title: 'When do picks lock?', body: 'At the start of the first game of the day.' },
          { id: 'ties', title: 'What breaks a tie?', body: 'The earlier entry wins.' },
        ];

        const Group = () => {
          const [openId, setOpenId] = useState<string | null>('scoring');

          return (
            <Paper style={{ padding: 8 }}>
              {questions.map((question, index) => (
                <div key={question.id}>
                  {index ? <Divider /> : ''}
                  <Accordion
                    title={question.title}
                    open={openId === question.id}
                    onToggle={(open) => setOpenId(open ? question.id : null)}
                  >
                    <Typography type='body2'>{question.body}</Typography>
                  </Accordion>
                </div>
              ))}
            </Paper>
          );
        };

        <Group />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Icon, summary and end content</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        The summary shows only while closed.
      </Typography>
      <Accordion
        icon={<SettingsIcon style={{ fontSize: 20 }} />}
        title='Notifications'
        summary='Scores, injuries and lineup changes'
        endContent={<Typography type='caption'>3 on</Typography>}
      >
        <Typography type='body2'>Scores, injuries and lineup changes are sent as they happen.</Typography>
      </Accordion>
      <CodeBlock code={`
        import { Accordion, Typography } from '@esmalley/react-material-ui';
        import SettingsIcon from '@esmalley/react-material-icons/Settings';

        <Accordion
          icon={<SettingsIcon style={{ fontSize: 20 }} />}
          title='Notifications'
          summary='Scores, injuries and lineup changes'
          endContent={<Typography type='caption'>3 on</Typography>}
        >
          <Typography type='body2'>Scores, injuries and lineup changes are sent as they happen.</Typography>
        </Accordion>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Disabled</Typography>
      <Accordion title='Not available yet' disabled>
        <Typography type='body2'>Nothing to see.</Typography>
      </Accordion>
      <CodeBlock code={`
        import { Accordion, Typography } from '@esmalley/react-material-ui';

        <Accordion title='Not available yet' disabled>
          <Typography type='body2'>Nothing to see.</Typography>
        </Accordion>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        rows={[
          { name: "title", type: "React.ReactNode", required: true, description: "Text of the header. It sits inside a button, so keep it to text." },
          { name: "children", type: "React.ReactNode", required: true, description: "The content." },
          { name: "summary", type: "string", description: "A line under the title, shown only while closed and cut short when it does not fit." },
          { name: "icon", type: "React.JSX.Element", description: "Leading icon." },
          { name: "endContent", type: "React.ReactNode", description: "Sits before the arrow, for a count or a status. It is inside the button, so nothing clickable." },
          { name: "open", type: "boolean", description: "The controlled state." },
          { name: "defaultOpen", type: "boolean", default: "false", description: "Initial state when uncontrolled." },
          { name: "onToggle", type: "(open: boolean) => void", description: "Called with the state it wants to move to." },
          { name: "disabled", type: "boolean", default: "false", description: "Greys the header out and blocks it." },
          { name: "keepMounted", type: "boolean", default: "false", description: "Renders the content while closed, hidden. Its state survives, and a search engine can read it." },
          { name: "style / headerStyle / contentStyle", type: "React.CSSProperties", default: "{}", description: "Merged into the wrapper, the button and the content." },
        ]}
      />
    </div>
  );
}
