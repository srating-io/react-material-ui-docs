'use client';

import { CodeBlock, Divider, NavigationBar, Typography } from '@esmalley/react-material-ui';
import HomeIcon from '@esmalley/react-material-icons/Home';
import LeaderboardIcon from '@esmalley/react-material-icons/Leaderboard';
import SportsBasketballIcon from '@esmalley/react-material-icons/SportsBasketball';
import CasinoIcon from '@esmalley/react-material-icons/Casino';
import PropsTable from '../../../components/PropsTable';
import { useState } from 'react';

const options = [
  { label: 'Home', value: 'home', icon: <HomeIcon /> },
  { label: 'Ranking', value: 'ranking', icon: <LeaderboardIcon /> },
  { label: 'Games', value: 'games', icon: <SportsBasketballIcon />, badge: 3 },
  { label: 'Picks', value: 'picks', icon: <CasinoIcon /> },
];

const Demo = () => {
  const [page, setPage] = useState('home');

  return <NavigationBar options={options} value={page} onChange={setPage} />;
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>NavigationBar</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        Three to five top level pages along the bottom of the screen. The label sits under the icon on a phone and beside
        it from 600px up.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Demo />
      <CodeBlock code={`
        import { NavigationBar } from '@esmalley/react-material-ui';
        import HomeIcon from '@esmalley/react-material-icons/Home';
        import LeaderboardIcon from '@esmalley/react-material-icons/Leaderboard';
        import SportsBasketballIcon from '@esmalley/react-material-icons/SportsBasketball';
        import CasinoIcon from '@esmalley/react-material-icons/Casino';

        const options = [
          { label: 'Home', value: 'home', icon: <HomeIcon /> },
          { label: 'Ranking', value: 'ranking', icon: <LeaderboardIcon /> },
          { label: 'Games', value: 'games', icon: <SportsBasketballIcon />, badge: 3 },
          { label: 'Picks', value: 'picks', icon: <CasinoIcon /> },
        ];

        const [page, setPage] = useState('home');

        <NavigationBar options={options} value={page} onChange={setPage} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Sticking it to the bottom</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        The bar fills its parent and does not position itself. Fix it with <code>style</code>, and give the page the same
        64px of padding so its last row is not covered.
      </Typography>
      <CodeBlock code={`
        <NavigationBar
          options={options}
          value={page}
          onChange={(value) => router.push(\`/\${value}\`)}
          style={{ position: 'fixed', bottom: 0, left: 0, zIndex: Style.getZIndex().appBar }}
        />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        rows={[
          { name: 'options', type: 'NavigationBarOption[]', required: true, description: 'The destinations, in order. Three to five of them.' },
          { name: 'value', type: 'T | null | undefined', required: true, description: 'The current page. null when it is none of them.' },
          { name: 'onChange', type: '(value: T) => void', required: true, description: 'Called on every press, the current page included, so it can scroll back to the top.' },
          { name: 'ariaLabel', type: 'string', default: "'Main'", description: 'Names the navigation for a screen reader.' },
          { name: 'style', type: 'React.CSSProperties', default: '{}', description: 'Merged into the bar.' },
        ]}
      />
      <Typography type='h6' style={{ marginBottom: 10 }}>NavigationBarOption</Typography>
      <PropsTable
        rows={[
          { name: 'label', type: 'string', required: true, description: 'One short word.' },
          { name: 'value', type: 'string | number', required: true, description: 'What onChange is called with.' },
          { name: 'icon', type: 'React.JSX.Element', required: true, description: 'Drawn at 24px.' },
          { name: 'selectedIcon', type: 'React.JSX.Element', description: 'Takes the place of icon on the current page, usually its filled version.' },
          { name: 'badge', type: 'number', default: '0', description: 'A count on the corner of the icon. 0 hides it.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Blocks this destination.' },
        ]}
      />
    </div>
  );
}
