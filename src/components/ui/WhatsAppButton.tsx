import { whatsappLink } from "@/lib/site";
import { ButtonLink } from "./Button";

/**
 * A WhatsApp CTA with a pre-filled enquiry message. All enquiries open the
 * user's own WhatsApp — nothing is submitted or confirmed server-side.
 */
export function WhatsAppButton({
  message,
  children = "Enquire on WhatsApp",
  variant = "primary",
  className = "",
}: {
  message?: string;
  children?: React.ReactNode;
  variant?: "primary" | "outline" | "light";
  className?: string;
}) {
  return (
    <ButtonLink href={whatsappLink(message)} variant={variant} className={className}>
      {children}
    </ButtonLink>
  );
}
