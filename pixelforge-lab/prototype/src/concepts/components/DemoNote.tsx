/**
 * Small disclosure placed under every WhatsApp action on the concept sites. The brands are fictional,
 * so the button only opens WhatsApp with a message written out; nobody receives it unless the visitor
 * chooses a recipient, and nothing is ordered, reserved or booked.
 */
const OUTCOME = {
  order: 'No order is placed and nothing is charged.',
  reservation: 'No table is reserved.',
  booking: 'No appointment is booked.',
  enquiry: 'No real business receives it.',
} as const;

export function DemoNote({ kind, className = '' }: { kind: keyof typeof OUTCOME; className?: string }) {
  return (
    <p data-demo-note className={`text-[12px] leading-relaxed ${className}`}>
      <span className="font-medium">Concept demo.</span> This opens WhatsApp with the message written out and you
      choose who to send it to. {OUTCOME[kind]}
    </p>
  );
}
