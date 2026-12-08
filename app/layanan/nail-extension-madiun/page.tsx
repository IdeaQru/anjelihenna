import { ServicePage, serviceMetadata } from "../_service-page";

const slug = "nail-extension-madiun";

export const metadata = serviceMetadata(slug);

export default function Page() {
  return <ServicePage slug={slug} />;
}
