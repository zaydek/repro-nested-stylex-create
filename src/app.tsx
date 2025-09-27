import * as stylex from "@stylexjs/stylex";
import * as React from "react";

function Foo(): React.ReactNode {
  const styles = stylex.create({
    div: { color: "red" },
  });
  return <div {...stylex.props(styles.div)}>Hello, foo!</div>;
}

function Bar(): React.ReactNode {
  const styles = stylex.create({
    div: { color: "blue" },
  });
  return <div {...stylex.props(styles.div)}>Hello, bar!</div>;
}

export function App(): React.ReactNode {
  return (
    <>
      <Foo />
      <Bar />
    </>
  );
}
