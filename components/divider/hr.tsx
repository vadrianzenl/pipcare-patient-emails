import * as React from "react";
import { Hr } from "@react-email/hr";
import { Section, SectionProps } from "@react-email/components";
import { cx } from "class-variance-authority";

interface Props {
  color?: string;
}

const Divider = ({ color = "", ...props }: Props & SectionProps) => {
  return (
    <Section {...props}>
      <Hr className={cx("m-0", color)} />
    </Section>
  );
};

export default Divider;
