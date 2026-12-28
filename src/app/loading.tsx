import { Logo } from "@/components/logo";

export default function Loading() {
  return <div className="route-loading" role="status" aria-label="Loading page"><Logo/><span aria-hidden="true"/></div>;
}
