import { countActiveSubscribers } from "@/lib/subscribers";
import WaitlistForm from "./WaitlistForm";

export default async function WaitlistSection() {
  const subscriberCount = await countActiveSubscribers();
  return <WaitlistForm initialCount={subscriberCount} />;
}
