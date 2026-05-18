import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      collapsed: false,
      items: [
        'introduction/what-is-rai-dollar',
        'introduction/how-it-stays-stable',
        'introduction/comparison-with-liquity',
        'introduction/faq',
      ],
    },
    {
      type: 'category',
      label: 'Borrowing',
      collapsed: false,
      items: [
        'borrowing/open-a-trove',
        'borrowing/adjust-repay-close',
        'borrowing/shield',
        'borrowing/borrow-rates',
        'borrowing/liquidations',
        'borrowing/mintrove',
        'borrowing/dashboard',
      ],
    },
    {
      type: 'category',
      label: 'Holding & Redeeming RD',
      collapsed: false,
      items: [
        'rd/token',
        'rd/peg',
        'rd/redemption',
        'rd/shutdown-redemption',
      ],
    },
    {
      type: 'category',
      label: 'Earning',
      collapsed: false,
      items: [
        'earning/stability-pool',
        'earning/front-end-tag',
        'earning/fee-staking',
        'earning/flx-staking',
        'earning/lp-staking',
      ],
    },
    {
      type: 'category',
      label: 'Advanced',
      collapsed: true,
      items: [
        'advanced/architecture',
        'advanced/peg-controller',
        'advanced/interest-model',
        'advanced/redemption-mechanism',
        'advanced/liquidation-paths',
        'advanced/oracles',
        'advanced/fees',
        'advanced/shutdown',
        'advanced/frontend-operators',
        'advanced/risks',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: true,
      items: [
        'reference/addresses',
        'reference/glossary',
        'reference/papers',
        'reference/audits',
      ],
    },
  ],
};

export default sidebars;
