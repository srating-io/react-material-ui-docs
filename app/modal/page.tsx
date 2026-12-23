'use client';

import { Button, CodeBlock, DateInput, Divider, ErrorModal, Inputs, Modal, TextInput, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../components/PropsTable';
import React, { useState } from 'react';

// Modal does not export its props type, so the optional half is spelled out here.
type ModalDemoProps = {
  type?: 'paper' | 'custom';
  showCloseButton?: boolean;
  paperStyle?: React.CSSProperties;
};

const ControlledModal = (props: ModalDemoProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button title='Open modal' value={1} onClick={() => setOpen(true)} />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        {...props}
      >
        <Typography type='h6'>A modal title</Typography>
        <Typography type='body1'>Modal contents... you can put anything in as the children of a modal!</Typography>
      </Modal>
    </>
  );
};

const CustomModal = (props: ModalDemoProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button title='Open modal' value={1} onClick={() => setOpen(true)} />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        {...props}
      >
        <div style={{ backgroundColor: 'orange', width: 400 }}>
          <Typography type='h6'>A modal title</Typography>
          <Typography type='body1'>Modal contents... you can put anything in as the children of a modal!</Typography>
        </div>
      </Modal>
    </>
  );
};

const KeyboardModal = ({ closeOnEscape = true }: { closeOnEscape?: boolean }) => {
  const [open, setOpen] = useState(false);
  const [inputHandler] = useState(() => new Inputs());

  return (
    <>
      <Button title={closeOnEscape ? 'Open form' : 'Open without Escape'} value={1} onClick={() => setOpen(true)} />
      <Modal open={open} onClose={() => setOpen(false)} closeOnEscape={closeOnEscape} showCloseButton ariaLabel='Edit profile'>
        <Typography type='h6' style={{ marginBottom: 16 }}>Edit profile</Typography>
        <TextInput inputHandler={inputHandler} placeholder='Name' />
        <DateInput inputHandler={inputHandler} placeholder='Birthday' />
        <Button title='Save' value='save' onClick={() => setOpen(false)} />
      </Modal>
    </>
  );
};

const ErrorModalDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button title='Trigger an error' value='error' onClick={() => setOpen(true)} />
      <ErrorModal
        open={open}
        title='Could not save'
        message='The server rejected the request. Try again in a moment.'
        confirmText='Dismiss'
        confirm={() => setOpen(false)}
      />
    </>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Modal</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A centred overlay that portals into <code>#menu-root</code>, falling back to{' '}
        <code>document.body</code>. It renders nothing while closed. Dismissal is by Escape, by clicking the
        backdrop, or with the optional close button. While open it keeps Tab inside, locks page scroll, and
        hands focus back to whatever opened it when it closes.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <ControlledModal />
      <CodeBlock code={`
        import { Button, Modal } from '@esmalley/react-material-ui';

        const ControlledModal = (props) => {
          const [open, setOpen] = useState(false);

          return (
            <>
              <Button title='Open modal' value={1} onClick={() => setOpen(true)} />
              <Modal
                open={open}
                onClose={() => setOpen(false)}
                {...props}
              >
                <Typography type='h6'>A modal title</Typography>
                <Typography type='body1'>Modal contents... you can put anything in as the children of a modal!</Typography>
              </Modal>
            </>
          );
        };

        <ControlledModal />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Show close button</Typography>
      <ControlledModal showCloseButton />
      <CodeBlock code={`
        import { Button, Modal } from '@esmalley/react-material-ui';

        const ControlledModal = (props) => {
          const [open, setOpen] = useState(false);

          return (
            <>
              <Button title='Open modal' value={1} onClick={() => setOpen(true)} />
              <Modal
                open={open}
                onClose={() => setOpen(false)}
                {...props}
              >
                <Typography type='h6'>A modal title</Typography>
                <Typography type='body1'>Modal contents... you can put anything in as the children of a modal!</Typography>
              </Modal>
            </>
          );
        };

        <ControlledModal showCloseButton />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Custom Type</Typography>
      <CustomModal type="custom" />
      <CodeBlock code={`
        import { Button, Modal } from '@esmalley/react-material-ui';

        const CustomModal = (props: ModalDemoProps) => {
          const [open, setOpen] = useState(false);

          return (
            <>
              <Button title='Open modal' value={1} onClick={() => setOpen(true)} />
              <Modal
                open={open}
                onClose={() => setOpen(false)}
                {...props}
              >
                <div style={{ backgroundColor: 'orange', width: 400 }}>
                  <Typography type='h6'>A modal title</Typography>
                  <Typography type='body1'>Modal contents... you can put anything in as the children of a modal!</Typography>
                </div>
              </Modal>
            </>
          );
        };
  
        <CustomModal type="custom" />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Keyboard and focus</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Tab cycles through the form and never reaches the page behind it. Escape closes only the overlay on
        top, so with the calendar open the first Escape closes the calendar and the second closes the modal.
        Turn it off with <code>closeOnEscape</code>.
      </Typography>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <KeyboardModal />
        <KeyboardModal closeOnEscape={false} />
      </div>
      <CodeBlock code={`
        import { Button, DateInput, Inputs, Modal, TextInput, Typography } from '@esmalley/react-material-ui';

        const KeyboardModal = ({ closeOnEscape = true }) => {
          const [open, setOpen] = useState(false);
          const [inputHandler] = useState(() => new Inputs());

          return (
            <>
              <Button title={closeOnEscape ? 'Open form' : 'Open without Escape'} value={1} onClick={() => setOpen(true)} />
              <Modal open={open} onClose={() => setOpen(false)} closeOnEscape={closeOnEscape} showCloseButton ariaLabel='Edit profile'>
                <Typography type='h6' style={{ marginBottom: 16 }}>Edit profile</Typography>
                <TextInput inputHandler={inputHandler} placeholder='Name' />
                <DateInput inputHandler={inputHandler} placeholder='Birthday' />
                <Button title='Save' value='save' onClick={() => setOpen(false)} />
              </Modal>
            </>
          );
        };

        <KeyboardModal />
        <KeyboardModal closeOnEscape={false} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>ErrorModal</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        A prebuilt confirmation dialog for surfacing a failure. It wraps <code>Modal</code>{' '}with a title, a
        message and a single acknowledge button, so you do not rebuild the same shape per error.
      </Typography>
      <ErrorModalDemo />
      <CodeBlock code={`
        import { useState } from 'react';
        import { ErrorModal } from '@esmalley/react-material-ui';

        const [open, setOpen] = useState(false);

        <ErrorModal
          open={open}
          title='Could not save'
          message='The server rejected the request. Try again in a moment.'
          confirmText='Dismiss'
          confirm={() => setOpen(false)}
        />
      `} />
      <PropsTable
        note='confirm is wired to both the button and the modal onClose, so dismissing with a backdrop click or Escape counts as confirming. Do not use it for a destructive yes/no choice.'
        rows={[
          { name: 'open', type: 'boolean', required: true, description: 'Whether the dialog is showing.' },
          { name: 'message', type: 'string', required: true, description: 'Body text.' },
          { name: 'confirm', type: '() => void', required: true, description: 'Runs when the button is pressed, and also on a backdrop or Escape dismissal.' },
          { name: 'title', type: 'string', default: "'Error'", description: 'Heading above the message.' },
          { name: 'confirmText', type: 'string', default: "'Ok'", description: 'Button label.' },
        ]}
      />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Modal props</Typography>
      <PropsTable
        rows={[
          { name: 'open', type: 'boolean', required: true, description: 'Whether the modal is showing.' },
          { name: 'onClose', type: '(e: React.SyntheticEvent) => void', required: true, description: 'Called on Escape, on a backdrop click and from the close button.' },
          { name: 'children', type: 'React.ReactNode', required: true, description: 'Modal content.' },
          { name: 'type', type: "'paper' | 'custom'", default: "'paper'", description: "'paper' wraps the children in a themed Paper. 'custom' renders them bare so you can supply the whole surface." },
          { name: 'showCloseButton', type: 'boolean', default: 'false', description: 'Adds a sticky close button in the top right.' },
          { name: 'closeOnEscape', type: 'boolean', default: 'true', description: 'Whether Escape calls onClose. Only the overlay on top responds.' },
          { name: 'ariaLabel', type: 'string', description: 'Names the dialog for a screen reader.' },
          { name: 'paperStyle', type: 'React.CSSProperties', default: '{}', description: "Merged over the default Paper sizing (minWidth 320, maxWidth 500, minHeight 100, padding 16). Ignored when type is 'custom'." },
        ]}
      />
    </div>
  );
}



