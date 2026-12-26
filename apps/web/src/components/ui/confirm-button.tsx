'use client';

import { Button, type ButtonProps } from './button';

/** A submit button that asks first: for actions that are not easily undone. */
export function ConfirmButton({ question, ...props }: ButtonProps & { question: string }) {
  return (
    <Button
      type="submit"
      {...props}
      onClick={(e) => {
        if (!window.confirm(question)) e.preventDefault();
      }}
    />
  );
}
