import { buttonVariants } from "@available-pictures/shadcn/components/button";

import { Button as ShadcnButton } from "../core/button";
import { Spinner } from "../core/spinner";

function Button({
  loading,
  disabled,
  children,
  ...props
}: React.ComponentProps<typeof ShadcnButton> & {
  loading?: boolean;
}) {
  return (
    <ShadcnButton disabled={loading || disabled} {...props}>
      {loading ? <Spinner data-icon="inline-start" /> : null}
      {children}
    </ShadcnButton>
  );
}

export { Button, buttonVariants };
