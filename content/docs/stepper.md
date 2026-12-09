A horizontal progress indicator for multi-step flows.

## Import Stepper

```jsx
import { Stepper } from "tavix";
```

## Component API

```jsx
<Stepper
  steps={[
    { label: "Account", description: "Create your account" },
    { label: "Profile", description: "Tell us about you" },
    { label: "Done", disabled: true },
  ]}
  currentStep={1}
  onStepClick={(index, step) => setCurrentStep(index)}
  className="my-6"
/>
```

### Props

- `steps` (`Step[]`, default `[]`): The steps, in order.
- `currentStep` (`number`, default `0`): Zero-based index of the current step. Earlier steps are completed and later steps are upcoming.
- `onStepClick` (`(index: number, step: Step) => void`): Called when a step is clicked. Without it, steps are not clickable.
- `className` (`string`): Extra classes added to the wrapper.
- `...props`: Any other native `<div>` attribute, such as `id` or `aria-label`.

### Step

- `label` (`string`): Step title. Defaults to `Step-1`, `Step-2` and so on.
- `description` (`string`): Small text below the label.
- `disabled` (`boolean`): Makes this step not clickable.
- `id` (`string | number`): Used as the key. The index is used when it is missing.

## Behavior

- Each step shows one of three states: completed (check icon), current (filled radio icon) or upcoming (empty circle). The line between steps is filled up to the current step.
- The stepper does not change `currentStep` itself. Update it in `onStepClick` or from your own Next and Back buttons.
- Clicking is allowed on every step, including future ones, unless the step is `disabled`. Limit it in your handler if steps must be done in order.
- Steps share the width equally. Labels and descriptions stay on one line.
- It shows progress only and does not render step content.

## Examples

### Next and Back

```jsx
const [step, setStep] = useState(0);

<Stepper steps={steps} currentStep={step} />
<Button onClick={() => setStep(step - 1)} disabled={step === 0}>Back</Button>
<Button onClick={() => setStep(step + 1)} disabled={step === steps.length - 1}>Next</Button>
```

### Clickable

```jsx
<Stepper steps={steps} currentStep={step} onStepClick={(index) => setStep(index)} />
```

## Accessibility

- The current step button has `aria-current="step"`.
- Step buttons are disabled when they are not clickable.