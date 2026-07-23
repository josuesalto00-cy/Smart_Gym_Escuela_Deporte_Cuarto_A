import { Input } from "../components/ui";


export default function ComponentsDemo() {
  return (
    <div>
      <h1 style={{ color: 'var(--color-primary)' }}>Components Demo</h1>
      <Input label="Email" feedback="Please enter a valid email address" feedbackType="error" />
      <Input label="Password" feedback="" feedbackType="none" />
    </div>
  );
}
