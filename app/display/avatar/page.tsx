'use client';

import { Avatar, CodeBlock, Divider, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../../components/PropsTable';

const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#00695c"/><circle cx="40" cy="32" r="14" fill="#fff"/><circle cx="40" cy="78" r="28" fill="#fff"/></svg>',
)}`;

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Avatar</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        A picture of a person, a team or anything else with a name. It falls back to initials, then to an icon.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Picture</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Always pass the name as well. It is the text a screen reader says, and what shows if the picture fails to load, like
        the last one here.
      </Typography>
      <div style={{ display: 'flex', gap: 10 }}>
        <Avatar src={picture} name='Ada Lovelace' />
        <Avatar src='/not-a-picture.png' name='Grace Hopper' />
      </div>
      <CodeBlock code={`
        import { Avatar } from '@esmalley/react-material-ui';

        const picture = \`data:image/svg+xml,\${encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#00695c"/><circle cx="40" cy="32" r="14" fill="#fff"/><circle cx="40" cy="78" r="28" fill="#fff"/></svg>',
        )}\`;

        <div style={{ display: 'flex', gap: 10 }}>
          <Avatar src={picture} name='Ada Lovelace' />
          <Avatar src='/not-a-picture.png' name='Grace Hopper' />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Initials</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        The first letter of the first and last word.
      </Typography>
      <div style={{ display: 'flex', gap: 10 }}>
        <Avatar name='Ada King Lovelace' />
        <Avatar name='Boston' color='#1b5e20' />
        <Avatar name='Grace Hopper' color='#ffd600' />
        <Avatar />
      </div>
      <CodeBlock code={`
        import { Avatar } from '@esmalley/react-material-ui';

        <div style={{ display: 'flex', gap: 10 }}>
          <Avatar name='Ada King Lovelace' />
          <Avatar name='Boston' color='#1b5e20' />
          <Avatar name='Grace Hopper' color='#ffd600' />
          <Avatar />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Size and shape</Typography>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar name='Ada Lovelace' size={24} />
        <Avatar name='Ada Lovelace' />
        <Avatar name='Ada Lovelace' size={64} />
        <Avatar name='Ada Lovelace' size={64} square />
        <Avatar src={picture} name='Ada Lovelace' size={64} square />
      </div>
      <CodeBlock code={`
        import { Avatar } from '@esmalley/react-material-ui';

        const picture = \`data:image/svg+xml,\${encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#00695c"/><circle cx="40" cy="32" r="14" fill="#fff"/><circle cx="40" cy="78" r="28" fill="#fff"/></svg>',
        )}\`;

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar name='Ada Lovelace' size={24} />
          <Avatar name='Ada Lovelace' />
          <Avatar name='Ada Lovelace' size={64} />
          <Avatar name='Ada Lovelace' size={64} square />
          <Avatar src={picture} name='Ada Lovelace' size={64} square />
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        rows={[
          { name: "src", type: "string | null", description: "The picture. Cropped to fill the shape." },
          { name: "name", type: "string", default: "''", description: "Gives the initials, and the text a screen reader says." },
          { name: "size", type: "number", default: "40", description: "Width and height in pixels. The initials scale with it." },
          { name: "square", type: "boolean", default: "false", description: "Rounded corners in place of a circle." },
          { name: "color", type: "string", default: "theme.grey", description: "Background behind the initials, as a hex value. The text color is picked to contrast with it." },
          { name: "icon", type: "React.JSX.Element", description: "Shown when there is no picture and no name. A person by default." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the picture or the initials, whichever shows." },
        ]}
      />
    </div>
  );
}
