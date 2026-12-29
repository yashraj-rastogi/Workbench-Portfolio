import * as Tabs from '@radix-ui/react-tabs';
import {
  ArrowRight,
  ChevronDown,
  Workflow,
  Store,
  Database,
  ListChecks,
  Bell,
  Fingerprint,
  ReceiptText,
  Radio,
  MonitorCheck,
  Hotel,
  AudioLines,
  BrainCircuit,
  ScanSearch,
} from 'lucide-react';

// Each readout comes from the demo state. The cases do not contact external services.
const paths = {
  muneemji: [
    [
      Store,
      'Counter',
      'A sale starts in grams',
      'The stock count starts at 3,000 g. A 500 g sale subtracts 500 from that total. Using one unit lets me add a quarter-kilo sale and a kilo sale without rounding either one.',
    ],
    [
      Database,
      'Ledger',
      'What does Undo save?',
      'The app writes a second movement in IndexedDB that offsets the sale. The original entry stays in the history, so the shopkeeper can tell a corrected sale from one that never happened.',
    ],
    [
      ListChecks,
      'Balance',
      'A balance that can be rebuilt',
      'Add the opening quantity and each movement. Try two sales followed by Undo. Only the latest sale is reversed, and the earlier one still counts.',
    ],
  ],
  revguard: [
    [
      Bell,
      'Webhook',
      'A delivery can arrive twice',
      'Imagine the first confirmation reached the server but its acknowledgement got lost. The sender can retry. In this example, every replay carries the same event ID.',
    ],
    [
      Fingerprint,
      'Event ID',
      'Decide once per event',
      'A Firestore transaction checks whether the event has a saved result. A retry returns that result. A different event ID can still describe the same invoice.',
    ],
    [
      ReceiptText,
      'Invoice',
      'Group by invoice',
      'The invoice ID connects related events to one recovery case. Try ten replays and compare deliveries with settlements. The merchant should still see just ₹799 recovered.',
    ],
  ],
  'crisis-os': [
    [
      Radio,
      'Guest',
      'A reply belongs to a room',
      'Pick a room and submit a sample reply. A response changes just that room. Silence leaves the room pending, even if everyone else has checked in.',
    ],
    [
      Hotel,
      'Floor',
      'Show what is still unknown',
      'The dashboard uses Firestore listeners to refresh the floor view. The board here models the same update locally. A pending room and a request for help stay distinct.',
    ],
    [
      MonitorCheck,
      'Manager',
      'Keep the handoff specific',
      'A manager can pass along room numbers that need follow-up. Change a reply to see the list update. A staff member reviews any AI-drafted notice before it goes out.',
    ],
  ],
  voiceguard: [
    [
      AudioLines,
      'Signal',
      'Read the drawing',
      'Compare the spacing and height of the peaks. Each drawing is generated in this page for illustration. Neither comes from a person’s recording.',
    ],
    [
      BrainCircuit,
      'Model',
      'What the classifier uses',
      'The real service uses a fine-tuned Wav2Vec 2.0 model on audio. It also measures acoustic features such as spectral smoothness. The drawings here contain no audio to classify.',
    ],
    [
      ScanSearch,
      'Review',
      'What could change the result?',
      'Compression and background noise can alter a clip’s acoustic features. I return an explanation alongside the prediction so a reviewer can consider recording quality before drawing conclusions.',
    ],
  ],
};

export default function Trace({ id, readings }) {
  const path = paths[id];
  return (
    <details className="trace">
      <summary>
        <Workflow />
        Trace this example
        <ChevronDown />
      </summary>
      <Tabs.Root defaultValue="0" className="trace-board">
        <Tabs.List aria-label="How this example works">
          {path.map(([Icon, label], i) => (
            <Tabs.Trigger key={label} value={String(i)}>
              <Icon aria-hidden="true" />
              {label}
              {i < 2 && (
                <ArrowRight aria-hidden="true" className="trace-arrow" />
              )}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {path.map(([, label, title, body], i) => (
          <Tabs.Content key={label} value={String(i)}>
            <div className="trace-reading" role="status">
              {readings[i]}
            </div>
            <strong>{title}</strong>
            <p>{body}</p>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </details>
  );
}
