'use client';

import { Breadcrumbs, CodeBlock, Divider, Typography } from '@esmalley/react-material-ui';
import ChevronRightIcon from '@esmalley/react-material-icons/ChevronRight';
import PropsTable from '../../components/PropsTable';
import { useRouter } from 'next/navigation';

const path = [
  { label: 'Home', href: '/' },
  { label: 'Basketball', href: '/' },
  { label: 'Teams', href: '/' },
  { label: 'East', href: '/' },
  { label: 'Boston', href: '/' },
  { label: 'Roster' },
];

const WithRouter = () => {
  const router = useRouter();

  const go = (href: string) => (e: React.MouseEvent) => {
    // leave ctrl, cmd and shift clicks to the browser, they open a new tab or window
    if (e.ctrlKey || e.metaKey || e.shiftKey) {
      return;
    }
    e.preventDefault();
    router.push(href);
  };

  return (
    <Breadcrumbs
      items={[
        { label: 'Hooks', href: '/hooks', onClick: go('/hooks') },
        { label: 'Menu', href: '/menu', onClick: go('/menu') },
        { label: 'Breadcrumbs' },
      ]}
    />
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Breadcrumbs</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        The path down to the current page. The last item is that page, so it is text and not a link.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Menu', href: '/menu' }, { label: 'Breadcrumbs' }]} />
      <CodeBlock code={`
        import { Breadcrumbs } from '@esmalley/react-material-ui';

        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Menu', href: '/menu' }, { label: 'Breadcrumbs' }]} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Long paths</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Past <code>maxItems</code>{' '}the middle folds into a button that shows the rest. Without it the path wraps.
      </Typography>
      <Breadcrumbs items={path} maxItems={3} />
      <CodeBlock code={`
        import { Breadcrumbs } from '@esmalley/react-material-ui';

        const path = [
          { label: 'Home', href: '/' },
          { label: 'Basketball', href: '/' },
          { label: 'Teams', href: '/' },
          { label: 'East', href: '/' },
          { label: 'Boston', href: '/' },
          { label: 'Roster' },
        ];

        <Breadcrumbs items={path} maxItems={3} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>With a router</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        Keep the <code>href</code>, so the link can be copied and opened in a new tab, and take the plain click over in{' '}
        <code>onClick</code>.
      </Typography>
      <WithRouter />
      <CodeBlock code={`
        import { Breadcrumbs } from '@esmalley/react-material-ui';

        import { useRouter } from 'next/navigation';

        const WithRouter = () => {
          const router = useRouter();

          const go = (href: string) => (e: React.MouseEvent) => {
            // leave ctrl, cmd and shift clicks to the browser, they open a new tab or window
            if (e.ctrlKey || e.metaKey || e.shiftKey) {
              return;
            }
            e.preventDefault();
            router.push(href);
          };

          return (
            <Breadcrumbs
              items={[
                { label: 'Hooks', href: '/hooks', onClick: go('/hooks') },
                { label: 'Menu', href: '/menu', onClick: go('/menu') },
                { label: 'Breadcrumbs' },
              ]}
            />
          );
        };

        <WithRouter />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Separator</Typography>
      <Breadcrumbs items={path} separator={<ChevronRightIcon style={{ fontSize: 16 }} />} />
      <CodeBlock code={`
        import { Breadcrumbs } from '@esmalley/react-material-ui';
        import ChevronRightIcon from '@esmalley/react-material-icons/ChevronRight';

        const path = [
          { label: 'Home', href: '/' },
          { label: 'Basketball', href: '/' },
          { label: 'Teams', href: '/' },
          { label: 'East', href: '/' },
          { label: 'Boston', href: '/' },
          { label: 'Roster' },
        ];

        <Breadcrumbs items={path} separator={<ChevronRightIcon style={{ fontSize: 16 }} />} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        rows={[
          { name: "items", type: "BreadcrumbItem[]", required: true, description: "The path, from the top down to the current page." },
          { name: "maxItems", type: "number", description: "Past this many, the middle folds away. The first item and the end of the path stay." },
          { name: "separator", type: "React.ReactNode", default: "'/'", description: "Goes between the items." },
          { name: "ariaLabel", type: "string", default: "'Breadcrumbs'", description: "Names it for a screen reader." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the list." },
        ]}
      />
      <Typography type='h6' style={{ marginBottom: 10 }}>BreadcrumbItem</Typography>
      <PropsTable
        rows={[
          { name: "label", type: "string", required: true, description: "Text of the item." },
          { name: "href", type: "string", description: "Makes it a link." },
          { name: "onClick", type: "(e: React.MouseEvent<HTMLElement>) => void", description: "Click handler. Without an href the item is a button." },
        ]}
      />
    </div>
  );
}
