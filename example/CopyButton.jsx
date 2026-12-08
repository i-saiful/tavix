import { CopyButton } from "tavix";

export default function CopyButtonComponent() {
  const text = "Hello, this is a simple text. Click the button to copy it.";

  return <CopyButton value={text}>{text}</CopyButton>;
}
