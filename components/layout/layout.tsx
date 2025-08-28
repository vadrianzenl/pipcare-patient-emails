import * as React from 'react';
import { ReactNode } from 'react';
import { Body, Container, Head, Html, Preview, Tailwind } from '@react-email/components';
import Meta from '../meta/meta';
import themeConfig from '../../tailwind.config';
import { cx } from 'class-variance-authority';

interface Props {
  title: string | ReactNode;
  previewTitle?: string | ReactNode;
  bodyClassName?: string;
  bodyStyles?: React.CSSProperties;
  children: React.ReactNode;
}

const Layout = ({
  title,
  previewTitle = title,
  bodyClassName = '',
  bodyStyles = {},
  children,
}: Props) => (
  <Html>
    <Head>
      <Meta />
      {typeof title === 'string' ? <title>{title}</title> : title}
    </Head>
    <Tailwind config={themeConfig}>
      <Body style={{ ...bodyStyles }} className={cx('body m-0 p-0 mx-auto', bodyClassName)}>
        {typeof previewTitle === 'string' ? <Preview>{previewTitle}</Preview> : previewTitle}
        <Container className="mx-auto w-full">{children}</Container>
      </Body>
    </Tailwind>
  </Html>
);

export default Layout;
