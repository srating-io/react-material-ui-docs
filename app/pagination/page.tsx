'use client';

import { CodeBlock, Divider, Pagination, Typography } from '@esmalley/react-material-ui';
import PropsTable from '../../components/PropsTable';
import { useState } from 'react';

const Standard = () => {
  const [page, setPage] = useState(1);

  return <Pagination page={page} count={20} onChange={setPage} />;
};

const players = Array.from({ length: 23 }, (_, i) => `Player ${i + 1}`);
const perPage = 5;

const Rows = () => {
  const [page, setPage] = useState(1);
  const start = (page - 1) * perPage;

  return (
    <>
      <div style={{ minHeight: 110 }}>
        {players.slice(start, start + perPage).map((player) => <Typography key={player} type='body2'>{player}</Typography>)}
      </div>
      <Pagination page={page} count={Math.ceil(players.length / perPage)} onChange={setPage} ariaLabel='Player pages' />
    </>
  );
};

export default function Page() {
  return (
    <div>
      <Typography type='h5' style={{ marginBottom: 20 }}>Pagination</Typography>
      <Typography type='body1' style={{ marginBottom: 10 }}>
        Page numbers for a long list. It only reports which page was picked, so it works the same whether the rows are
        already loaded or fetched a page at a time.
      </Typography>

      <Typography type='h6' style={{ marginBottom: 10 }}>Standard</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        The row keeps its length from page to page, so the next arrow stays under the pointer.
      </Typography>
      <Standard />
      <CodeBlock code={`
        import { Pagination } from '@esmalley/react-material-ui';

        const Standard = () => {
          const [page, setPage] = useState(1);

          return <Pagination page={page} count={20} onChange={setPage} />;
        };

        <Standard />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>With rows</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        <code>count</code>{' '}is the number of pages, so divide the rows by the page size and round up.
      </Typography>
      <Rows />
      <CodeBlock code={`
        import { Pagination, Typography } from '@esmalley/react-material-ui';

        const players = Array.from({ length: 23 }, (_, i) => \`Player \${i + 1}\`);
        const perPage = 5;

        const Rows = () => {
          const [page, setPage] = useState(1);
          const start = (page - 1) * perPage;

          return (
            <>
              <div style={{ minHeight: 110 }}>
                {players.slice(start, start + perPage).map((player) => <Typography key={player} type='body2'>{player}</Typography>)}
              </div>
              <Pagination page={page} count={Math.ceil(players.length / perPage)} onChange={setPage} ariaLabel='Player pages' />
            </>
          );
        };

        <Rows />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Siblings</Typography>
      <Typography type='body2' style={{ marginBottom: 10 }}>
        How many pages show on each side of the current one. Use 0 where there is little room.
      </Typography>
      <Pagination page={10} count={20} onChange={() => {}} siblings={0} />
      <Pagination page={10} count={20} onChange={() => {}} siblings={2} />
      <CodeBlock code={`
        import { Pagination } from '@esmalley/react-material-ui';

        <Pagination page={10} count={20} onChange={() => {}} siblings={0} />
        <Pagination page={10} count={20} onChange={() => {}} siblings={2} />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Disabled</Typography>
      <Pagination page={2} count={5} onChange={() => {}} disabled />
      <CodeBlock code={`
        import { Pagination } from '@esmalley/react-material-ui';

        <Pagination page={2} count={5} onChange={() => {}} disabled />
      `} />
      <Divider />

      <Typography type='h6' style={{ marginBottom: 10 }}>Props</Typography>
      <PropsTable
        rows={[
          { name: "page", type: "number", required: true, description: "The current page. Starts at 1." },
          { name: "count", type: "number", required: true, description: "How many pages there are, not how many rows. Nothing renders for 0." },
          { name: "onChange", type: "(page: number) => void", required: true, description: "Called with the picked page." },
          { name: "siblings", type: "number", default: "1", description: "How many pages to show on each side of the current one." },
          { name: "disabled", type: "boolean", default: "false", description: "Blocks every button, for while a page loads." },
          { name: "ariaLabel", type: "string", default: "'Pagination'", description: "Names it for a screen reader. Set it when a page has more than one." },
          { name: "style", type: "React.CSSProperties", default: "{}", description: "Merged into the row. Center it with justifyContent: 'center'." },
        ]}
      />
    </div>
  );
}
