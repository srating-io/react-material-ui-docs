'use client';

import { CodeBlock, Divider, Fab, FabProps, Typography } from '@esmalley/react-material-ui';
import AddIcon from '@esmalley/react-material-icons/Add';
import PropsTable from '../../../components/PropsTable';

const sizes: FabProps['size'][] = ['standard', 'medium', 'large'];
const types: FabProps['type'][] = ['primary', 'secondary', 'tertiary'];
const rowStyle = { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 16 } as const;

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Fab</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A floating button for the one main action of a screen.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Sizes</Typography>
      <div style={rowStyle}>
        {sizes.map((size) => <Fab key={size} size={size} icon={<AddIcon />} value='add' aria-label='Add' onClick={() => {}} />)}
      </div>
      <CodeBlock code={`
        import { Fab } from '@esmalley/react-material-ui';
        import AddIcon from '@esmalley/react-material-icons/Add';

        <Fab icon={<AddIcon />} value='add' aria-label='Add' onClick={onClick} />
        <Fab size='medium' icon={<AddIcon />} value='add' aria-label='Add' onClick={onClick} />
        <Fab size='large' icon={<AddIcon />} value='add' aria-label='Add' onClick={onClick} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Colors, with a title</Typography>
      <div style={rowStyle}>
        {types.map((type) => <Fab key={type} type={type} icon={<AddIcon />} title='Create' value='create' onClick={() => {}} />)}
      </div>
      <CodeBlock code={`
        <Fab icon={<AddIcon />} title='Create' value='create' onClick={onClick} />
        <Fab type='secondary' icon={<AddIcon />} title='Create' value='create' onClick={onClick} />
        <Fab type='tertiary' icon={<AddIcon />} title='Create' value='create' onClick={onClick} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Placing it</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        It does not position itself, only its layer is set.
      </Typography>
      <CodeBlock code={`
        <Fab icon={<AddIcon />} value='add' aria-label='Add' onClick={onClick} style={{ position: 'fixed', right: 16, bottom: 16 }} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        note='Exported as FabProps. Anything else a native button takes is passed to it, which is what lets a Tooltip wrap one.'
        rows={[
          { name: 'icon', type: 'React.JSX.Element', required: true, description: 'Sized by the button: 24, 28 or 36px.' },
          { name: 'value', type: 'string | number', required: true, description: 'Passed back to onClick.' },
          { name: 'onClick', type: '(e, value) => void', required: true, description: 'Called on press.' },
          { name: 'title', type: 'string', description: 'Text beside the icon. Without one, pass an aria-label.' },
          { name: 'size', type: "'standard' | 'medium' | 'large'", default: "'standard'", description: '56, 80 or 96px tall.' },
          { name: 'type', type: "'primary' | 'secondary' | 'tertiary'", default: "'primary'", description: 'Which container color fills it.' },
          { name: 'htmlType', type: "'button' | 'submit' | 'reset'", default: "'button'", description: 'The native type attribute.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Dims the button, drops its shadow and blocks onClick.' },
          { name: 'style', type: 'React.CSSProperties', default: '{}', description: 'Merged into the button. Place it with this.' },
          { name: 'ref', type: 'RefObject<HTMLButtonElement | null>', description: 'Attaches to the button.' },
        ]}
      />
    </div>
  );
}
