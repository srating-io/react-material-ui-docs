'use client';

import { AppBar, CodeBlock, Divider, IconButton, Typography } from '@esmalley/react-material-ui';
import MenuIcon from '@esmalley/react-material-icons/Menu';
import SearchIcon from '@esmalley/react-material-icons/Search';
import PropsTable from '../../../components/PropsTable';
import { useRef } from 'react';

const menu = <IconButton aria-label='Menu' value='menu' icon={<MenuIcon style={{ fontSize: 24 }} />} onClick={() => {}} />;
const search = <IconButton aria-label='Search' value='search' icon={<SearchIcon style={{ fontSize: 24 }} />} onClick={() => {}} />;

const Scrolling = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <div ref={scrollRef} style={{ height: 200, overflowY: 'auto' }}>
      <AppBar title='Rankings' leading={menu} actions={search} scrollRef={scrollRef} />
      <Typography type='body1' style={{ height: 500, padding: 16 }}>Scroll this box and the bar takes a fill.</Typography>
    </div>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>AppBar</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        The bar across the top of a page. It has no shadow. It takes a fill once the page scrolls under it.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>On scroll</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        It follows the window. Pass <code>scrollRef</code>{' '}when something else scrolls.
      </Typography>
      <Scrolling />
      <CodeBlock code={`
        import { AppBar, IconButton } from '@esmalley/react-material-ui';

        const scrollRef = useRef<HTMLDivElement | null>(null);

        <div ref={scrollRef} style={{ height: 200, overflowY: 'auto' }}>
          <AppBar title='Rankings' leading={menu} actions={search} scrollRef={scrollRef} />
          ...
        </div>
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Centered, medium and large</Typography>
      <AppBar position='static' centered title='Rankings' leading={menu} actions={search} />
      <AppBar position='static' size='medium' title='Rankings' subtitle='Division 1' leading={menu} actions={search} />
      <AppBar position='static' size='large' title='Rankings' subtitle='Division 1' leading={menu} actions={search} />
      <CodeBlock code={`
        <AppBar position='static' centered title='Rankings' leading={menu} actions={search} />
        <AppBar position='static' size='medium' title='Rankings' subtitle='Division 1' leading={menu} actions={search} />
        <AppBar position='static' size='large' title='Rankings' subtitle='Division 1' leading={menu} actions={search} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        rows={[
          { name: 'title', type: 'string', description: 'Cut short with an ellipsis on a small bar, and wraps on the other two.' },
          { name: 'subtitle', type: 'string', description: 'A line under the title.' },
          { name: 'leading', type: 'React.ReactNode', description: 'Before the title, usually a menu or back button.' },
          { name: 'actions', type: 'React.ReactNode', description: 'At the end of the bar, usually one to three icon buttons.' },
          { name: 'size', type: "'small' | 'medium' | 'large'", default: "'small'", description: 'Medium and large put a bigger title on a row of its own.' },
          { name: 'centered', type: 'boolean', default: 'false', description: 'Centers the title.' },
          { name: 'position', type: "'static' | 'sticky' | 'fixed'", default: "'sticky'", description: 'Sticky and fixed sit on the app bar layer.' },
          { name: 'scrollRef', type: 'RefObject<HTMLElement | null>', description: 'What scrolls under the bar, when it is not the window.' },
          { name: 'children', type: 'React.ReactNode', description: 'Takes the place of the title in the top row, like a Search.' },
          { name: 'style', type: 'React.CSSProperties', default: '{}', description: 'Merged into the bar.' },
        ]}
      />
    </div>
  );
}
