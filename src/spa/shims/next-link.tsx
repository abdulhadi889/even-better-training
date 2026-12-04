import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { Link as RouterLink } from "react-router-dom";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  replace?: boolean;
  prefetch?: boolean;
  scroll?: boolean;
};

const NextLink = forwardRef<HTMLAnchorElement, Props>(function NextLink(
  { href, replace, prefetch: _prefetch, scroll: _scroll, onClick, children, ...rest },
  ref,
) {
  const external =
    /^https?:\/\//i.test(href) ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#");

  if (external) {
    return (
      <a ref={ref} href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <RouterLink
      ref={ref}
      to={href}
      replace={replace}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => onClick?.(event)}
      {...rest}
    >
      {children}
    </RouterLink>
  );
});

export default NextLink;
