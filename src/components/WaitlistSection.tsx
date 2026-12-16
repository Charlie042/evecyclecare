import {
  countActiveSubscribers,
  remainingWaitlistSpots,
} from "@/lib/subscribers";
import WaitlistForm from "./WaitlistForm";

export default async function WaitlistSection() {
  const spotsLeft = remainingWaitlistSpots(await countActiveSubscribers());
  return <WaitlistForm initialCount={spotsLeft} />;
}
