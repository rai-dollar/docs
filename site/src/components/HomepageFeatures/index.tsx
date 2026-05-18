import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Borrow against your collateral',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Open a trove with ETH, wstETH, rETH, WBTC, and other supported
        collateral. Mint RD, a USD-denominated stablecoin, against it. Repay
        when you want.
      </>
    ),
  },
  {
    title: 'A floating peg, not a fixed one',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        RD is stabilized by a PI controller that nudges <em>par</em> in
        response to market conditions, and by redemptions that act as a price
        floor. Shocks are absorbed, not amplified.
      </>
    ),
  },
  {
    title: 'Earn from protocol activity',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Deposit RD into the Stability Pool, stake FEE/FLX, or LP into supported
        pools to earn a share of protocol fees and emissions.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
